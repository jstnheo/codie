import { useState, type CSSProperties, type ReactNode } from 'react';
import type { Screen } from './App';
import { Sound } from '../shared/sound';
import { SoundOffIcon, SoundOnIcon } from '../shared/icons';
import { tap } from '../shared/tap';
import { hush } from '../shared/speech';
import { SettingsButton, SettingsPanel } from './Settings';

// To add a new activity: give it a tile in TILES below and a screen in App.tsx.
type Tile = { screen: Screen; cls: string; label: string; art: ReactNode; text?: string };

/**
 * How many tiles to a row so the rows come out even: 9 tiles are 5 + 4 in landscape (at most 5
 * across) and 3 + 3 + 3 in portrait (at most 3 across), never 7 + 2.
 */
const columns = (n: number, most: number) => Math.ceil(n / Math.ceil(n / most));
const CLOUD = 'M10 55a18 18 0 0 1 14-30a26 26 0 0 1 48-8a22 22 0 0 1 38 38z';

export function Home({ onOpen }: { onOpen: (s: Screen) => void }) {
  const [soundOn, setSoundOn] = useState(Sound.on);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const setSound = (on: boolean) => {
    Sound.on = on;
    setSoundOn(on);
    Sound.tap();
  };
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
      <div className="corner-buttons">
        <SettingsButton
          onOpen={() => {
            hush();
            setSettingsOpen(true);
          }}
        />
        <button className="round sound-toggle" aria-label="Sound on or off" {...tap(() => setSound(!Sound.on))}>
          {soundOn ? <SoundOnIcon /> : <SoundOffIcon />}
        </button>
      </div>
      <div className="tiles" style={{ '--cols-l': columns(TILES.length, 5), '--cols-p': columns(TILES.length, 3) } as CSSProperties}>
        {TILES.map((t) => (
          <button key={t.screen} className={`tile tile-${t.cls}`} aria-label={t.label} {...tap(() => open(t.screen))}>
            {t.art}
            {t.text && <b>{t.text}</b>}
          </button>
        ))}
      </div>
      {settingsOpen && <SettingsPanel soundOn={soundOn} onSound={setSound} onClose={() => setSettingsOpen(false)} />}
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

const MemoryTileArt = () => (
  <svg viewBox="0 0 200 200">
    <g transform="rotate(-10 70 100)">
      <rect x="22" y="42" width="96" height="120" rx="20" fill="#7b5cff" stroke="#fff" strokeWidth="7" />
      <path d="M70 76l8 18l19 2l-14 13l4 19l-17-10l-17 10l4-19l-14-13l19-2z" fill="#ffd23f" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </g>
    <g transform="rotate(9 132 104)">
      <rect x="84" y="46" width="96" height="120" rx="20" fill="#fff" stroke="#2b2350" strokeWidth="4" />
      <path d="M132 136c-26-16-34-30-28-42c5-10 20-11 28 1c8-12 23-11 28-1c6 12-2 26-28 42z" fill="#ff4d8d" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
    </g>
  </svg>
);

const TripTileArt = () => (
  <svg viewBox="0 0 200 200">
    <rect x="22" y="30" width="156" height="140" rx="18" fill="#f7e6c4" stroke="#b98a4a" strokeWidth="6" />
    <path d="M52 140C80 150 90 110 110 100C130 90 120 60 150 56" fill="none" stroke="#7a5a3a" strokeWidth="6" strokeDasharray="10 11" strokeLinecap="round" />
    <path d="M52 140C80 150 90 110 110 100" fill="none" stroke="#ff8c42" strokeWidth="13" strokeLinecap="round" />
    <path d="M38 132l14-14 14 14v16H38Z" fill="#ff8fc0" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
    <path d="M136 42l28 28M164 42l-28 28" stroke="#ff4d4d" strokeWidth="9" strokeLinecap="round" />
    <g transform="translate(110 100)">
      <path d="M-16 8v-9h6l6-9h12l6 9h5v9Z" fill="#ff4d4d" stroke="#2b2350" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="-8" cy="9" r="4.5" fill="#2b2350" />
      <circle cx="9" cy="9" r="4.5" fill="#2b2350" />
    </g>
  </svg>
);

const ShopTileArt = () => (
  <svg viewBox="0 0 200 200">
    <rect x="46" y="22" width="108" height="156" rx="14" fill="#fffbe8" stroke="#2b2350" strokeWidth="5" />
    <path d="M70 60h60M70 96h60M70 132h60" stroke="#e8dfc0" strokeWidth="3" />
    <path d="M70 60c6-10 16-8 20 0c4-8 14-10 20 0c-8 14-20 22-20 22s-12-8-20-22Z" fill="#ff4d4d" stroke="#2b2350" strokeWidth="3" />
    <rect x="98" y="46" width="34" height="34" rx="6" fill="#ffd23f" stroke="#2b2350" strokeWidth="3" />
    <text x="115" y="70" textAnchor="middle" fontFamily="Fredoka,sans-serif" fontWeight="700" fontSize="24" fill="#2b2350">A</text>
    <path d="M64 100l10 10 18-20" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M64 136l10 10 18-20" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MarketTileArt = () => (
  <svg viewBox="0 0 200 200">
    <g transform="translate(40 40)">
      <path d="M0 24c-10-10-34-6-34 22c0 20 14 36 24 36c4 0 6-2 10-2s6 2 10 2c10 0 24-16 24-36c0-28-24-32-34-22Z" fill="#ff4d4d" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" transform="translate(34 10) scale(0.6)" />
    </g>
    <g transform="translate(118 40)">
      <path d="M50 10c20 0 32 26 32 50a32 32 0 0 1-64 0c0-24 12-50 32-50Z" fill="#fff" stroke="#2b2350" strokeWidth="4" transform="translate(-14 -2) scale(0.5)" />
      <path d="M50 10c20 0 32 26 32 50a32 32 0 0 1-64 0c0-24 12-50 32-50Z" fill="#fff" stroke="#2b2350" strokeWidth="4" transform="translate(16 2) scale(0.5)" />
    </g>
    <path d="M96 60h14M103 53v14" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 120l30-30 30 30" fill="none" stroke="#2b2350" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M30 120h140l-16 60H46Z" fill="#e0a05a" stroke="#2b2350" strokeWidth="6" strokeLinejoin="round" />
    <path d="M62 134v34M82 134v36M100 134v36M118 134v36M138 134v34" stroke="#b87333" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const DotsTileArt = () => (
  <svg viewBox="0 0 200 200">
    <polygon points="100,30 170,170 30,170" fill="none" stroke="#2b2350" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" opacity="0.35" />
    <path d="M100 30L170 170" stroke="#7b5cff" strokeWidth="10" strokeLinecap="round" />
    <path d="M170 170L120 170" stroke="#7b5cff" strokeWidth="10" strokeLinecap="round" />
    <g fontFamily="Fredoka,sans-serif" fontWeight="700" fontSize="20" fill="#fff" textAnchor="middle">
      <circle cx="100" cy="30" r="20" fill="#7b5cff" stroke="#fff" strokeWidth="4" /><text x="100" y="37">1</text>
      <circle cx="170" cy="170" r="20" fill="#7b5cff" stroke="#fff" strokeWidth="4" /><text x="170" y="177">2</text>
      <circle cx="30" cy="170" r="20" fill="#22c55e" stroke="#fff" strokeWidth="4" /><text x="30" y="177">3</text>
    </g>
    <g transform="translate(118 150) rotate(35)">
      <rect x="-9" y="-50" width="18" height="60" rx="3" fill="#ffd23f" stroke="#2b2350" strokeWidth="4" />
      <path d="M-9 10l9 18 9-18Z" fill="#f6dfa4" stroke="#2b2350" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-3 22l3 6 3-6Z" fill="#2b2350" />
    </g>
  </svg>
);

const MazeTileArt = () => (
  <svg viewBox="0 0 200 200">
    {/* A little hedge maze with a pink line from the bunny to the pear. */}
    <rect x="20" y="40" width="160" height="120" rx="12" fill="#fff3d6" />
    <path d="M20 40h160v120H20zM60 40v80M100 80v80M140 40v80" fill="none" stroke="#2d8a4e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M40 60v80h40V100h40v40h40" fill="none" stroke="#ff8fab" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(40 60)">
      <circle r="20" fill="#efe8ff" stroke="#fff" strokeWidth="3" />
      <ellipse cx="-7" cy="-20" rx="5" ry="12" fill="#fff" stroke="#2b2350" strokeWidth="3" />
      <ellipse cx="7" cy="-20" rx="5" ry="12" fill="#fff" stroke="#2b2350" strokeWidth="3" />
      <circle cx="-6" cy="-2" r="3" fill="#2b2350" /><circle cx="6" cy="-2" r="3" fill="#2b2350" />
      <path d="M-4 6q4 4 8 0" fill="none" stroke="#2b2350" strokeWidth="3" strokeLinecap="round" />
    </g>
    <g transform="translate(160 140)">
      <path d="M0 -22c-8 0-10 10-14 16c-6 8 0 22 14 22s20-14 14-22c-4-6-6-16-14-16z" fill="#b5e48c" stroke="#2b2350" strokeWidth="3" />
      <path d="M0 -22v-8" stroke="#2b2350" strokeWidth="3" strokeLinecap="round" />
    </g>
  </svg>
);

const HiddenTileArt = () => (
  <svg viewBox="0 0 200 200">
    {/* A magnifying glass over a bush with a hidden apple. */}
    <rect x="20" y="30" width="160" height="140" rx="18" fill="#bde0fe" stroke="#2b2350" strokeWidth="4" />
    <rect x="20" y="110" width="160" height="60" rx="18" fill="#a7d36b" />
    <ellipse cx="70" cy="128" rx="44" ry="26" fill="#52b788" stroke="#2b2350" strokeWidth="4" />
    <circle cx="80" cy="112" r="14" fill="#ff4d4d" stroke="#2b2350" strokeWidth="3" />
    <path d="M40 128q30-24 60 0q-30 18-60 0z" fill="#74c69d" stroke="#2b2350" strokeWidth="3" />
    <g transform="translate(120 80)">
      <circle r="40" fill="rgba(255,255,255,0.35)" stroke="#2b2350" strokeWidth="8" />
      <path d="M28 28l40 40" stroke="#2b2350" strokeWidth="14" strokeLinecap="round" />
      <path d="M-18 -18q-10 12 -8 26" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </g>
  </svg>
);

const TILES: Tile[] = [
  { screen: 'tracing', cls: 'tracing', label: 'Trace letters', art: <TracingTileArt />, text: 'ABC' },
  { screen: 'coloring', cls: 'coloring', label: 'Color by number', art: <ColoringTileArt />, text: '123' },
  { screen: 'memory', cls: 'memory', label: 'Memory cards', art: <MemoryTileArt /> },
  { screen: 'roadtrip', cls: 'trip', label: 'Road trip map', art: <TripTileArt /> },
  { screen: 'shopping', cls: 'shop', label: 'Shopping list', art: <ShopTileArt /> },
  { screen: 'market', cls: 'market', label: 'Market math', art: <MarketTileArt />, text: '1+2' },
  { screen: 'dots', cls: 'dots', label: 'Dot to dot', art: <DotsTileArt /> },
  { screen: 'maze', cls: 'maze', label: 'Feed the animal', art: <MazeTileArt /> },
  { screen: 'hidden', cls: 'hidden', label: 'Hidden pictures', art: <HiddenTileArt /> },
];
