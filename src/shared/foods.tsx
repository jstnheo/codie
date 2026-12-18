// The foods used by the shopping list and market math. To add one, draw it in a 100 x 100 box and give it a short word.
// `word` is what she spells (capital letters). `say` is how the voice says it.

import type { ReactNode } from 'react';

export type Food = { id: string; word: string; say: string; art: ReactNode };

const INK = '#2b2350';

export const FOODS: Food[] = [
  {
    id: 'egg',
    word: 'EGG',
    say: 'egg',
    art: (
      <g stroke={INK} strokeWidth="4">
        <path d="M50 10c20 0 32 26 32 50a32 32 0 0 1-64 0c0-24 12-50 32-50Z" fill="#fff" />
        <circle cx="42" cy="38" r="5" fill="#f3f0e6" stroke="none" />
      </g>
    ),
  },
  {
    id: 'jam',
    word: 'JAM',
    say: 'jam',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="22" y="30" width="56" height="60" rx="10" fill="#e0245e" />
        <rect x="26" y="16" width="48" height="18" rx="5" fill="#ffd23f" />
        <rect x="32" y="48" width="36" height="26" rx="4" fill="#fff" />
        <circle cx="50" cy="61" r="7" fill="#e0245e" stroke="none" />
      </g>
    ),
  },
  {
    id: 'milk',
    word: 'MILK',
    say: 'milk',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M30 36l8-20h24l8 20v54H30Z" fill="#fff" />
        <path d="M30 36h40" />
        <rect x="38" y="52" width="24" height="22" rx="4" fill="#4fb3ff" />
      </g>
    ),
  },
  {
    id: 'cake',
    word: 'CAKE',
    say: 'cake',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="14" y="46" width="72" height="42" rx="8" fill="#ff8fc0" />
        <path d="M14 56q9 10 18 0t18 0t18 0t18 0" fill="none" stroke="#fff" strokeWidth="6" />
        <rect x="47" y="18" width="6" height="28" fill="#4fb3ff" />
        <path d="M50 8q6 8 0 14q-6-6 0-14Z" fill="#ffd23f" />
      </g>
    ),
  },
  {
    id: 'meat',
    word: 'MEAT',
    say: 'meat',
    art: (
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        {/* A cartoon steak: a thick cut with a cream fat rim and a T-shaped bone */}
        <path d="M12 58C10 38 30 26 50 34C66 40 76 26 90 32C98 36 96 60 82 72C66 86 40 90 24 80C14 74 12 66 12 58Z" fill="#b23a2b" />
        <path d="M12 50C10 30 30 18 50 26C66 32 76 18 90 24C98 28 96 52 82 64C66 78 40 82 24 72C14 66 12 58 12 50Z" fill="#f6dfa4" />
        <path d="M20 50C19 36 34 27 50 33C64 38 74 27 86 30C91 32 89 50 78 60C64 72 42 73 29 65C22 61 20 55 20 50Z" fill="#f0582a" stroke="none" />
        <path d="M58 36C56 46 54 56 50 66" fill="none" stroke="#f6dfa4" strokeWidth="7" />
        <path d="M58 36C56 46 54 56 50 66" fill="none" strokeWidth="2" />
        <path d="M56 50C66 46 72 42 78 38" fill="none" stroke="#f6dfa4" strokeWidth="7" />
        <path d="M56 50C66 46 72 42 78 38" fill="none" strokeWidth="2" />
        <ellipse cx="80" cy="36" rx="7" ry="5.5" fill="#fff" strokeWidth="2" />
        <path d="M28 46C30 40 36 36 44 37" fill="none" stroke="#ff8a5c" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'fish',
    word: 'FISH',
    say: 'fish',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M14 50c14-20 36-28 56-14l16-14v56L70 64c-20 14-42 6-56-14Z" fill="#4fb3ff" />
        <circle cx="34" cy="46" r="4" fill={INK} stroke="none" />
        <path d="M44 38q10 12 0 24" fill="none" stroke="#fff" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'corn',
    word: 'CORN',
    say: 'corn',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M50 10c16 0 22 30 22 48s-10 30-22 30s-22-12-22-30s6-48 22-48Z" fill="#ffd23f" />
        <path d="M30 50q-14 20-10 40q14-4 22-14M70 50q14 20 10 40q-14-4-22-14" fill="#3fa65b" />
        <path d="M50 24v56M40 36v40M60 36v40" stroke="#e0a800" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'pear',
    word: 'PEAR',
    say: 'pear',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M50 26c10 0 12 14 20 26c10 16 2 38-20 38S20 68 30 52c8-12 10-26 20-26Z" fill="#b5e061" />
        <path d="M50 26q0-12 8-18" fill="none" strokeLinecap="round" />
        <path d="M54 14q12-6 16 6q-12 6-16-6Z" fill="#3fa65b" />
      </g>
    ),
  },
  {
    id: 'apple',
    word: 'APPLE',
    say: 'apple',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M50 34c-10-10-34-6-34 22c0 20 14 36 24 36c4 0 6-2 10-2s6 2 10 2c10 0 24-16 24-36c0-28-24-32-34-22Z" fill="#ff4d4d" />
        <path d="M50 34q0-12 6-20" fill="none" strokeLinecap="round" />
        <path d="M54 22q12-8 18 2q-12 8-18-2Z" fill="#3fa65b" />
      </g>
    ),
  },
  {
    id: 'bread',
    word: 'BREAD',
    say: 'bread',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* A loaf with a bumpy top and three scores in the crust */}
        <path d="M14 56c0-14 10-22 20-22c6 0 10 2 16 2s10-2 16-2c10 0 20 8 20 22v22a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z" fill="#e0a05a" />
        <path d="M14 56c0-14 10-22 20-22c6 0 10 2 16 2s10-2 16-2c10 0 20 8 20 22v10H14Z" fill="#f2c27b" stroke="none" />
        <path d="M14 56c0-14 10-22 20-22c6 0 10 2 16 2s10-2 16-2c10 0 20 8 20 22v22a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z" fill="none" />
        <path d="M32 44q6 6 0 12M50 42q6 6 0 12M68 44q6 6 0 12" fill="none" stroke="#b87333" strokeWidth="3.5" />
      </g>
    ),
  },
  {
    id: 'pizza',
    word: 'PIZZA',
    say: 'pizza',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 90L14 24Q50 10 86 24Z" fill="#f6c77a" />
        <path d="M14 24Q50 10 86 24" fill="none" stroke="#d9954a" strokeWidth="11" />
        <path d="M14 24Q50 10 86 24" fill="none" />
        <circle cx="38" cy="40" r="7" fill="#e0245e" />
        <circle cx="62" cy="44" r="7" fill="#e0245e" />
        <circle cx="49" cy="62" r="7" fill="#e0245e" />
      </g>
    ),
  },
  {
    id: 'onion',
    word: 'ONION',
    say: 'onion',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 30C72 30 86 48 86 64C86 80 70 90 50 90S14 80 14 64C14 48 28 30 50 30Z" fill="#c77dd8" />
        <path d="M38 34C30 50 30 72 38 88M62 34C70 50 70 72 62 88M50 30V90" fill="none" stroke="#9b4fb0" strokeWidth="3" />
        <path d="M44 30L40 12M50 30L50 8M56 30L60 12" fill="none" stroke="#3fa65b" strokeWidth="5" />
        <path d="M46 90l-4 6M54 90l4 6" />
      </g>
    ),
  },
  {
    id: 'cheese',
    word: 'CHEESE',
    say: 'cheese',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 76L88 76L88 50L50 28L12 50Z" fill="#ffd23f" />
        <path d="M12 50L50 28L88 50L50 62Z" fill="#ffe27a" />
        <path d="M12 50L50 62L88 50" fill="none" />
        <circle cx="30" cy="64" r="5" fill="#e0a800" />
        <circle cx="56" cy="70" r="4" fill="#e0a800" />
        <circle cx="74" cy="62" r="5" fill="#e0a800" />
        <circle cx="48" cy="44" r="4" fill="#f0c020" stroke="none" />
      </g>
    ),
  },
  {
    id: 'grape',
    word: 'GRAPE',
    say: 'grape',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 30V12" fill="none" />
        <path d="M50 20q14-12 24-2q-12 10-24 2Z" fill="#3fa65b" />
        <circle cx="34" cy="44" r="11" fill="#7b5cff" />
        <circle cx="66" cy="44" r="11" fill="#7b5cff" />
        <circle cx="50" cy="40" r="11" fill="#7b5cff" />
        <circle cx="40" cy="62" r="11" fill="#7b5cff" />
        <circle cx="60" cy="62" r="11" fill="#7b5cff" />
        <circle cx="50" cy="80" r="11" fill="#7b5cff" />
      </g>
    ),
  },
  {
    id: 'donut',
    word: 'DONUT',
    say: 'donut',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="50" cy="52" r="36" fill="#e0a05a" />
        <path d="M50 20a32 32 0 0 1 32 32c0 6-4 10-10 8c-8-2-10 6-18 4s-12 6-20 2S18 60 18 52a32 32 0 0 1 32-32Z" fill="#ff8fc0" />
        <circle cx="50" cy="52" r="11" fill="#fff" />
        <path d="M34 42l4-6M60 34l6 2M70 50l5-4M42 30l-2 6" stroke="#fff" strokeWidth="3.5" />
        <path d="M52 40l6 2M30 54l-2-6" stroke="#4fb3ff" strokeWidth="3.5" />
      </g>
    ),
  },
  {
    id: 'lemon',
    word: 'LEMON',
    say: 'lemon',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M18 56C14 36 30 24 52 24C76 24 90 38 84 56C78 74 60 82 42 80C24 78 20 68 18 56Z" fill="#ffd23f" />
        <path d="M14 56l-4-4M88 50l6-4" />
        <path d="M58 24q10-14 22-8q-8 12-22 8Z" fill="#3fa65b" />
        <path d="M30 60c-2-10 4-20 14-24" fill="none" stroke="#fff" strokeWidth="4" opacity="0.8" />
      </g>
    ),
  },
];
