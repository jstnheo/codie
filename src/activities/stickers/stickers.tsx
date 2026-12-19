// The road-trip page's stickers. Codie drags them onto the page, as many of each as she likes.
// To change the set, add or remove entries here. `say` is what the voice says; the picture
// is a small drawing in a 100 x 100 box. Keep names short and things big and easy to recognize.
// A sticker's `id` is what's saved, so don't rename one that's already in use.

import type { ReactNode } from 'react';

export type Sticker = { id: string; say: string; art: ReactNode };

const INK = '#2b2350';

export const ROAD_STICKERS: Sticker[] = [
  {
    id: 'burger',
    say: 'a burger stop',
    art: (
      <g>
        <rect x="18" y="8" width="64" height="40" rx="8" fill="#ff4d4d" stroke={INK} strokeWidth="4" />
        <path d="M34 36a16 10 0 0 1 32 0Z" fill="#ffd23f" stroke={INK} strokeWidth="3" />
        <path d="M34 36h32" stroke="#7a4b1d" strokeWidth="5" strokeLinecap="round" />
        <path d="M32 40a18 9 0 0 0 36 0Z" fill="#ffd23f" stroke={INK} strokeWidth="3" />
        <rect x="44" y="48" width="12" height="44" fill="#9aa3b5" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'cow',
    say: 'a cow',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="18" y="38" width="64" height="38" rx="16" fill="#fff" />
        <path d="M30 44q10 14 22 2q-6 20 10 22q-18 4-20-10q-12 4-12-14Z" fill={INK} stroke="none" />
        <rect x="26" y="72" width="10" height="18" fill="#fff" />
        <rect x="64" y="72" width="10" height="18" fill="#fff" />
        <circle cx="76" cy="36" r="16" fill="#fff" />
        <ellipse cx="80" cy="42" rx="9" ry="6" fill="#ffb3c7" />
        <circle cx="70" cy="30" r="2.5" fill={INK} stroke="none" />
        <path d="M64 22l-6-8M86 22l6-8" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'clouds',
    say: 'clouds',
    art: (
      <g fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M22 60a12 12 0 0 1 10-20a18 18 0 0 1 34-4a14 14 0 0 1 12 24Z" />
        <path d="M44 84a9 9 0 0 1 8-15a13 13 0 0 1 25-2a10 10 0 0 1 8 17Z" />
      </g>
    ),
  },
  {
    id: 'stars',
    say: 'stars',
    art: (
      <g fill="#ffd23f" stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M50 14l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" />
        <path d="M18 60l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" />
        <path d="M80 62l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" />
      </g>
    ),
  },
  {
    id: 'moon',
    say: 'the moon',
    art: (
      <g>
        <path d="M62 12a40 40 0 1 0 26 66a32 32 0 0 1-26-66Z" fill="#ffe27a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="44" cy="40" r="5" fill="#f5c842" />
        <circle cx="36" cy="64" r="7" fill="#f5c842" />
      </g>
    ),
  },
  {
    id: 'truck',
    say: 'a big truck',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="8" y="28" width="56" height="42" rx="4" fill="#4fb3ff" />
        <path d="M64 40h18l10 14v16H64Z" fill="#ff4d4d" />
        <rect x="70" y="44" width="10" height="10" fill="#dff2ff" />
        <circle cx="24" cy="74" r="9" fill={INK} />
        <circle cx="50" cy="74" r="9" fill={INK} />
        <circle cx="80" cy="74" r="9" fill={INK} />
      </g>
    ),
  },
  {
    id: 'redcar',
    say: 'a red car',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M10 62v-14h16l14-18h28l14 18h8v14Z" fill="#ff4d4d" />
        <path d="M34 48l10-14h20l10 14Z" fill="#dff2ff" />
        <circle cx="30" cy="66" r="10" fill={INK} />
        <circle cx="70" cy="66" r="10" fill={INK} />
        <circle cx="30" cy="66" r="4" fill="#fff" stroke="none" />
        <circle cx="70" cy="66" r="4" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'tractor',
    say: 'a tractor',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="44" y="22" width="26" height="30" rx="4" fill="#22c55e" />
        <rect x="18" y="46" width="60" height="18" rx="4" fill="#22c55e" />
        <rect x="50" y="28" width="14" height="12" fill="#dff2ff" />
        <circle cx="30" cy="72" r="16" fill={INK} />
        <circle cx="72" cy="76" r="10" fill={INK} />
        <circle cx="30" cy="72" r="6" fill="#ffd23f" stroke="none" />
        <rect x="24" y="30" width="6" height="16" fill="#9aa3b5" />
      </g>
    ),
  },
  {
    id: 'windmill',
    say: 'a windmill',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M44 92l4-48h4l4 48Z" fill="#fff" />
        <path d="M50 44l-2-34M50 44l30 16M50 44l-30 16" stroke="#9aa3b5" strokeWidth="6" />
        <path d="M50 44l-2-34M50 44l30 16M50 44l-30 16" strokeWidth="2" />
        <circle cx="50" cy="44" r="6" fill="#ff4d4d" />
      </g>
    ),
  },
  {
    id: 'plane',
    say: 'an airplane',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M10 52h60l20-10v10l-20 8H10Z" fill="#fff" />
        <path d="M14 42l-6-10h10l12 12Z" fill="#4fb3ff" />
        <path d="M36 52l-8 20h10l14-20Z" fill="#4fb3ff" />
        <path d="M46 42l-6-14h10l12 14Z" fill="#4fb3ff" />
        <circle cx="62" cy="52" r="3" fill={INK} stroke="none" />
        <circle cx="52" cy="52" r="3" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'bridge',
    say: 'a bridge',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M6 64h88" strokeWidth="6" />
        <rect x="26" y="24" width="8" height="40" fill="#ff4d4d" />
        <rect x="66" y="24" width="8" height="40" fill="#ff4d4d" />
        <path d="M6 40q24 24 44 0q20 24 44 0" fill="none" stroke="#ff4d4d" strokeWidth="5" />
        <path d="M6 76q22 10 44 0q22 10 44 0" fill="none" stroke="#4fb3ff" strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'gas',
    say: 'a gas station',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="22" y="18" width="40" height="72" rx="6" fill="#22c55e" />
        <rect x="30" y="26" width="24" height="18" fill="#dff2ff" />
        <path d="M62 36h10v34a8 8 0 0 0 16 0V44l-8-8" fill="none" />
        <rect x="14" y="86" width="56" height="8" fill={INK} stroke="none" />
      </g>
    ),
  },
];
