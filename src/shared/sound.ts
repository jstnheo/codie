import { load, save } from './storage';

// Sound effects are generated with Web Audio, so there are no audio files to load.
let ctx: AudioContext | null = null;
let enabled = load('sound', true);

function audio(): AudioContext | null {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) ctx = new Ctor();
  }
  // iPad starts audio paused, and pauses it again ("interrupted") when the app goes to the background.
  if (ctx && ctx.state !== 'running' && ctx.state !== 'closed') void ctx.resume().catch(() => {});
  return ctx;
}

/**
 * Build the audio engine shortly after the app opens, while nothing is happening. Building it
 * takes a moment, and doing it on Codie's first tap made that tap feel stuck.
 * Returns a function that cancels the warm-up.
 */
function warmUp(): () => void {
  const t = window.setTimeout(() => {
    try {
      audio();
    } catch {
      /* the first tap will try again */
    }
  }, 300);
  return () => clearTimeout(t);
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, vol: number) {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  const t = c.currentTime + start;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const Sound = {
  /** iPad only allows audio after a touch, so call this on the first tap. */
  unlock: audio,
  warmUp,
  get on() {
    return enabled;
  },
  set on(v: boolean) {
    enabled = v;
    save('sound', v);
  },
  tap: () => tone(520, 0, 0.07, 'sine', 0.12),
  pop: () => {
    tone(660, 0, 0.12, 'sine', 0.25);
    tone(990, 0.06, 0.12, 'sine', 0.16);
  },
  boop: () => tone(200, 0, 0.2, 'triangle', 0.2),
  yay: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.32, 'triangle', 0.22)),
};
