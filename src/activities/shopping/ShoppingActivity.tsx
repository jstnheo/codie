import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './shopping.css';
import { FOODS, type Food } from '../../shared/foods';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';
import { TraceSlot } from '../../shared/tracing/TraceSlot';

// Shopping list: she picks a food from the shelf (a tap, or a drag onto the list), spells it
// by matching letter tiles to the faint letters in the slots, and it lands on her list.
// To cross something off, she taps its checkbox and then traces the word, letter by letter,
// on the same papers as the ABC word mode.

const DRAG = 24; // a press that moves less than this is a tap, not a drag
const CRAYON = '#ff4d8d'; // the color she traces with when crossing off
const GONE_MS = 1400; // how long a crossed-off row shows its check before it leaves the list
const SETTLE_MS = 1000; // after the last letter, the finished word sits for a moment before the cheer

type Spelling = {
  food: Food;
  /** The word's letters, shuffled, as tiles. */
  tiles: string[];
  /** Which tile is in each slot (index into tiles), in order. */
  placed: number[];
  hint: { tile: number; key: number } | null;
};

function shuffle(letters: string[]): string[] {
  const a = [...letters];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Don't hand her the word already in order.
  if (a.length > 1 && a.join('') === letters.join('')) return shuffle(letters);
  return a;
}

export function ShoppingActivity({ onHome }: { onHome: () => void }) {
  const [list, setList] = useState<string[]>(() => load('shoppingList', []));
  const [spelling, setSpelling] = useState<Spelling | null>(null);
  // Crossing off: which food, how many letters are traced, and a number that restarts the papers.
  const [removing, setRemoving] = useState<{ food: Food; filled: number; attempt: number } | null>(null);
  // A row that's just been crossed off, showing its check before it goes.
  const [gone, setGone] = useState<string | null>(null);
  const listRefState = useRef(list);
  listRefState.current = list;
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);
  const [newest, setNewest] = useState<string | null>(null);
  // Dragging a food from the shelf.
  const [drag, setDrag] = useState<{ id: string; x: number; y: number; over: boolean } | null>(null);
  const dragStart = useRef<{ id: string; x: number; y: number; pointer: number } | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => say("Let's make a shopping list! Pick something from the shelf."), 400);
    return () => clearTimeout(t);
  }, []);

  const saveList = (next: string[]) => {
    setList(next);
    save('shoppingList', next);
  };

  const start = (food: Food) => {
    if (list.includes(food.id)) {
      say(`${food.say} is already on the list!`);
      return;
    }
    const letters = food.word.split('');
    setRemoving(null);
    setSpelling({ food, tiles: shuffle(letters), placed: [], hint: null });
    Sound.pop();
    say(`${food.say}! Find the ${letters[0]}.`);
  };

  const tapTile = (i: number) => {
    if (!spelling || spelling.placed.includes(i)) return;
    const { food, tiles, placed } = spelling;
    const want = food.word[placed.length];
    if (tiles[i] !== want) {
      // Wrong letter: say which one to find and wiggle it. Never a buzzer.
      Sound.boop();
      say(`Find the ${want}.`);
      const right = tiles.findIndex((t, j) => t === want && !placed.includes(j));
      setSpelling({ ...spelling, hint: { tile: right, key: Date.now() } });
      return;
    }
    const next = [...placed, i];
    if (next.length === food.word.length) {
      // The last tile drops into place, then a short pause, then the cheer and the list.
      Sound.pop();
      setSpelling({ ...spelling, placed: next, hint: null });
      settle.current = window.setTimeout(() => {
        setSpelling(null);
        const added = [...listRefState.current, food.id];
        saveList(added);
        setNewest(food.id);
        Sound.yay();
        celebrate();
        say(`${food.word.split('').join(', ')}. ${food.say}! It's on the list.`);
        if (added.length === FOODS.length) setTimeout(() => say('Your list is full! Great spelling!'), 2500);
      }, SETTLE_MS);
      return;
    }
    Sound.pop();
    say(want);
    setSpelling({ ...spelling, placed: next, hint: null });
  };

  /** The checkbox: start crossing this food off (or stop, if she taps it again). */
  const tickBox = (food: Food) => {
    if (removing?.food.id === food.id) {
      setRemoving(null);
      Sound.tap();
      return;
    }
    setSpelling(null);
    setRemoving({ food, filled: 0, attempt: Date.now() });
    Sound.pop();
    say(`Cross off ${food.say}! Write the ${food.word[0]}.`);
  };

  const onTraceDone = () => {
    if (!removing) return;
    const { food } = removing;
    const n = removing.filled + 1;
    if (n < food.word.length) {
      Sound.pop();
      say(food.word[n]);
      setRemoving({ ...removing, filled: n });
      return;
    }
    // The last paper turns gold, then a short pause, then the cheer.
    setRemoving({ ...removing, filled: n });
    settle.current = window.setTimeout(() => {
      setRemoving(null);
      setGone(food.id);
      Sound.yay();
      celebrate();
      say(`${food.word.split('').join(', ')}. ${food.say} is crossed off!`);
      setTimeout(() => {
        saveList(listRefState.current.filter((id) => id !== food.id));
        setGone(null);
      }, GONE_MS);
    }, SETTLE_MS);
  };

  const restart = () => {
    window.clearTimeout(settle.current);
    saveList([]);
    setSpelling(null);
    setRemoving(null);
    setNewest(null);
    say("A new list! Pick something from the shelf.");
  };

  // Drag from the shelf. A short press is a tap and starts spelling right away.
  const inside = (el: HTMLElement | null, x: number, y: number) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  };
  const overTarget = (x: number, y: number) => inside(boardRef.current, x, y) || inside(listRef.current, x, y);

  const down = (food: Food) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || dragStart.current) return;
    e.preventDefault();
    dragStart.current = { id: food.id, x: e.clientX, y: e.clientY, pointer: e.pointerId };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = dragStart.current;
    if (!d || e.pointerId !== d.pointer) return;
    e.preventDefault();
    if (!drag && Math.hypot(e.clientX - d.x, e.clientY - d.y) < DRAG) return;
    setDrag({ id: d.id, x: e.clientX, y: e.clientY, over: overTarget(e.clientX, e.clientY) });
  };
  const up = (food: Food) => (e: PointerEvent<HTMLButtonElement>) => {
    const d = dragStart.current;
    if (!d || e.pointerId !== d.pointer) return;
    dragStart.current = null;
    const moved = Math.hypot(e.clientX - d.x, e.clientY - d.y);
    setDrag(null);
    if (moved < DRAG || overTarget(e.clientX, e.clientY)) start(food);
    // Dropped somewhere else: the picture just goes back to the shelf.
  };
  const cancel = () => {
    dragStart.current = null;
    setDrag(null);
  };

  const dragging = drag ? FOODS.find((f) => f.id === drag.id) : null;
  const word = removing?.food.word.split('') ?? null;

  return (
    <section className="screen shop-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Start a new list" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className={`shop-stage ${removing ? 'removing' : ''}`}>
        <div className="shelf" data-scroll>
          {FOODS.map((f) => (
            <button
              key={f.id}
              className={`food ${list.includes(f.id) ? 'got' : ''} ${drag?.id === f.id ? 'lifted' : ''}`}
              aria-label={f.say}
              onPointerDown={down(f)}
              onPointerMove={move}
              onPointerUp={up(f)}
              onPointerCancel={cancel}
              onClick={(e) => e.detail === 0 && start(f)}
            >
              <svg viewBox="0 0 100 100">{f.art}</svg>
            </button>
          ))}
        </div>

        <div className={`shop-board ${drag?.over ? 'over' : ''} ${removing ? 'tracing' : ''}`} ref={boardRef} style={{ '--n': spelling?.food.word.length ?? 4 } as CSSProperties}>
          {removing && word ? (
            <>
              <div className="small"><svg viewBox="0 0 100 100">{removing.food.art}</svg></div>
              {/* The word on papers, traced left to right. Only the green-ringed one takes touches. */}
              <div className="spell-row">
                {word.map((L, i) => (
                  <TraceSlot
                    key={i}
                    letter={L}
                    color={CRAYON}
                    attempt={removing.attempt}
                    locked={i !== removing.filled}
                    tight
                    className={i < removing.filled ? 'done' : i === removing.filled ? 'now' : 'wait'}
                    onDone={onTraceDone}
                  />
                ))}
              </div>
            </>
          ) : spelling ? (
            <>
              <div className="big"><svg viewBox="0 0 100 100">{spelling.food.art}</svg></div>
              <div className="slots">
                {spelling.food.word.split('').map((ch, i) => {
                  const full = i < spelling.placed.length;
                  return (
                    <div key={i} className={`slot ${full ? 'full' : i === spelling.placed.length ? 'next' : ''}`}>
                      {ch}
                    </div>
                  );
                })}
              </div>
              <div className="tiles-row">
                {spelling.tiles.map((ch, i) => (
                  <button
                    key={spelling.hint?.tile === i ? `h${spelling.hint.key}` : i}
                    className={`ltile ${spelling.placed.includes(i) ? 'used' : ''} ${spelling.hint?.tile === i ? 'hint' : ''}`}
                    aria-label={ch}
                    {...press(() => tapTile(i))}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <svg className="pick" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M18 42h64l-8 44H26Z" fill="#c9bff5" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
              <path d="M34 42l16-26 16 26" fill="none" stroke="#2b2350" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M36 56v18M50 56v18M64 56v18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            </svg>
          )}
        </div>

        <div className={`shop-list ${drag?.over ? 'over' : ''}`} ref={listRef} data-scroll>
          <h2>Shopping list</h2>
          {list.length === 0 && (
            <svg className="basket" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M12 40h76l-10 46H22Z" fill="#fff" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
              <path d="M30 40l20-24 20 24" fill="none" stroke="#2b2350" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {list.map((id) => {
            const f = FOODS.find((x) => x.id === id);
            if (!f) return null;
            const isGone = gone === id;
            const pending = removing?.food.id === id;
            return (
              <div key={id} className={`shop-row ${newest === id ? 'new' : ''} ${isGone ? 'gone' : ''} ${pending ? 'pending' : ''}`}>
                <button className="box" aria-label={`Cross off ${f.say}`} aria-pressed={pending || isGone} {...press(() => !isGone && tickBox(f))}>
                  {isGone && (
                    <svg viewBox="0 0 48 48">
                      <path d="M11 25l9 9 17-18" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <div className="shop-name" {...press(() => say(f.say))}>
                  <svg viewBox="0 0 100 100">{f.art}</svg>
                  <b>{f.word}</b>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {dragging && drag && (
        <div className="ghost" style={{ left: drag.x, top: drag.y }}>
          <svg viewBox="0 0 100 100">{dragging.art}</svg>
        </div>
      )}
    </section>
  );
}
