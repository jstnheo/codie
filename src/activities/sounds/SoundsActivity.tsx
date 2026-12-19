import { useEffect, useRef, useState } from 'react';
import './sounds.css';
import { FOODS } from '../../shared/foods';
import { ANIMALS } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { soundOf, soundsOf } from '../../shared/phonics';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';

// Sound it out: a picture, empty slots, and letter tiles. The voice asks for a sound ("which letter
// says juh?"), she taps the tile that makes it, and when the word is full the voice blends the sounds
// into the word. It's the shopping list's spelling, but by ear instead of by matching letter shapes.
// Only words that sound the way they're spelled, one letter at a time.

type Pic = { id: string; word: string; say: string; art: React.ReactNode };
const ART: Record<string, Pic> = {};
for (const f of FOODS) ART[f.word] = { id: f.id, word: f.word, say: f.say, art: f.art };
for (const a of ANIMALS) ART[a.word] = { id: a.id, word: a.word, say: a.name, art: a.art };
const isAnimal = (word: string) => ANIMALS.some((a) => a.word === word);

/** Words at each level, and how many extra letters that don't belong. She moves up after ROUNDS_UP rounds in a row. */
const LEVELS = [
  { words: ['JAM', 'EGG', 'PIG'], decoys: 0 },
  { words: ['JAM', 'EGG', 'PIG', 'MILK', 'FROG', 'CORN'], decoys: 1 },
  { words: ['MILK', 'FROG', 'CORN', 'DONUT', 'LEMON', 'PANDA'], decoys: 2 },
];
const ROUNDS_UP = 3;
const SETTLE_MS = 750; // the pause after the last letter, before the blend and the cheer
const ALPHABET = 'ABCDEFGHIJKLMNOPRSTUVWYZ';

type Round = { pic: Pic; tiles: string[] };
type Progress = { level: number; streak: number };

const rand = (n: number) => Math.floor(Math.random() * n);
const shuffle = <T,>(xs: T[]) => [...xs].sort(() => Math.random() - 0.5);

function makeRound(level: number, avoid?: string): Round {
  const { words, decoys } = LEVELS[Math.min(level, LEVELS.length - 1)];
  const pool = words.filter((w) => w !== avoid);
  const word = pool[rand(pool.length)];
  const extra: string[] = [];
  while (extra.length < decoys) {
    const ch = ALPHABET[rand(ALPHABET.length)];
    if (!word.includes(ch) && !extra.includes(ch)) extra.push(ch);
  }
  return { pic: ART[word], tiles: shuffle([...word.split(''), ...extra]) };
}

export function SoundsActivity({ onHome }: { onHome: () => void }) {
  const [progress, setProgress] = useState<Progress>(() => load('sounds', { level: 0, streak: 0 }));
  const [round, setRound] = useState<Round>(() => makeRound(progress.level));
  const [placed, setPlaced] = useState<number[]>([]); // tile indexes, in slot order
  const [hint, setHint] = useState<{ tile: number; key: number } | null>(null);
  const [finished, setFinished] = useState(false);
  const slipped = useRef(false); // a wrong tap this round means no streak credit
  const timer = useRef(0);

  const word = round.pic.word;
  const at = placed.length;

  const ask = (i: number) => {
    if (i === 0) say(`What is it? Which letter says ${soundOf(word[0])}?`);
    else say(`Which letter says ${soundOf(word[i])}?`);
  };

  useEffect(() => {
    timer.current = window.setTimeout(() => ask(0), 500);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);

  const next = () => {
    window.clearTimeout(timer.current);
    setRound(makeRound(progress.level, word));
    setPlaced([]);
    setHint(null);
    setFinished(false);
    slipped.current = false;
  };

  const tapTile = (i: number) => {
    if (finished || placed.includes(i)) return;
    const ch = round.tiles[i];
    window.clearTimeout(timer.current);
    if (ch !== word[at]) {
      slipped.current = true;
      Sound.boop();
      say(`That one says ${soundOf(ch)}. Find ${soundOf(word[at])}.`);
      const right = round.tiles.findIndex((t, k) => t === word[at] && !placed.includes(k));
      setHint({ tile: right, key: Date.now() });
      return;
    }
    Sound.pop();
    const now = [...placed, i];
    setPlaced(now);
    setHint(null);
    if (now.length < word.length) {
      say(soundOf(ch));
      timer.current = window.setTimeout(() => ask(now.length), 1100);
      return;
    }
    say(soundOf(ch));
    timer.current = window.setTimeout(() => {
      setFinished(true);
      Sound.yay();
      celebrate();
      say(`${soundsOf(word)}, ${round.pic.say}!`);
      const streak = slipped.current ? 0 : progress.streak + 1;
      const up = streak >= ROUNDS_UP && progress.level < LEVELS.length - 1;
      const p = { level: up ? progress.level + 1 : progress.level, streak: up ? 0 : streak };
      setProgress(p);
      save('sounds', p);
    }, SETTLE_MS);
  };

  const sayPic = () => {
    Sound.tap();
    say(finished ? `${soundsOf(word)}, ${round.pic.say}!` : round.pic.say);
  };

  return (
    <section className="screen sounds-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
      </div>
      <div className="stage sounds-stage" style={{ ['--n' as string]: round.tiles.length }}>
        <button className={`sounds-pic ${isAnimal(word) ? 'animal' : ''} ${finished ? 'hop' : ''}`} aria-label={round.pic.say} {...press(sayPic)}>
          <svg viewBox={isAnimal(word) ? '0 0 200 200' : '0 0 100 100'}>{round.pic.art}</svg>
        </button>
        <div className="sounds-slots">
          {word.split('').map((ch, i) => (
            <button
              key={i}
              className={`sounds-slot ${i < at ? 'full' : i === at ? 'next' : ''}`}
              aria-label={i < at ? ch : 'empty'}
              {...press(() => {
                if (i < at) say(soundOf(ch));
              })}
            >
              {i < at ? ch : ''}
            </button>
          ))}
        </div>
        <div className="sounds-tiles">
          {round.tiles.map((ch, i) => (
            <button
              key={hint?.tile === i ? `h${hint.key}` : i}
              className={`sounds-tile ${placed.includes(i) ? 'used' : ''} ${hint?.tile === i ? 'hint' : ''}`}
              aria-label={ch}
              {...press(() => tapTile(i))}
            >
              {ch}
            </button>
          ))}
        </div>
        <div className="sounds-next">
          <RoundButton label="Next word" big pulse={finished} onPress={next}><NextIcon /></RoundButton>
        </div>
      </div>
    </section>
  );
}
