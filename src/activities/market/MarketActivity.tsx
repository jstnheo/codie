import { useEffect, useRef, useState } from 'react';
import './market.css';
import { FOODS, type Food } from '../../shared/foods';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { NUMBER_WORDS, say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';

// Market math: one trip to the market per round, in two steps.
//   1. Count: tap each item on a tray while the voice counts, then pick the numeral. Twice, one tray each.
//   2. Add: tap everything into the basket while the voice keeps counting, then pick the total.
//      The left tray's items bounce until they're all in, then the right tray's do, and each tapped
//      item flies into the basket.
// (There was a "which tray has more?" step between them; Justin found it confusing and took it out on 2026-12-18.)
// Groups start small and grow as she gets rounds right. Totals never pass ten.

/** How the voice says a group of each food. Only foods listed here are used. */
const PLURAL: Record<string, string> = {
  apple: 'apples',
  egg: 'eggs',
  pear: 'pears',
  donut: 'donuts',
  lemon: 'lemons',
  onion: 'onions',
  cake: 'cakes',
  pizza: 'pizzas',
  grape: 'grapes',
  fish: 'fish',
};
const COUNTABLE = FOODS.filter((f) => PLURAL[f.id]);
/** Biggest group and biggest total at each level. She moves up after ROUNDS_UP rounds in a row. */
const LEVELS = [
  { max: 4, sum: 6 },
  { max: 6, sum: 9 },
  { max: 9, sum: 10 },
];
const ROUNDS_UP = 3;
const PAUSE = 1000; // ms between the voice finishing a count and asking the next question
/** How long a tapped item takes to fly into the basket. */
const FLY_MS = 550;

type Phase = 'count-a' | 'pick-a' | 'count-b' | 'pick-b' | 'basket' | 'pick-sum' | 'done';
type Side = 'a' | 'b';
type Group = { food: Food; n: number };
type Round = { a: Group; b: Group; choices: Record<'a' | 'b' | 'sum', number[]> };
type Progress = { level: number; streak: number };

const rand = (n: number) => Math.floor(Math.random() * n);

/** Three number buttons: the right one and two near it, shuffled. */
function choices(correct: number, top: number): number[] {
  const pool = [];
  for (let v = 1; v <= top; v++) if (v !== correct) pool.push(v);
  pool.sort((x, y) => Math.abs(x - correct) - Math.abs(y - correct) || Math.random() - 0.5);
  const picks = [correct, ...pool.slice(0, 2)];
  return picks.sort(() => Math.random() - 0.5);
}

function makeRound(level: number): Round {
  const { max, sum } = LEVELS[Math.min(level, LEVELS.length - 1)];
  const i = rand(COUNTABLE.length);
  let j = rand(COUNTABLE.length - 1);
  if (j >= i) j++;
  let na = 1 + rand(max);
  let nb = 1 + rand(max);
  // Different sizes, so the two trays never look alike, and a total she can say.
  while (na === nb || na + nb > sum) {
    na = 1 + rand(max);
    nb = 1 + rand(max);
  }
  return {
    a: { food: COUNTABLE[i], n: na },
    b: { food: COUNTABLE[j], n: nb },
    choices: { a: choices(na, 10), b: choices(nb, 10), sum: choices(na + nb, 10) },
  };
}

export function MarketActivity({ onHome }: { onHome: () => void }) {
  const [progress, setProgress] = useState<Progress>(() => load('market', { level: 0, streak: 0 }));
  const [round, setRound] = useState<Round>(() => makeRound(progress.level));
  const [phase, setPhase] = useState<Phase>('count-a');
  // Items she has counted, in order (keys like "a3"), and items in the basket.
  const [counted, setCounted] = useState<string[]>([]);
  const [basket, setBasket] = useState<string[]>([]);
  // Items on their way to the basket (tapped, still flying), so the next tap counts past them.
  const [flying, setFlying] = useState<string[]>([]);
  const itemEls = useRef<Record<string, HTMLButtonElement | null>>({});
  const basketEl = useRef<HTMLDivElement>(null);
  // Which number button (or tray) to wiggle after a wrong tap.
  const [hint, setHint] = useState<{ what: string; key: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const later = (fn: () => void, ms = PAUSE) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(fn, ms);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const plural = (g: Group) => PLURAL[g.food.id];
  const total = round.a.n + round.b.n;

  // Each new round opens with counting the first tray.
  useEffect(() => {
    later(() => say(`Let's count! Tap each ${round.a.food.say}.`), 500);
  }, [round]);

  const newRound = () => {
    setRound(makeRound(progress.level));
    setPhase('count-a');
    setCounted([]);
    setBasket([]);
    setFlying([]);
    setHint(null);
  };

  const tapItem = (side: Side, i: number) => {
    const key = `${side}${i}`;
    if (phase === 'count-a' || phase === 'count-b') {
      const want: Side = phase === 'count-a' ? 'a' : 'b';
      const g = round[want];
      if (side !== want) {
        say(`Let's count the ${plural(g)} first.`);
        return;
      }
      const at = counted.indexOf(key);
      if (at >= 0) {
        // Tapping one she already counted just says its number again.
        say(NUMBER_WORDS[at]);
        return;
      }
      const k = counted.length + 1;
      setCounted([...counted, key]);
      Sound.pop();
      say(NUMBER_WORDS[k - 1]);
      if (k === g.n) {
        later(() => say(`How many ${plural(g)}? Find the number.`));
        setPhase(want === 'a' ? 'pick-a' : 'pick-b');
      }
      return;
    }
    if (phase === 'basket') {
      if (basket.includes(key) || flying.includes(key)) return;
      const k = basket.length + flying.length + 1;
      setFlying([...flying, key]);
      Sound.pop();
      say(NUMBER_WORDS[k - 1]);
      flyToBasket(key, () => {
        setFlying((f) => f.filter((x) => x !== key));
        setBasket((b) => [...b, key]);
      });
      if (k === total) {
        later(() => say('How many all together? Find the number.'), PAUSE + FLY_MS);
        setPhase('pick-sum');
      }
    }
  };

  const pickNumber = (v: number) => {
    const want = phase === 'pick-a' ? round.a.n : phase === 'pick-b' ? round.b.n : phase === 'pick-sum' ? total : null;
    if (want === null) return;
    if (v !== want) {
      // Wrong number: say the right one and wiggle its button. Never a buzzer.
      Sound.boop();
      say(`${NUMBER_WORDS[want - 1]}. Find the ${want}.`);
      setHint({ what: `n${want}`, key: Date.now() });
      return;
    }
    setHint(null);
    if (phase === 'pick-a') {
      Sound.pop();
      say(`${NUMBER_WORDS[want - 1]} ${plural(round.a)}!`);
      setCounted([]);
      setPhase('count-b');
      later(() => say(`Now tap each ${round.b.food.say}.`), 1600);
    } else if (phase === 'pick-b') {
      Sound.pop();
      say(`${NUMBER_WORDS[want - 1]} ${plural(round.b)}!`);
      setPhase('basket');
      later(() => say('Now put everything in the basket! Tap each one.'), 1600);
    } else {
      Sound.yay();
      celebrate(160);
      say(`${NUMBER_WORDS[round.a.n - 1]} plus ${NUMBER_WORDS[round.b.n - 1]} is ${NUMBER_WORDS[total - 1]}! You did it!`);
      setPhase('done');
      // Harder rounds after a few in a row.
      const streak = progress.streak + 1;
      const up = streak >= ROUNDS_UP && progress.level < LEVELS.length - 1;
      const next = { level: progress.level + (up ? 1 : 0), streak: up ? 0 : streak };
      setProgress(next);
      save('market', next);
    }
  };

  const picking = phase === 'pick-a' || phase === 'pick-b' || phase === 'pick-sum';
  const nums = phase === 'pick-a' ? round.choices.a : phase === 'pick-b' ? round.choices.b : phase === 'pick-sum' ? round.choices.sum : null;
  const showNumeral = (side: Side) =>
    side === 'a' ? !['count-a', 'pick-a'].includes(phase) : !['count-a', 'pick-a', 'count-b', 'pick-b'].includes(phase);

  const leftDone = Array.from({ length: round.a.n }, (_, i) => `a${i}`).every((k) => basket.includes(k) || flying.includes(k));

  /** Send a copy of the tapped item flying into the basket, then call done. */
  const flyToBasket = (key: string, done: () => void) => {
    const from = itemEls.current[key];
    const to = basketEl.current;
    const art = from?.querySelector('svg');
    if (!from || !to || !art || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const ghost = document.createElement('div');
    ghost.className = 'flyer';
    ghost.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    ghost.appendChild(art.cloneNode(true));
    document.body.appendChild(ghost);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height * 0.55 - (a.top + a.height / 2);
    const anim = ghost.animate(
      [
        { transform: 'translate(0, 0) scale(1)', offset: 0 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) scale(0.8)`, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.3)`, offset: 1 },
      ],
      { duration: FLY_MS, easing: 'ease-in-out', fill: 'forwards' },
    );
    anim.onfinish = anim.oncancel = () => {
      ghost.remove();
      done();
    };
  };

  const tray = (side: Side) => {
    const g = round[side];
    const active = phase === `count-${side}` || phase === 'basket';
    const counting = phase === `count-${side}` || phase === `pick-${side}`;
    // In the basket step the left tray's items bounce until they're all in, then the right tray's.
    const turn = phase === 'basket' && side === (leftDone ? 'b' : 'a');
    return (
      <div key={side} className={`tray ${active ? 'active' : ''}`}>
        <div className={`badge ${showNumeral(side) ? 'num' : ''}`}>{showNumeral(side) ? g.n : '?'}</div>
        <div className={`items n${g.n}`}>
          {Array.from({ length: g.n }, (_, i) => {
            const key = `${side}${i}`;
            const at = counting ? counted.indexOf(key) : -1;
            const gone = basket.includes(key) || flying.includes(key);
            return (
              <button
                key={i}
                ref={(el) => {
                  itemEls.current[key] = el;
                }}
                className={`item ${at >= 0 ? 'counted' : ''} ${gone ? 'gone' : ''} ${turn && !gone ? 'wiggle' : ''}`}
                style={turn ? { animationDelay: `${(i % 3) * 0.12}s` } : undefined}
                aria-label={g.food.say}
                {...press(() => tapItem(side, i))}
              >
                <svg viewBox="0 0 100 100">{g.food.art}</svg>
                {at >= 0 && <span className="count">{at + 1}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const inBasket = basket.map((key) => (key[0] === 'a' ? round.a : round.b).food);

  return (
    <section className="screen market-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
      </div>
      <div className="market-stage">
        {/* Next sits beside the trays, halfway down, like the arrows in hidden pictures. */}
        <div className="market-row">
          <div className="trays">
            {tray('a')}
            {tray('b')}
          </div>
          <RoundButton label="Next" big pulse={phase === 'done'} onPress={newRound}><NextIcon /></RoundButton>
        </div>
        <div className="market-bottom">
          <div className="ask">
            {(phase === 'pick-sum' || phase === 'done') && (
              <div className="eq">
                <span>{round.a.n}</span><i>+</i><span>{round.b.n}</span><i>=</i>
                <span className={phase === 'done' ? 'got' : 'q'}>{phase === 'done' ? total : '?'}</span>
              </div>
            )}
            {picking && nums && (
              <div className="nums">
                {nums.map((v) => (
                  <button
                    key={hint?.what === `n${v}` ? `h${hint.key}` : v}
                    className={`num-btn ${hint?.what === `n${v}` ? 'hint' : ''}`}
                    aria-label={String(v)}
                    {...press(() => pickNumber(v))}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div ref={basketEl} className={`basket ${phase === 'basket' || phase === 'pick-sum' || phase === 'done' ? 'on' : ''}`}>
            <svg viewBox="0 0 100 70" className="basket-art" aria-hidden="true">
              <path d="M30 26l20-22 20 22" fill="none" stroke="#2b2350" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 26h84l-9 40H17Z" fill="#e0a05a" stroke="#2b2350" strokeWidth="5" strokeLinejoin="round" />
              <path d="M26 36v22M38 36v24M50 36v24M62 36v24M74 36v22" stroke="#b87333" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="in-basket">
              {inBasket.map((f, i) => (
                <svg key={i} viewBox="0 0 100 100" className="mini">{f.art}</svg>
              ))}
            </div>
            {basket.length > 0 && <div className="badge num">{basket.length}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
