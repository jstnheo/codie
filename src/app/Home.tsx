import { useState } from 'react';
import type { Screen } from './App';
import { Sound } from '../shared/sound';
import { SoundOffIcon, SoundOnIcon } from '../shared/icons';

// To add a new activity: give it a tile here and a screen in App.tsx.
const CLOUD = 'M10 55a18 18 0 0 1 14-30a26 26 0 0 1 48-8a22 22 0 0 1 38 38z';

export function Home({ onOpen }: { onOpen: (s: Screen) => void }) {
  const [soundOn, setSoundOn] = useState(Sound.on);
  const open = (s: Screen) => {
    Sound.tap();
    onOpen(s);
  };

  return (
    <section className="screen home-screen">
      <svg className="cloud" style={{ left: '4%', top: '18%', width: '22vmin' }} viewBox="0 0 120 60"><path d={CLOUD} /></svg>
      <svg className="cloud" style={{ right: '6%', bottom: '8%', width: '28vmin' }} viewBox="0 0 120 60"><path d={CLOUD} /></svg>
      <h1 className="logo">
        {'Codie'.split('').map((ch, i) => <span key={i}>{ch}</span>)}
      </h1>
      <button
        className="round sound-toggle"
        aria-label="Sound on or off"
        onClick={() => {
          Sound.on = !Sound.on;
          setSoundOn(Sound.on);
          Sound.tap();
        }}
      >
        {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
      </button>
      <div className="tiles">
        <button className="tile tile-tracing" aria-label="Trace letters" onClick={() => open('tracing')}>
          <TracingTileArt />
          <b>ABC</b>
        </button>
        <button className="tile tile-coloring" aria-label="Color by number" onClick={() => open('coloring')}>
          <ColoringTileArt />
          <b>123</b>
        </button>
      </div>
    </section>
  );
}

const TracingTileArt = () => (
  <svg viewBox="0 0 200 200">
    <path d="M100 32L58 168M100 32L142 168M74 120H126" stroke="#fff" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M100 32L58 168M100 32L142 168M74 120H126" stroke="#c9a000" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" fill="none" />
    <path d="M100 32L72 122" stroke="#ff4d8d" strokeWidth="13" strokeLinecap="round" />
    <circle cx="100" cy="32" r="12" fill="#22c55e" />
  </svg>
);

const ColoringTileArt = () => (
  <svg viewBox="0 0 200 200">
    <path d="M100 110V185" stroke="#22c55e" strokeWidth="10" strokeLinecap="round" />
    <path d="M100 160Q130 135 150 148Q130 172 100 160Z" fill="#22c55e" stroke="#2b2350" strokeWidth="4" />
    <g stroke="#2b2350" strokeWidth="4">
      <circle cx="100" cy="42" r="26" fill="#7b5cff" />
      <circle cx="138" cy="70" r="26" fill="#7b5cff" />
      <circle cx="124" cy="114" r="26" fill="#7b5cff" />
      <circle cx="76" cy="114" r="26" fill="#fff" />
      <circle cx="62" cy="70" r="26" fill="#fff" />
      <circle cx="100" cy="80" r="22" fill="#ffd23f" />
    </g>
    <g fontFamily="Fredoka,sans-serif" fontWeight="700" fontSize="26" fill="#2b2350" textAnchor="middle">
      <text x="74" y="124">1</text>
      <text x="58" y="80">1</text>
    </g>
  </svg>
);
