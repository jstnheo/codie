// The farm page: a barn, a tree, a pond and a fence on rolling hills, in an 800 x 500 box.
// The scenery is the same farm as Hidden pictures, without the things hidden in it, so the
// stickers have room. Its stickers are below: farm animals, the farmer and farm things.

import { ANIMALS } from '../../shared/animals';
import { ROAD_STICKERS, type Sticker } from './stickers';

const INK = '#2b2350';
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

export function FarmArt() {
  return (
    <g>
      <rect width="800" height="500" rx="24" fill="#bde0fe" />
      <circle cx="90" cy="70" r="36" fill="#ffd23f" />
      <path d="M0 320q200-90 400-20t400 0v176a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#a7d36b" />
      <path d="M0 400q200-30 400 0t400 0v76a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#8cc152" />
      {/* barn */}
      <rect x="560" y="200" width="190" height="180" fill="#e63946" {...line} />
      <path d="M545 200l110-80 110 80z" fill="#9d0208" {...line} />
      <rect x="620" y="290" width="70" height="90" fill="#6a040f" {...line} />
      <path d="M620 290l70 90M690 290l-70 90" stroke="#fff" strokeWidth="5" />
      <circle cx="652" cy="150" r="34" fill="#bde0fe" {...line} />
      <path d="M618 150h68M652 116v68" stroke={INK} strokeWidth="5" />
      <circle cx="652" cy="150" r="34" fill="none" {...line} strokeWidth="6" />
      {/* tree */}
      <rect x="106" y="220" width="26" height="110" fill="#8d6e63" {...line} />
      <circle cx="120" cy="190" r="60" fill="#52b788" {...line} />
      <circle cx="80" cy="200" r="36" fill="#74c69d" />
      <circle cx="160" cy="205" r="36" fill="#74c69d" />
      {/* haystack */}
      <path d="M380 340q40-70 80 0q10 20-40 22t-40-22z" fill="#ffd23f" {...line} />
      {/* pond, with a lily pad */}
      <ellipse cx="560" cy="430" rx="140" ry="50" fill="#48cae4" {...line} />
      <path d="M600 448q30 20 60 0q-30 14-60 0z" fill="#2d8a4e" {...line} />
      {/* fence */}
      <path d="M60 370v60M140 370v60M220 370v60M300 370v60" stroke="#8d6e63" strokeWidth="14" strokeLinecap="round" />
      <path d="M40 385h280M40 410h280" stroke="#a0673b" strokeWidth="12" strokeLinecap="round" />
      {/* corn rows */}
      <path d="M20 490q30-40 60 0M90 490q30-40 60 0M160 490q30-40 60 0" fill="#8cc152" stroke="#2d8a4e" strokeWidth="4" />
    </g>
  );
}

/** A sticker from the shared animals, which are drawn in a 200 box. */
function animal(id: string, say: string): Sticker {
  const a = ANIMALS.find((x) => x.id === id);
  return { id, say, art: <g transform="scale(0.5)">{a?.art}</g> };
}
/** A sticker that's also on the road-trip page. */
function road(id: string): Sticker {
  return ROAD_STICKERS.find((s) => s.id === id) ?? { id, say: id, art: null };
}

export const FARM_STICKERS: Sticker[] = [
  road('cow'),
  {
    id: 'piglet',
    say: 'a pig',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M21 50q-11-6-9 3q2 7 7 0" fill="none" />
        <path d="M30 62v24M42 64v22M58 64v22M70 62v24" stroke={INK} strokeWidth="11" />
        <path d="M30 62v22M42 64v20M58 64v20M70 62v22" stroke="#ffb3c7" strokeWidth="4" />
        <ellipse cx="48" cy="54" rx="30" ry="20" fill="#ffb3c7" />
        <path d="M70 34l3-13 9 10Z" fill="#ffb3c7" />
        <circle cx="78" cy="46" r="15" fill="#ffb3c7" />
        <ellipse cx="91" cy="50" rx="6" ry="7" fill="#ff8fab" />
        <circle cx="89.5" cy="48" r="1.5" fill={INK} stroke="none" />
        <circle cx="92.5" cy="52" r="1.5" fill={INK} stroke="none" />
        <circle cx="78" cy="42" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'sheep',
    say: 'a sheep',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M32 64v22M46 66v20M58 66v20M70 64v22" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M24 60a12 12 0 0 1 4-24a14 14 0 0 1 24-8a14 14 0 0 1 24 6a12 12 0 0 1 2 24a12 12 0 0 1-18 8a14 14 0 0 1-20 0a12 12 0 0 1-16-6Z" fill="#fff" />
        <ellipse cx="68" cy="40" rx="6" ry="4" fill="#5b5470" transform="rotate(-25 68 40)" />
        <ellipse cx="94" cy="40" rx="6" ry="4" fill="#5b5470" transform="rotate(25 94 40)" />
        <ellipse cx="81" cy="48" rx="11" ry="14" fill="#5b5470" />
        <circle cx="77" cy="45" r="2.5" fill="#fff" stroke="none" />
        <circle cx="85" cy="45" r="2.5" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'horse',
    say: 'a horse',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 48q-14 8-10 30" fill="none" stroke="#6b3f1f" strokeWidth="7" />
        <path d="M26 60v28M38 62v26M62 62v26M74 60v28" stroke={INK} strokeWidth="10" />
        <path d="M26 60v26M38 62v24M62 62v24M74 60v26" stroke="#b07a4a" strokeWidth="4" />
        <rect x="18" y="40" width="66" height="28" rx="14" fill="#b07a4a" />
        <path d="M66 48l8-28h14l-2 34Z" fill="#b07a4a" />
        <path d="M76 18c2-10 14-12 18-4l6 14c2 7-6 11-11 7l-9-7Z" fill="#b07a4a" />
        <path d="M79 13l2-9 6 8Z" fill="#b07a4a" />
        <path d="M74 20l-6 26" stroke="#6b3f1f" strokeWidth="6" />
        <circle cx="88" cy="20" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'hen',
    say: 'a chicken',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 84v10M64 84v10M44 94h10M58 94h10" stroke="#f08c00" strokeWidth="4" />
        <path d="M74 46l16-16 4 22-12 10Z" fill="#fff" />
        <circle cx="58" cy="60" r="26" fill="#fff" />
        <circle cx="34" cy="36" r="14" fill="#fff" />
        <path d="M24 24q3-12 9-3q4-10 9 2" fill="#ff4d4d" />
        <path d="M21 34l-11 5 11 5Z" fill="#ffb703" />
        <ellipse cx="24" cy="48" rx="4" ry="6" fill="#ff4d4d" />
        <circle cx="32" cy="33" r="2.5" fill={INK} stroke="none" />
        <path d="M46 60q12 14 26 0" fill="none" />
      </g>
    ),
  },
  animal('duck', 'a duck'),
  {
    id: 'puppy',
    say: 'a dog',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 46q-12-12-5-24" fill="none" stroke="#8b5a2b" strokeWidth="6" />
        <path d="M28 60v26M40 62v24M58 62v24M70 60v26" stroke={INK} strokeWidth="11" />
        <path d="M28 60v24M40 62v22M58 62v22M70 60v24" stroke="#e0b07a" strokeWidth="4" />
        <rect x="18" y="40" width="60" height="26" rx="13" fill="#e0b07a" />
        <ellipse cx="40" cy="50" rx="9" ry="7" fill="#8b5a2b" stroke="none" />
        <path d="M66 46l5 12" stroke="#ff4d4d" strokeWidth="6" />
        <circle cx="76" cy="36" r="15" fill="#e0b07a" />
        <ellipse cx="88" cy="43" rx="9" ry="7" fill="#e0b07a" />
        <circle cx="96" cy="41" r="3.5" fill={INK} stroke="none" />
        <path d="M68 24q-10 2-8 22q9-2 12-12Z" fill="#8b5a2b" />
        <circle cx="79" cy="32" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'farmer',
    say: 'the farmer',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M33 46l-11 18M67 46l11 18" stroke={INK} strokeWidth="13" />
        <path d="M33 46l-11 18M67 46l11 18" stroke="#e8544e" strokeWidth="6" />
        <circle cx="21" cy="66" r="5" fill="#f6c79b" />
        <circle cx="79" cy="66" r="5" fill="#f6c79b" />
        <path d="M34 62h32v26H54V74h-8v14H34Z" fill="#4f7fd9" />
        <rect x="32" y="40" width="36" height="26" rx="9" fill="#e8544e" />
        <path d="M40 66V48h20v18" fill="#4f7fd9" />
        <path d="M40 48l-4-8M60 48l4-8" />
        <rect x="31" y="86" width="17" height="8" rx="3" fill="#6b3f1f" />
        <rect x="52" y="86" width="17" height="8" rx="3" fill="#6b3f1f" />
        <circle cx="50" cy="27" r="13" fill="#f6c79b" />
        <path d="M39 17q0-13 11-13t11 13Z" fill="#f2c94c" />
        <ellipse cx="50" cy="17" rx="24" ry="5" fill="#f2c94c" />
        <circle cx="45" cy="27" r="2" fill={INK} stroke="none" />
        <circle cx="55" cy="27" r="2" fill={INK} stroke="none" />
        <path d="M45 33q5 4 10 0" fill="none" strokeWidth="3" />
      </g>
    ),
  },
  road('tractor'),
  {
    id: 'hay',
    say: 'hay',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <rect x="12" y="32" width="76" height="48" rx="9" fill="#f2c94c" />
        <path d="M20 46h14M44 42h12M66 48h14M22 66h12M46 62h14M64 68h14" stroke="#c99a2e" strokeWidth="3" strokeLinecap="round" />
        <path d="M34 32v48M66 32v48" stroke="#a0522d" strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'wheelbarrow',
    say: 'a wheelbarrow',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 44L6 52" strokeWidth="5" />
        <path d="M36 64l-6 18M60 64l14 12" strokeWidth="5" />
        <path d="M18 38h62l-12 28H32Z" fill="#3fa65b" />
        <circle cx="76" cy="78" r="12" fill="#8a8f9c" />
        <circle cx="76" cy="78" r="3" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'pumpkin',
    say: 'a pumpkin',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 34q0-12 8-16" fill="none" stroke="#5a3d1e" strokeWidth="6" />
        <path d="M54 30q14-12 24-2q-12 8-24 2Z" fill="#3fa65b" />
        <ellipse cx="32" cy="62" rx="20" ry="26" fill="#ff8c42" />
        <ellipse cx="68" cy="62" rx="20" ry="26" fill="#ff8c42" />
        <ellipse cx="50" cy="62" rx="18" ry="28" fill="#ff9f43" />
      </g>
    ),
  },
];
