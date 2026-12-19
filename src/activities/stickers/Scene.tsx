// The sticker book's scene: the treasure map from the road trip, drawn in a 400 x 300 box.
// It's only the background now. Codie's stickers go on top of it (see StickerActivity).

export const SCENE_W = 400;
export const SCENE_H = 300;

/** The road, in two pieces: home to the sleep-over hotel, then on to Walnut Creek. */
const ROAD = [
  'M62 240C104 262 150 240 170 206C184 184 184 162 212 154',
  'M212 154C250 144 232 104 266 94C298 84 318 94 338 64',
];
/** Where each stop sits: home, the sleep-over hotel, the Walnut Creek hotel. */
const STOPS = [
  { x: 62, y: 240 },
  { x: 212, y: 154 },
  { x: 338, y: 64 },
];

const INK = '#2b2350';

export function SceneArt() {
  return (
    <g>
      {/* Paper */}
      <rect x="4" y="4" width="392" height="292" rx="22" fill="#f7e6c4" stroke="#b98a4a" strokeWidth="5" />
      <rect x="14" y="14" width="372" height="272" rx="14" fill="none" stroke="#d9b98a" strokeWidth="2" strokeDasharray="4 6" />

      {/* Sea by Oceanside */}
      <path d="M4 300V250C30 244 40 262 62 270C84 278 90 300 90 300Z" fill="#9fd6ff" opacity="0.8" />
      <path d="M10 278q8-6 16 0t16 0M20 292q8-6 16 0t16 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />

      {/* Mountains in the middle */}
      <path d="M90 170l34-54 22 30 18-26 42 50Z" fill="#b7c6a3" stroke="#6e8a5a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M124 116l-9 14h18ZM164 120l-7 10h14Z" fill="#fff" />
      {/* Hills */}
      <path d="M230 232q40-40 90-14t60 10V300H230Z" fill="#c8dca6" opacity="0.7" />

      {/* Trees */}
      {[
        [110, 232],
        [140, 258],
        [292, 206],
        [320, 226],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-3" y="4" width="6" height="12" fill="#8a5a2b" />
          <path d="M0-18l14 24h-28Z" fill="#3fa65b" stroke="#2b7a3f" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}

      {/* Windmills near Walnut Creek */}
      {[
        [262, 50],
        [282, 40],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} stroke="#6b7280" strokeWidth="2" strokeLinecap="round">
          <path d="M0 0v26" />
          <path d="M0 0l-2-14M0 0l12 7M0 0l-12 7" />
          <circle r="2" fill="#ff4d4d" stroke="none" />
        </g>
      ))}

      {/* Cows by the hotel */}
      <g transform="translate(246 190)">
        <rect x="-10" y="-6" width="20" height="12" rx="5" fill="#fff" stroke={INK} strokeWidth="1.5" />
        <circle cx="-4" cy="-2" r="2.5" fill={INK} />
        <circle cx="5" cy="3" r="2" fill={INK} />
      </g>

      {/* Compass rose */}
      <g transform="translate(352 254)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M0-26l6 20-6 6-6-6Z" fill="#ff4d4d" />
        <path d="M0 26l6-20-6-6-6 6Z" fill="#fff" />
        <path d="M-26 0l20-6 6 6-6 6Z" fill="#fff" />
        <path d="M26 0l-20-6-6 6 6 6Z" fill="#fff" />
        <circle r="3" fill={INK} />
      </g>
      {/* Sun */}
      <circle cx="56" cy="52" r="16" fill="#ffd23f" stroke="#f0a500" strokeWidth="3" />

      {/* The road from home, past the sleep-over hotel, to X marks the spot. */}
      {ROAD.map((d, i) => (
        <path key={`road${i}`} d={d} fill="none" stroke="#ff8c42" strokeWidth="12" strokeLinecap="round" />
      ))}
      {ROAD.map((d, i) => (
        <path key={`dash${i}`} d={d} fill="none" stroke="#fff3dd" strokeWidth="2.5" strokeDasharray="6 8" strokeLinecap="round" />
      ))}

      {/* Stops */}
      <g transform={`translate(${STOPS[0].x - 18} ${STOPS[0].y - 24})`}>
        <path d="M-16 2l16-16 16 16v18h-32Z" fill="#ff8fc0" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="-5" y="8" width="10" height="12" fill={INK} />
        <path d="M-30-6c6-20 20-24 30-10c-8 2-14 2-18 0c4 6 2 12-2 14" fill="#3fa65b" stroke="#2b7a3f" strokeWidth="2" />
      </g>
      <g transform={`translate(${STOPS[1].x} ${STOPS[1].y - 30})`}>
        <rect x="-18" y="-14" width="36" height="30" rx="4" fill="#7b5cff" stroke={INK} strokeWidth="3" />
        <rect x="-12" y="-8" width="7" height="7" fill="#ffe27a" />
        <rect x="5" y="-8" width="7" height="7" fill="#ffe27a" />
        <rect x="-5" y="4" width="10" height="12" fill={INK} />
        <path d="M24-22a9 9 0 1 0 7 15a7 7 0 0 1-7-15Z" fill="#ffe27a" stroke={INK} strokeWidth="2" />
        <text y="-18" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>z z</text>
      </g>
      <g transform={`translate(${STOPS[2].x} ${STOPS[2].y})`}>
        <path d="M-8-8l16 16M8-8l-16 16" stroke="#ff4d4d" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(28 -8)">
        <rect x="-18" y="-16" width="36" height="32" rx="4" fill="#4fb3ff" stroke={INK} strokeWidth="3" />
        <rect x="-12" y="-10" width="7" height="7" fill="#fff" />
        <rect x="5" y="-10" width="7" height="7" fill="#fff" />
        <rect x="-12" y="1" width="7" height="7" fill="#fff" />
        <rect x="5" y="1" width="7" height="7" fill="#fff" />
        <rect x="-5" y="6" width="10" height="10" fill={INK} />
        </g>
      </g>
    </g>
  );
}
