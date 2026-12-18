import { useEffect, useRef } from 'react';
import { LETTERS } from './letters';
import { TracingBoard } from './TracingBoard';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { LetterHelp } from '../../shared/settings';

type Props = {
  letter: string;
  color: string;
  /** Change this number to wipe the slot and start the same letter again. */
  attempt: number;
  /** A locked slot ignores touches (it's waiting its turn). */
  locked?: boolean;
  /** Less white space around the letter, for narrow papers. */
  tight?: boolean;
  className?: string;
  onDone: () => void;
};

/** One sheet of paper with a letter to trace. The ABC screen shows one; 3-in-a-row shows three. */
export function TraceSlot({ letter, color, attempt, locked = false, tight = false, className = '', onDone }: Props) {
  const paperRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLCanvasElement>(null);
  const helpRef = useRef<HTMLCanvasElement>(null);
  const inkRef = useRef<HTMLCanvasElement>(null);
  const boardRef = useRef<TracingBoard | null>(null);

  // The board is created once, so keep the latest callback in a ref.
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const board = new TracingBoard(paperRef.current!, guideRef.current!, inkRef.current!, {
      onStrokeDone: () => Sound.pop(),
      onLetterDone: () => doneRef.current(),
      onNudge: () => say('Keep going, all the way to the star!'),
    }, helpRef.current);
    board.help = LetterHelp.on;
    board.margin = tight ? 6 : 18;
    boardRef.current = board;
    return () => board.destroy();
  }, []);

  useEffect(() => {
    boardRef.current?.setLetter(LETTERS[letter]);
  }, [letter, attempt]);

  useEffect(() => {
    if (boardRef.current) boardRef.current.color = color;
  }, [color]);

  useEffect(() => {
    if (boardRef.current) boardRef.current.locked = locked;
  }, [locked]);

  return (
    <div className={`paper ${className}`} ref={paperRef}>
      <canvas ref={guideRef} />
      <canvas ref={helpRef} className="help-layer" />
      <canvas ref={inkRef} />
    </div>
  );
}
