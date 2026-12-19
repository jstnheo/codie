import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './memory.css';
import { ANIMALS, type Animal } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { tap } from '../../shared/tap';

/** Easy, medium, hard: how many cards are on the table. */
const LEVELS = [12, 16, 24];
/** How long two different cards stay face up before turning back over. */
const PEEK_MS = 1300;
/** How long a matching pair stays up before it clears away. */
const MATCH_MS = 650;
/** A finger touch this soon after the Pencil is probably her palm resting on the screen. */
const PALM_MS = 1500;

type Card = { key: number; animal: Animal; up: boolean; gone: boolean };

function deal(count: number): Card[] {
  const animals = shuffle(ANIMALS).slice(0, count / 2);
  return shuffle([...animals, ...animals]).map((animal, key) => ({ key, animal, up: false, gone: false }));
}

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MemoryActivity({ onHome }: { onHome: () => void }) {
  const [level, setLevel] = useState(() => Math.min(load('memoryLevel', 0), LEVELS.length - 1));
  const [cards, setCardsState] = useState(() => deal(LEVELS[level]));
  // The latest cards, so two quick taps in a row both see each other's flip.
  const now = useRef(cards);
  const setCards = (next: Card[]) => {
    now.current = next;
    setCardsState(next);
  };
  const [won, setWon] = useState(false);
  const busy = useRef(false); // true while two cards are face up
  const lastPen = useRef(-Infinity);
  const timer = useRef(0);
  const table = useRef<HTMLDivElement>(null);
  const layout = useTableLayout(table, cards.length);

  useEffect(() => () => clearTimeout(timer.current), []);

  const newGame = (lv = level) => {
    clearTimeout(timer.current);
    busy.current = false;
    setWon(false);
    setCards(deal(LEVELS[lv]));
  };

  const pickLevel = (lv: number) => {
    Sound.tap();
    setLevel(lv);
    save('memoryLevel', lv);
    newGame(lv);
  };

  const flip = (i: number, e: PointerEvent) => {
    if (e.pointerType === 'pen') lastPen.current = e.timeStamp;
    else if (e.pointerType === 'touch' && e.timeStamp - lastPen.current < PALM_MS) return;
    if (!e.isPrimary || busy.current) return;
    const cards = now.current;
    const card = cards[i];
    if (card.up || card.gone) return;

    Sound.tap();
    say(card.animal.name);
    const next = cards.map((c, j) => (j === i ? { ...c, up: true } : c));
    setCards(next);

    const open = next.filter((c) => c.up && !c.gone);
    if (open.length < 2) return;

    busy.current = true;
    const [a, b] = open;
    if (a.animal.id === b.animal.id) {
      timer.current = window.setTimeout(() => {
        const after = next.map((c) => (c.up ? { ...c, up: false, gone: true } : c));
        setCards(after);
        busy.current = false;
        if (after.every((c) => c.gone)) {
          setWon(true);
          Sound.yay();
          celebrate();
          say('You found them all!');
        } else {
          Sound.pop();
        }
      }, MATCH_MS);
    } else {
      // Not a pair: no buzzer, just a soft boop, and both cards turn back over.
      timer.current = window.setTimeout(() => {
        Sound.boop();
        setCards(next.map((c) => ({ ...c, up: false })));
        busy.current = false;
      }, PEEK_MS);
    }
  };

  return (
    <section className="screen memory-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="seg">
          {LEVELS.map((n, lv) => (
            <button key={n} className={lv === level ? 'on' : ''} aria-label={`${n} cards`} {...tap(() => pickLevel(lv))}>
              <LevelIcon size={lv + 2} />
            </button>
          ))}
        </div>
        <div className="grow" />
        <RoundButton label="New cards" pulse={won} onPress={() => newGame()}><RestartIcon /></RoundButton>
      </div>
      <div className="table" ref={table}>
        <div className="cards" style={layout}>
          {cards.map((c, i) => (
            <button
              key={c.key}
              className={`mcard ${c.up ? 'up' : ''} ${c.gone ? 'gone' : ''}`}
              aria-label={c.up ? c.animal.name : 'Card'}
              onPointerDown={(e) => flip(i, e)}
            >
              <span className="mflip">
                <span className="mback"><CardBack /></span>
                <span className="mface" style={{ background: c.animal.bg }}>
                  <svg viewBox="0 0 200 200">{c.animal.art}</svg>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The biggest a card gets, so a few cards on a huge screen still look like cards. */
const MAX_CARD = 240;

/**
 * Lay the cards out as a squarish block: 12 cards are 4x3, 16 are 4x4, 24 are 6x4
 * (3x4 and 4x6 in portrait). Long strips like 6x2 are never used, even when they would
 * make the cards a little bigger. Among the squarish shapes, pick the biggest cards.
 */
function useTableLayout(ref: React.RefObject<HTMLDivElement | null>, count: number): CSSProperties {
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => {
      const cs = getComputedStyle(el);
      const px = (v: string) => parseFloat(v) || 0;
      setBox({
        w: el.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight),
        h: el.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  const gap = Math.max(10, Math.min(box.w, box.h) * 0.018);
  let best = { cols: count, size: -1 };
  for (let cols = 2; cols <= count; cols++) {
    if (count % cols) continue;
    const rows = count / cols;
    if (cols > rows * 2 || rows > cols * 2) continue;
    const size = Math.min(MAX_CARD, (box.w - gap * (cols - 1)) / cols, (box.h - gap * (rows - 1)) / rows);
    if (size > best.size) best = { cols, size };
  }
  best.size = Math.max(0, best.size);
  return {
    gridTemplateColumns: `repeat(${best.cols}, ${Math.floor(best.size)}px)`,
    gap,
    '--card': `${Math.floor(best.size)}px`,
  } as CSSProperties;
}

/** Little grids of cards that grow with the level: 2x2, 3x3, 4x4. */
const LevelIcon = ({ size }: { size: number }) => {
  const step = 40 / size;
  const cells = [];
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++)
      cells.push(<rect key={`${r}-${c}`} x={4 + c * step} y={4 + r * step} width={step - 3} height={step - 3} rx={step / 5} />);
  return (
    <svg viewBox="0 0 48 48" width="44" height="44">
      <g fill="#7b5cff">{cells}</g>
    </svg>
  );
};

const CardBack = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
    <g fill="#fff" opacity="0.18">
      <circle cx="14" cy="16" r="5" /><circle cx="86" cy="16" r="5" /><circle cx="14" cy="84" r="5" /><circle cx="86" cy="84" r="5" />
      <circle cx="50" cy="12" r="3" /><circle cx="50" cy="88" r="3" /><circle cx="12" cy="50" r="3" /><circle cx="88" cy="50" r="3" />
    </g>
    <path d="M50 27l6.5 14.5l15.5 1.5l-11.5 10.5l3.5 15.5l-14-8l-14 8l3.5-15.5l-11.5-10.5l15.5-1.5z" fill="#ffd23f" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);
