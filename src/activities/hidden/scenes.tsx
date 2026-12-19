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
      {/* fridge magnets and a drawing */}
      <circle cx="675" cy="245" r="8" fill="#ff8fab" {...line} strokeWidth="3" />
      <rect x="668" y="330" width="44" height="40" rx="3" fill="#fff" {...line} strokeWidth="3" transform="rotate(-6 690 350)" />
      <circle cx="682" cy="345" r="7" fill="#ffd23f" />
      <path d="M674 362q16-10 32 0" fill="none" stroke="#52b788" strokeWidth="4" strokeLinecap="round" />
      <circle cx="690" cy="327" r="5" fill="#e63946" />
      {/* wall clock */}
      <circle cx="470" cy="100" r="30" fill="#fff" {...line} />
      <path d="M470 100v-18M470 100h13" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* hanging lamp */}
      <path d="M300 0v36" stroke={INK} strokeWidth="3" />
      <path d="M278 56q22-34 44 0z" fill="#ffd23f" {...line} />
      {/* window sill with a little plant */}
      <rect x="548" y="198" width="204" height="10" rx="4" fill="#fff" {...line} strokeWidth="3" />
      <path d="M620 178h26l-4 20h-18z" fill="#e0a05a" {...line} strokeWidth="3" />
      <path d="M633 178q-10-14-2-22q8 8 2 22zM633 178q12-10 18-4q-6 8-18 4z" fill="#52b788" {...line} strokeWidth="3" />
      {/* cupboard knobs and a rug */}
      <circle cx="225" cy="378" r="5" fill={INK} /><circle cx="255" cy="378" r="5" fill={INK} />
      <ellipse cx="230" cy="462" rx="120" ry="24" fill="#ffb4a2" {...line} />
      <ellipse cx="230" cy="462" rx="90" ry="14" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="12 10" />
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
      <path d="M90 18v-12M90 134v-12M38 70h-12M154 70h-12M53 33l-8-8M135 115l-8-8M127 33l8-8" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" />
      {/* clouds and birds */}
      <path d="M260 90q30-50 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <path d="M440 50q24-40 48 0q32-16 40 16q-48 8-88 0q-16-8 0-16z" fill="#fff" />
      <path d="M370 130q10-10 20 0q10-10 20 0M420 105q8-8 16 0q8-8 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* silo */}
      <rect x="480" y="200" width="56" height="150" fill="#ced4da" {...line} />
      <path d="M480 200q28-40 56 0z" fill="#9d0208" {...line} />
      <path d="M480 240h56M480 280h56M480 320h56" stroke={INK} strokeWidth="3" opacity="0.4" />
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
      {/* barn windows */}
      <rect x="574" y="226" width="32" height="32" fill="#ffd23f" {...line} />
      <rect x="704" y="226" width="32" height="32" fill="#ffd23f" {...line} />
      <path d="M590 226v32M574 242h32M720 226v32M704 242h32" stroke={INK} strokeWidth="3" />
      {/* flowers in the grass */}
      <circle cx="330" cy="462" r="8" fill="#ff8fab" {...line} strokeWidth="3" />
      <circle cx="362" cy="476" r="8" fill="#fff" {...line} strokeWidth="3" />
      <circle cx="745" cy="470" r="8" fill="#ffd23f" {...line} strokeWidth="3" />
      <circle cx="770" cy="452" r="7" fill="#ff8fab" {...line} strokeWidth="3" />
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
      {/* sun, kite and butterfly */}
      <circle cx="350" cy="70" r="30" fill="#ffd23f" />
      <path d="M270 80l24 30-24 34-24-34z" fill="#e63946" {...line} />
      <path d="M246 110h48M270 80v64" stroke="#ffd23f" strokeWidth="3" />
      <path d="M270 144q-14 30 6 50t-4 50" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M262 176l10 6-10 6zM270 212l10 6-10 6z" fill="#48cae4" />
      <path d="M600 120q-18-18-22 4q4 16 22-4zM600 120q18-18 22 4q-4 16-22-4z" fill="#ff8fab" {...line} strokeWidth="3" />
      {/* leafy tree, path, flowers and a ball */}
      <circle cx="78" cy="172" r="22" fill="#74c69d" /><circle cx="122" cy="210" r="18" fill="#74c69d" />
      <path d="M610 500q40-80 190-110v110z" fill="#f4e1b8" {...line} />
      <circle cx="40" cy="350" r="8" fill="#ff8fab" {...line} strokeWidth="3" />
      <circle cx="770" cy="345" r="8" fill="#fff" {...line} strokeWidth="3" />
      <circle cx="320" cy="472" r="8" fill="#ffd23f" {...line} strokeWidth="3" />
      <circle cx="720" cy="458" r="18" fill="#e63946" {...line} />
      <path d="M703 452q17 10 34 0" fill="none" stroke="#fff" strokeWidth="5" />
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

const bedroom: Scene = {
  id: 'bedroom',
  say: 'the bedroom',
  things: [
    { id: 'bunny', x: 560, y: 330 },
    { id: 'puppy', x: 130, y: 420 },
    { id: 'cheese', x: 170, y: 150 },
    { id: 'milk', x: 362, y: 290 },
    { id: 'owl', x: 650, y: 120 },
    { id: 'cake', x: 470, y: 450 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#e0c3fc" />
      <rect y="380" width="800" height="120" fill="#ffb4a2" />
      <path d="M0 400h800M0 440h800M0 480h800" stroke="#f6a08a" strokeWidth="3" />
      {/* night window with the moon */}
      <rect x="570" y="50" width="160" height="140" rx="10" fill="#1d3557" {...line} />
      <circle cx="610" cy="90" r="20" fill="#ffd23f" />
      <circle cx="690" cy="80" r="3" fill="#fff" /><circle cx="710" cy="130" r="3" fill="#fff" /><circle cx="600" cy="150" r="3" fill="#fff" />
      {/* shelf with books */}
      <rect x="60" y="180" width="240" height="14" rx="4" fill="#8d6e63" {...line} />
      <rect x="70" y="120" width="26" height="60" fill="#ff8fab" {...line} />
      <rect x="98" y="130" width="26" height="50" fill="#90e0ef" {...line} />
      <rect x="126" y="112" width="26" height="68" fill="#b5e48c" {...line} />
      <rect x="230" y="126" width="60" height="54" rx="8" fill="#ffd23f" {...line} />
      {/* bed */}
      <rect x="430" y="250" width="320" height="140" rx="14" fill="#8d6e63" {...line} />
      <rect x="440" y="290" width="300" height="80" fill="#fff" {...line} />
      <rect x="640" y="268" width="90" height="46" rx="14" fill="#fff" {...line} />
      {/* nightstand and lamp */}
      <rect x="320" y="300" width="90" height="90" rx="8" fill="#a0673b" {...line} />
      <rect x="330" y="330" width="70" height="12" rx="4" fill="#8d6e63" />
      {/* toy box */}
      <rect x="70" y="400" width="130" height="80" rx="8" fill="#48cae4" {...line} />
      {/* rug */}
      <ellipse cx="400" cy="460" rx="190" ry="30" fill="#b5e48c" {...line} />
      <ellipse cx="400" cy="460" rx="150" ry="18" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="14 10" />
      {/* curtains by the window */}
      <path d="M560 46h30q8 75 0 150h-30z" fill="#ff8fab" {...line} />
      <path d="M710 46h30v150h-30q-8-75 0-150z" fill="#ff8fab" {...line} />
      {/* little flags across the top */}
      <path d="M300 18q120 30 240 0" fill="none" stroke={INK} strokeWidth="3" />
      {[330, 375, 420, 465, 510].map((x, i) => (
        <path key={x} d={`M${x - 14} ${24 + (i === 0 || i === 4 ? 0 : 6)}l14 28 14-28z`} fill={['#ffd23f', '#90e0ef', '#ff8fab', '#b5e48c', '#ffd23f'][i]} {...line} strokeWidth="3" />
      ))}
      {/* a picture on the wall */}
      <rect x="380" y="110" width="90" height="70" rx="4" fill="#fff" {...line} />
      <path d="M390 170l22-30 18 20 12-12 18 22z" fill="#52b788" {...line} strokeWidth="3" />
      <circle cx="448" cy="130" r="8" fill="#ffd23f" />
      {/* stars on the wall */}
      <path d="M260 250l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" />
      <path d="M520 190l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" />
      <path d="M40 270l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" />
      <path d="M780 240l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff" />
      {/* hearts on the bed and a drawer knob */}
      <path d="M470 280q-10-12-16-4t16 16q22-8 16-16t-16 4z" fill="#ff8fab" {...line} strokeWidth="3" />
      <path d="M710 360q-8-10-13-3t13 13q18-6 13-13t-13 3z" fill="#ff8fab" {...line} strokeWidth="3" />
      <circle cx="365" cy="366" r="6" fill={INK} />
      {/* toy blocks and a ball on the floor */}
      <rect x="236" y="404" width="34" height="34" rx="4" fill="#e63946" {...line} />
      <rect x="276" y="412" width="28" height="28" rx="4" fill="#ffd23f" {...line} />
      <rect x="252" y="376" width="28" height="28" rx="4" fill="#90e0ef" {...line} transform="rotate(10 266 390)" />
      <circle cx="745" cy="458" r="22" fill="#48cae4" {...line} />
      <path d="M723 458h44M745 436q-14 22 0 44" fill="none" stroke="#ffd23f" strokeWidth="5" />
    </g>
  ),
  front: (
    <g>
      {/* blanket over Bunny */}
      <path d="M440 330h190q10 20-10 40h-180z" fill="#ff8fab" {...line} />
      <path d="M460 345h150M460 360h150" stroke="#fff" strokeWidth="4" opacity="0.8" />
      {/* toy box lid rim over Puppy */}
      <rect x="60" y="430" width="150" height="54" rx="8" fill="#0096c7" {...line} />
      <path d="M90 455h90" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* a book leans in front of the cheese */}
      <rect x="150" y="130" width="24" height="50" fill="#e63946" {...line} transform="rotate(-12 162 180)" />
      {/* lamp shade over the milk */}
      <path d="M332 262h60l12 30h-84z" fill="#ffd23f" {...line} />
      <rect x="356" y="292" width="12" height="30" fill="#8d6e63" />
      {/* window bars over Owl */}
      <path d="M650 50v140M570 120h160" stroke={INK} strokeWidth="6" />
      {/* bed skirt in front of the cake */}
      <path d="M430 390h320v30q-40 12-80 0t-80 0t-80 0t-80 0z" fill="#8d6e63" {...line} />
    </g>
  ),
};

const beach: Scene = {
  id: 'beach',
  say: 'the beach',
  things: [
    { id: 'turtle', x: 560, y: 262 },
    { id: 'fish', x: 300, y: 200 },
    { id: 'lemon', x: 690, y: 400 },
    { id: 'donut', x: 180, y: 420 },
    { id: 'kitty', x: 420, y: 395 },
    { id: 'pear', x: 112, y: 148 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#bde0fe" />
      <circle cx="700" cy="70" r="40" fill="#ffd23f" />
      <path d="M400 70q30-40 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <rect y="150" width="800" height="150" fill="#48cae4" />
      <path d="M0 300q200-40 400 0t400 0v200H0z" fill="#ffe8a3" />
      {/* palm tree */}
      <path d="M100 330q0-100 30-160" fill="none" stroke="#a0673b" strokeWidth="18" strokeLinecap="round" />
      <path d="M130 170q-70-30-110 0q60 10 110 0zM130 170q60-50 110-10q-60-10-110 10zM130 170q-20-70 20-90q0 50-20 90z" fill="#52b788" {...line} />
      {/* umbrella pole and towel */}
      <path d="M200 240v170" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <rect x="110" y="400" width="190" height="60" rx="8" fill="#ff8fab" {...line} />
      <path d="M110 420h190M110 440h190" stroke="#fff" strokeWidth="6" />
      {/* sandcastle */}
      <rect x="370" y="340" width="110" height="90" fill="#f4c27a" {...line} />
      <path d="M370 340v-24h22v24M414 340v-24h22v24M458 340v-24h22v24" fill="#f4c27a" {...line} />
      <path d="M425 316l-6-28 30 10z" fill="#e63946" {...line} />
      {/* bucket */}
      <path d="M655 380h70l-8 70h-54z" fill="#e63946" {...line} />
      {/* another cloud and seagulls */}
      <path d="M250 50q24-40 48 0q32-16 40 16q-48 8-88 0q-16-8 0-16z" fill="#fff" />
      <path d="M300 90q10-10 20 0q10-10 20 0M560 60q8-8 16 0q8-8 16 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* sailboat */}
      <path d="M690 212h76l-12 18h-52z" fill="#a0673b" {...line} />
      <path d="M728 140v70l-36-8z" fill="#fff" {...line} />
      <path d="M732 150v58l26-4z" fill="#ffd23f" {...line} />
      {/* sparkles on the water */}
      <path d="M40 240h24M420 180h22M640 290h20M100 280h20" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      {/* shells, a starfish and a beach ball */}
      <path d="M560 440l6 14 15 1-11 9 4 15-14-8-14 8 4-15-11-9 15-1z" fill="#ff9f43" {...line} strokeWidth="3" />
      <path d="M320 480q12-22 24 0z" fill="#ff8fab" {...line} strokeWidth="3" />
      <path d="M610 478q10-18 20 0z" fill="#fff" {...line} strokeWidth="3" />
      <circle cx="765" cy="462" r="22" fill="#fff" {...line} />
      <path d="M765 440q-16 22 0 44M765 440q16 22 0 44" fill="#e63946" stroke={INK} strokeWidth="3" />
    </g>
  ),
  front: (
    <g>
      {/* waves in front of the turtle and the fish */}
      <path d="M470 280q45-30 90 0t90 0t90 0v20H470z" fill="#90e0ef" {...line} />
      <path d="M220 220q40-24 80 0t80 0v20H220z" fill="#90e0ef" {...line} />
      {/* umbrella top shades the donut */}
      <path d="M90 250q110-90 220 0q-28-12-55 0t-55 0t-55 0t-55 0z" fill="#e63946" {...line} />
      <path d="M200 160v90" stroke="#fff" strokeWidth="5" />
      {/* a shovel leans across the bucket */}
      <path d="M660 360l60 90" stroke="#ffd23f" strokeWidth="10" strokeLinecap="round" />
      <path d="M660 360l60 90" stroke={INK} strokeWidth="3" />
      <path d="M700 420l34 40-20 10z" fill="#ffd23f" {...line} />
      {/* castle wall hides Kitty's chin */}
      <rect x="360" y="400" width="130" height="40" rx="4" fill="#f4c27a" {...line} />
      <path d="M380 410h20M420 410h20M460 410h20" stroke="#e0a05a" strokeWidth="6" strokeLinecap="round" />
      {/* palm leaf over the pear */}
      <path d="M130 170q-50 10-80 50q40-40 80-50z" fill="#2d8a4e" {...line} />
    </g>
  ),
};

const grocery: Scene = {
  id: 'grocery',
  say: 'the grocery store',
  things: [
    { id: 'bread', x: 150, y: 148 },
    { id: 'onion', x: 230, y: 388 },
    { id: 'grape', x: 350, y: 148 },
    { id: 'piglet', x: 540, y: 380 },
    { id: 'lion', x: 690, y: 290 },
    { id: 'jam', x: 92, y: 418 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#fff3d6" />
      <rect y="440" width="800" height="60" fill="#c7b8ea" />
      <path d="M0 470h800" stroke="#b4a3e0" strokeWidth="3" />
      {/* sign */}
      <rect x="300" y="30" width="200" height="50" rx="10" fill="#e63946" {...line} />
      <circle cx="340" cy="55" r="12" fill="#ffd23f" /><circle cx="400" cy="55" r="12" fill="#b5e48c" /><circle cx="460" cy="55" r="12" fill="#ff8fab" />
      {/* shelves */}
      <rect x="40" y="100" width="400" height="200" rx="8" fill="#a0673b" {...line} />
      <rect x="55" y="112" width="370" height="70" fill="#ffe8a3" />
      <rect x="55" y="210" width="370" height="70" fill="#ffe8a3" />
      <path d="M40 182h400M40 282h400" stroke={INK} strokeWidth="4" />
      {/* cans and boxes on the shelves */}
      <rect x="220" y="130" width="40" height="50" rx="6" fill="#90e0ef" {...line} />
      <rect x="265" y="138" width="40" height="42" rx="6" fill="#ff8fab" {...line} />
      <rect x="70" y="228" width="60" height="50" rx="6" fill="#b5e48c" {...line} />
      <rect x="150" y="222" width="46" height="56" rx="6" fill="#ffd23f" {...line} />
      <rect x="220" y="236" width="80" height="42" rx="6" fill="#e63946" {...line} />
      <rect x="330" y="228" width="60" height="50" rx="6" fill="#48cae4" {...line} />
      {/* crates on the floor */}
      <rect x="170" y="370" width="130" height="70" fill="#f4c27a" {...line} />
      <rect x="40" y="400" width="110" height="40" rx="6" fill="#a0673b" {...line} />
      {/* checkout counter */}
      <rect x="620" y="300" width="160" height="140" rx="8" fill="#ff9f43" {...line} />
      <rect x="640" y="230" width="60" height="70" rx="6" fill="#48cae4" {...line} />
      {/* cart */}
      <path d="M470 340h150l-16 70H490z" fill="#90e0ef" {...line} />
      <path d="M470 340l-20-40h-30" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      {/* floor tiles */}
      <path d="M100 440v60M200 440v60M300 440v60M400 440v60M500 440v60M600 440v60M700 440v60" stroke="#b4a3e0" strokeWidth="3" />
      {/* a bottle and price tags on the shelves */}
      <rect x="66" y="140" width="24" height="40" rx="6" fill="#b5e48c" {...line} />
      <rect x="72" y="128" width="12" height="14" fill="#b5e48c" {...line} strokeWidth="3" />
      <rect x="236" y="184" width="22" height="12" rx="2" fill="#fff" {...line} strokeWidth="2" />
      <rect x="96" y="284" width="22" height="12" rx="2" fill="#fff" {...line} strokeWidth="2" />
      <rect x="346" y="284" width="22" height="12" rx="2" fill="#fff" {...line} strokeWidth="2" />
      {/* clock and flags over the counter */}
      <circle cx="560" cy="80" r="28" fill="#fff" {...line} />
      <path d="M560 80v-16M560 80h12" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M620 40q80 24 160 0" fill="none" stroke={INK} strokeWidth="3" />
      {[640, 680, 720, 760].map((x, i) => (
        <path key={x} d={`M${x - 12} ${46 + (i === 1 || i === 2 ? 6 : 2)}l12 24 12-24z`} fill={['#48cae4', '#ffd23f', '#e63946', '#b5e48c'][i]} {...line} strokeWidth="3" />
      ))}
      {/* register screen */}
      <rect x="650" y="240" width="40" height="22" rx="3" fill="#b5e48c" {...line} strokeWidth="3" />
    </g>
  ),
  front: (
    <g>
      {/* price tag over the bread */}
      <rect x="128" y="160" width="60" height="26" rx="6" fill="#ffd23f" {...line} />
      <path d="M140 173h36" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* crate front over the onions */}
      <rect x="170" y="400" width="130" height="40" fill="#e0a05a" {...line} />
      <path d="M190 420h90" stroke="#a0673b" strokeWidth="6" strokeLinecap="round" />
      {/* a cereal box hides part of the grapes */}
      <rect x="360" y="118" width="48" height="64" rx="6" fill="#ff8fab" {...line} />
      <circle cx="384" cy="142" r="10" fill="#ffd23f" />
      {/* cart grid over Piggy */}
      <path d="M470 340h150l-16 70H490z" fill="none" {...line} strokeWidth="6" />
      <path d="M500 345l10 60M540 345l6 60M580 345l-6 60M478 370h130M486 395h116" stroke={INK} strokeWidth="3" opacity="0.6" />
      <circle cx="505" cy="430" r="14" fill={INK} /><circle cx="590" cy="430" r="14" fill={INK} />
      {/* counter top over Lion */}
      <rect x="610" y="300" width="180" height="26" rx="6" fill="#e0a05a" {...line} />
      <rect x="720" y="260" width="50" height="40" rx="6" fill="#e0f2fe" {...line} />
      {/* basket rim over the jam */}
      <path d="M50 420h100l-6 20H56z" fill="#8d6e63" {...line} />
      <path d="M60 400q35-40 70 0" fill="none" {...line} strokeWidth="6" />
    </g>
  ),
};

const garden: Scene = {
  id: 'garden',
  say: 'the garden',
  things: [
    { id: 'frog', x: 150, y: 420 },
    { id: 'bunny', x: 650, y: 400 },
    { id: 'apple', x: 400, y: 362 },
    { id: 'corn', x: 540, y: 250 },
    { id: 'egg', x: 180, y: 290 },
    { id: 'turtle', x: 300, y: 440 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#bde0fe" />
      <circle cx="120" cy="70" r="36" fill="#ffd23f" />
      <rect y="300" width="800" height="200" fill="#a7d36b" />
      {/* clouds and butterflies */}
      <path d="M280 80q30-50 60 0q40-20 50 20q-60 10-110 0q-20-10 0-20z" fill="#fff" />
      <path d="M440 100q24-40 48 0q32-16 40 16q-48 8-88 0q-16-8 0-16z" fill="#fff" />
      <path d="M410 200q-16-16-20 4q4 14 20-4zM410 200q16-16 20 4q-4 14-20-4z" fill="#ffd23f" {...line} strokeWidth="3" />
      <path d="M260 160q-14-14-18 4q4 12 18-4zM260 160q14-14 18 4q-4 12-18-4z" fill="#ff8fab" {...line} strokeWidth="3" />
      {/* picket fence */}
      {[300, 330, 360, 390, 420, 450].map((x) => (
        <path key={x} d={`M${x} 300v-42l10-12 10 12v42z`} fill="#fff" {...line} strokeWidth="3" />
      ))}
      <path d="M296 270h178" stroke={INK} strokeWidth="3" />
      {/* shed */}
      <rect x="560" y="120" width="200" height="180" fill="#ff9f43" {...line} />
      <path d="M545 120l115-70 115 70z" fill="#e63946" {...line} />
      <rect x="680" y="200" width="56" height="100" fill="#8d6e63" {...line} />
      {/* bush with a nest */}
      <ellipse cx="190" cy="320" rx="90" ry="55" fill="#52b788" {...line} />
      <ellipse cx="180" cy="306" rx="40" ry="18" fill="#a0673b" {...line} />
      {/* sunflowers */}
      <path d="M500 300v-40M580 300v-60" stroke="#2d8a4e" strokeWidth="10" strokeLinecap="round" />
      <circle cx="500" cy="230" r="26" fill="#ffd23f" {...line} /><circle cx="500" cy="230" r="10" fill="#8d6e63" />
      <circle cx="580" cy="210" r="26" fill="#ffd23f" {...line} /><circle cx="580" cy="210" r="10" fill="#8d6e63" />
      {/* wheelbarrow */}
      <path d="M340 340h130l-20 60h-90z" fill="#e63946" {...line} />
      <path d="M470 340l40-20" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      {/* flower bed */}
      <path d="M560 440q50-30 100 0t100 0v40H560z" fill="#8d6e63" {...line} />
      {/* watering can */}
      <rect x="250" y="400" width="80" height="60" rx="8" fill="#48cae4" {...line} />
      {/* leaves on the ground */}
      <ellipse cx="150" cy="450" rx="60" ry="26" fill="#74c69d" />
      {/* shed window */}
      <rect x="590" y="150" width="50" height="40" rx="4" fill="#bde0fe" {...line} />
      <path d="M615 150v40M590 170h50" stroke={INK} strokeWidth="3" />
      {/* little flowers and a snail */}
      <circle cx="40" cy="340" r="8" fill="#ff8fab" {...line} strokeWidth="3" />
      <circle cx="70" cy="352" r="7" fill="#fff" {...line} strokeWidth="3" />
      <circle cx="480" cy="470" r="8" fill="#ffd23f" {...line} strokeWidth="3" />
      <circle cx="520" cy="484" r="7" fill="#ff8fab" {...line} strokeWidth="3" />
      <path d="M24 482h44q4-10-6-12" fill="#ffd23f" {...line} strokeWidth="3" />
      <circle cx="42" cy="470" r="14" fill="#ff9f43" {...line} strokeWidth="3" />
      <path d="M42 470q6-6 0-8q-6 2 0 8" fill="none" stroke={INK} strokeWidth="2" />
    </g>
  ),
  front: (
    <g>
      {/* a big leaf over the frog */}
      <path d="M100 440q50-40 110 0q-55 20-110 0z" fill="#2d8a4e" {...line} />
      <path d="M110 438h90" stroke="#a7d36b" strokeWidth="3" />
      {/* flowers in front of Bunny */}
      <path d="M620 420v40M660 426v34M700 420v40" stroke="#2d8a4e" strokeWidth="6" strokeLinecap="round" />
      <circle cx="620" cy="416" r="14" fill="#ff8fab" {...line} /><circle cx="660" cy="422" r="14" fill="#ffd23f" {...line} /><circle cx="700" cy="416" r="14" fill="#e63946" {...line} />
      {/* wheelbarrow rim and wheel over the apple */}
      <rect x="330" y="372" width="150" height="20" rx="6" fill="#9d0208" {...line} />
      <circle cx="400" cy="420" r="22" fill={INK} /><circle cx="400" cy="420" r="8" fill="#fff" />
      {/* sunflower leaves over the corn */}
      <path d="M540 300q-40-20-40-50q30 10 40 50zM540 300q40-20 40-50q-30 10-40 50z" fill="#2d8a4e" {...line} />
      {/* nest front over the egg */}
      <path d="M140 306a40 18 0 0 0 80 0q-40 22-80 0z" fill="#8d6e63" {...line} />
      <path d="M150 310l60-2M156 320l50-4" stroke="#ffd23f" strokeWidth="3" />
      {/* watering can spout over the turtle */}
      <path d="M330 420l40-20v30" fill="#48cae4" {...line} />
      <circle cx="372" cy="400" r="12" fill="#0096c7" {...line} />
      <path d="M250 430q40-50 80 0" fill="none" {...line} strokeWidth="8" />
    </g>
  ),
};

const snow: Scene = {
  id: 'snow',
  say: 'the snowy day',
  things: [
    { id: 'panda', x: 150, y: 405 },
    { id: 'puppy', x: 640, y: 395 },
    { id: 'cake', x: 650, y: 190 },
    { id: 'duck', x: 420, y: 150 },
    { id: 'lemon', x: 290, y: 340 },
    { id: 'bread', x: 540, y: 430 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#90e0ef" />
      <circle cx="120" cy="80" r="4" fill="#fff" /><circle cx="300" cy="60" r="4" fill="#fff" /><circle cx="520" cy="50" r="4" fill="#fff" /><circle cx="700" cy="90" r="4" fill="#fff" /><circle cx="60" cy="200" r="4" fill="#fff" /><circle cx="760" cy="300" r="4" fill="#fff" />
      <path d="M0 320q200-60 400 0t400 0v180H0z" fill="#fff" />
      {/* house */}
      <rect x="560" y="140" width="200" height="160" fill="#e63946" {...line} />
      <path d="M545 140l115-80 115 80z" fill="#1d3557" {...line} />
      <rect x="700" y="60" width="26" height="60" fill="#8d6e63" {...line} />
      <circle cx="713" cy="40" r="14" fill="#fff" opacity="0.8" /><circle cx="730" cy="20" r="10" fill="#fff" opacity="0.6" />
      <rect x="610" y="160" width="80" height="70" rx="6" fill="#ffd23f" {...line} />
      <rect x="590" y="240" width="50" height="60" fill="#8d6e63" {...line} />
      {/* pine tree */}
      <rect x="406" y="240" width="28" height="60" fill="#8d6e63" {...line} />
      <path d="M420 60l80 90h-160zM420 110l100 110H320z" fill="#2d8a4e" {...line} />
      {/* snowman */}
      <circle cx="290" cy="380" r="56" fill="#fff" {...line} />
      <circle cx="290" cy="290" r="40" fill="#fff" {...line} />
      <circle cx="278" cy="282" r="4" fill={INK} /><circle cx="302" cy="282" r="4" fill={INK} />
      <path d="M290 292l24 6-24 6z" fill="#ff9f43" {...line} />
      {/* sled */}
      <rect x="500" y="400" width="200" height="30" rx="8" fill="#a0673b" {...line} />
      <path d="M490 445h220q10 0 10-12" fill="none" stroke="#e63946" strokeWidth="10" strokeLinecap="round" />
      {/* snow drift */}
      <ellipse cx="150" cy="450" rx="110" ry="40" fill="#e0f2fe" />
      {/* more snowflakes */}
      <circle cx="200" cy="130" r="4" fill="#fff" /><circle cx="360" cy="30" r="4" fill="#fff" /><circle cx="240" cy="200" r="4" fill="#fff" /><circle cx="520" cy="110" r="4" fill="#fff" /><circle cx="780" cy="40" r="4" fill="#fff" /><circle cx="30" cy="120" r="4" fill="#fff" /><circle cx="180" cy="30" r="4" fill="#fff" />
      {/* snow on the roof and icicles */}
      <path d="M562 130l98-66 98 66" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M580 140l5 12 5-12M620 140l5 14 5-14M700 140l5 12 5-12M740 140l5 14 5-14" fill="#e0f2fe" stroke="#fff" strokeWidth="2" />
      {/* the snowman's hat, arms and buttons */}
      <path d="M262 254h56" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <rect x="272" y="224" width="36" height="30" rx="3" fill={INK} />
      <path d="M248 300l-40-30M332 300l40-30M214 274l-10-4M366 274l10-4" stroke="#8d6e63" strokeWidth="6" strokeLinecap="round" />
      <circle cx="290" cy="385" r="6" fill={INK} /><circle cx="290" cy="410" r="6" fill={INK} />
      {/* footprints */}
      <ellipse cx="380" cy="470" rx="8" ry="5" fill="#bde0fe" /><ellipse cx="404" cy="482" rx="8" ry="5" fill="#bde0fe" />
      <ellipse cx="430" cy="466" rx="8" ry="5" fill="#bde0fe" /><ellipse cx="454" cy="480" rx="8" ry="5" fill="#bde0fe" />
    </g>
  ),
  front: (
    <g>
      {/* snowdrift in front of Panda */}
      <path d="M30 430q60-40 120 0t120 0v70H30z" fill="#fff" {...line} />
      {/* sled rail in front of Puppy */}
      <path d="M580 400v-40h60v40" fill="none" {...line} strokeWidth="8" />
      <rect x="500" y="400" width="200" height="30" rx="8" fill="#a0673b" {...line} />
      {/* curtains in the window over the cake */}
      <path d="M610 160h22q6 35 0 70h-22zM668 160h22v70h-22q-6-35 0-70z" fill="#ff8fab" {...line} />
      <path d="M610 195h80" stroke={INK} strokeWidth="4" />
      {/* a snowy branch across the duck */}
      <path d="M420 160l110 120H310z" fill="#2d8a4e" {...line} />
      <path d="M330 280q90-40 180 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      {/* scarf over the lemon */}
      <path d="M250 312q40 20 80 0v18q-40 20-80 0z" fill="#e63946" {...line} />
      <path d="M322 320l20 50h-24z" fill="#e63946" {...line} />
      {/* sled basket front over the bread */}
      <path d="M510 430h60v20h-60z" fill="#8d6e63" {...line} />
      <path d="M515 440h50" stroke="#a0673b" strokeWidth="4" />
    </g>
  ),
};

const party: Scene = {
  id: 'party',
  say: 'the birthday party',
  things: [
    { id: 'cake', x: 400, y: 268 },
    { id: 'donut', x: 230, y: 290 },
    { id: 'tiger', x: 660, y: 390 },
    { id: 'elephant', x: 120, y: 400 },
    { id: 'grape', x: 560, y: 288 },
    { id: 'kitty', x: 650, y: 150 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#ffe8a3" />
      <rect y="400" width="800" height="100" fill="#c7b8ea" />
      {/* banner */}
      <path d="M40 40q360 80 720 0" fill="none" stroke={INK} strokeWidth="4" />
      {[80, 160, 240, 320, 400, 480, 560, 640, 720].map((x, i) => (
        <path key={x} d={`M${x - 22} ${56 + Math.sin((x / 760) * Math.PI) * 36}l22 44 22-44z`} fill={['#e63946', '#ffd23f', '#48cae4', '#ff8fab', '#b5e48c'][i % 5]} {...line} />
      ))}
      {/* balloons */}
      <path d="M100 330v-70M650 300v-80" stroke={INK} strokeWidth="3" />
      <ellipse cx="100" cy="230" rx="32" ry="40" fill="#e63946" {...line} />
      <ellipse cx="650" cy="150" rx="34" ry="42" fill="#48cae4" {...line} opacity="0" />
      {/* table */}
      <rect x="180" y="300" width="440" height="24" rx="6" fill="#a0673b" {...line} />
      <path d="M210 324v110M590 324v110" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      {/* cake stand */}
      <path d="M360 300v-10h80v10" fill="#fff" {...line} />
      <ellipse cx="400" cy="300" rx="60" ry="10" fill="#fff" {...line} />
      {/* plate */}
      <ellipse cx="230" cy="306" rx="40" ry="8" fill="#fff" {...line} />
      {/* bowl back */}
      <path d="M520 290q40 40 80 0" fill="#ff8fab" {...line} />
      {/* presents */}
      <rect x="600" y="360" width="90" height="80" rx="6" fill="#b5e48c" {...line} />
      <rect x="60" y="360" width="120" height="80" rx="6" fill="#ffd23f" {...line} />
      {/* confetti on the wall */}
      {[[300, 180, '#e63946'], [480, 160, '#48cae4'], [220, 220, '#b5e48c'], [760, 200, '#ff8fab'], [40, 300, '#48cae4'], [520, 210, '#ffd23f'], [330, 120, '#ff8fab'], [180, 150, '#ffd23f']].map(([x, y, c]) => (
        <rect key={`${x}`} x={Number(x) - 5} y={Number(y) - 5} width="10" height="10" rx="2" fill={String(c)} transform={`rotate(25 ${x} ${y})`} />
      ))}
      {/* another balloon */}
      <path d="M740 290v60" stroke={INK} strokeWidth="3" />
      <ellipse cx="740" cy="250" rx="28" ry="36" fill="#b5e48c" {...line} />
      {/* party hats on the table */}
      <path d="M290 300l20-44 20 44z" fill="#48cae4" {...line} />
      <circle cx="310" cy="254" r="6" fill="#ffd23f" {...line} strokeWidth="2" />
      <path d="M470 300l20-44 20 44z" fill="#ffd23f" {...line} />
      <circle cx="490" cy="254" r="6" fill="#e63946" {...line} strokeWidth="2" />
      {/* a little present and streamers on the floor */}
      <rect x="300" y="430" width="60" height="44" rx="4" fill="#c77dff" {...line} />
      <path d="M330 430v44" stroke="#ffd23f" strokeWidth="6" />
      <path d="M400 470q20-20 40 0t40 0M220 480q16-16 32 0t32 0" fill="none" stroke="#e63946" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  front: (
    <g>
      {/* tablecloth hangs in front of the table edge */}
      <path d="M180 318h440v30l-27 14-28-14-28 14-28-14-28 14-28-14-28 14-28-14-28 14-28-14-28 14-28-14-28 14-28-14-27 14z" fill="#ff8fab" {...line} />
      {/* a candle box in front of the cake */}
      <rect x="410" y="272" width="44" height="30" rx="4" fill="#48cae4" {...line} />
      {/* a cup in front of the donut */}
      <path d="M190 268h40l-6 44h-28z" fill="#ffd23f" {...line} />
      <path d="M230 278q18 4 0 24" fill="none" {...line} />
      {/* present with a bow in front of Tiger */}
      <rect x="620" y="400" width="110" height="70" rx="6" fill="#e63946" {...line} />
      <path d="M675 400v70M620 435h110" stroke="#ffd23f" strokeWidth="10" />
      <path d="M675 400q-30-30-20-10t20 10q30-30 20-10t-20 10z" fill="#ffd23f" {...line} />
      {/* present in front of Elephant */}
      <rect x="70" y="420" width="110" height="60" rx="6" fill="#48cae4" {...line} />
      <path d="M125 420v60M70 450h110" stroke="#fff" strokeWidth="8" />
      {/* bowl rim over the grapes */}
      <path d="M520 290q40 40 80 0q-40 12-80 0z" fill="#e8457f" {...line} />
      {/* balloon in front of Kitty */}
      <ellipse cx="610" cy="170" rx="30" ry="38" fill="#ffd23f" {...line} />
      <path d="M610 208l-6 10h12z" fill="#ffd23f" {...line} />
      <path d="M610 218v80" stroke={INK} strokeWidth="3" />
    </g>
  ),
};

const camp: Scene = {
  id: 'camp',
  say: 'the campsite',
  things: [
    { id: 'owl', x: 120, y: 150 },
    { id: 'lion', x: 620, y: 320 },
    { id: 'fish', x: 180, y: 430 },
    { id: 'meat', x: 400, y: 262 },
    { id: 'jam', x: 540, y: 420 },
    { id: 'frog', x: 310, y: 388 },
  ],
  back: (
    <g>
      <rect width="800" height="500" fill="#1d3557" />
      <circle cx="680" cy="80" r="34" fill="#ffd23f" />
      <circle cx="80" cy="50" r="3" fill="#fff" /><circle cx="250" cy="40" r="3" fill="#fff" /><circle cx="400" cy="70" r="3" fill="#fff" /><circle cx="540" cy="40" r="3" fill="#fff" /><circle cx="760" cy="160" r="3" fill="#fff" /><circle cx="320" cy="120" r="3" fill="#fff" />
      <rect y="300" width="800" height="200" fill="#2d6a4f" />
      {/* lake */}
      <ellipse cx="180" cy="430" rx="150" ry="50" fill="#0096c7" {...line} />
      {/* tree */}
      <rect x="106" y="200" width="28" height="110" fill="#8d6e63" {...line} />
      <circle cx="120" cy="170" r="70" fill="#2d8a4e" {...line} />
      {/* tent */}
      <path d="M520 360l100-140 100 140z" fill="#ff9f43" {...line} />
      <path d="M590 360l30-70 30 70z" fill="#9d0208" {...line} />
      {/* campfire */}
      <path d="M340 300l40-40 40 40z" fill="#ff9f43" {...line} />
      <path d="M350 300l30-26 30 26z" fill="#ffd23f" />
      <path d="M330 310h100" stroke="#8d6e63" strokeWidth="12" strokeLinecap="round" />
      {/* log */}
      <rect x="250" y="380" width="130" height="36" rx="18" fill="#a0673b" {...line} />
      {/* backpack */}
      <rect x="500" y="390" width="80" height="80" rx="16" fill="#e63946" {...line} />
      {/* more stars, moon spots and fireflies */}
      <circle cx="460" cy="30" r="3" fill="#fff" /><circle cx="200" cy="40" r="3" fill="#fff" /><circle cx="600" cy="150" r="3" fill="#fff" /><circle cx="760" cy="40" r="3" fill="#fff" />
      <circle cx="670" cy="72" r="6" fill="#f4c27a" /><circle cx="692" cy="92" r="4" fill="#f4c27a" />
      <circle cx="300" cy="210" r="4" fill="#ffd23f" /><circle cx="480" cy="250" r="4" fill="#ffd23f" /><circle cx="760" cy="330" r="4" fill="#ffd23f" /><circle cx="250" cy="330" r="4" fill="#ffd23f" />
      {/* pine trees far away */}
      <path d="M240 220l34 80h-68z" fill="#1b4332" {...line} />
      <path d="M770 210l34 90h-68z" fill="#1b4332" {...line} />
      {/* tent ropes */}
      <path d="M620 220l130 140M620 220l-130 140" stroke="#f4c27a" strokeWidth="2" />
      {/* rocks around the fire */}
      <ellipse cx="326" cy="314" rx="12" ry="9" fill="#adb5bd" {...line} strokeWidth="3" />
      <ellipse cx="434" cy="314" rx="12" ry="9" fill="#adb5bd" {...line} strokeWidth="3" />
      {/* a mushroom and reeds by the lake */}
      <rect x="416" y="412" width="10" height="16" fill="#fff" {...line} strokeWidth="3" />
      <path d="M404 414q17-24 34 0z" fill="#e63946" {...line} strokeWidth="3" />
      <path d="M40 420v-34M52 416v-26M64 420v-30" stroke="#52b788" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  front: (
    <g>
      {/* leaves over Owl */}
      <circle cx="90" cy="180" r="34" fill="#52b788" />
      <circle cx="150" cy="130" r="30" fill="#52b788" />
      {/* tent flap over Lion */}
      <path d="M620 360l-30-70-20 70z" fill="#ff9f43" {...line} />
      {/* ripples over the fish */}
      <path d="M110 440q35-16 70 0t70 0" fill="none" stroke="#48cae4" strokeWidth="10" strokeLinecap="round" />
      <path d="M130 455q25-12 50 0t50 0" fill="none" stroke="#48cae4" strokeWidth="8" strokeLinecap="round" />
      {/* a stick across the meat over the fire */}
      <path d="M350 290l100-50" stroke="#a0673b" strokeWidth="8" strokeLinecap="round" />
      <path d="M380 290q20-30 20-60q-40 20-20 60z" fill="#ff9f43" {...line} opacity="0.9" />
      {/* backpack pocket over the jam */}
      <rect x="512" y="430" width="56" height="34" rx="8" fill="#9d0208" {...line} />
      <path d="M520 430h40" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" />
      {/* grass in front of the frog */}
      <path d="M280 420v-30M296 422v-24M324 420v-28M340 418v-22" stroke="#52b788" strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
};

export const SCENES: Scene[] = [kitchen, farm, park, bedroom, beach, grocery, garden, snow, party, camp];
