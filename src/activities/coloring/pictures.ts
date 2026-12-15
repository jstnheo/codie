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
const f1 = (v: number) => Math.round(v * 10) / 10;
/** A five-petal flower centered at (x, y), about r across from center to petal tip. */
const FLOWER = (x: number, y: number, r: number) => {
  const ri = r * 0.5;
  const rl = r * 0.32;
  const pt = (k: number) => `${f1(x + ri * Math.cos(((k * 72 - 90) * Math.PI) / 180))} ${f1(y + ri * Math.sin(((k * 72 - 90) * Math.PI) / 180))}`;
  return `M${pt(0)}${[1, 2, 3, 4, 5].map((k) => `A${f1(rl)} ${f1(rl)} 0 1 1 ${pt(k)}`).join('')}Z`;
};
/** A heart centered near (x, y), s wide. */
const HEART = (x: number, y: number, s: number) =>
  `M${x} ${y - 0.22 * s}C${x - 0.12 * s} ${y - 0.55 * s} ${x - 0.62 * s} ${y - 0.45 * s} ${x - 0.52 * s} ${y - 0.02 * s}C${x - 0.45 * s} ${y + 0.25 * s} ${x - 0.15 * s} ${y + 0.4 * s} ${x} ${y + 0.58 * s}` +
  `C${x + 0.15 * s} ${y + 0.4 * s} ${x + 0.45 * s} ${y + 0.25 * s} ${x + 0.52 * s} ${y - 0.02 * s}C${x + 0.62 * s} ${y - 0.45 * s} ${x + 0.12 * s} ${y - 0.55 * s} ${x} ${y - 0.22 * s}Z`;
/** The slice of ellipse (cx, cy, rx, ry) between x = a and x = b, with gently curved sides: for stripes. */
const STRIPE = (cx: number, cy: number, rx: number, ry: number, a: number, b: number) => {
  const h = (x: number) => f1(ry * Math.sqrt(1 - ((x - cx) / rx) ** 2));
  return `M${a} ${cy - h(a)}A${rx} ${ry} 0 0 1 ${b} ${cy - h(b)}Q${b + 12} ${cy} ${b} ${cy + h(b)}A${rx} ${ry} 0 0 1 ${a} ${cy + h(a)}Q${a + 12} ${cy} ${a} ${cy - h(a)}Z`;
};
export const INK = '#2b2350';

export const PICTURES: Picture[] = [
  {
    // Sunny hills with a kite, trees, a pond and flowers.
    id: 'sun',
    colors: ['#4fb3ff', '#ffd23f', '#46c96b', '#2e9e4f', '#ff7eb6'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [200, 40] },
      { deco: 'none', d: 'M70 205Q96 240 84 280M214 192Q236 220 226 260' },
      { deco: 'none', d: 'M300 30V14M300 150V166M240 90H224M360 90H376M258 48L246 36M342 48L354 36M258 132L246 144M342 132L354 144' },
      { n: 2, d: C(300, 90, 44), l: [300, 90] },
      { deco: '#fff', d: CLOUD(110, 80) },
      { deco: 'none', d: 'M168 112q7-7 14 0q7-7 14 0' },
      { n: 2, d: 'M214 106L242 148L214 192L186 148Z', l: [214, 149] },
      { n: 5, d: 'M70 105L104 150L70 205L36 150Z', l: [70, 152] },
      { n: 4, d: E(70, 280, 150, 80), l: [40, 236] },
      { n: 4, d: E(340, 280, 140, 85), l: [350, 230] },
      { n: 3, d: E(200, 300, 130, 64), l: [196, 268] },
      { deco: '#9b5d32', d: R(140, 232, 12, 34) },
      { n: 4, d: C(146, 214, 26), l: [146, 212] },
      { deco: '#9b5d32', d: R(262, 238, 10, 30) },
      { n: 4, d: C(267, 222, 22), l: [267, 220] },
      { n: 3, d: 'M0 322Q200 284 400 322V400H0Z', l: [120, 324] },
      { n: 1, d: E(300, 354, 54, 25), l: [300, 354] },
      { n: 2, d: 'M168 400C176 364 206 340 210 314C220 310 232 310 238 316C244 344 222 368 238 400Z', l: [210, 376] },
      { n: 4, d: 'M0 300Q30 280 60 300Q70 330 50 340H0Z', l: [24, 318] },
      { n: 5, d: FLOWER(52, 366, 36), l: [52, 366] },
      { n: 5, d: FLOWER(128, 372, 32), l: [128, 372] },
      { n: 5, d: FLOWER(370, 318, 32), l: [370, 318] },
    ],
  },
  {
    // A big striped fish with two little friends, seaweed and rocks.
    id: 'fish',
    colors: ['#4fb3ff', '#ff8a2a', '#ffd23f', '#46c96b', '#9b6bff'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [40, 60] },
      { n: 4, d: 'M8 400C-6 362 28 334 14 296C6 274 20 256 18 240C58 264 54 292 60 318C70 350 50 372 58 400Z', l: [36, 306] },
      { n: 4, d: 'M58 400C52 374 74 354 70 330C66 312 80 298 82 286C120 308 110 332 116 352C122 374 102 388 108 400Z', l: [92, 322] },
      { n: 4, d: 'M340 400C326 370 356 348 344 318C338 300 350 290 352 280C388 300 380 324 386 344C394 370 372 384 380 400Z', l: [366, 330] },
      { n: 3, d: 'M0 352Q100 332 200 350T400 346V400H0Z', l: [230, 380] },
      { n: 5, d: 'M120 400Q118 366 154 360Q192 356 196 400Z', l: [156, 382] },
      { n: 5, d: 'M262 400Q262 372 290 368Q318 366 320 400Z', l: [291, 386] },
      { n: 3, d: `${E(300, 296, 30, 20)}M272 296L242 276V316Z`, l: [302, 296] },
      { deco: INK, d: C(317, 291, 3.5) },
      { n: 2, d: `${E(326, 54, 28, 19)}M354 54L382 36V72Z`, l: [324, 54] },
      { deco: INK, d: C(309, 49, 3.5) },
      { n: 4, d: `${E(176, 38, 28, 19)}M148 38L120 20V56Z`, l: [178, 38] },
      { deco: INK, d: C(193, 33, 3.5) },
      { n: 3, d: 'M140 130Q190 22 296 120Z', l: [214, 90] },
      { n: 3, d: 'M148 244Q200 366 270 248Z', l: [208, 290] },
      { n: 5, d: 'M100 186L18 106Q50 186 18 266Z', l: [52, 186] },
      { n: 2, d: STRIPE(205, 186, 120, 80, 85.5, 132), l: [114, 186] },
      { n: 3, d: STRIPE(205, 186, 120, 80, 132, 180), l: [160, 186] },
      { n: 2, d: STRIPE(205, 186, 120, 80, 180, 230), l: [208, 186] },
      { n: 3, d: STRIPE(205, 186, 120, 80, 230, 274), l: [256, 210] },
      { n: 2, d: STRIPE(205, 186, 120, 80, 274, 324.5), l: [296, 216] },
      { deco: '#fff', d: C(290, 166, 14) },
      { deco: INK, d: C(294, 166, 6) },
      { deco: 'none', d: 'M298 236Q310 240 318 230' },
      { deco: '#fff', d: C(352, 160, 10) },
      { deco: '#fff', d: C(366, 126, 7) },
      { deco: '#fff', d: C(358, 98, 5) },
    ],
  },
  {
    // A little house with a tree, a garden path and flowers.
    id: 'house',
    colors: ['#4fb3ff', '#ff4d4d', '#9b5d32', '#46c96b', '#ffd23f'],
    items: [
      { n: 1, d: R(0, 0, 400, 400), l: [40, 40] },
      { n: 5, d: C(340, 56, 32), l: [340, 56] },
      { deco: '#fff', d: CLOUD(150, 64) },
      { n: 3, d: R(204, 90, 40, 80), l: [224, 118] },
      { n: 4, d: 'M0 302Q200 284 400 302V400H0Z', l: [220, 380] },
      { n: 3, d: 'M326 304V200H366V304Z', l: [346, 278] },
      { n: 4, d: 'M300 200a30 30 0 0 1 10-52a42 42 0 0 1 72 0a30 30 0 0 1 10 52a36 36 0 0 1-46 20a36 36 0 0 1-46-20Z', l: [346, 180] },
      { n: 5, d: R(40, 186, 220, 118), l: [218, 278] },
      { n: 2, d: 'M18 194L150 92L282 194Z', l: [86, 174] },
      { n: 1, d: C(150, 152, 22), l: [150, 152] },
      { n: 3, d: R(126, 222, 48, 82), l: [150, 258] },
      { deco: INK, d: C(164, 268, 4) },
      { n: 1, d: R(60, 214, 48, 46), l: [84, 237] },
      { n: 1, d: R(194, 214, 48, 46), l: [218, 237] },
      { n: 5, d: 'M118 400Q134 352 134 304H166Q166 352 182 400Z', l: [150, 372] },
      { n: 4, d: 'M0 304a30 30 0 0 1 42-36a30 30 0 0 1 36 36Z', l: [38, 290] },
      { n: 4, d: 'M262 304a26 26 0 0 1 32-34a28 28 0 0 1 32 34Z', l: [294, 292] },
      { deco: 'none', d: 'M50 400V372M250 400V376M362 400V376' },
      { n: 2, d: FLOWER(50, 350, 34), l: [50, 350] },
      { n: 2, d: FLOWER(250, 356, 32), l: [250, 356] },
      { n: 2, d: FLOWER(360, 356, 32), l: [360, 356] },
    ],
  },
  {
    // A three-scoop ice cream cone with a cherry, hearts and dots.
    id: 'icecream',
    colors: ['#ff7eb6', '#f2b866', '#ff3b3b', '#b8a4ff', '#7ad7f0'],
    items: [
      { n: 4, d: R(0, 0, 400, 400), l: [116, 130] },
      { n: 3, d: HEART(60, 66, 78), l: [60, 66] },
      { n: 1, d: HEART(340, 66, 78), l: [340, 66] },
      { n: 5, d: HEART(60, 330, 78), l: [60, 330] },
      { n: 3, d: HEART(340, 330, 78), l: [340, 330] },
      { n: 1, d: C(42, 200, 22), l: [42, 200] },
      { n: 5, d: C(358, 200, 22), l: [358, 200] },
      { n: 5, d: C(130, 370, 21), l: [130, 370] },
      { n: 1, d: C(270, 370, 21), l: [270, 370] },
      { n: 3, d: C(110, 282, 20), l: [110, 282] },
      { n: 3, d: C(290, 282, 20), l: [290, 282] },
      { n: 2, d: 'M130 230H270L245.9 285H154.1Z', l: [200, 260] },
      { n: 2, d: 'M154.1 285H245.9L224.1 335H175.9Z', l: [200, 308] },
      { n: 2, d: 'M175.9 335H224.1L200 390Z', l: [200, 352] },
      { n: 5, d: 'M118 238Q100 168 200 158Q300 168 282 238Q256 256 228 238Q200 258 172 238Q144 256 118 238Z', l: [200, 206] },
      { n: 1, d: 'M134 170Q120 104 200 96Q280 104 266 170Q240 188 214 170Q186 188 160 170Q148 182 134 170Z', l: [200, 138] },
      { n: 2, d: 'M152 110Q146 58 200 52Q254 58 248 110Q226 124 200 110Q174 124 152 110Z', l: [216, 84] },
      { deco: 'none', d: 'M182 34Q190 14 208 8' },
      { n: 3, d: C(176, 48, 22), l: [176, 48] },
      { deco: '#fff', d: 'M126 210l8-10M250 214l10 6M146 150l-10-6M248 144l8-10M170 84l8 6' },
    ],
  },
  {
    // A four-color rainbow over a meadow, with balloons, flowers and a pond.
    id: 'rainbow',
    colors: ['#ff4d4d', '#ff9a2e', '#ffd23f', '#46c96b', '#4fb3ff'],
    items: [
      { n: 5, d: R(0, 0, 400, 400), l: [330, 160] },
      { n: 3, d: C(352, 56, 30), l: [352, 56] },
      { deco: 'none', d: 'M250 40q7-7 14 0q7-7 14 0M290 76q6-6 12 0q6-6 12 0' },
      { deco: 'none', d: 'M42 130Q52 170 40 210M102 92Q94 130 110 170M162 70Q150 100 164 140M30 222Q42 250 36 290' },
      { n: 1, d: E(42, 100, 24, 30), l: [42, 100] },
      { n: 3, d: E(102, 62, 24, 30), l: [102, 62] },
      { n: 2, d: E(162, 40, 24, 30), l: [162, 40] },
      { n: 4, d: E(28, 192, 22, 30), l: [28, 192] },
      { n: 1, d: BAND(178, 146, 300), l: [200, 138] },
      { n: 2, d: BAND(146, 114, 300), l: [200, 170] },
      { n: 3, d: BAND(114, 82, 300), l: [200, 202] },
      { n: 4, d: BAND(82, 50, 300), l: [200, 234] },
      { n: 4, d: 'M0 300Q200 282 400 300V400H0Z', l: [252, 318] },
      { deco: '#fff', d: CLOUD(52, 312) },
      { deco: '#fff', d: CLOUD(364, 312) },
      { n: 5, d: E(300, 360, 56, 24), l: [300, 360] },
      { deco: 'none', d: 'M48 400V376M124 400V380M196 400V380' },
      { n: 1, d: FLOWER(48, 352, 34), l: [48, 352] },
      { n: 2, d: FLOWER(124, 360, 32), l: [124, 360] },
      { n: 3, d: FLOWER(200, 364, 32), l: [200, 364] },
      { n: 1, d: FLOWER(380, 368, 32), l: [380, 370] },
    ],
  },
  {
    // A spotted butterfly over a flower meadow.
    id: 'butterfly',
    colors: ['#9b6bff', '#ff7eb6', '#ffd23f', '#9fe3a8', '#4fb3ff'],
    items: [
      { n: 5, d: R(0, 0, 400, 400), l: [200, 40] },
      { n: 3, d: C(40, 40, 26), l: [40, 40] },
      { deco: '#fff', d: CLOUD(346, 84) },
      { n: 4, d: 'M0 336Q200 316 400 336V400H0Z', l: [200, 370] },
      { n: 1, d: 'M195 195C130 50 30 80 60 165C75 205 150 215 195 205Z', l: [150, 172] },
      { n: 1, d: 'M195 195C130 50 30 80 60 165C75 205 150 215 195 205Z', t: FLIP, l: [250, 172] },
      { n: 2, d: 'M195 212C150 212 85 245 105 300C125 345 185 300 195 230Z', l: [168, 240] },
      { n: 2, d: 'M195 212C150 212 85 245 105 300C125 345 185 300 195 230Z', t: FLIP, l: [232, 240] },
      { n: 3, d: C(100, 130, 24), l: [100, 130] },
      { n: 3, d: C(300, 130, 24), l: [300, 130] },
      { n: 1, d: C(138, 282, 20), l: [138, 282] },
      { n: 1, d: C(262, 282, 20), l: [262, 282] },
      { deco: '#5b3b8c', d: E(200, 212, 12, 70) },
      { deco: 'none', d: 'M196 146Q185 105 165 95' },
      { deco: 'none', d: 'M204 146Q215 105 235 95' },
      { deco: 'none', d: 'M44 400V380M120 400V384M280 400V384M356 400V380' },
      { n: 2, d: FLOWER(44, 360, 34), l: [44, 360] },
      { n: 3, d: FLOWER(120, 366, 30), l: [120, 366] },
      { n: 1, d: FLOWER(280, 366, 30), l: [280, 366] },
      { n: 2, d: FLOWER(356, 360, 34), l: [356, 360] },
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
