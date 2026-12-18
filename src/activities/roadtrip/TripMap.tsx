import { useEffect, useRef, useState, type PointerEvent } from 'react';

// The treasure map. A dotted road runs from home (bottom left) to the sleep-over hotel
// (middle) to the hotel in Walnut Creek (top right, where X marks the spot). Codie traces
// the road with her finger, and the part she has traced fills in orange while a little car
// drives along it. Everything is drawn in a 400 x 300 box.

/** The road, one piece ("leg") per drive. Leg 1: home to the sleep-over hotel. Leg 2: on to Walnut Creek. */
export const LEGS = [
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
const STEP = 3; // distance between the guide points along a leg, in map units
const TOL = 24; // how close her finger must be to the road to count (the road is 12 wide)
const START = 34; // how close to the car she must touch down to pick the trace back up
const AHEAD = 8; // how many guide points one touch can move the car along
const END = 16; // the leg is done once the car is this close to the stop

type Props = {
  /** How many legs are finished. */
  legsDone: number;
  /** How far along the current leg she is, 0 to 1. */
  progress: number;
  onProgress: (fraction: number) => void;
  onLegDone: () => void;
  /** She touched the map far from the car (once per touch). */
  onMiss: () => void;
};

type Pt = { x: number; y: number };

export function TripMap({ legsDone, progress, onProgress, onLegDone, onMiss }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  // Guide points along each leg, measured once the paths exist.
  const [guides, setGuides] = useState<Pt[][]>([]);
  const lengths = useRef<number[]>([]);
  const active = useRef<number | null>(null);
  const missed = useRef(false);

  useEffect(() => {
    const gs: Pt[][] = [];
    const ls: number[] = [];
    pathRefs.current.forEach((p) => {
      if (!p) return;
      const L = p.getTotalLength();
      const n = Math.max(2, Math.ceil(L / STEP));
      const pts: Pt[] = [];
      for (let i = 0; i <= n; i++) {
        const q = p.getPointAtLength((L * i) / n);
        pts.push({ x: q.x, y: q.y });
      }
      gs.push(pts);
      ls.push(L);
    });
    setGuides(gs);
    lengths.current = ls;
  }, []);

  const won = legsDone >= LEGS.length;
  const leg = guides[legsDone];
  // Which guide point the car is at. It comes straight from the saved progress, so the car,
  // the painted road and what's saved always agree.
  const carAt = leg ? Math.min(leg.length - 1, Math.round(progress * (leg.length - 1))) : 0;

  /** Turn a touch into map coordinates. */
  const toMap = (e: PointerEvent): Pt | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const m = svg.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const follow = (p: Pt) => {
    if (!leg || won) return;
    const d2 = (q: Pt) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
    let i = carAt;
    // Slide the car forward to the guide point nearest her finger, a little at a time.
    for (;;) {
      let best = i;
      for (let j = i + 1; j < leg.length && j - i <= AHEAD; j++) if (d2(leg[j]) < d2(leg[best])) best = j;
      if (best === i) break;
      i = best;
    }
    if (d2(leg[i]) > TOL * TOL) return; // off the road: nothing happens
    if (i === carAt) return;
    const L = lengths.current[legsDone];
    const left = L * (1 - i / (leg.length - 1));
    if (left <= END) {
      onLegDone();
    } else {
      onProgress(i / (leg.length - 1));
    }
  };

  const down = (e: PointerEvent) => {
    e.preventDefault();
    if (active.current !== null || !leg || won) return;
    const p = toMap(e);
    if (!p) return;
    const car = leg[carAt];
    if (Math.hypot(p.x - car.x, p.y - car.y) > START) {
      // She touched somewhere else on the map. One gentle hint, then wait for the next touch.
      if (!missed.current) {
        missed.current = true;
        onMiss();
      }
      return;
    }
    missed.current = false;
    active.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    follow(p);
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    e.preventDefault();
    const p = toMap(e);
    if (p) follow(p);
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId === active.current) active.current = null;
  };

  const car = won ? STOPS[2] : leg ? leg[carAt] : STOPS[0];

  return (
    <svg
      ref={svgRef}
      className="trip-map"
      viewBox="0 0 400 300"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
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

      {/* The road: dark dashes underneath, orange on top as far as she has traced. */}
      {LEGS.map((d, i) => (
        <path
          key={`dash${i}`}
          ref={(el) => {
            pathRefs.current[i] = el;
          }}
          d={d}
          fill="none"
          stroke="#7a5a3a"
          strokeWidth="5"
          strokeDasharray="8 9"
          strokeLinecap="round"
        />
      ))}
      {LEGS.map((d, i) => {
        const f = i < legsDone ? 1 : i === legsDone ? progress : 0;
        if (f <= 0) return null;
        return (
          <path
            key={`paint${i}`}
            d={d}
            fill="none"
            stroke="#ff8c42"
            strokeWidth="12"
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="1000"
            strokeDashoffset={1000 * (1 - f)}
            className="trip-paint"
          />
        );
      })}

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
        {won && <path d="M0-40l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#ffd23f" stroke={INK} strokeWidth="2" className="trip-star" />}
      </g>

      {/* The car */}
      {!won && (
        <g transform={`translate(${car.x} ${car.y})`} className="trip-car">
          <circle r="17" fill="rgba(34, 197, 94, 0.25)" />
          <path d="M-13 6v-7h5l5-7h10l5 7h4v7Z" fill="#ff4d4d" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="-7" cy="7" r="3.5" fill={INK} />
          <circle cx="7" cy="7" r="3.5" fill={INK} />
        </g>
      )}
    </svg>
  );
}
