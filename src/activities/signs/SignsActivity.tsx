import { useEffect, useRef, useState } from 'react';
import './signs.css';
import { FOODS } from '../../shared/foods';
import { ANIMALS } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';

// Read the sign: a picture and three signs with words on them. She taps the sign that says the
// picture's name. It's the start of reading whole words by their look: first letter, length, shape.
// Level 1: the other words look very different. Level 2: they share the first letter.
// Level 3 turns around: one big word, three pictures, tap the right picture.

type Thing = { id: string; word: string; say: string; animal: boolean; art: React.ReactNode };
const THINGS: Thing[] = [
  ...FOODS.map((f) => ({ id: f.id, word: f.word, say: f.say, animal: false, art: f.art })),
  ...ANIMALS.map((a) => ({ id: a.id, word: a.word, say: a.name, animal: true, art: a.art })),
];

const ROUNDS_UP = 4; // clean rounds in a row before the next level
const CHEER_EVERY = 5; // a confetti cheer after this many right answers
const LEVELS = 3;

type Round = { target: Thing; options: Thing[] };
type Progress = { level: number; streak: number; right: number };

const rand = (n: number) => Math.floor(Math.random() * n);
const shuffle = <T,>(xs: T[]) => [...xs].sort(() => Math.random() - 0.5);

/** Two other words that are easy (level 0) or hard (level 1+) to tell apart from the target. */
function makeRound(level: number, avoid?: string): Round {
  const pool = THINGS.filter((t) => t.id !== avoid);
  const target = pool[rand(pool.length)];
  const others = pool.filter((t) => t.id !== target.id);
  const differs = (t: Thing) => t.word[0] !== target.word[0] && Math.abs(t.word.length - target.word.length) >= 1;
  const alike = (t: Thing) => t.word[0] === target.word[0] || t.word.length === target.word.length;
  const want = level === 0 ? others.filter(differs) : others.filter(alike);
  // Prefer same first letter at the higher levels, then same length, then anything.
  const ranked = level === 0 ? shuffle(want) : shuffle(want).sort((a, b) => Number(b.word[0] === target.word[0]) - Number(a.word[0] === target.word[0]));
  const picks = [...ranked, ...shuffle(others.filter((t) => !want.includes(t)))].slice(0, 2);
  return { target, options: shuffle([target, ...picks]) };
}

export function SignsActivity({ onHome }: { onHome: () => void }) {
  const [progress, setProgress] = useState<Progress>(() => load('signs', { level: 0, streak: 0, right: 0 }));
  const [round, setRound] = useState<Round>(() => makeRound(progress.level));
  const [picked, setPicked] = useState<string | null>(null); // the right one, once tapped
  const [hint, setHint] = useState<{ id: string; key: number } | null>(null);
  const slipped = useRef(false);
  const timer = useRef(0);
  const flip = progress.level >= 2; // word on top, pictures below

  const prompt = () => {
    if (flip) say(`This says ${round.target.say}. Find the ${round.target.say}.`);
    else say(`${round.target.animal ? 'Here is' : 'This is'} ${round.target.animal ? '' : 'a '}${round.target.say}. Which sign says ${round.target.say}?`);
  };

  useEffect(() => {
    timer.current = window.setTimeout(prompt, 400);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);

  const choose = (t: Thing) => {
    if (picked) return;
    window.clearTimeout(timer.current);
    if (t.id !== round.target.id) {
      slipped.current = true;
      Sound.boop();
      say(flip ? `That's ${t.say}. Find the ${round.target.say}.` : `That says ${t.say}. Which one says ${round.target.say}?`);
      setHint({ id: round.target.id, key: Date.now() });
      return;
    }
    Sound.pop();
    setPicked(t.id);
    setHint(null);
    const streak = slipped.current ? 0 : progress.streak + 1;
    const right = progress.right + 1;
    const up = streak >= ROUNDS_UP && progress.level < LEVELS - 1;
    const p = { level: up ? progress.level + 1 : progress.level, streak: up ? 0 : streak, right };
    setProgress(p);
    save('signs', p);
    const cheer = right % CHEER_EVERY === 0;
    say(`Yes! ${t.say}!`);
    if (cheer) {
      window.setTimeout(() => {
        Sound.yay();
        celebrate();
      }, 600);
    }
    timer.current = window.setTimeout(() => {
      setRound(makeRound(p.level, t.id));
      setPicked(null);
      slipped.current = false;
    }, cheer ? 2600 : 1600);
  };

  const Picture = ({ t, big }: { t: Thing; big?: boolean }) => (
    <svg className={`signs-art ${big ? 'big' : ''}`} viewBox={t.animal ? '0 0 200 200' : '0 0 100 100'}>{t.art}</svg>
  );

  return (
    <section className="screen signs-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <div className="signs-stars" aria-label={`${progress.right % CHEER_EVERY} right`}>
          {Array.from({ length: CHEER_EVERY }, (_, i) => (
            <span key={i} className={i < progress.right % CHEER_EVERY ? 'lit' : ''} />
          ))}
        </div>
      </div>
      <div className="stage signs-stage">
        {flip ? (
          <button className="signs-card word" aria-label={round.target.say} {...press(prompt)}>
            <span className="signs-word" style={{ ['--n' as string]: round.target.word.length }}>{round.target.word}</span>
          </button>
        ) : (
          <button className="signs-card" aria-label={round.target.say} {...press(prompt)}>
            <Picture t={round.target} big />
          </button>
        )}
        <div className="signs-row">
          {round.options.map((t) => (
            <button
              key={hint?.id === t.id ? `h${hint.key}` : t.id}
              className={`sign ${picked === t.id ? 'yes' : ''} ${hint?.id === t.id ? 'hint' : ''} ${picked && picked !== t.id ? 'dim' : ''}`}
              aria-label={t.word}
              style={{ ['--n' as string]: t.word.length }}
              {...press(() => choose(t))}
            >
              <span className="sign-face">{flip ? <Picture t={t} /> : t.word}</span>
              <span className="sign-post" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
