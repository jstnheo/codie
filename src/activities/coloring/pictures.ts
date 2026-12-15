// Color-by-number pictures. Each uses a 400 x 400 box and is drawn in order.
// A region with `n` is tappable: n is its palette number and `l` is where its number label sits.
// A `deco` item is a fixed decoration (eyes, clouds) in the given color.
// Later items cover earlier ones, so a shape can tuck under another (fin under body, seaweed under sand).
// To add a picture, copy one below and change the shapes and colors. Aim for ~20-25 regions and at most
// 5 colors, and give every label room for its circle (radius 16). Pictures must be our own drawings, not traced.

export type Region = { n: number; d: string; l: [number, number]; t?: string };
export type Deco = { deco: string; d: string; t?: string };
export type Item = Region | Deco;
export type Picture = { id: string; colors: string[]; items: Item[] };

export const isRegion = (it: Item): it is Region => 'n' in it;

const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const C = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const E = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const CLOUD = (x: number, y: number) => `M${x - 60} ${y}a25 25 0 0 1 20-38a35 35 0 0 1 64-6a29 29 0 0 1 36 44Z`;
const BAND = (r1: number, r2: number, cy = 320) =>
  `M${200 - r1} ${cy}A${r1} ${r1} 0 0 1 ${200 + r1} ${cy}H${200 + r2}A${r2} ${r2} 0 0 0 ${200 - r2} ${cy}Z`;
const FLIP = 'matrix(-1 0 0 1 400 0)';
const DOLPHIN = 'matrix(0.9 0 0 0.9 30 0)';
export const INK = '#2b2350';

export const PICTURES: Picture[] = [
  {
    id: 'sun',
    colors: ['#4fb3ff', '#ffd23f', '#46c96b'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [60, 60] },
      { n: 3, d: 'M0 290Q200 200 400 290V400H0Z', l: [200, 340] },
      { n: 2, d: C(290, 120, 60), l: [290, 120] },
      { deco: '#fff', d: CLOUD(130, 190) },
    ],
  },
  {
    id: 'fish',
    colors: ['#4fb3ff', '#ff8a2a', '#ffd23f', '#46c96b'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [45, 45] },
      { n: 4, d: 'M50 400C30 340 80 320 60 270C100 310 90 350 100 400Z', l: [76, 368] },
      { n: 3, d: 'M120 200L45 135L65 200L45 265Z', l: [80, 200] },
      { n: 3, d: 'M175 135Q225 40 280 135Z', l: [228, 104] },
      { n: 2, d: E(220, 200, 120, 80), l: [210, 215] },
      { deco: '#fff', d: C(290, 185, 16) },
      { deco: INK, d: C(294, 185, 7) },
      { deco: 'none', d: 'M308 228Q322 236 334 222' },
      { deco: '#fff', d: C(360, 120, 12) },
      { deco: '#fff', d: C(372, 82, 8) },
    ],
  },
  {
    id: 'house',
    colors: ['#4fb3ff', '#ff4d4d', '#9b5d32', '#46c96b', '#ffd23f'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [45, 45] },
      { n: 5, d: C(338, 62, 36), l: [338, 62] },
      { n: 4, d: R(0, 320, 400, 80), l: [50, 362] },
      { n: 5, d: R(90, 190, 220, 130), l: [128, 232] },
      { n: 2, d: 'M65 195L200 85L335 195Z', l: [200, 158] },
      { n: 3, d: R(165, 240, 60, 80), l: [195, 282] },
      { n: 1, d: R(250, 215, 44, 44), l: [272, 237] },
      { deco: INK, d: C(214, 285, 4) },
    ],
  },
  {
    id: 'icecream',
    colors: ['#ff7eb6', '#f2b866', '#ff3b3b', '#b8a4ff'],
    items: [
      { n: 4, d: R(0, 0, 400, 400), l: [50, 50] },
      { n: 2, d: 'M138 215L262 215L200 370Z', l: [200, 262] },
      { n: 1, d: 'M128 218Q115 112 200 104Q285 112 272 218Q236 240 200 218Q164 240 128 218Z', l: [200, 168] },
      { deco: 'none', d: 'M200 72Q205 52 222 42' },
      { n: 3, d: C(200, 92, 22), l: [200, 92] },
    ],
  },
  {
    id: 'rainbow',
    colors: ['#ff4d4d', '#ff9a2e', '#ffd23f', '#46c96b', '#4fb3ff'],
    items: [
      { n: 5, d: R(0, 0, 400, 400), l: [50, 50] },
      { n: 1, d: BAND(180, 150), l: [200, 155] },
      { n: 2, d: BAND(150, 120), l: [200, 185] },
      { n: 3, d: BAND(120, 90), l: [200, 215] },
      { n: 4, d: BAND(90, 60), l: [200, 245] },
      { n: 4, d: R(0, 330, 400, 70), l: [200, 368] },
      { deco: '#fff', d: CLOUD(42, 340) },
      { deco: '#fff', d: CLOUD(362, 340) },
    ],
  },
  {
    id: 'butterfly',
    colors: ['#9b6bff', '#ff7eb6', '#ffd23f', '#9fe3a8'],
    items: [
      { n: 4, d: R(0, 0, 400, 400), l: [40, 40] },
      { n: 1, d: 'M195 195C130 50 30 80 60 165C75 205 150 215 195 205Z', l: [148, 168] },
      { n: 1, d: 'M195 195C130 50 30 80 60 165C75 205 150 215 195 205Z', t: FLIP, l: [252, 168] },
      { n: 2, d: 'M195 212C150 212 85 245 105 300C125 345 185 300 195 230Z', l: [146, 262] },
      { n: 2, d: 'M195 212C150 212 85 245 105 300C125 345 185 300 195 230Z', t: FLIP, l: [254, 262] },
      { n: 3, d: C(100, 128, 18), l: [100, 128] },
      { n: 3, d: C(300, 128, 18), l: [300, 128] },
      { deco: '#5b3b8c', d: E(200, 212, 12, 70) },
      { deco: 'none', d: 'M196 146Q185 105 165 95' },
      { deco: 'none', d: 'M204 146Q215 105 235 95' },
    ],
  },
  {
    // A dolphin leaping over the waves, with fish, bubbles and seaweed. An original drawing for this app.
    id: 'dolphin',
    colors: ['#9fdcff', '#2f7fd6', '#8e9fb5', '#ffd23f', '#46c96b'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [44, 150] },
      { n: 4, d: C(50, 50, 30), l: [50, 50] },
      { deco: '#fff', d: CLOUD(345, 60) },
      { deco: 'none', d: 'M262 30q7-7 14 0q7-7 14 0' },
      { deco: 'none', d: 'M96 110q6-6 12 0q6-6 12 0' },
      { n: 2, d: 'M0 200Q25 185 50 200T100 200T150 200T200 200T250 200T300 200T350 200T400 200V400H0Z', l: [196, 222] },
      { n: 1, d: 'M0 240Q25 228 50 240T100 240T150 240T200 240T250 240T300 240T350 240T400 240V400H0Z', l: [356, 258] },
      { n: 2, d: 'M0 275Q50 260 100 275T200 275T300 275T400 275V400H0Z', l: [330, 300] },
      // fish and bubbles
      { n: 4, d: `${E(268, 258, 30, 20)}M296 258L326 238V278Z`, l: [270, 258] },
      { deco: INK, d: C(251, 253, 3.5) },
      { n: 4, d: `${E(294, 326, 30, 20)}M266 326L236 306V346Z`, l: [292, 326] },
      { deco: INK, d: C(311, 321, 3.5) },
      { n: 1, d: C(196, 326, 19), l: [196, 326] },
      { n: 1, d: C(200, 280, 17), l: [200, 280] },
      { deco: '#fff', d: C(226, 304, 5) },
      { deco: '#fff', d: C(226, 236, 5) },
      // seaweed
      { n: 5, d: 'M8 400C-6 362 28 334 14 296C6 274 20 256 18 240C58 264 54 292 60 318C70 350 50 372 58 400Z', l: [36, 306] },
      { n: 5, d: 'M58 400C52 374 74 354 70 330C66 312 80 298 82 286C120 308 110 332 116 352C122 374 102 388 108 400Z', l: [90, 320] },
      { n: 5, d: 'M112 400C104 372 132 352 124 326C120 308 132 296 134 286C168 306 158 330 162 350C166 372 150 388 154 400Z', l: [142, 326] },
      { n: 5, d: 'M340 400C326 370 356 348 344 318C338 300 350 290 352 280C388 300 380 324 386 344C394 370 372 384 380 400Z', l: [366, 332] },
      // sand and rocks
      { n: 4, d: 'M0 352Q100 334 200 352T400 348V400H0Z', l: [256, 380] },
      { n: 3, d: 'M128 400Q124 362 164 354Q208 350 210 400Z', l: [168, 380] },
      { n: 3, d: 'M296 400Q296 370 322 366Q346 364 348 400Z', l: [322, 384] },
      { deco: '#ff9cc8', d: 'M212 394Q230 362 248 394Q230 400 212 394Z' },
      { deco: 'none', d: 'M230 374V396M222 380L226 396M238 380L234 396' },
      // dolphin
      { n: 3, d: 'M146 104Q156 22 236 8Q204 46 216 92Z', l: [205, 52], t: DOLPHIN },
      { n: 3, d: 'M128 206C84 180 30 190 10 236C52 250 96 246 122 232Z', l: [93, 203], t: DOLPHIN },
      { n: 3, d: 'M120 226C104 258 92 284 84 312C136 292 158 256 152 212Z', l: [142, 236], t: DOLPHIN },
      { n: 3, d: 'M222 140Q222 210 180 236Q270 232 290 140Z', l: [253, 167], t: DOLPHIN },
      { n: 3, d: 'M108 226C104 128 176 58 256 58C316 58 346 88 360 114C374 116 388 122 390 134C382 146 364 148 348 148C320 156 300 150 272 154C216 158 184 182 150 232Z', l: [215, 86], t: DOLPHIN },
      { deco: INK, d: C(326, 96, 8), t: DOLPHIN },
      { deco: 'none', d: 'M352 142Q366 148 378 140', t: DOLPHIN },
    ],
  },
];
