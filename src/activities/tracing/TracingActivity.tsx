import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './tracing.css';
import { LETTERS, LETTER_SETS, type LetterSet } from './letters';
import { TracingBoard } from './TracingBoard';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon, PrevIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';

const CRAYONS = ['#ff4d8d', '#7b5cff', '#1fb6ff', '#22c55e', '#ff8a00'];

export function TracingActivity({ onHome }: { onHome: () => void }) {
  const paperRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLCanvasElement>(null);
  const inkRef = useRef<HTMLCanvasElement>(null);
  const boardRef = useRef<TracingBoard | null>(null);

  const [set, setSet] = useState<LetterSet>('abc');
  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0); // bumps on "start over" to reload the same letter
  const [color, setColor] = useState(CRAYONS[0]);
  const [won, setWon] = useState(false);
  const [nameDone, setNameDone] = useState<Set<number>>(new Set());

  const list = LETTER_SETS[set];
  const letter = list[idx];

  // The board calls back on every finished letter; keep the latest values in a ref.
  const latest = useRef({ set, idx, letter, nameDone });
  latest.current = { set, idx, letter, nameDone };

  useEffect(() => {
    const board = new TracingBoard(paperRef.current!, guideRef.current!, inkRef.current!, {
      onStrokeDone: () => Sound.pop(),
      onLetterDone: () => {
        const { set, idx, letter, nameDone } = latest.current;
        setWon(true);
        Sound.yay();
        if (set === 'name') {
          const next = new Set(nameDone).add(idx);
          setNameDone(next);
          if (next.size === LETTER_SETS.name.length) {
            celebrate(160);
            say('You wrote Codie!');
            return;
          }
        }
        celebrate();
        say(`${letter}! Great job!`);
      },
    });
    boardRef.current = board;
    return () => board.destroy();
  }, []);

  useEffect(() => {
    boardRef.current?.setLetter(LETTERS[letter]);
    setWon(false);
    say(letter);
  }, [letter, attempt]);

  useEffect(() => {
    if (boardRef.current) boardRef.current.color = color;
  }, [color]);

  const go = (i: number) => {
    const n = (i + list.length) % list.length;
    if (set === 'name' && n === 0 && nameDone.size === list.length) setNameDone(new Set());
    setIdx(n);
    setAttempt((a) => a + 1);
  };

  const switchSet = (s: LetterSet) => {
    Sound.tap();
    setSet(s);
    setNameDone(new Set());
    setIdx(0);
    setAttempt((a) => a + 1);
  };

  return (
    <section className="screen tracing-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="seg">
          <button className={set === 'abc' ? 'on' : ''} onClick={() => switchSet('abc')}>ABC</button>
          <button className={set === 'name' ? 'on' : ''} onClick={() => switchSet('name')}>Codie</button>
        </div>
        <div className="grow" />
        <div className="crayons">
          {CRAYONS.map((c) => (
            <button
              key={c}
              className={`crayon ${c === color ? 'on' : ''}`}
              style={{ '--c': c } as CSSProperties}
              aria-label="Crayon"
              onClick={() => {
                Sound.tap();
                setColor(c);
              }}
            />
          ))}
        </div>
        <RoundButton label="Start over" onPress={() => setAttempt((a) => a + 1)}><RestartIcon /></RoundButton>
      </div>
      <div className="stage">
        <RoundButton label="Back" big onPress={() => go(idx - 1)}><PrevIcon /></RoundButton>
        <div className="paper" ref={paperRef}>
          <canvas ref={guideRef} />
          <canvas ref={inkRef} />
        </div>
        <RoundButton label="Next" big pulse={won} onPress={() => go(idx + 1)}><NextIcon /></RoundButton>
      </div>
      {set === 'name' && (
        <div className="strip">
          {list.map((L, i) => (
            <span key={i} className={`${i === idx ? 'cur' : ''} ${nameDone.has(i) ? 'ok' : ''}`}>{L}</span>
          ))}
        </div>
      )}
    </section>
  );
}
