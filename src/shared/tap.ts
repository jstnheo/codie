import type { MouseEvent, PointerEvent } from 'react';

/**
 * Props that make a button respond to a tap from a finger or an Apple Pencil.
 *
 * Plain onClick relies on Safari turning a tap into a click. Safari is much stricter with the
 * Pencil than with a finger, so a Pencil tap that wiggles slightly or lasts a moment too long
 * never becomes a click and the button seems dead. Here a tap counts when the press lifts
 * within SLOP pixels of where it started, however long it took. A drag that scrolls the
 * picture gallery is cancelled by the browser, so it doesn't count as a tap.
 *
 * Use it as: <button {...tap(() => doThing())}>
 */
const SLOP = 30;

const downs = new Map<number, { x: number; y: number }>();

export function tap(onTap: () => void) {
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      downs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      // Keep the lift coming back to this button even if the Pencil slid off its edge.
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      const d = downs.get(e.pointerId);
      downs.delete(e.pointerId);
      if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) <= SLOP) onTap();
    },
    onPointerCancel: (e: PointerEvent<HTMLElement>) => {
      downs.delete(e.pointerId);
    },
    // Pointer taps are handled above. A click with no pointer behind it (detail 0) comes
    // from a keyboard or VoiceOver, so it still works.
    onClick: (e: MouseEvent<HTMLElement>) => {
      if (e.detail === 0) onTap();
    },
  };
}

/**
 * Like tap(), but it fires the moment a finger or Pencil touches down, without waiting for the lift.
 *
 * Use it for buttons where acting right away is harmless and nothing nearby scrolls, like picking
 * a paint color. A small child's tap often slides or wobbles before it lifts, so waiting for a
 * clean lift loses some of her taps. Touching down never misses.
 *
 * Use it as: <button {...press(() => pickColor())}>
 */
export function press(onPress: () => void) {
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      e.preventDefault();
      onPress();
    },
    // A keyboard or VoiceOver click has no pointer behind it, so it still works.
    onClick: (e: MouseEvent<HTMLElement>) => {
      if (e.detail === 0) onPress();
    },
  };
}
