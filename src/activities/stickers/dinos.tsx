// The dinosaur page: a warm prehistoric valley with a smoking volcano, ferns, a palm tree and
// a watering hole, in an 800 x 500 box. The middle and the sky stay open, so the dinosaurs have
// room to stomp and the flying ones have room to fly. Its stickers are below.

import type { Sticker } from './stickers';

const INK = '#2b2350';
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** A clump of fern leaves fanning out from (x, y). */
function Fern({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-45, -22, 0, 22, 45].map((a, i) => (
        <path key={a} d="M0 0q-18-40 0-90q18 50 0 90z" fill={i % 2 ? '#52b788' : '#2d8a4e'} {...line} transform={`rotate(${a})`} />
      ))}
    </g>
  );
}

/** A dinosaur leg: an ink outline with the body color inside, like the farm animals' legs. */
const legs = (d: string, color: string, w = 11) => (
  <>
    <path d={d} stroke={INK} strokeWidth={w} strokeLinecap="round" />
    <path d={d} stroke={color} strokeWidth={w - 7} strokeLinecap="round" />
  </>
);

export function DinoArt() {
  return (
    <g>
      <rect width="800" height="500" rx="24" fill="#ffd8a8" />
      <path d="M0 180h800v140H0z" fill="#ffe8c2" />
      <circle cx="140" cy="80" r="40" fill="#fff3b0" />
      {/* far-away flyers */}
      <path d="M300 90l12-8 6 6 6-6 12 8M380 60l10-6 4 4 4-4 10 6" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {/* far mountains */}
      <path d="M0 320l90-110 70 60 100-110 110 120 80-70 120 90 230 20H0z" fill="#d9b48f" />
      <path d="M0 320l90-110 70 60 100-110 110 120 80-70 120 90" fill="none" {...line} />
      {/* the volcano, smoking */}
      <path d="M500 310l110-190h70l110 190z" fill="#8d6e63" {...line} />
      <path d="M610 120q35 14 70 0l-8-10h-54z" fill="#ff6b35" {...line} />
      <path d="M624 124q-10 30 2 60q10-20 8-58zM662 126q12 26 0 48q-10-24-8-46z" fill="#ff9f43" {...line} strokeWidth="3" />
      <circle cx="630" cy="88" r="18" fill="#c9c4d6" /><circle cx="660" cy="66" r="24" fill="#d8d3e4" /><circle cx="700" cy="40" r="20" fill="#e6e2ef" />
      {/* the valley floor */}
      <path d="M0 310q200-30 400-6t400 6v166a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#a3c46c" />
      <path d="M0 310q200-30 400-6t400 6" fill="none" {...line} />
      <path d="M0 400q200-24 400 0t400 0v76a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#8fb35a" />
      {/* the watering hole */}
      <ellipse cx="430" cy="440" rx="120" ry="30" fill="#6cc7e0" {...line} />
      <path d="M370 436h40M450 448h50" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      {/* footprints across the valley */}
      {[[230, 360], [270, 380], [310, 362], [350, 382]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill="#6f8f3f">
          <ellipse rx="8" ry="6" /><ellipse cx="-8" cy="-9" rx="3" ry="5" transform="rotate(-25 -8 -9)" /><ellipse cy="-12" rx="3" ry="5" /><ellipse cx="8" cy="-9" rx="3" ry="5" transform="rotate(25 8 -9)" />
        </g>
      ))}
      {/* rocks */}
      <path d="M560 380q10-30 40-26q24 4 20 26z" fill="#b8b0a2" {...line} />
      <path d="M180 470q6-20 26-18q16 2 14 18z" fill="#b8b0a2" {...line} />
      {/* palm tree and ferns */}
      <path d="M90 420q-8-100 20-190" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M90 420q-8-100 20-190" fill="none" stroke="#a0673b" strokeWidth="14" strokeLinecap="round" />
      <path d="M84 390h14M84 350h14M88 310h14M94 270h14" stroke="#7a4b1d" strokeWidth="3" strokeLinecap="round" />
      <path d="M110 230q-50-30-80 4q40 0 80-4zM110 230q50-46 100-8q-56-8-100 8zM110 230q-8-66 30-86q0 46-30 86zM110 230q40 10 66 56q-46-20-66-56zM110 230q-40 0-60 50q30-34 60-50z" fill="#52b788" {...line} />
      <Fern x={70} y={470} s={1} />
      <Fern x={730} y={470} s={1} flip />
      <Fern x={720} y={350} s={0.7} />
    </g>
  );
}

export const DINO_STICKERS: Sticker[] = [
  {
    id: 'trex',
    say: 'a T. rex',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {legs('M40 62l-4 26M54 62l4 26', '#74c69d', 13)}
        <path d="M30 88h12M54 88h12" strokeWidth="5" />
        <path d="M30 58q-14 4-26 18q18-2 32-8z" fill="#74c69d" />
        <ellipse cx="46" cy="56" rx="22" ry="16" fill="#74c69d" transform="rotate(-20 46 56)" />
        <path d="M50 44q2-16 12-20l12 10q-8 8-10 14z" fill="#74c69d" />
        <path d="M56 22q4-12 20-12h12q8 0 8 8v10q0 6-6 6H74l-4 6q-8 4-14-2z" fill="#74c69d" />
        <path d="M74 28h20" strokeWidth="3" />
        <path d="M78 28l2 4 2-4M85 28l2 4 2-4" fill="#fff" strokeWidth="2" />
        <path d="M62 48l8 6" stroke={INK} strokeWidth="7" />
        <path d="M62 48l8 6" stroke="#74c69d" strokeWidth="3" />
        <circle cx="72" cy="18" r="3" fill={INK} stroke="none" />
        <circle cx="40" cy="50" r="3" fill="#52b788" stroke="none" /><circle cx="50" cy="44" r="2.5" fill="#52b788" stroke="none" />
      </g>
    ),
  },
  {
    id: 'longneck',
    say: 'a long-neck dinosaur',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 58q18-10 24-42" fill="none" stroke={INK} strokeWidth="18" />
        <path d="M58 58q18-10 24-42" fill="none" stroke="#8ecae6" strokeWidth="10" />
        {legs('M24 66v24M36 68v22M48 68v22M58 66v24', '#8ecae6', 12)}
        <path d="M18 62q-10 6-16-2q6 12 18 10z" fill="#8ecae6" />
        <ellipse cx="40" cy="62" rx="26" ry="16" fill="#8ecae6" />
        <ellipse cx="86" cy="14" rx="11" ry="7" fill="#8ecae6" />
        <circle cx="88" cy="12" r="2.5" fill={INK} stroke="none" />
        <path d="M90 17q3 2 6-1" fill="none" strokeWidth="2.5" />
        <circle cx="32" cy="56" r="3.5" fill="#5fa8d3" stroke="none" /><circle cx="44" cy="54" r="3" fill="#5fa8d3" stroke="none" /><circle cx="52" cy="62" r="2.5" fill="#5fa8d3" stroke="none" />
      </g>
    ),
  },
  {
    id: 'triceratops',
    say: 'a triceratops',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {legs('M24 68v20M36 70v18M52 70v18M62 68v20', '#ffb703', 12)}
        <path d="M18 56q-12 0-16 8q10 0 18 4z" fill="#ffb703" />
        <ellipse cx="42" cy="58" rx="26" ry="18" fill="#ffb703" />
        <circle cx="68" cy="46" r="18" fill="#fb8500" />
        <path d="M62 34q-2-4 2-6M74 30q2-4 6-2" fill="none" stroke="#ffd23f" strokeWidth="3" />
        <path d="M76 40l16-14-6 18zM86 44l12-8-4 14z" fill="#fff8e1" strokeWidth="3" />
        <ellipse cx="80" cy="56" rx="14" ry="11" fill="#ffb703" />
        <path d="M92 52l8-2-4 8z" fill="#fff8e1" strokeWidth="3" />
        <circle cx="80" cy="51" r="2.5" fill={INK} stroke="none" />
        <path d="M84 62q4 2 8-1" fill="none" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    id: 'stegosaurus',
    say: 'a stegosaurus',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 50l4-16 10 12zM34 40l6-20 10 16zM50 36l8-20 8 20zM66 40l8-16 6 18z" fill="#f4845f" />
        {legs('M26 70v18M38 72v16M58 72v16M70 70v18', '#95d5b2', 12)}
        <path d="M10 66q10-34 44-34q30 0 36 26q-30 12-80 8z" fill="#95d5b2" />
        <path d="M12 64l-8-8M16 60l-6-12" fill="none" stroke={INK} strokeWidth="4" />
        <ellipse cx="90" cy="60" rx="9" ry="7" fill="#95d5b2" />
        <circle cx="92" cy="58" r="2.5" fill={INK} stroke="none" />
        <circle cx="44" cy="52" r="3" fill="#74c69d" stroke="none" /><circle cx="58" cy="50" r="3" fill="#74c69d" stroke="none" />
      </g>
    ),
  },
  {
    id: 'pterodactyl',
    say: 'a pterodactyl',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 46L4 26q8 24 28 32zM50 46l46-20q-8 24-28 32z" fill="#c77dff" />
        <path d="M14 34l14 16M86 34L72 50" fill="none" stroke="#a663e0" strokeWidth="3" />
        <path d="M44 66l-4 8M56 66l4 8" strokeWidth="4" />
        <ellipse cx="50" cy="52" rx="9" ry="15" fill="#c77dff" />
        <path d="M46 30l-12-10 10 4z" fill="#ff8fab" />
        <path d="M44 34q0-12 10-12q6 0 8 4l18 4-18 4q-4 8-18 0z" fill="#c77dff" />
        <circle cx="53" cy="28" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'ankylosaurus',
    say: 'an ankylosaurus',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {legs('M28 72v16M40 74v14M60 74v14M72 72v16', '#e0b04a', 12)}
        <path d="M18 66q-8 0-10-8" fill="none" stroke={INK} strokeWidth="9" />
        <path d="M18 66q-8 0-10-8" fill="none" stroke="#e0b04a" strokeWidth="4" />
        <ellipse cx="8" cy="54" rx="8" ry="7" fill="#c98a2e" />
        <path d="M14 72q4-34 40-34t36 30q-36 10-76 4z" fill="#e0b04a" />
        <path d="M26 46l-2-8 8 4zM40 40l0-9 7 6zM56 38l2-9 5 8zM72 42l5-8 2 9z" fill="#fff8e1" strokeWidth="3" />
        <circle cx="38" cy="56" r="4" fill="#c98a2e" stroke="none" /><circle cx="54" cy="52" r="4" fill="#c98a2e" stroke="none" /><circle cx="68" cy="58" r="4" fill="#c98a2e" stroke="none" />
        <ellipse cx="90" cy="66" rx="9" ry="7" fill="#e0b04a" />
        <circle cx="92" cy="64" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'babydino',
    say: 'a baby dinosaur',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="50" cy="44" r="18" fill="#74c69d" />
        <path d="M36 30l7-8 7 6 7-6 7 8q-14-8-28 0z" fill="#fff8e1" strokeWidth="3" />
        <circle cx="44" cy="42" r="2.5" fill={INK} stroke="none" />
        <circle cx="56" cy="42" r="2.5" fill={INK} stroke="none" />
        <path d="M44 50q6 5 12 0" fill="none" strokeWidth="3" />
        <path d="M22 60q0 34 28 34t28-34l-7-6-7 6-7-6-7 6-7-6-7 6-7-6z" fill="#fff8e1" />
        <circle cx="38" cy="76" r="4" fill="#b5e48c" stroke="none" /><circle cx="60" cy="82" r="3" fill="#b5e48c" stroke="none" /><circle cx="56" cy="68" r="3" fill="#b5e48c" stroke="none" />
      </g>
    ),
  },
  {
    id: 'eggs',
    say: 'dinosaur eggs',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="50" cy="44" rx="13" ry="17" fill="#fff8e1" />
        <ellipse cx="34" cy="56" rx="13" ry="17" fill="#ffe8a3" />
        <ellipse cx="66" cy="56" rx="13" ry="17" fill="#d0f0c0" />
        <circle cx="30" cy="50" r="3" fill="#f4c27a" stroke="none" /><circle cx="70" cy="50" r="3" fill="#95d5b2" stroke="none" /><circle cx="52" cy="36" r="3" fill="#f4c27a" stroke="none" />
        <path d="M10 66q40 34 80 0q-40 12-80 0z" fill="#a0673b" />
        <path d="M16 70l14 6M40 78l16-2M66 76l16-6" fill="none" stroke="#7a4b1d" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'volcano',
    say: 'a volcano',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="44" cy="20" r="9" fill="#c9c4d6" stroke="none" />
        <circle cx="58" cy="12" r="10" fill="#d8d3e4" stroke="none" />
        <circle cx="72" cy="18" r="7" fill="#e6e2ef" stroke="none" />
        <path d="M6 92l28-56h32l28 56z" fill="#8d6e63" />
        <path d="M34 36q16 8 32 0l-4-6H38z" fill="#ff6b35" />
        <path d="M40 40q-6 16 2 28q6-12 4-28zM58 40q8 14 0 26q-6-12-4-26z" fill="#ff9f43" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'palm',
    say: 'a palm tree',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M46 94q-4-30 6-54" fill="none" stroke={INK} strokeWidth="14" />
        <path d="M46 94q-4-30 6-54" fill="none" stroke="#a0673b" strokeWidth="7" />
        <path d="M52 40q-26-16-44 2q22 0 44-2zM52 40q26-20 44-2q-24-4-44 2zM52 40q-4-30 14-38q0 22-14 38zM52 40q-20 6-28 26q14-18 28-26zM52 40q20 4 30 26q-16-16-30-26z" fill="#52b788" stroke={INK} strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'bone',
    say: 'a dinosaur bone',
    art: (
      <g transform="rotate(-30 50 50)">
        <path d="M22 40a11 11 0 1 1 6-18a11 11 0 1 1 14 10v36a11 11 0 1 1-14 10a11 11 0 1 1-6-18z" fill="none" />
        <path d="M30 44h40" stroke={INK} strokeWidth="22" strokeLinecap="round" />
        <path d="M30 44h40" stroke="#fff8e1" strokeWidth="14" strokeLinecap="round" />
        <circle cx="22" cy="36" r="10" fill="#fff8e1" stroke={INK} strokeWidth="4" />
        <circle cx="22" cy="52" r="10" fill="#fff8e1" stroke={INK} strokeWidth="4" />
        <circle cx="78" cy="36" r="10" fill="#fff8e1" stroke={INK} strokeWidth="4" />
        <circle cx="78" cy="52" r="10" fill="#fff8e1" stroke={INK} strokeWidth="4" />
        <path d="M28 44h44" stroke="#fff8e1" strokeWidth="12" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'footprint',
    say: 'a dinosaur footprint',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        {[-30, 0, 30].map((a) => (
          <path key={a} d="M40 64q2-28 10-46q8 18 10 46z" fill="#a0673b" transform={`rotate(${a} 50 70)`} />
        ))}
        <ellipse cx="50" cy="74" rx="20" ry="17" fill="#a0673b" />
      </g>
    ),
  },
];
