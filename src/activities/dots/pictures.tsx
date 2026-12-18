import type { ReactNode } from 'react';

// Dot-to-dot pictures. Each one is a closed shape drawn in a 400 x 400 box: the dots, in the
// order she connects them (1, 2, 3...), and the drawing that appears once the last dot joins
// back to the first. Pictures are listed easiest first (fewest dots). To add one, trace a
// simple shape with 4 to 12 corners and put its corners here, clockwise from the top.

export type Pt = [number, number];
export type DotPicture = {
  id: string;
  /** What the voice calls it when it appears. */
  say: string;
  dots: Pt[];
  /** The color the shape fills with. */
  fill: string;
  /** Extra drawing on top of the filled shape: eyes, windows, wheels. */
  details?: ReactNode;
};

const INK = '#2b2350';
const L = { stroke: INK, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A five-point star, ten corners around the middle. */
const STAR: Pt[] = Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  const r = i % 2 ? 68 : 165;
  return [Math.round(200 + r * Math.cos(a)), Math.round(215 + r * Math.sin(a))];
});

export const DOT_PICTURES: DotPicture[] = [
  {
    id: 'kite',
    say: 'a kite',
    dots: [[200, 50], [310, 190], [200, 350], [90, 190]],
    fill: '#ff8fc0',
    details: (
      <g {...L} fill="none">
        <path d="M200 50V350M90 190H310" strokeWidth="4" opacity="0.5" />
        <path d="M200 350c20 20 0 40 20 60s0 40 20 60" />
        <path d="M232 390l-14 10M238 440l-14 10" stroke="#ffd23f" />
      </g>
    ),
  },
  {
    id: 'house',
    say: 'a house',
    dots: [[200, 80], [310, 190], [310, 340], [90, 340], [90, 190]],
    fill: '#ffd23f',
    details: (
      <g {...L}>
        <rect x="170" y="250" width="60" height="90" fill="#ff4d8d" />
        <rect x="112" y="210" width="52" height="50" fill="#9fd6ff" />
        <rect x="236" y="210" width="52" height="50" fill="#9fd6ff" />
        <path d="M90 190H310" />
      </g>
    ),
  },
  {
    id: 'boat',
    say: 'a boat',
    dots: [[185, 70], [300, 245], [320, 250], [280, 330], [120, 330], [80, 250], [185, 250]],
    fill: '#ff4d4d',
    details: (
      <g {...L}>
        <path d="M185 70L300 245H185Z" fill="#fff" />
        <path d="M50 360q25-16 50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="#4fb3ff" />
      </g>
    ),
  },
  {
    id: 'tree',
    say: 'a tree',
    dots: [[200, 50], [310, 210], [250, 210], [250, 340], [150, 340], [150, 210], [90, 210]],
    fill: '#3fa65b',
    details: (
      <g {...L}>
        <rect x="150" y="210" width="100" height="130" fill="#8a5a2b" />
        <circle cx="200" cy="140" r="12" fill="#ff4d8d" stroke="none" />
        <circle cx="160" cy="190" r="10" fill="#ffd23f" stroke="none" />
        <circle cx="245" cy="180" r="10" fill="#4fb3ff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'fish',
    say: 'a fish',
    dots: [[150, 110], [260, 130], [340, 90], [300, 200], [340, 310], [260, 270], [150, 290], [50, 200]],
    fill: '#ff8a00',
    details: (
      <g {...L}>
        <circle cx="120" cy="180" r="14" fill="#fff" />
        <circle cx="124" cy="182" r="6" fill={INK} stroke="none" />
        <path d="M200 150q30 50 0 100" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M300 200H260" fill="none" />
      </g>
    ),
  },
  {
    id: 'heart',
    say: 'a heart',
    dots: [[200, 130], [270, 70], [340, 130], [330, 210], [200, 340], [70, 210], [60, 130], [130, 70]],
    fill: '#ff4d8d',
    details: <path d="M110 140q0-40 40-50" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />,
  },
  {
    id: 'cat',
    say: 'a cat',
    dots: [[100, 80], [165, 140], [235, 140], [300, 80], [320, 190], [310, 340], [90, 340], [80, 190]],
    fill: '#ffb366',
    details: (
      <g {...L}>
        <ellipse cx="160" cy="215" rx="11" ry="14" fill={INK} stroke="none" />
        <ellipse cx="240" cy="215" rx="11" ry="14" fill={INK} stroke="none" />
        <path d="M188 258h24l-12 12Z" fill="#ff4d8d" />
        <path d="M200 270v14q-14 14-28 0M200 284q14 14 28 0" fill="none" />
        <path d="M60 240l80 10M60 280l80-10M340 240l-80 10M340 280l-80-10" fill="none" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'car',
    say: 'a car',
    dots: [[165, 120], [260, 120], [305, 190], [350, 200], [350, 270], [50, 270], [50, 200], [120, 190]],
    fill: '#4fb3ff',
    details: (
      <g {...L}>
        <path d="M180 135h30v55h-65Z" fill="#fff" />
        <path d="M225 135h28l32 55h-60Z" fill="#fff" />
        <circle cx="120" cy="280" r="32" fill={INK} />
        <circle cx="280" cy="280" r="32" fill={INK} />
        <circle cx="120" cy="280" r="12" fill="#fff" stroke="none" />
        <circle cx="280" cy="280" r="12" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    id: 'star',
    say: 'a star',
    dots: STAR,
    fill: '#ffd23f',
    details: (
      <g>
        <circle cx="175" cy="200" r="9" fill={INK} />
        <circle cx="225" cy="200" r="9" fill={INK} />
        <path d="M180 235q20 20 40 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="160" cy="225" rx="12" ry="7" fill="#ffb3cf" />
        <ellipse cx="240" cy="225" rx="12" ry="7" fill="#ffb3cf" />
      </g>
    ),
  },
];
