import { useEffect, useRef, useState } from 'react';
import './picnic.css';
import { FOODS, type Food } from '../../shared/foods';
import { ANIMALS, type Animal } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { soundOf } from '../../shared/phonics';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';

// Letter picnic: an animal holds up a letter and the voice says its sound ("Tiger wants something
// that starts with mmm"). Foods float by; she taps the one that starts with that sound and it lands
// in the basket. Three foods make a picnic. It uses the sounds she knows to reach for the words she doesn't.

/** Foods whose first letter makes its plain sound (so no CHEESE, which starts with "ch"). */
const PICNIC_FOODS = FOODS.filter((f) => f.id !== 'cheese');
const LETTERS = [...new Set(PICNIC_FOODS.map((f) => f.word[0]))];
/** Letters whose sounds are easy to mix up, for the harder level. */
const SIMILAR: Record<string, string[]> = {
  A: ['E', 'O'], E: ['A', 'O'], O: ['A', 'E'],
  B: ['P', 'D'], P: ['B', 'D'], D: ['B', 'P', 'G'],
  C: ['G'], G: ['C', 'D', 'J'], J: ['G'],
  F: ['P'], M: ['L'], L: ['M'],
};
/** Foods per picnic, options per round, and whether the words show. She moves up after PICNICS_UP clean picnics. */
const LEVELS = [
  { options: 3, similar: false, words: false },
  { options: 4, similar: true, words: false },
  { options: 5, similar: true, words: true },
];
const PICNICS_UP = 2;
const PER_PICNIC = 3;

type Round = { letter: string; options: Food[] };
type Progress = { level: number; streak: number };

const rand = (n: number) => Math.floor(Math.random() * n);
const shuffle = <T,>(xs: T[]) => [...xs].sort(() => Math.random() - 0.5);

function makeRound(level: number, used: Food[]): Round {
  const { options, similar } = LEVELS[Math.min(level, LEVELS.length - 1)];
  const fresh = PICNIC_FOODS.filter((f) => !used.includes(f));
  const letters = shuffle(LETTERS.filter((l) => fresh.some((f) => f.word[0] === l)));
  const letter = letters[0];
  const right = shuffle(fresh.filter((f) => f.word[0] === letter))[0];
  const others = fresh.filter((f) => f.word[0] !== letter);
  const near = similar ? others.filter((f) => SIMILAR[letter]?.includes(f.word[0])) : [];
  const far = others.filter((f) => !near.includes(f));
  // One food per other letter, so the right answer is the only one that starts with the sound.
  const seen = new Set<string>();
  const picks: Food[] = [];
  for (const f of [...shuffle(near), ...shuffle(far)]) {
    if (picks.length >= options - 1) break;
    if (seen.has(f.word[0])) continue;
    seen.add(f.word[0]);
    picks.push(f);
  }
  return { letter, options: shuffle([right, ...picks]) };
}

export function PicnicActivity({ onHome }: { onHome: () => void }) {
  const [progress, setProgress] = useState<Progress>(() => load('picnic', { level: 0, streak: 0 }));
  const [host, setHost] = useState<Animal>(() => ANIMALS[rand(ANIMALS.length)]);
  const [basket, setBasket] = useState<Food[]>([]);
  const [round, setRound] = useState<Round>(() => makeRound(progress.level, []));
  const [flying, setFlying] = useState<string | null>(null);
  const [hint, setHint] = useState<{ id: string; key: number } | null>(null);
  const [done, setDone] = useState(false);
  const slipped = useRef(false);
  const timer = useRef(0);
  const showWords = LEVELS[Math.min(progress.level, LEVELS.length - 1)].words;

  const ask = () => say(`${host.name} wants something that starts with ${soundOf(round.letter)}. Find the ${soundOf(round.letter)} food!`);

  useEffect(() => {
    if (done) return;
    timer.current = window.setTimeout(ask, basket.length === 0 ? 600 : 300);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);

  const pick = (f: Food) => {
    if (flying || done) return;
    window.clearTimeout(timer.current);
    if (f.word[0] !== round.letter) {
      slipped.current = true;
      Sound.boop();
      say(`${f.say} starts with ${soundOf(f.word[0])}. Find ${soundOf(round.letter)}.`);
      const right = round.options.find((o) => o.word[0] === round.letter)!;
      setHint({ id: right.id, key: Date.now() });
      return;
    }
    Sound.pop();
    setHint(null);
    setFlying(f.id);
    say(`${soundOf(f.word[0])}, ${f.say}!`);
    timer.current = window.setTimeout(() => {
      const now = [...basket, f];
      setBasket(now);
      setFlying(null);
      if (now.length < PER_PICNIC) {
        setRound(makeRound(progress.level, now));
        return;
      }
      setDone(true);
      Sound.yay();
      celebrate();
      say(`${host.name} has a picnic! ${now.map((x) => x.say).join(', ')}. Yum!`);
      const streak = slipped.current ? 0 : progress.streak + 1;
      const up = streak >= PICNICS_UP && progress.level < LEVELS.length - 1;
      const p = { level: up ? progress.level + 1 : progress.level, streak: up ? 0 : streak };
      setProgress(p);
      save('picnic', p);
    }, 700);
  };

  const next = () => {
    window.clearTimeout(timer.current);
    const others = ANIMALS.filter((a) => a.id !== host.id);
    setHost(others[rand(others.length)]);
    setBasket([]);
    setDone(false);
    slipped.current = false;
    setRound(makeRound(progress.level, []));
  };

  return (
    <section className="screen picnic-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
      </div>
      <div className="stage picnic-stage">
        <div className="picnic-side">
          <div className={`picnic-host ${done ? 'happy' : ''}`}>
            <svg className="picnic-animal" viewBox="0 0 200 200" style={{ background: host.bg }}>{host.art}</svg>
            <button className="picnic-letter" aria-label={`The letter ${round.letter}`} {...press(() => { Sound.tap(); ask(); })}>
              {done ? '★' : round.letter}
            </button>
          </div>
          <div className="picnic-basket" aria-label={`${basket.length} of ${PER_PICNIC} in the basket`}>
            <svg className="picnic-basket-art" viewBox="0 0 120 70" aria-hidden="true">
              <path d="M10 22h100l-10 44H20Z" fill="#e0a458" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
              <path d="M22 22v44M40 22v44M60 22v44M80 22v44M98 22v44" stroke="#2b2350" strokeWidth="3" opacity="0.4" />
              <path d="M30 22q30-30 60 0" fill="none" stroke="#2b2350" strokeWidth="4" strokeLinecap="round" />
            </svg>
            <div className="picnic-in">
              {Array.from({ length: PER_PICNIC }, (_, i) => (
                <span key={i} className={`picnic-spot ${basket[i] ? 'full' : ''}`}>
                  {basket[i] && <svg viewBox="0 0 100 100">{basket[i].art}</svg>}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className={`picnic-foods n${round.options.length} ${done ? 'off' : ''}`}>
          {round.options.map((f) => (
            <button
              key={hint?.id === f.id ? `h${hint.key}` : f.id}
              className={`picnic-food ${flying === f.id ? 'fly' : ''} ${hint?.id === f.id ? 'hint' : ''}`}
              aria-label={f.say}
              {...press(() => pick(f))}
            >
              <svg viewBox="0 0 100 100">{f.art}</svg>
              {showWords && <b>{f.word}</b>}
            </button>
          ))}
        </div>
        <div className="picnic-next">
          <RoundButton label="Next picnic" big pulse={done} onPress={next}><NextIcon /></RoundButton>
        </div>
      </div>
    </section>
  );
}
