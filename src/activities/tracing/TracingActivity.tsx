import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './tracing.css';
import { LETTER_SETS, ROW_LENGTH, WORDS } from './letters';
import { TraceSlot } from '../../shared/tracing/TraceSlot';
import { RoundButton } from '../../shared/RoundButton';
import { GridIcon, HomeIcon, NextIcon, PrevIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { NUMBER_WORDS, say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { tap } from '../../shared/tap';

const CRAYONS = ['#ff4d8d', '#7b5cff', '#1fb6ff', '#22c55e', '#ff8a00'];
// After the last letter of a word, the finished word sits for a moment before the cheer.
// Celebrating the instant she lifts her finger felt jarring.
const SETTLE_MS = 750;
const ABC = LETTER_SETS.abc;

/**
 * abc steps through the alphabet one letter at a time.
 * row: pick a letter, trace it three times. name: trace a word (CODIE, MOM, DAD, SUNNY, FLUFFY...) in one row, left to right.
 * row and name both lay their letters out side by side and unlock them one at a time.
 */
type Mode = 'abc' | 'name' | 'row';

export function TracingActivity({ onHome }: { onHome: () => void }) {
  const [mode, setMode] = useState<Mode>('abc');
  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0); // bumps on "start over" to reload the same letter
  const [color, setColor] = useState(CRAYONS[0]);
  const [won, setWon] = useState(false);
  // 3-in-a-row: the letter a grown-up picked (null shows the picker).
  const [rowLetter, setRowLetter] = useState<string | null>(null);
  // In the row modes, how many slots are traced so far.
  const [filled, setFilled] = useState(0);

  const letter = ABC[idx];
  const settle = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(settle.current), []);
  // Word mode: which word, from WORDS.
  const [wordIdx, setWordIdx] = useState(0);
  const word = WORDS[wordIdx];

  // Say each new letter in ABC mode.
  useEffect(() => {
    if (mode !== 'abc') return;
    setWon(false);
    say(letter);
  }, [mode, letter, attempt]);

  // Word mode: say the word we're writing and its first letter.
  useEffect(() => {
    if (mode === 'name') say(`Let's write ${word.say}! ${word.letters[0]}.`);
  }, [mode, word, attempt]);

  const restart = () => {
    window.clearTimeout(settle.current);
    setAttempt((a) => a + 1);
    setFilled(0);
    if (mode === 'row' && rowLetter) say(rowLetter);
  };

  const go = (i: number) => {
    setIdx((i + ABC.length) % ABC.length);
    setAttempt((a) => a + 1);
  };

  const switchMode = (m: Mode) => {
    Sound.tap();
    setMode(m);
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

  const stepWord = (by: number) => {
    Sound.tap();
    setWordIdx((i) => (i + by + WORDS.length) % WORDS.length);
    setFilled(0);
    setAttempt((a) => a + 1);
  };

  const stepRowLetter = (by: number) => {
    const i = ABC.indexOf(rowLetter ?? 'A');
    pickRowLetter(ABC[(i + by + ABC.length) % ABC.length]);
  };

  const onSingleDone = () => {
    setWon(true);
    Sound.yay();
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
    settle.current = window.setTimeout(() => {
      Sound.yay();
      celebrate(140);
      say(`${NUMBER_WORDS[n - 1]}! You wrote ${rowLetter} ${ROW_LENGTH} times!`);
    }, SETTLE_MS);
  };

  const onNameSlotDone = () => {
    const n = filled + 1;
    setFilled(n);
    if (n < word.letters.length) {
      // The next letter lights up, and the voice names it.
      Sound.pop();
      say(word.letters[n]);
      return;
    }
    settle.current = window.setTimeout(() => {
      Sound.yay();
      celebrate(160);
      say(`${word.letters.join(', ')}. You wrote ${word.say}!`);
    }, SETTLE_MS);
  };

  const picking = mode === 'row' && rowLetter === null;
  const rowLetters = mode === 'name' ? word.letters : mode === 'row' && rowLetter ? Array<string>(ROW_LENGTH).fill(rowLetter) : null;

  // The letters side by side; only the green-ringed one takes touches.
  const slots = rowLetters && (
    <div className={`row-slots ${rowLetters.length > 5 ? 'long' : ''}`} style={{ '--k': Math.ceil(rowLetters.length / 2) } as CSSProperties}>
      {rowLetters.map((L, i) => (
        <TraceSlot
          key={i}
          letter={L}
          color={color}
          attempt={attempt}
          locked={i !== filled}
          tight={mode === 'name'}
          className={i < filled ? 'done' : i === filled ? 'now' : 'wait'}
          onDone={mode === 'name' ? onNameSlotDone : onRowSlotDone}
        />
      ))}
    </div>
  );

  return (
    <section className="screen tracing-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="seg">
          <button className={mode === 'abc' ? 'on' : ''} {...tap(() => switchMode('abc'))}>ABC</button>
          <button className={mode === 'row' ? 'on' : ''} aria-label="Three in a row" {...tap(() => switchMode('row'))}>
            {(rowLetter ?? 'A').repeat(ROW_LENGTH)}
          </button>
          <button className={mode === 'name' ? 'on' : ''} {...tap(() => switchMode('name'))}>Codie</button>
        </div>
        <div className="grow" />
        <div className="crayons">
          {CRAYONS.map((c) => (
            <button
              key={c}
              className={`crayon ${c === color ? 'on' : ''}`}
              style={{ '--c': c } as CSSProperties}
              aria-label="Crayon"
              {...tap(() => {
                Sound.tap();
                setColor(c);
              })}
            />
          ))}
        </div>
        {mode === 'row' && !picking && (
          <RoundButton label="Pick a letter" onPress={() => setRowLetter(null)}><GridIcon /></RoundButton>
        )}
        {!picking && <RoundButton label="Start over" onPress={restart}><RestartIcon /></RoundButton>}
      </div>

      {mode === 'abc' && (
        <div className="stage">
          <RoundButton label="Back" big onPress={() => go(idx - 1)}><PrevIcon /></RoundButton>
          <TraceSlot letter={letter} color={color} attempt={attempt} onDone={onSingleDone} />
          <RoundButton label="Next" big pulse={won} onPress={() => go(idx + 1)}><NextIcon /></RoundButton>
        </div>
      )}

      {picking && (
        <div className="stage">
          <div className="picker">
            <div className="picker-keys">
              {ABC.map((L) => (
                <button key={L} aria-label={`Letter ${L}`} {...tap(() => pickRowLetter(L))}>{L}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'row' && rowLetter && (
        <div className="stage row-stage">
          <RoundButton label="Back" big onPress={() => stepRowLetter(-1)}><PrevIcon /></RoundButton>
          {slots}
          <RoundButton label="Next" big pulse={filled === ROW_LENGTH} onPress={() => stepRowLetter(1)}><NextIcon /></RoundButton>
        </div>
      )}

      {/* Word mode: the arrows step through the words, and Next pulses once the word is done. */}
      {mode === 'name' && (
        <div className="stage row-stage word-stage">
          <RoundButton label="Back" big onPress={() => stepWord(-1)}><PrevIcon /></RoundButton>
          {slots}
          <RoundButton label="Next" big pulse={filled === word.letters.length} onPress={() => stepWord(1)}><NextIcon /></RoundButton>
        </div>
      )}
    </section>
  );
}

