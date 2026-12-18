import { load, save } from './storage';

// Grown-up settings that activities read. They change only in the settings panel on the home
// screen, so an activity can read them once when it opens.

/** Letter help: in tracing, the next stroke shows which way to draw with moving dashes and a gliding dot. */
export const LetterHelp = {
  get on(): boolean {
    return load('letterHelp', true);
  },
  set on(v: boolean) {
    save('letterHelp', v);
  },
};
