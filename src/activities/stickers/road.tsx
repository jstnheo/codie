// The road-trip page: the treasure map from the road trip, in a 480 x 300 box, as wide as the
// other pages so it fills the paper. The map itself is drawn 400 wide and moved 40 to the right.
// It's only the background. Codie's stickers go on top of it (see StickerActivity).

/** The road from home to the hotel, in two pieces (it used to stop at a hotel in the middle). */
const ROAD = [
  'M62 240C104 262 150 240 170 206C184 184 184 162 212 154',
  'M212 154C250 144 232 104 266 94C298 84 318 94 338 64',
];
/** Where the two ends of the road are: home and the hotel. */
const STOPS = [
  { x: 62, y: 240 },
  { x: 338, y: 64 },
];

const INK = '#2b2350';

export function RoadArt() {
  return (
    <g>
      {/* Paper. The sea and hills are clipped to it so they don't spill past its edge. */}
      <defs>
        <clipPath id="road-paper">
          <rect x="4" y="4" width="472" height="292" rx="22" />
        </clipPath>
      </defs>
      <rect x="4" y="4" width="472" height="292" rx="22" fill="#f7e6c4" />
      <rect x="14" y="14" width="452" height="272" rx="14" fill="none" stroke="#d9b98a" strokeWidth="2" strokeDasharray="4 6" />
      <g clipPath="url(#road-paper)">
        <g transform="translate(40 0)">
          {/* Sea by Oceanside */}
          <path d="M-40 300V244C-10 238 36 260 62 270C84 278 90 300 90 300Z" fill="#9fd6ff" opacity="0.8" />
          <path d="M-20 278q8-6 16 0t16 0t16 0t16 0M-10 292q8-6 16 0t16 0t16 0t16 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          {/* Hills, out to the right edge */}
          <path d="M196 300q8-48 34-68q40-40 90-14t60 10q30 6 60-8V300Z" fill="#c8dca6" opacity="0.7" />
        </g>
      </g>
      <rect x="4" y="4" width="472" height="292" rx="22" fill="none" stroke="#b98a4a" strokeWidth="5" />

      <g transform="translate(40 0)">
      {/* Mountains in the middle */}
      <path d="M90 170l34-54 22 30 18-26 42 50Z" fill="#b7c6a3" stroke="#6e8a5a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M124 116l-9 14h18ZM164 120l-7 10h14Z" fill="#fff" />

      {/* Trees */}
      {[
        [118, 212],
        [170, 276],
        [292, 206],
        [320, 226],
        [-12, 140],
        [410, 150],
        [404, 250],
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

      {/* Sun */}
      <circle cx="56" cy="52" r="16" fill="#ffd23f" stroke="#f0a500" strokeWidth="3" />

      {/* The road from home to the hotel. Wide, so it reads as a road for her stickers to drive on. */}
      {ROAD.map((d, i) => (
        <path key={`road${i}`} d={d} fill="none" stroke="#ff8c42" strokeWidth="24" strokeLinecap="round" />
      ))}
      {ROAD.map((d, i) => (
        <path key={`dash${i}`} d={d} fill="none" stroke="#fff3dd" strokeWidth="4" strokeDasharray="10 12" strokeLinecap="round" />
      ))}

      {/* Stops */}
      <g transform={`translate(${STOPS[0].x - 18} ${STOPS[0].y - 24})`}>
        <path d="M-16 2l16-16 16 16v18h-32Z" fill="#ff8fc0" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="-5" y="8" width="10" height="12" fill={INK} />
        <path d="M-30-6c6-20 20-24 30-10c-8 2-14 2-18 0c4 6 2 12-2 14" fill="#3fa65b" stroke="#2b7a3f" strokeWidth="2" />
      </g>
      <g transform={`translate(${STOPS[1].x} ${STOPS[1].y})`}>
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
    </g>
  );
}
