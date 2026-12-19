// The beach page: a big blue sea under a sunny sky, with sand along the bottom, in an 800 x 500
// box. The sea is tall so the boats, fish, dolphins and turtles have room to swim, and the sand
// is open for the sandcastle and beach toys. Its stickers are below.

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

export function BeachArt() {
  return (
    <g>
      <rect width="800" height="500" rx="24" fill="#bde0fe" />
      {/* sun, clouds and seagulls */}
      <circle cx="700" cy="64" r="38" fill="#ffd23f" />
      <path d="M700 12v-8M700 116v8M648 64h-8M752 64h8M663 27l-6-6M737 101l6 6M737 27l6-6M663 101l-6 6" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" />
      <path d="M120 70q30-50 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <path d="M400 50q24-40 48 0q32-16 40 16q-48 8-88 0q-16-8 0-16z" fill="#fff" />
      <path d="M290 80q10-10 20 0q10-10 20 0M540 60q8-8 16 0q8-8 16 0M580 90q8-8 16 0q8-8 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* the sea, deeper toward the bottom */}
      <path d="M0 130h800v240H0z" fill="#48cae4" />
      <path d="M0 230q100-12 200 0t200 0t200 0t200 0v140H0z" fill="#2fb4d6" />
      <path d="M0 130h800" stroke="#90e0ef" strokeWidth="6" />
      <path d="M60 170h30M240 160h24M470 180h30M650 165h26M140 280h26M380 300h30M600 270h28M730 310h24" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      {/* a little island far away */}
      <path d="M540 132q40-30 80 0z" fill="#8cc152" {...line} strokeWidth="3" />
      {/* sand, with foam where the waves come in */}
      <path d="M0 360q100-24 200-6t200 6t200-6t200 6v116a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#ffe8a3" />
      <path d="M0 360q100-24 200-6t200 6t200-6t200 6" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      <path d="M0 430q200-14 400 0t400 0" fill="none" stroke="#f9d987" strokeWidth="5" />
      {/* palm tree on the left */}
      <path d="M40 420q-6-110 34-200" fill="none" stroke="#a0673b" strokeWidth="18" strokeLinecap="round" />
      <path d="M38 400l14-4M40 360l14-4M44 320l14-4M52 280l14-4M62 240l12-4" stroke="#7a4b1d" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 220q-50-30-68 10q40 0 68-10zM74 220q60-50 110-10q-60-10-110 10zM74 220q-10-70 30-90q0 50-30 90zM74 220q40 10 70 60q-50-20-70-60z" fill="#52b788" {...line} />
      <circle cx="68" cy="230" r="9" fill="#8d6e63" {...line} strokeWidth="3" /><circle cx="84" cy="232" r="9" fill="#8d6e63" {...line} strokeWidth="3" />
      {/* shells and pebbles in the sand */}
      <path d="M300 470q12-22 24 0z" fill="#ff8fab" {...line} strokeWidth="3" />
      <path d="M560 480q10-18 20 0z" fill="#fff" {...line} strokeWidth="3" />
      <path d={star(720, 460, 12)} fill="#ff9f43" {...line} strokeWidth="3" />
      <ellipse cx="200" cy="476" rx="10" ry="6" fill="#d6c3a5" />
      <ellipse cx="440" cy="400" rx="8" ry="5" fill="#d6c3a5" />
    </g>
  );
}

export const BEACH_STICKERS: Sticker[] = [
  {
    id: 'sailboat',
    say: 'a boat',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 64V12" strokeWidth="4" />
        <path d="M54 14v46h32z" fill="#fff" />
        <path d="M46 22v38H20z" fill="#ffd23f" />
        <path d="M50 12l14 5-14 5z" fill="#e63946" strokeWidth="3" />
        <path d="M10 64h80l-12 20H22z" fill="#e63946" />
        <path d="M18 72h64" stroke="#fff" strokeWidth="4" />
        <path d="M6 92q11-6 22 0t22 0t22 0t22 0" fill="none" stroke="#48cae4" strokeWidth="5" />
      </g>
    ),
  },
  {
    id: 'fish',
    say: 'a fish',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M66 50l24-18v36z" fill="#ff9f43" />
        <path d="M34 34q10-16 24-4" fill="#ff9f43" />
        <ellipse cx="42" cy="50" rx="28" ry="20" fill="#ffb703" />
        <path d="M50 32q-8 18 0 36" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M58 34q-6 16 0 32" fill="none" stroke="#fff" strokeWidth="4" />
        <circle cx="28" cy="46" r="6" fill="#fff" strokeWidth="3" />
        <circle cx="27" cy="46" r="2.5" fill={INK} stroke="none" />
        <path d="M16 56q4 3 8 0" fill="none" strokeWidth="3" />
        <path d="M40 60l-4 10 10-6" fill="#ff9f43" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'dolphin',
    say: 'a dolphin',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M86 46l10-14-1 17 5 12-14-9z" fill="#6fa8e8" />
        <path d="M46 30q4-16 18-16q-6 8-4 18z" fill="#6fa8e8" />
        <path d="M14 50c6-18 26-24 46-22c16 2 26 10 30 20c-10 6-26 10-44 10c-14 0-24-2-32-8z" fill="#7fb8f0" />
        <path d="M14 50l-10 2 10 5" fill="#7fb8f0" />
        <path d="M20 54q30 10 64-4q-24 16-64 4z" fill="#dbe9fb" stroke="none" />
        <path d="M44 58l-6 14 16-10" fill="#6fa8e8" />
        <circle cx="26" cy="44" r="2.5" fill={INK} stroke="none" />
        <path d="M12 54q6 4 12 2" fill="none" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'turtle',
    say: 'a turtle',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="30" cy="70" rx="12" ry="6" fill="#8cc152" transform="rotate(30 30 70)" />
        <ellipse cx="68" cy="72" rx="12" ry="6" fill="#8cc152" transform="rotate(-30 68 72)" />
        <path d="M14 58l-8 4 8 4" fill="#8cc152" />
        <ellipse cx="84" cy="52" rx="12" ry="10" fill="#8cc152" />
        <path d="M16 60q2-34 34-34t34 26q-10 10-34 10t-34-2z" fill="#3fa65b" />
        <path d="M30 40l10 10h18l10-10M40 50l-6 10M58 50l6 10M48 28v22" fill="none" stroke="#2d6a4f" strokeWidth="3" />
        <path d="M16 60q34 8 68-6" fill="none" stroke="#ffe8a3" strokeWidth="5" />
        <circle cx="88" cy="49" r="2.5" fill={INK} stroke="none" />
        <path d="M86 56q4 3 7 0" fill="none" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    id: 'crab',
    say: 'a crab',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M28 64l-14 8M28 70l-12 12M72 64l14 8M72 70l12 12M34 52L20 38M66 52l14-14" fill="none" stroke="#e63946" strokeWidth="5" />
        <path d="M18 20a12 12 0 1 0 8 18l-8-6z" fill="#e63946" />
        <path d="M82 20a12 12 0 1 1-8 18l8-6z" fill="#e63946" />
        <path d="M42 50l-2-16M58 50l2-16" />
        <ellipse cx="50" cy="62" rx="26" ry="16" fill="#e63946" />
        <circle cx="40" cy="32" r="6" fill="#fff" strokeWidth="3" />
        <circle cx="60" cy="32" r="6" fill="#fff" strokeWidth="3" />
        <circle cx="40" cy="32" r="2.5" fill={INK} stroke="none" />
        <circle cx="60" cy="32" r="2.5" fill={INK} stroke="none" />
        <path d="M44 64q6 5 12 0" fill="none" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'starfish',
    say: 'a starfish',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d={star(50, 54, 42, 20)} fill="#ff9f43" />
        <circle cx="50" cy="26" r="2.5" fill="#ffd23f" stroke="none" />
        <circle cx="24" cy="46" r="2.5" fill="#ffd23f" stroke="none" />
        <circle cx="76" cy="46" r="2.5" fill="#ffd23f" stroke="none" />
        <circle cx="34" cy="76" r="2.5" fill="#ffd23f" stroke="none" />
        <circle cx="66" cy="76" r="2.5" fill="#ffd23f" stroke="none" />
        <circle cx="44" cy="50" r="2.5" fill={INK} stroke="none" />
        <circle cx="56" cy="50" r="2.5" fill={INK} stroke="none" />
        <path d="M45 58q5 4 10 0" fill="none" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'sandcastle',
    say: 'a sandcastle',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 20V6" strokeWidth="3" />
        <path d="M50 6l14 5-14 5z" fill="#e63946" strokeWidth="3" />
        <path d="M14 34v-8h6v4h6v-4h6v8M68 34v-8h6v4h6v-4h6v8M38 22v-6h6v4h12v-4h6v6" fill="#f4c27a" strokeWidth="3" />
        <rect x="14" y="34" width="18" height="56" fill="#f4c27a" />
        <rect x="68" y="34" width="18" height="56" fill="#f4c27a" />
        <rect x="38" y="22" width="24" height="68" fill="#f4c27a" />
        <rect x="30" y="56" width="40" height="34" fill="#f4c27a" />
        <path d="M42 90V76a8 8 0 0 1 16 0v14z" fill="#a0673b" strokeWidth="3" />
        <circle cx="50" cy="40" r="4" fill="#a0673b" strokeWidth="2" />
        <path d="M18 64h10M72 48h10M34 66h4M62 66h4" stroke="#e0a05a" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'umbrella',
    say: 'a beach umbrella',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 24L58 94" stroke={INK} strokeWidth="9" />
        <path d="M50 24L58 94" stroke="#fff" strokeWidth="3" />
        <path d="M8 50q42-50 84 0q-10-8-21 0t-21 0t-21 0t-21 0z" fill="#e63946" stroke={INK} strokeWidth="4" />
        <path d="M50 18q-14 14-21 32q11-8 21 0q-8-14 0-32zM50 18q14 14 21 32q-11-8-21 0q8-14 0-32z" fill="#fff" />
        <path d="M8 50q42-50 84 0q-10-8-21 0t-21 0t-21 0t-21 0z" fill="none" stroke={INK} strokeWidth="4" />
        <circle cx="50" cy="16" r="5" fill="#ffd23f" stroke={INK} strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'beachball',
    say: 'a beach ball',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <circle cx="50" cy="50" r="38" fill="#fff" />
        <path d="M50 12q-24 38 0 76q-38-6-38-38t38-38z" fill="#e63946" stroke="none" />
        <path d="M50 12q24 38 0 76q38-6 38-38t-38-38z" fill="#48cae4" stroke="none" />
        <path d="M50 12q-14 38 0 76q14-38 0-76z" fill="#ffd23f" stroke="none" />
        <path d="M50 12q-24 38 0 76M50 12q24 38 0 76M50 12q-14 38 0 76M50 12q14 38 0 76" fill="none" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="38" fill="none" />
        <circle cx="50" cy="14" r="5" fill="#fff" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'bucket',
    say: 'a bucket and spade',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M82 8L68 54" stroke={INK} strokeWidth="9" />
        <path d="M82 8L68 54" stroke="#ffd23f" strokeWidth="3" />
        <path d="M60 50l18 6-6 22q-12 0-16-8z" fill="#ffd23f" stroke={INK} strokeWidth="4" />
        <path d="M24 42q22-36 44 0" fill="none" stroke={INK} strokeWidth="4" />
        <path d="M24 46h46l-7 46H31z" fill="#48cae4" stroke={INK} strokeWidth="4" />
        <rect x="20" y="40" width="54" height="10" rx="4" fill="#0096c7" stroke={INK} strokeWidth="4" />
        <path d="M38 64l4 8 8-2-4 8" fill="none" stroke="#fff" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'shell',
    say: 'a shell',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M40 84h20l-10 8z" fill="#ff8fab" />
        <path d="M50 84L16 52q0-36 34-40q34 4 34 40z" fill="#ffb3c7" />
        <path d="M50 82L26 34M50 82L38 18M50 82V14M50 82l12-64M50 82l24-48" fill="none" stroke="#e8457f" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'icecream',
    say: 'an ice cream',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 50l18 44 18-44z" fill="#f4c27a" />
        <path d="M38 60l20 14M42 72l12-10M36 54l26 2" fill="none" stroke="#c99a2e" strokeWidth="3" />
        <circle cx="50" cy="26" r="14" fill="#b5e48c" />
        <path d="M30 52a20 20 0 0 1 40 0q-5 6-10 0t-10 0t-10 0t-10 0z" fill="#ffb3c7" />
        <circle cx="50" cy="10" r="5" fill="#e63946" />
        <path d="M50 5q2-6 8-6" fill="none" strokeWidth="2.5" />
      </g>
    ),
  },
];
