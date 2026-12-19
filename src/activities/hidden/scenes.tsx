import type { ReactNode } from 'react';

// The hidden-picture scenes, each in an 800 x 500 box. `back` is drawn first, then the hidden
// things, then `front`, so a bush or a bowl rim can hide part of a thing. Each thing is a food
// (100 box) or an animal (200 box) from the shared sets, placed by its center.

export type Thing = { id: string; x: number; y: number };
export type Scene = { id: string; say: string; things: Thing[]; back: ReactNode; front: ReactNode };

const INK = '#2b2350';
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

const kitchen: Scene = {
  id: 'kitchen',
  say: 'the kitchen',
  things: [
    { id: 'lemon', x: 150, y: 268 },
    { id: 'egg', x: 205, y: 118 },
    { id: 'fish', x: 520, y: 312 },
    { id: 'kitty', x: 520, y: 428 },
    { id: 'owl', x: 650, y: 125 },
    { id: 'corn', x: 372, y: 270 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#fde2e4" />
      <rect y="360" width="800" height="140" fill="#c7b8ea" />
      <path d="M0 400h800M0 440h800M0 480h800M100 360v140M200 360v140M300 360v140M400 360v140M500 360v140M600 360v140M700 360v140" stroke="#b4a3e0" strokeWidth="3" />
      {/* window */}
      <rect x="560" y="60" width="180" height="140" rx="10" fill="#bde0fe" {...line} />
      <circle cx="700" cy="100" r="18" fill="#ffd23f" />
      <path d="M560 150q40-30 90 0t90 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      {/* shelf with jars */}
      <rect x="60" y="150" width="260" height="14" rx="4" fill="#8d6e63" {...line} />
      <rect x="80" y="96" width="44" height="54" rx="8" fill="#ffb4a2" {...line} />
      <rect x="140" y="104" width="40" height="46" rx="8" fill="#b5e48c" {...line} />
      <rect x="262" y="90" width="44" height="60" rx="8" fill="#90e0ef" {...line} />
      {/* counter and cupboards */}
      <rect x="40" y="320" width="400" height="90" rx="6" fill="#fcd5ce" {...line} />
      <path d="M240 320v90M60 345h160M260 345h160" stroke={INK} strokeWidth="3" opacity="0.5" />
      <rect x="30" y="300" width="420" height="24" rx="6" fill="#8d6e63" {...line} />
      {/* fruit bowl, back half */}
      <path d="M100 270q50 50 100 0" fill="#90e0ef" {...line} />
      <circle cx="120" cy="268" r="16" fill="#ff4d4d" {...line} />
      <circle cx="178" cy="266" r="15" fill="#b5e48c" {...line} />
      {/* pot on the counter */}
      <rect x="330" y="262" width="20" height="38" fill="#8d6e63" opacity="0" />
      {/* table */}
      <rect x="440" y="330" width="170" height="18" rx="6" fill="#ffd23f" {...line} />
      <path d="M455 348v110M595 348v110" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="520" cy="330" rx="42" ry="14" fill="#fff" {...line} />
      {/* fridge */}
      <rect x="650" y="220" width="120" height="240" rx="12" fill="#e0f2fe" {...line} />
      <path d="M650 300h120M740 250v30M740 320v40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  front: (
    <g>
      {/* bowl rim hides the bottom of the lemon */}
      <path d="M100 270q50 50 100 0q-50 14-100 0z" fill="#48cae4" {...line} />
      {/* a jar stands in front of the egg */}
      <rect x="218" y="100" width="42" height="50" rx="8" fill="#ffd23f" {...line} opacity="0.95" />
      {/* tablecloth edge over Kitty */}
      <path d="M440 348h170v30l-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14z" fill="#ff8fab" {...line} />
      {/* curtains */}
      <path d="M560 60h30q10 70 0 140h-30z" fill="#ff8fab" {...line} />
      <path d="M710 60h30v140h-30q-10-70 0-140z" fill="#ff8fab" {...line} />
      {/* pot in front of the corn */}
      <rect x="378" y="262" width="56" height="42" rx="8" fill="#8d6e63" {...line} />
      <path d="M434 272h14v12h-14" fill="#8d6e63" {...line} />
    </g>
  ),
};

const farm: Scene = {
  id: 'farm',
  say: 'the farm',
  things: [
    { id: 'duck', x: 470, y: 408 },
    { id: 'piglet', x: 200, y: 395 },
    { id: 'corn', x: 90, y: 445 },
    { id: 'apple', x: 118, y: 178 },
    { id: 'frog', x: 610, y: 430 },
    { id: 'owl', x: 652, y: 150 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#bde0fe" />
      <circle cx="90" cy="70" r="36" fill="#ffd23f" />
      <path d="M0 320q200-90 400-20t400 0v200H0z" fill="#a7d36b" />
      <path d="M0 400q200-30 400 0t400 0v100H0z" fill="#8cc152" />
      {/* barn */}
      <rect x="560" y="200" width="190" height="180" fill="#e63946" {...line} />
      <path d="M545 200l110-80 110 80z" fill="#9d0208" {...line} />
      <rect x="620" y="290" width="70" height="90" fill="#6a040f" {...line} />
      <path d="M620 290l70 90M690 290l-70 90" stroke="#fff" strokeWidth="5" />
      <circle cx="652" cy="150" r="34" fill="#bde0fe" {...line} />
      {/* tree */}
      <rect x="106" y="220" width="26" height="110" fill="#8d6e63" {...line} />
      <circle cx="120" cy="190" r="60" fill="#52b788" {...line} />
      <circle cx="80" cy="200" r="36" fill="#74c69d" />
      <circle cx="160" cy="205" r="36" fill="#74c69d" />
      {/* haystack */}
      <path d="M380 340q40-70 80 0q10 20-40 22t-40-22z" fill="#ffd23f" {...line} />
      {/* pond */}
      <ellipse cx="560" cy="430" rx="140" ry="50" fill="#48cae4" {...line} />
      {/* fence posts */}
      <path d="M60 370v60M140 370v60M220 370v60M300 370v60" stroke="#8d6e63" strokeWidth="14" strokeLinecap="round" />
      {/* corn rows */}
      <path d="M20 490q30-40 60 0M90 490q30-40 60 0M160 490q30-40 60 0" fill="#8cc152" stroke="#2d8a4e" strokeWidth="4" />
    </g>
  ),
  front: (
    <g>
      {/* fence rails in front of Piggy */}
      <path d="M40 385h280M40 410h280" stroke="#a0673b" strokeWidth="12" strokeLinecap="round" />
      <path d="M40 385h280M40 410h280" stroke={INK} strokeWidth="2" opacity="0.4" />
      {/* leaves over the apple */}
      <circle cx="150" cy="170" r="30" fill="#52b788" />
      {/* lily pad over the frog's feet */}
      <path d="M580 442q30 20 60 0q-30 14-60 0z" fill="#2d8a4e" {...line} />
      <circle cx="610" cy="452" r="8" fill="#ff8fab" {...line} />
      {/* barn window frame */}
      <path d="M618 150h68M652 116v68" stroke={INK} strokeWidth="5" />
      <circle cx="652" cy="150" r="34" fill="none" {...line} strokeWidth="6" />
      {/* reeds in front of the duck */}
      <path d="M445 440v-50M458 445v-40M488 442v-46" stroke="#2d8a4e" strokeWidth="6" strokeLinecap="round" />
      {/* tall corn leaves in front of the corn */}
      <path d="M60 490q10-40 30-60M120 490q-10-40-30-60" fill="none" stroke="#2d8a4e" strokeWidth="8" strokeLinecap="round" />
    </g>
  ),
};

const park: Scene = {
  id: 'park',
  say: 'the park',
  things: [
    { id: 'bunny', x: 250, y: 408 },
    { id: 'turtle', x: 400, y: 392 },
    { id: 'donut', x: 372, y: 318 },
    { id: 'pizza', x: 140, y: 440 },
    { id: 'kitty', x: 520, y: 198 },
    { id: 'grape', x: 722, y: 172 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#bde0fe" />
      <path d="M100 90q30-50 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <path d="M520 60q30-50 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <rect y="300" width="800" height="200" fill="#a7d36b" />
      <path d="M0 330q400-40 800 0" fill="none" stroke="#8cc152" strokeWidth="6" />
      {/* trees */}
      <rect x="86" y="200" width="28" height="120" fill="#8d6e63" {...line} />
      <circle cx="100" cy="190" r="64" fill="#52b788" {...line} />
      <rect x="706" y="200" width="28" height="120" fill="#8d6e63" {...line} />
      <circle cx="720" cy="180" r="66" fill="#52b788" {...line} />
      {/* slide */}
      <path d="M480 250h80v-20h-80z" fill="#ff9f43" {...line} />
      <path d="M560 230l120 110h-60l-70-80z" fill="#ff9f43" {...line} />
      <path d="M490 250v90M550 250v90M490 270h60M490 300h60" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {/* bench */}
      <rect x="320" y="330" width="170" height="16" rx="5" fill="#a0673b" {...line} />
      <path d="M335 346v50M475 346v50" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <rect x="320" y="300" width="170" height="12" rx="5" fill="#a0673b" {...line} />
      {/* blanket */}
      <path d="M70 420l70-30 90 40-70 30z" fill="#ff8fab" {...line} />
      <path d="M105 405l90 40M140 390l90 40M90 428l70-30M120 443l70-30" stroke="#fff" strokeWidth="5" opacity="0.8" />
      {/* bushes, back */}
      <ellipse cx="250" cy="420" rx="70" ry="40" fill="#52b788" {...line} />
      <ellipse cx="520" cy="460" rx="60" ry="30" fill="#52b788" {...line} />
    </g>
  ),
  front: (
    <g>
      {/* bush front hides Bunny's bottom half */}
      <path d="M180 420a70 40 0 0 0 140 0z" fill="#74c69d" {...line} />
      {/* bench seat slat in front of the turtle */}
      <rect x="320" y="372" width="170" height="14" rx="5" fill="#a0673b" {...line} />
      {/* leaves over the grapes */}
      <circle cx="696" cy="186" r="26" fill="#52b788" />
      <circle cx="752" cy="194" r="22" fill="#74c69d" />
      {/* slide rail in front of Kitty */}
      <path d="M480 232h80" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M480 180v70M560 180v70" stroke="#ff9f43" strokeWidth="10" strokeLinecap="round" />
      {/* a flower in front of the pizza */}
      <circle cx="165" cy="458" r="10" fill="#ffd23f" {...line} />
      <path d="M165 468v22" stroke="#2d8a4e" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
};

export const SCENES: Scene[] = [kitchen, farm, park];
