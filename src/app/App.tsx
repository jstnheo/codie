import { useEffect, useState } from 'react';
import { Home } from './Home';
import { TracingActivity } from '../activities/tracing/TracingActivity';
import { ColoringActivity } from '../activities/coloring/ColoringActivity';
import { MemoryActivity } from '../activities/memory/MemoryActivity';
import { RoadTripActivity } from '../activities/roadtrip/RoadTripActivity';
import { ShoppingActivity } from '../activities/shopping/ShoppingActivity';
import { MarketActivity } from '../activities/market/MarketActivity';
import { DotsActivity } from '../activities/dots/DotsActivity';
import { SoundsActivity } from '../activities/sounds/SoundsActivity';
import { SignsActivity } from '../activities/signs/SignsActivity';
import { PicnicActivity } from '../activities/picnic/PicnicActivity';
import { Celebration } from '../shared/Celebration';
import { Friends } from '../shared/friends/Friends';
import { Sound } from '../shared/sound';
import { hush } from '../shared/speech';

export type Screen = 'home' | 'tracing' | 'coloring' | 'memory' | 'roadtrip' | 'shopping' | 'market' | 'dots' | 'sounds' | 'signs' | 'picnic';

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
      {screen === 'memory' && <MemoryActivity onHome={goHome} />}
      {screen === 'roadtrip' && <RoadTripActivity onHome={goHome} />}
      {screen === 'shopping' && <ShoppingActivity onHome={goHome} />}
      {screen === 'market' && <MarketActivity onHome={goHome} />}
      {screen === 'dots' && <DotsActivity onHome={goHome} />}
      {screen === 'sounds' && <SoundsActivity onHome={goHome} />}
      {screen === 'signs' && <SignsActivity onHome={goHome} />}
      {screen === 'picnic' && <PicnicActivity onHome={goHome} />}
      <Friends place={screen === 'home' ? 'home' : 'corner'} />
      <Celebration />
      {/* Which build is running, so a grown-up can tell if the iPad has the latest. */}
      <div className="version" aria-hidden="true">{import.meta.env.VITE_VERSION || 'dev'}</div>
    </>
  );
}

/** Stop the iPad from scrolling, zooming, or opening long-press menus while Codie plays. */
function keepPageStill() {
  const stop = (e: Event) => e.preventDefault();
  // A one-finger drag inside a list marked data-scroll (the picture gallery) is allowed to scroll it.
  const stopMove = (e: TouchEvent) => {
    const inList = e.target instanceof Element && e.target.closest('[data-scroll]');
    if (!inList || e.touches.length > 1) e.preventDefault();
  };
  const unlock = () => Sound.unlock();
  const opts = { passive: false } as const;
  const events = ['gesturestart', 'gesturechange', 'gestureend', 'dblclick', 'contextmenu'];
  events.forEach((t) => document.addEventListener(t, stop, opts));
  document.addEventListener('touchmove', stopMove, opts);
  document.addEventListener('pointerdown', unlock, { capture: true });
  const cancelWarmUp = Sound.warmUp();
  return () => {
    events.forEach((t) => document.removeEventListener(t, stop));
    document.removeEventListener('touchmove', stopMove);
    document.removeEventListener('pointerdown', unlock, { capture: true });
    cancelWarmUp();
  };
}
