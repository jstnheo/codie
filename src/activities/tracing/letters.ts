import { LETTERS } from '../../shared/tracing/letters';

/** The letters in ABC mode, in order. */
export const LETTER_SETS = {
  abc: Object.keys(LETTERS),
};
export type LetterSet = keyof typeof LETTER_SETS;

/**
 * The words in word mode, traced left to right. The first is her name, so the mode's button says Codie.
 * `say` is how the voice reads the word out loud.
 */
export const WORDS: { letters: string[]; say: string }[] = [
  { letters: ['C', 'O', 'D', 'I', 'E'], say: 'Codie' },
  { letters: ['M', 'O', 'M'], say: 'Mom' },
  { letters: ['D', 'A', 'D'], say: 'Dad' },
  { letters: ['S', 'U', 'N', 'N', 'Y'], say: 'Sunny' },
];

/** In 3-in-a-row mode, how many times she traces the picked letter, left to right. */
export const ROW_LENGTH = 3;
