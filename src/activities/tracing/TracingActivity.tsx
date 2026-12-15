import { useEffect, useState, type CSSProperties } from 'react';
import './tracing.css';
import { LETTER_SETS, ROW_LENGTH } from './letters';
import { TraceSlot } from './TraceSlot';
import { RoundButton } from '../../shared/RoundButton';
import { GridIcon, HomeIcon, NextIcon, PrevIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { NUMBER_WORDS, say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';

const CRAYONS = ['#ff4d8d', '#7b5cff', '#1fb6ff', '#22c55e', '#ff8a00'];
const ABC = LETTER_SETS.abc;

/** abc and name step through a list one letter at a time. row: pick a letter, trace it three times. */
type Mode = 'abc' | 'name' | 'row';

export function TracingActivity({ onHome }: { onHome: () => void }) {
  const [mode, setMode] = useState<Mode>('abc');
  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0); // bumps on "start over" to reload the same letter
  const [color, setColor] = useState(CRAYONS[0]);
  const [won, setWon] = useState(false);
  const [nameDone, setNameDone] = useState<Set<number>>(new Set());
  // 3-in-a-row: the letter a grown-up picked (null shows the picker) and how many slots are traced.
  const [rowLetter, setRowLetter] = useState<string | null>(null);
  const [filled, setFilled] = useState(0);

  const list = mode === 'name' ? LETTER_SETS.name : ABC;
  const letter = list[idx];

  // Say each new letter in the one-at-a-time modes.
  useEffect(() => {
    if (mode === 'row') return;
    setWon(false);
    say(letter);
  }, [mode, letter, attempt]);

  const restart = () => {
    setAttempt((a) => a + 1);
    setFilled(0);
    if (mode === 'row' && rowLetter) say(rowLetter);
  };

  const go = (i: number) => {
    const n = (i + list.length) % list.length;
    if (mode === 'name' && n === 0 && nameDone.size === list.length) setNameDone(new Set());
    setIdx(n);
    setAttempt((a) => a + 1);
  };

  const switchMode = (m: Mode) => {
    Sound.tap();
    setMode(m);
    setNameDone(new Set());
    setIdx(0);
    setRowLetter(null);
    setFilled(0);
    setAttempt((a) => a + 1);
  };

  const pickRowLetter = (L: string) => {
    Sound.tap();
    setRowLetter(L);
    setFilled(0);
    setAttempt((a) => a + 1);
    say(`${L}! Let's write it three times.`);
  };

  const stepRowLetter = (by: number) => {
    const i = ABC.indexOf(rowLetter ?? 'A');
    pickRowLetter(ABC[(i + by + ABC.length) % ABC.length]);
  };

  const onSingleDone = () => {
    setWon(true);
    Sound.yay();
    if (mode === 'name') {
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
  };

  const onRowSlotDone = () => {
    const n = filled + 1;
    setFilled(n);
    if (n < ROW_LENGTH) {
      // Count along: "One!", "Two!", then the next slot lights up.
      Sound.pop();
      say(`${NUMBER_WORDS[n - 1]}!`);
      return;
    }
    Sound.yay();
    celebrate(140);
    say(`${NUMBER_WORDS[n - 1]}! You wrote ${rowLetter} ${ROW_LENGTH} times!`);
  };

  const picking = mode === 'row' && rowLetter === null;

  return (
    <section className="screen tracing-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="seg">
          <button className={mode === 'abc' ? 'on' : ''} onClick={() => switchMode('abc')}>ABC</button>
          <button className={mode === 'row' ? 'on' : ''} aria-label="Three in a row" onClick={() => switchMode('row')}>
            {(rowLetter ?? 'A').repeat(ROW_LENGTH)}
          </button>
          <button className={mode === 'name' ? 'on' : ''} onClick={() => switchMode('name')}>Codie</button>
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
        {mode === 'row' && !picking && (
          <RoundButton label="Pick a letter" onPress={() => setRowLetter(null)}><GridIcon /></RoundButton>
        )}
        {!picking && <RoundButton label="Start over" onPress={restart}><RestartIcon /></RoundButton>}
      </div>

      {mode !== 'row' && (
        <div className="stage">
          <RoundButton label="Back" big onPress={() => go(idx - 1)}><PrevIcon /></RoundButton>
          <TraceSlot letter={letter} color={color} attempt={attempt} onDone={onSingleDone} />
          <RoundButton label="Next" big pulse={won} onPress={() => go(idx + 1)}><NextIcon /></RoundButton>
        </div>
      )}

      {picking && (
        <div className="stage">
          <div className="picker">
            {ABC.map((L) => (
              <button key={L} aria-label={`Letter ${L}`} onClick={() => pickRowLetter(L)}>{L}</button>
            ))}
          </div>
        </div>
      )}

      {mode === 'row' && rowLetter && (
        <div className="stage row-stage">
          <RoundButton label="Back" big onPress={() => stepRowLetter(-1)}><PrevIcon /></RoundButton>
          <div className="row-slots">
            {Array.from({ length: ROW_LENGTH }, (_, i) => (
              <TraceSlot
                key={i}
                letter={rowLetter}
                color={color}
                attempt={attempt}
                locked={i !== filled}
                className={i < filled ? 'done' : i === filled ? 'now' : 'wait'}
                onDone={onRowSlotDone}
              />
            ))}
          </div>
          <RoundButton label="Next" big pulse={filled === ROW_LENGTH} onPress={() => stepRowLetter(1)}><NextIcon /></RoundButton>
        </div>
      )}

      {mode === 'name' && (
        <div className="strip">
          {list.map((L, i) => (
            <span key={i} className={`${i === idx ? 'cur' : ''} ${nameDone.has(i) ? 'ok' : ''}`}>{L}</span>
          ))}
        </div>
      )}
    </section>
  );
}

