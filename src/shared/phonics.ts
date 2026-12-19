// How the voice says the sound of each letter (not its name): "mmm", not "em".
// Codie knows these sounds, so the word games ask for them. The device voice reads these
// spellings, so they're tuned by ear: change a string here if a sound comes out wrong on the iPad.
const SOUNDS: Record<string, string> = {
  A: 'ah',
  B: 'buh',
  C: 'kuh',
  D: 'duh',
  E: 'eh',
  F: 'fff',
  G: 'guh',
  H: 'huh',
  I: 'ih',
  J: 'juh',
  K: 'kuh',
  L: 'luh',
  M: 'mmm',
  N: 'nuh',
  O: 'o',
  P: 'puh',
  Q: 'kwuh',
  R: 'ruh',
  S: 'sss',
  T: 'tuh',
  U: 'uh',
  V: 'vuh',
  W: 'wuh',
  X: 'ks',
  Y: 'yuh',
  Z: 'zzz',
};

/** The spoken sound of one capital letter. */
export function soundOf(letter: string): string {
  return SOUNDS[letter.toUpperCase()] ?? letter;
}

/** "juh, ah, mmm" for JAM: the sounds in a row, with pauses between. */
export function soundsOf(word: string): string {
  return word.split('').map(soundOf).join(', ');
}
