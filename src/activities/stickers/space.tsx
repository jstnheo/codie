// The space page: a starry night sky with planets, over the gray ground of the moon, in an
// 800 x 500 box. The sky is big and open so rockets, flying saucers and comets have room to fly,
// and the moon's ground is flat enough for the astronaut, alien, buggy and flag. Its stickers are below.

import type { Sticker } from './stickers';

const INK = '#2b2350';
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** A five-pointed star centered at (cx, cy). */
function star(cx: number, cy: number, R: number, r = R * 0.45) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r : R;
    return `${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join('L')}Z`;
}

const DOTS = [
  [60, 40], [220, 60], [300, 30], [380, 90], [460, 40], [560, 120], [620, 50], [760, 40], [740, 170],
  [600, 220], [480, 180], [360, 200], [240, 240], [100, 250], [40, 330], [180, 320], [320, 300],
  [520, 300], [660, 320], [780, 290], [420, 260], [260, 150], [60, 190], [520, 20], [700, 130],
];

export function SpaceArt() {
  return (
    <g>
      <rect width="800" height="500" rx="24" fill="#2b2d6e" />
      {/* a soft band of the Milky Way across the sky */}
      <path d="M0 230Q400 70 800 150v70Q400 140 0 300z" fill="#4b4fa8" opacity="0.45" />
      {/* twinkly stars */}
      {DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 2.5 : 3.5} fill="#fff" opacity={i % 2 ? 0.7 : 1} />
      ))}
      {[[330, 140, 10], [560, 240, 8], [720, 250, 10], [200, 200, 7], [440, 120, 7]].map(([x, y, r]) => (
        <path key={`${x}`} d={star(x, y, r)} fill="#ffd23f" {...line} strokeWidth="2.5" />
      ))}
      {/* a shooting star */}
      <path d="M560 80l-70 34" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="560" cy="80" r="4" fill="#fff" />
      {/* a big striped planet, top left */}
      <circle cx="130" cy="120" r="56" fill="#f4a261" {...line} />
      <path d="M80 100Q130 92 180 100M76 128Q130 136 184 128" fill="none" stroke="#e76f51" strokeWidth="7" strokeLinecap="round" />
      <path d="M92 82Q130 76 168 82" fill="none" stroke="#f9c784" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="150" cy="148" rx="13" ry="8" fill="#e76f51" {...line} strokeWidth="3" />
      {/* a little teal planet, top right */}
      <circle cx="690" cy="86" r="22" fill="#63e6be" {...line} />
      <circle cx="682" cy="80" r="5" fill="#38d9a9" />
      {/* the moon's gray ground, with craters */}
      <path d="M0 400Q120 370 240 392T480 388T720 380Q760 378 800 386V476a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#d9dce8" />
      <path d="M0 400Q120 370 240 392T480 388T720 380Q760 378 800 386" fill="none" {...line} />
      <ellipse cx="140" cy="444" rx="40" ry="12" fill="#b8bdd0" {...line} strokeWidth="3" />
      <ellipse cx="420" cy="462" rx="56" ry="14" fill="#b8bdd0" {...line} strokeWidth="3" />
      <ellipse cx="650" cy="432" rx="34" ry="10" fill="#b8bdd0" {...line} strokeWidth="3" />
      <ellipse cx="300" cy="414" rx="18" ry="6" fill="#b8bdd0" />
      <ellipse cx="560" cy="476" rx="14" ry="5" fill="#b8bdd0" />
      <ellipse cx="740" cy="470" rx="20" ry="6" fill="#b8bdd0" />
      <path d="M40 470q10-14 22 0zM520 420q8-12 18 0z" fill="#9aa3b5" {...line} strokeWidth="3" />
    </g>
  );
}

export const SPACE_STICKERS: Sticker[] = [
  {
    id: 'rocket',
    say: 'a rocket',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M38 76q-2 14 12 22q14-8 12-22z" fill="#ff9f43" />
        <path d="M44 76q0 10 6 14q6-4 6-14z" fill="#ffd23f" stroke="none" />
        <path d="M34 54l-14 18v10l16-8zM66 54l14 18v10l-16-8z" fill="#e63946" />
        <path d="M50 6q-20 18-18 50v22h36V56q2-32-18-50z" fill="#fff" />
        <path d="M50 6q-12 10-16 24h32q-4-14-16-24z" fill="#e63946" />
        <path d="M32 70h36v8H32z" fill="#e63946" />
        <circle cx="50" cy="46" r="9" fill="#48cae4" />
        <path d="M46 42q2-3 5-3" fill="none" stroke="#fff" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'astronaut',
    say: 'an astronaut',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="22" y="36" width="56" height="40" rx="10" fill="#cfd6e6" />
        <rect x="34" y="72" width="12" height="20" rx="5" fill="#fff" />
        <rect x="54" y="72" width="12" height="20" rx="5" fill="#fff" />
        <rect x="31" y="86" width="17" height="9" rx="4" fill="#9aa3b5" />
        <rect x="52" y="86" width="17" height="9" rx="4" fill="#9aa3b5" />
        <rect x="12" y="56" width="22" height="12" rx="6" fill="#fff" transform="rotate(35 23 62)" />
        <rect x="66" y="56" width="22" height="12" rx="6" fill="#fff" transform="rotate(-35 77 62)" />
        <rect x="30" y="50" width="40" height="32" rx="12" fill="#fff" />
        <rect x="42" y="60" width="16" height="10" rx="2" fill="#48cae4" strokeWidth="3" />
        <circle cx="50" cy="30" r="22" fill="#fff" />
        <ellipse cx="50" cy="31" rx="15" ry="12" fill="#2b2d6e" />
        <path d="M40 26q4-6 10-6" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="58" cy="36" r="2" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'alien',
    say: 'an alien',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M38 24L30 8M62 24l8-16" fill="none" />
        <circle cx="30" cy="8" r="5" fill="#ffd23f" strokeWidth="3" />
        <circle cx="70" cy="8" r="5" fill="#ffd23f" strokeWidth="3" />
        <path d="M32 70l-14-10M68 70l14-10" fill="none" stroke={INK} strokeWidth="10" />
        <path d="M32 70l-14-10M68 70l14-10" fill="none" stroke="#8cc152" strokeWidth="4" />
        <path d="M28 94q-2-32 22-32t22 32z" fill="#8cc152" />
        <ellipse cx="50" cy="40" rx="26" ry="22" fill="#a9d86e" />
        <circle cx="40" cy="38" r="8" fill="#fff" strokeWidth="3" />
        <circle cx="60" cy="38" r="8" fill="#fff" strokeWidth="3" />
        <circle cx="41" cy="39" r="3.5" fill={INK} stroke="none" />
        <circle cx="61" cy="39" r="3.5" fill={INK} stroke="none" />
        <path d="M42 51q8 7 16 0" fill="none" strokeWidth="3" />
        <circle cx="30" cy="48" r="3.5" fill="#ff8fab" stroke="none" />
        <circle cx="70" cy="48" r="3.5" fill="#ff8fab" stroke="none" />
      </g>
    ),
  },
  {
    id: 'ufo',
    say: 'a flying saucer',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M38 60L24 96h52L62 60z" fill="#fff3a0" opacity="0.75" stroke="none" />
        <path d="M30 46a20 20 0 0 1 40 0z" fill="#bde0fe" />
        <circle cx="50" cy="40" r="8" fill="#8cc152" strokeWidth="3" />
        <circle cx="47" cy="39" r="1.8" fill={INK} stroke="none" />
        <circle cx="53" cy="39" r="1.8" fill={INK} stroke="none" />
        <path d="M30 46a20 20 0 0 1 40 0" fill="none" />
        <ellipse cx="50" cy="52" rx="42" ry="13" fill="#9aa3b5" />
        <path d="M14 50q36 10 72 0" fill="none" stroke="#cfd6e6" strokeWidth="4" />
        {[26, 38, 50, 62, 74].map((x, i) => (
          <circle key={x} cx={x} cy={i === 0 || i === 4 ? 56 : 59} r="3.5" fill="#ffd23f" strokeWidth="2" />
        ))}
      </g>
    ),
  },
  {
    id: 'planet',
    say: 'a planet',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <g transform="rotate(-15 50 52)">
          <ellipse cx="50" cy="52" rx="44" ry="12" fill="none" stroke={INK} strokeWidth="12" />
          <ellipse cx="50" cy="52" rx="44" ry="12" fill="none" stroke="#ffd23f" strokeWidth="5" />
        </g>
        <circle cx="50" cy="52" r="26" fill="#b197fc" stroke={INK} strokeWidth="4" />
        <path d="M28 40q22 8 44 0M27 60q23 8 46 0" fill="none" stroke="#9775fa" strokeWidth="4" />
        <g transform="rotate(-15 50 52)">
          <path d="M6 52A44 12 0 0 0 94 52" fill="none" stroke={INK} strokeWidth="12" />
          <path d="M6 52A44 12 0 0 0 94 52" fill="none" stroke="#ffd23f" strokeWidth="5" />
        </g>
      </g>
    ),
  },
  {
    id: 'moon',
    say: 'the moon',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M62 10A40 40 0 1 0 90 76A40 40 0 0 1 62 10Z" fill="#ffe066" />
        <path d="M34 44q5 5 10 0" fill="none" strokeWidth="3" />
        <path d="M34 62q6 5 12 0" fill="none" strokeWidth="3" />
        <circle cx="30" cy="54" r="4" fill="#ff8fab" stroke="none" />
      </g>
    ),
  },
  {
    id: 'star',
    say: 'a star',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d={star(50, 54, 44, 21)} fill="#ffd23f" />
        <circle cx="43" cy="52" r="3" fill={INK} stroke="none" />
        <circle cx="57" cy="52" r="3" fill={INK} stroke="none" />
        <path d="M44 60q6 5 12 0" fill="none" strokeWidth="3" />
        <circle cx="36" cy="58" r="3" fill="#ff8fab" stroke="none" />
        <circle cx="64" cy="58" r="3" fill="#ff8fab" stroke="none" />
      </g>
    ),
  },
  {
    id: 'comet',
    say: 'a comet',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 18Q30 50 8 92Q46 66 84 44z" fill="#ff9f43" />
        <path d="M64 28Q42 54 24 82Q52 62 76 42z" fill="#ffd23f" stroke="none" />
        <circle cx="70" cy="30" r="16" fill="#fff3bf" />
        <circle cx="65" cy="26" r="4" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'satellite',
    say: 'a satellite',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 52h6M60 52h6" />
        <rect x="6" y="40" width="28" height="24" rx="2" fill="#48cae4" />
        <rect x="66" y="40" width="28" height="24" rx="2" fill="#48cae4" />
        <path d="M15 40v24M25 40v24M6 52h28M75 40v24M85 40v24M66 52h28" stroke={INK} strokeWidth="2" />
        <rect x="40" y="36" width="20" height="32" rx="3" fill="#ffd23f" />
        <path d="M50 36v-6" />
        <path d="M36 22q14 16 28 0z" fill="#fff" />
        <path d="M50 22V10" strokeWidth="3" />
        <circle cx="50" cy="9" r="4" fill="#e63946" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'buggy',
    say: 'a moon buggy',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M72 48V24" />
        <path d="M64 20q8 10 16 0z" fill="#fff" strokeWidth="3" />
        <path d="M28 48V32h28l10 16z" fill="#bde0fe" />
        <rect x="12" y="46" width="76" height="16" rx="5" fill="#ff9f43" />
        {[26, 50, 74].map((x) => (
          <g key={x}>
            <circle cx={x} cy="72" r="11" fill="#5c5470" />
            <circle cx={x} cy="72" r="4" fill="#cfd6e6" strokeWidth="2.5" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'earth',
    say: 'the Earth',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="50" cy="50" r="40" fill="#48cae4" />
        <path d="M30 26Q44 18 54 30Q50 40 40 40Q38 52 26 54Q18 40 30 26ZM58 54Q72 48 78 60Q76 74 62 78Q54 66 58 54Z" fill="#8cc152" strokeWidth="3" />
        <path d="M60 22h14M22 70h16M44 88h10" stroke="#fff" strokeWidth="5" />
        <circle cx="50" cy="50" r="40" fill="none" />
      </g>
    ),
  },
  {
    id: 'flag',
    say: 'a flag',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="30" cy="91" rx="16" ry="5" fill="#9aa3b5" />
        <path d="M30 90V10" strokeWidth="5" />
        <path d="M32 14h48l-9 15 9 15H32z" fill="#e63946" />
        <path d={star(52, 29, 9)} fill="#fff" strokeWidth="2.5" />
      </g>
    ),
  },
];
