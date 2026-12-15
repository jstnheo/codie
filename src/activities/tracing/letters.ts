// Each letter lives in a 100 x 140 box (top y=10, baseline y=130).
// Each stroke is an SVG path, listed in the order kids are usually taught.
export const LETTERS: Record<string, string[]> = {
  A: ['M50 10L12 130', 'M50 10L88 130', 'M26 88H74'],
  B: ['M18 10V130', 'M18 10H55C90 10 90 68 55 68H18', 'M18 68H60C98 68 98 130 60 130H18'],
  C: ['M84 32C72 6 16 6 14 70C16 134 72 134 84 108'],
  D: ['M18 10V130', 'M18 10H45C100 10 100 130 45 130H18'],
  E: ['M18 10V130', 'M18 10H82', 'M18 70H72', 'M18 130H82'],
  F: ['M18 10V130', 'M18 10H82', 'M18 70H72'],
  G: ['M84 32C72 6 16 6 14 70C16 134 78 136 86 100V76H56'],
  H: ['M18 10V130', 'M82 10V130', 'M18 70H82'],
  I: ['M50 10V130', 'M25 10H75', 'M25 130H75'],
  J: ['M70 10V100C70 140 18 140 16 104'],
  K: ['M20 10V130', 'M80 10L20 78', 'M40 58L82 130'],
  L: ['M20 10V130H80'],
  M: ['M12 10V130', 'M12 10L50 90L88 10V130'],
  N: ['M16 10V130', 'M16 10L84 130V10'],
  O: ['M50 10A40 60 0 1 0 50 130A40 60 0 1 0 50 10'],
  P: ['M18 10V130', 'M18 10H55C95 10 95 74 55 74H18'],
  Q: ['M50 10A40 60 0 1 0 50 130A40 60 0 1 0 50 10', 'M58 100L88 136'],
  R: ['M18 10V130', 'M18 10H55C95 10 95 74 55 74H18', 'M50 74L84 130'],
  S: ['M82 28C70 4 18 6 18 38C18 70 82 64 82 100C82 136 22 138 14 110'],
  T: ['M10 10H90', 'M50 10V130'],
  U: ['M16 10V90C16 140 84 140 84 90V10'],
  V: ['M10 10L50 130L90 10'],
  W: ['M6 10L28 130L50 50L72 130L94 10'],
  X: ['M14 10L86 130', 'M86 10L14 130'],
  Y: ['M12 10L50 70', 'M88 10L50 70', 'M50 70V130'],
  Z: ['M14 10H86L14 130H86'],
};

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
