// Color-by-number pictures. Each uses a 400 x 400 box and is drawn in order.
// A region with `n` is tappable: n is its palette number and `l` is where its number label sits.
// A `deco` item is a fixed decoration (eyes, clouds) in the given color.
// Later items cover earlier ones, so a shape can tuck under another (fin under body, seaweed under sand).
// To add a picture, copy one below and change the shapes and colors. Keep it to ~10-15 big regions and
// 3-5 colors, and give every label room for its circle. Pictures must be our own drawings, not traced.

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
    // A dolphin leaping over the waves. An original drawing for this app.
    id: 'dolphin',
    colors: ['#9fdcff', '#2f7fd6', '#8e9fb5', '#ffd23f', '#46c96b'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [50, 150] },
      { n: 4, d: C(62, 62, 34), l: [62, 62] },
      { deco: '#fff', d: CLOUD(330, 70) },
      { n: 2, d: 'M0 240Q25 224 50 240T100 240T150 240T200 240T250 240T300 240T350 240T400 240V400H0Z', l: [200, 300] },
      { n: 5, d: 'M24 400C0 360 56 340 30 296C16 270 44 262 40 250C88 272 80 300 92 324C108 356 74 372 90 400Z', l: [56, 318] },
      { n: 5, d: 'M310 400C286 364 340 344 318 304C306 280 332 270 330 258C376 282 364 306 376 330C390 360 356 376 372 400Z', l: [344, 320] },
      { n: 4, d: 'M0 342Q100 318 200 342T400 338V400H0Z', l: [150, 372] },
      { deco: '#ff9cc8', d: 'M246 388Q272 340 298 388Q272 398 246 388Z' },
      { deco: 'none', d: 'M272 360V390M260 368L266 390M284 368L278 390' },
      { n: 3, d: 'M150 112Q160 30 236 16Q204 54 214 98Z', l: [196, 66] },
      { n: 3, d: 'M128 206C84 184 34 196 14 240C56 252 96 246 116 232C108 260 96 282 88 306C134 286 154 252 150 214Z', l: [70, 228] },
      { n: 3, d: 'M222 140Q222 210 180 236Q270 232 290 140Z', l: [246, 196] },
      { n: 3, d: 'M112 222C112 136 180 80 252 80C306 80 340 104 354 126C366 128 380 132 382 142C374 152 358 154 342 152C314 158 300 150 272 152C216 156 184 180 152 228Z', l: [236, 116] },
      { deco: INK, d: C(320, 118, 8) },
      { deco: 'none', d: 'M344 150Q358 156 370 148' },
    ],
  },
];
