import { Sound } from './sound';

/** Speak a short prompt with the device's built-in voice. Codie can't read yet, so prompts are spoken. */
export function say(text: string): void {
  try {
    if (!Sound.on || !window.speechSynthesis) return;
    // Only interrupt when something is actually being said. Cancelling a quiet voice does
    // nothing useful, and on iPad it can delay or swallow the words that follow.
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85;
    u.pitch = 1.25;
    speechSynthesis.speak(u);
  } catch {
    // Speech is a nice extra. Ignore devices that don't support it.
  }
}

export function hush(): void {
  try {
    const synth = window.speechSynthesis;
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
  } catch {
    /* ignore */
  }
}

export const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
