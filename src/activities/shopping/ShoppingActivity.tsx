import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './shopping.css';
import { FOODS, type Food } from '../../shared/foods';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press, tap } from '../../shared/tap';
import { TraceSlot } from '../../shared/tracing/TraceSlot';

// Shopping list: she taps a food on the shelf, spells it
// by matching letter tiles to the faint letters in the slots, and it lands on her list.
// To cross something off, she taps its checkbox and then traces the word, letter by letter,
// on the same papers as the ABC word mode. Crossed-off items stay on the list with a check and a
// line through them, like a real list; when everything is crossed off, the list clears itself.

const CRAYON = '#ff4d8d'; // the color she traces with when crossing off
const CLEAR_MS = 2200; // once the last item is crossed off, the finished list shows this long before it clears
const SETTLE_MS = 750; // after the last letter, the finished word sits for a moment before the cheer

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
  // The items on the list that are crossed off already.
  const [done, setDone] = useState<string[]>(() => load('shoppingDone', []));
  const [spelling, setSpelling] = useState<Spelling | null>(null);
  // Crossing off: which food, how many letters are traced, and a number that restarts the papers.
  const [removing, setRemoving] = useState<{ food: Food; filled: number; attempt: number } | null>(null);
  const listRefState = useRef(list);
  listRefState.current = list;
  const doneRef = useRef(done);
  doneRef.current = done;
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);
  const [newest, setNewest] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => say("Let's make a shopping list! Pick something from the shelf."), 400);
    return () => clearTimeout(t);
  }, []);

  const saveList = (next: string[]) => {
    setList(next);
    save('shoppingList', next);
  };
  const saveDone = (next: string[]) => {
    setDone(next);
    save('shoppingDone', next);
  };

  const start = (food: Food) => {
    if (list.includes(food.id)) {
      say(done.includes(food.id) ? `${food.say} is crossed off already!` : `${food.say} is already on the list!`);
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
    if (done.includes(food.id)) {
      say(`${food.say} is crossed off already!`);
      return;
    }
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
      const crossed = [...doneRef.current, food.id];
      saveDone(crossed);
      Sound.yay();
      celebrate();
      const all = listRefState.current.every((id) => crossed.includes(id));
      say(`${food.word.split('').join(', ')}. ${food.say} is crossed off!${all ? ' Everything is crossed off. All done shopping!' : ''}`);
      if (all) {
        // The whole list is done: let her see it, then clear it for the next trip.
        settle.current = window.setTimeout(() => {
          saveList([]);
          saveDone([]);
          setNewest(null);
          Sound.pop();
        }, CLEAR_MS);
      }
    }, SETTLE_MS);
  };

  const restart = () => {
    window.clearTimeout(settle.current);
    saveList([]);
    saveDone([]);
    setSpelling(null);
    setRemoving(null);
    setNewest(null);
    say("A new list! Pick something from the shelf.");
  };

  const word = removing?.food.word.split('') ?? null;

  return (
    <section className="screen shop-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Start a new list" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className={`shop-stage ${removing ? 'removing' : ''}`}>
        {/* The shelf scrolls with one finger; a tap (lift without sliding) picks the food. */}
        <div className="shelf" data-scroll>
          {FOODS.map((f) => (
            <button
              key={f.id}
              className={`food ${list.includes(f.id) ? 'got' : ''}`}
              aria-label={f.say}
              {...tap(() => start(f))}
            >
              <svg viewBox="0 0 100 100">{f.art}</svg>
            </button>
          ))}
        </div>

        <div className={`shop-board ${removing ? 'tracing' : ''}`} style={{ '--n': spelling?.food.word.length ?? 4 } as CSSProperties}>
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

        <div className="shop-list" data-scroll>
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
            const isDone = done.includes(id);
            const pending = removing?.food.id === id;
            return (
              <div key={id} className={`shop-row ${newest === id ? 'new' : ''} ${isDone ? 'done' : ''} ${pending ? 'pending' : ''}`}>
                <button className="box" aria-label={`Cross off ${f.say}`} aria-pressed={pending || isDone} {...press(() => tickBox(f))}>
                  {isDone && (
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
    </section>
  );
}
