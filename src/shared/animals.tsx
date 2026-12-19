import type { ReactNode } from 'react';

// The animals: card faces for the memory game and friends in the word games. Every animal is an original drawing made for this app,
// in a 200 x 200 box, in the same soft outlined style as Kitty and Owl.
const INK = '#4a3d66';
const EYE = '#2e2448';
const L = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const T = { stroke: INK, strokeWidth: 4, strokeLinecap: 'round', fill: 'none' } as const;

// `name` is what the voice calls them; `word` is what she reads or spells (short, capital letters).
export type Animal = { id: string; name: string; word: string; bg: string; art: ReactNode };

/** Two round shiny eyes. */
const Eyes = ({ x1, x2, y, r = 9 }: { x1: number; x2: number; y: number; r?: number }) => (
  <g>
    <ellipse fill={EYE} cx={x1} cy={y} rx={r} ry={r * 1.15} />
    <ellipse fill={EYE} cx={x2} cy={y} rx={r} ry={r * 1.15} />
    <circle fill="#fff" cx={x1 + r * 0.3} cy={y - r * 0.45} r={r * 0.36} />
    <circle fill="#fff" cx={x2 + r * 0.3} cy={y - r * 0.45} r={r * 0.36} />
  </g>
);
const Cheeks = ({ x1, x2, y }: { x1: number; x2: number; y: number }) => (
  <g fill="#ffb3cf" opacity="0.8">
    <ellipse cx={x1} cy={y} rx="11" ry="7" />
    <ellipse cx={x2} cy={y} rx="11" ry="7" />
  </g>
);
const Smile = ({ x, y }: { x: number; y: number }) => <path {...T} d={`M${x - 9} ${y}q4.5 6 9 0q4.5 6 9 0`} />;

// Kitty, the same friend who sits in the corner: white, pink bow, pink dress.
const kitty = (
  <g transform="translate(-10 2)">
    <path {...L} fill="#ff9cc6" d="M78 150h64c10 0 16 6 18 14l6 40H54l6-40c2-8 8-14 18-14z" />
    <g fill="#fff" opacity=".85"><circle cx="88" cy="176" r="4" /><circle cx="132" cy="174" r="4" /><circle cx="110" cy="190" r="4" /></g>
    <path {...L} fill="#e8457f" d="M110 160l-13-8v16zM110 160l13-8v16z" />
    <path {...L} fill="#fff" d="M58 60l6-44c1-5 6-6 9-3l29 26z" />
    <path {...L} fill="#fff" d="M162 60l-6-44c-1-5-6-6-9-3l-29 26z" />
    <path fill="#ffc2d9" d="M65 52l4-29l20 18zM155 52l-4-29l-20 18z" />
    <ellipse {...L} fill="#fff" cx="110" cy="96" rx="62" ry="54" />
    <g transform="translate(110 44)">
      <path {...L} fill="#e8457f" d="M0 0c-6-12-20-12-20 0s14 12 20 0zM0 0c6-12 20-12 20 0s-14 12-20 0z" />
      <circle {...L} fill="#ff7aa8" r="5" />
    </g>
    <Cheeks x1={72} x2={148} y={116} />
    <path fill="#ff7aa8" d="M104 106h12l-6 7z" />
    <path {...T} strokeWidth="2.5" d="M56 108l-18-3M57 117l-17 3M164 108l18-3M163 117l17 3" />
    <Eyes x1={88} x2={132} y={95} r={10} />
    <Smile x={110} y={119} />
  </g>
);

// Owl, the fluffy blue friend from the corner.
const owl = (
  <g transform="translate(100 14) scale(1.3) translate(-235 -122)">
    <g strokeWidth="4">
      <path {...L} strokeWidth="4" fill="#ffa53b" d="M222 244l-6 8M226 245v9M230 244l6 8M240 244l-6 8M244 245v9M248 244l6 8" stroke="#e9862a" />
      <path {...L} strokeWidth="4" fill="#4f8fe8" d="M196 176c-14 10-18 36-8 54c8-4 14-18 14-34z" />
      <path {...L} strokeWidth="4" fill="#4f8fe8" d="M274 176c14 10 18 36 8 54c-8-4-14-18-14-34z" />
      <path {...L} strokeWidth="4" fill="#6fb0ff" d="M235 128c-12 0-20 4-26 10l-8-16c-2 8-1 16 2 22c-10 12-14 28-12 46c3 34 20 56 44 56s41-22 44-56c2-18-2-34-12-46c3-6 4-14 2-22l-8 16c-6-6-14-10-26-10z" />
      <path {...L} strokeWidth="4" fill="#6fb0ff" d="M226 131q4-10 9-4q5-8 9 4" />
      <path fill="#e6f3ff" d="M235 192c-18 0-26 18-24 34c2 12 12 20 24 20s22-8 24-20c2-16-6-34-24-34z" />
      <path {...T} strokeWidth="2.5" stroke="#9cc6f5" d="M226 210l4 4l4-4M238 210l4 4l4-4M232 224l4 4l4-4" />
      <path fill="#a9d1ff" d="M235 160c-6-10-36-10-38 12c-1 16 18 22 38 12c20 10 39 4 38-12c-2-22-32-22-38-12z" />
      <circle {...L} strokeWidth="3.5" fill="#fff" cx="218" cy="172" r="13" />
      <circle {...L} strokeWidth="3.5" fill="#fff" cx="252" cy="172" r="13" />
      <circle fill={EYE} cx="220" cy="173" r="6.5" /><circle fill={EYE} cx="250" cy="173" r="6.5" />
      <circle fill="#fff" cx="222" cy="170" r="2" /><circle fill="#fff" cx="252" cy="170" r="2" />
      <path {...L} strokeWidth="3.5" fill="#ffb03b" d="M229 183h12l-6 10z" />
    </g>
  </g>
);

const turtle = (
  <g>
    <path {...L} fill="#a6e3a1" d="M140 112c4-22 50-30 50 0c0 18-20 26-38 20z" />
    <path {...L} fill="#a6e3a1" d="M44 132l-8 28c-1 6 2 9 8 9h12c5 0 8-3 8-8v-25zM112 136v25c0 5 3 8 8 8h12c6 0 9-3 8-9l-8-28z" />
    <path {...L} fill="#a6e3a1" d="M22 132l-14 8l18 4z" />
    <path {...L} fill="#4fb36a" d="M18 136c0-48 30-80 72-80s72 32 72 80z" />
    <path fill="#86d68a" d="M74 76h32l14 26l-14 26H74L60 102zM28 128c2-20 8-34 18-44l12 18l-12 26zM152 128c-2-20-8-34-18-44l-12 18l12 26z" />
    <path {...L} fill="#3d9a57" d="M10 132h160a8 8 0 0 1 0 16H10a8 8 0 0 1 0-16z" />
    <ellipse fill={EYE} cx="172" cy="104" rx="6.5" ry="8" />
    <circle fill="#fff" cx="174" cy="100" r="2.4" />
    <path {...T} d="M168 120q8 6 16-2" />
    <ellipse fill="#ffb3cf" opacity=".8" cx="158" cy="118" rx="7" ry="5" />
  </g>
);

// A plain tiger cub: orange with stripes, and no clothes.
const tiger = (
  <g>
    <circle {...L} fill="#ff9a3c" cx="52" cy="56" r="24" />
    <circle {...L} fill="#ff9a3c" cx="148" cy="56" r="24" />
    <circle fill="#ffd9b3" cx="52" cy="58" r="12" />
    <circle fill="#ffd9b3" cx="148" cy="58" r="12" />
    <ellipse {...L} fill="#ff9a3c" cx="100" cy="110" rx="74" ry="64" />
    <path {...T} strokeWidth="7" d="M100 50v18M82 53l5 15M118 53l-5 15M27 100h18M29 120h16M173 100h-18M171 120h-16" />
    <ellipse fill="#fff" cx="100" cy="140" rx="38" ry="28" />
    <Eyes x1={74} x2={126} y={100} />
    <path {...L} strokeWidth="3.5" fill="#c4506a" d="M89 126h22l-11 11z" />
    <path {...T} d="M100 137v6M88 146q6 6 12 0q6 6 12 0" />
  </g>
);

// A little brown-and-cream puppy with floppy ears.
const puppy = (
  <g>
    <path {...L} fill="#8b5a3c" d="M56 54c-30 4-40 40-34 72c3 14 18 16 24 4c8-18 14-40 18-64z" />
    <path {...L} fill="#8b5a3c" d="M144 54c30 4 40 40 34 72c-3 14-18 16-24 4c-8-18-14-40-18-64z" />
    <ellipse {...L} fill="#f1d4ad" cx="100" cy="104" rx="60" ry="62" />
    <ellipse fill="#c98f5e" cx="126" cy="92" rx="20" ry="22" />
    <ellipse fill="#fff8ee" cx="100" cy="138" rx="32" ry="24" />
    <Eyes x1={76} x2={124} y={94} />
    <ellipse fill={EYE} cx="100" cy="124" rx="13" ry="9" />
    <circle fill="#fff" cx="96" cy="121" r="2.6" />
    <path {...T} d="M100 133v6M88 142q6 6 12 0q6 6 12 0" />
    <path {...L} strokeWidth="3.5" fill="#ff7aa8" d="M94 148h12v8a6 6 0 0 1-12 0z" />
  </g>
);

const bunny = (
  <g>
    <ellipse {...L} fill="#f4f0f8" cx="74" cy="52" rx="17" ry="44" transform="rotate(-10 74 52)" />
    <ellipse {...L} fill="#f4f0f8" cx="126" cy="52" rx="17" ry="44" transform="rotate(10 126 52)" />
    <ellipse fill="#ffc2d9" cx="74" cy="56" rx="8" ry="30" transform="rotate(-10 74 56)" />
    <ellipse fill="#ffc2d9" cx="126" cy="56" rx="8" ry="30" transform="rotate(10 126 56)" />
    <ellipse {...L} fill="#f4f0f8" cx="100" cy="126" rx="62" ry="54" />
    <Cheeks x1={64} x2={136} y={140} />
    <Eyes x1={78} x2={122} y={118} />
    <path fill="#ff7aa8" d="M93 134h14l-7 8z" />
    <path {...T} d="M100 142v6M90 150q5 5 10 0q5 5 10 0" />
    <path {...L} strokeWidth="3" fill="#fff" d="M94 152h12v11h-12z" />
    <path {...T} strokeWidth="2.5" d="M48 136l-20-3M50 146l-18 4M152 136l20-3M150 146l18 4" />
  </g>
);

const piglet = (
  <g>
    <path {...L} fill="#ff9fbf" d="M44 72l4-42l34 24zM156 72l-4-42l-34 24z" />
    <ellipse {...L} fill="#ffb8d0" cx="100" cy="110" rx="70" ry="62" />
    <Cheeks x1={58} x2={142} y={128} />
    <Eyes x1={74} x2={126} y={94} />
    <ellipse {...L} fill="#ff8fb4" cx="100" cy="130" rx="28" ry="20" />
    <ellipse fill="#c4506a" cx="90" cy="130" rx="5" ry="7" />
    <ellipse fill="#c4506a" cx="110" cy="130" rx="5" ry="7" />
    <path {...T} d="M88 158q12 8 24 0" />
  </g>
);

const duckling = (
  <g>
    <ellipse {...L} fill="#ffd94a" cx="110" cy="146" rx="66" ry="42" />
    <path {...L} fill="#f5c11f" d="M96 140q24-10 46 6q-18 18-46 6z" />
    <circle {...L} fill="#ffd94a" cx="84" cy="80" r="46" />
    <path {...L} fill="#ffd94a" d="M80 36q2-14 10-6q6-10 8 6" />
    <path {...L} fill="#ff9a3c" d="M38 84q-24 0-22 8q4 10 30 6z" />
    <ellipse fill={EYE} cx="70" cy="70" rx="8" ry="9.5" />
    <circle fill="#fff" cx="73" cy="66" r="3" />
    <ellipse fill="#ffb3cf" opacity=".8" cx="84" cy="94" rx="10" ry="6" />
    <path {...L} strokeWidth="4" fill="#ff9a3c" d="M82 186l-12 8h26zM130 186l-12 8h26z" />
  </g>
);

const frog = (
  <g>
    <circle {...L} fill="#7ed957" cx="62" cy="64" r="30" />
    <circle {...L} fill="#7ed957" cx="138" cy="64" r="30" />
    <ellipse {...L} fill="#7ed957" cx="100" cy="118" rx="80" ry="58" />
    <circle fill="#fff" cx="62" cy="62" r="20" />
    <circle fill="#fff" cx="138" cy="62" r="20" />
    <Eyes x1={64} x2={136} y={64} r={10} />
    <Cheeks x1={44} x2={156} y={124} />
    <path {...T} d="M60 124q40 34 80 0" />
    <circle fill="#3d9a57" cx="92" cy="104" r="3" />
    <circle fill="#3d9a57" cx="108" cy="104" r="3" />
  </g>
);

const elephant = (
  <g>
    <path {...L} fill="#9fb0d6" d="M56 64c-36-14-52 20-46 52c4 22 24 32 46 24z" />
    <path {...L} fill="#9fb0d6" d="M144 64c36-14 52 20 46 52c-4 22-24 32-46 24z" />
    <path fill="#ffc2d9" d="M50 78c-22-6-30 14-26 34c2 12 14 18 26 14z" />
    <path fill="#ffc2d9" d="M150 78c22-6 30 14 26 34c-2 12-14 18-26 14z" />
    <ellipse {...L} fill="#b4c2e3" cx="100" cy="98" rx="54" ry="56" />
    <path {...L} fill="#b4c2e3" d="M86 128c0 26 2 46 18 54c10 4 16-2 10-8c-8-6-10-24-8-46z" />
    <Cheeks x1={66} x2={134} y={118} />
    <Eyes x1={78} x2={122} y={92} />
    <path {...T} strokeWidth="3" d="M94 146h12M94 160h14" />
  </g>
);

const lion = (
  <g>
    <path {...L} fill="#e88a2e" d="M100 14l16 16l22-6l6 22l22 6l-6 22l16 16l-16 16l6 22l-22 6l-6 22l-22-6l-16 16l-16-16l-22 6l-6-22l-22-6l6-22l-16-16l16-16l-6-22l22-6l6-22l22 6z" />
    <circle {...L} fill="#ffc94a" cx="62" cy="58" r="13" />
    <circle {...L} fill="#ffc94a" cx="138" cy="58" r="13" />
    <circle {...L} fill="#ffc94a" cx="100" cy="102" r="54" />
    <ellipse fill="#fff1c9" cx="100" cy="124" rx="28" ry="20" />
    <Eyes x1={80} x2={120} y={92} />
    <path {...L} strokeWidth="3.5" fill="#a8553a" d="M90 112h20l-10 10z" />
    <path {...T} d="M100 122v5M90 130q5 5 10 0q5 5 10 0" />
  </g>
);

const panda = (
  <g>
    <circle {...L} fill="#3a3550" cx="52" cy="52" r="22" />
    <circle {...L} fill="#3a3550" cx="148" cy="52" r="22" />
    <ellipse {...L} fill="#fff" cx="100" cy="108" rx="70" ry="62" />
    <ellipse fill="#3a3550" cx="72" cy="100" rx="18" ry="22" transform="rotate(25 72 100)" />
    <ellipse fill="#3a3550" cx="128" cy="100" rx="18" ry="22" transform="rotate(-25 128 100)" />
    <circle fill="#fff" cx="74" cy="98" r="8" />
    <circle fill="#fff" cx="126" cy="98" r="8" />
    <circle fill={EYE} cx="75" cy="99" r="5" />
    <circle fill={EYE} cx="125" cy="99" r="5" />
    <Cheeks x1={54} x2={146} y={132} />
    <ellipse fill={EYE} cx="100" cy="128" rx="11" ry="7" />
    <path {...T} d="M100 134v5M90 142q5 5 10 0q5 5 10 0" />
  </g>
);


/** All the animals. A game picks as many as it needs, at random. */
export const ANIMALS: Animal[] = [
  { id: 'kitty', name: 'Kitty', word: 'KITTY', bg: '#ffe3ef', art: kitty },
  { id: 'owl', name: 'Owl', word: 'OWL', bg: '#e2f0ff', art: owl },
  { id: 'turtle', name: 'Turtle', word: 'TURTLE', bg: '#e4f7df', art: turtle },
  { id: 'tiger', name: 'Tiger', word: 'TIGER', bg: '#fff0dc', art: tiger },
  { id: 'puppy', name: 'Puppy', word: 'PUPPY', bg: '#f6ecdf', art: puppy },
  { id: 'bunny', name: 'Bunny', word: 'BUNNY', bg: '#efe8ff', art: bunny },
  { id: 'piglet', name: 'Piggy', word: 'PIG', bg: '#fff3d6', art: piglet },
  { id: 'duck', name: 'Duck', word: 'DUCK', bg: '#dff4ff', art: duckling },
  { id: 'frog', name: 'Frog', word: 'FROG', bg: '#fff6c9', art: frog },
  { id: 'elephant', name: 'Elephant', word: 'ELEPHANT', bg: '#fde7f0', art: elephant },
  { id: 'lion', name: 'Lion', word: 'LION', bg: '#e8f7ef', art: lion },
  { id: 'panda', name: 'Panda', word: 'PANDA', bg: '#e6f3e1', art: panda },
];
