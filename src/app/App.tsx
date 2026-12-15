import { useEffect, useState } from 'react';
import { Home } from './Home';
import { TracingActivity } from '../activities/tracing/TracingActivity';
import { ColoringActivity } from '../activities/coloring/ColoringActivity';
import { Celebration } from '../shared/Celebration';
import { Friends } from '../shared/friends/Friends';
import { Sound } from '../shared/sound';
import { hush } from '../shared/speech';

export type Screen = 'home' | 'tracing' | 'coloring';

export function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const go = (next: Screen) => {
    hush();
    setScreen(next);
  };
  const goHome = () => go('home');

  useEffect(() => keepPageStill(), []);

  return (
    <>
      {screen === 'home' && <Home onOpen={go} />}
      {screen === 'tracing' && <TracingActivity onHome={goHome} />}
      {screen === 'coloring' && <ColoringActivity onHome={goHome} />}
      <Friends place={screen === 'home' ? 'home' : 'corner'} />
      <Celebration />
    </>
  );
}

/** Stop the iPad from scrolling, zooming, or opening long-press menus while Codie plays. */
function keepPageStill() {
  const stop = (e: Event) => e.preventDefault();
  const unlock = () => Sound.unlock();
  const opts = { passive: false } as const;
  const events = ['touchmove', 'gesturestart', 'gesturechange', 'gestureend', 'dblclick', 'contextmenu'];
  events.forEach((t) => document.addEventListener(t, stop, opts));
  document.addEventListener('pointerdown', unlock, { capture: true });
  return () => {
    events.forEach((t) => document.removeEventListener(t, stop));
    document.removeEventListener('pointerdown', unlock, { capture: true });
  };
}
