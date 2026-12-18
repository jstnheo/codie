import { useEffect, useRef, useState, type PointerEvent } from 'react';
import './dots.css';
import { DOT_PICTURES, type Pt } from './pictures';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon, PrevIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { NUMBER_WORDS, say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';

// Dot to dot: numbered dots make a hidden picture. She draws from 1 to 2 to 3 with her finger
// or the Pencil. Each line snaps straight when she reaches the next dot, and when the last dot
// joins back to the first, the picture fills in. Pictures get more dots as she goes.

const HIT = 30; // how close to the next dot her finger must get, in picture units (the picture is 400 wide)
const START = 40; // how close to the current dot she must touch down to keep drawing
const SETTLE_MS = 750; // the finished outline sits for a moment before it fills in and cheers

export function DotsActivity({ onHome }: { onHome: () => void }) {
  const [done, setDone] = useState<string[]>(() => load('dotsDone', []));
  // Open on the first picture she hasn't finished.
  const [idx, setIdx] = useState(() => Math.max(0, DOT_PICTURES.findIndex((p) => !done.includes(p.id))));
  // How many dots are joined so far. 1 means she's at dot 1 with nothing drawn yet.
  const [reached, setReached] = useState(1);
  const [finished, setFinished] = useState(false);
  const [hint, setHint] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const bandRef = useRef<SVGLineElement>(null);
  const active = useRef<number | null>(null);
  const warned = useRef(false);
  const settle = useRef<number | undefined>(undefined);

  const pic = DOT_PICTURES[idx];
  const n = pic.dots.length;
  const isDone = done.includes(pic.id);

  useEffect(() => {
    window.clearTimeout(settle.current);
    setReached(1);
    setFinished(false);
    active.current = null;
    const t = setTimeout(() => say(idx === 0 && !isDone ? 'Dot to dot! Start at one, and draw a line to two.' : 'Start at one!'), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);
  useEffect(() => () => window.clearTimeout(settle.current), []);

  const toPic = (e: PointerEvent): Pt | null => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };
  const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  /** The dot she's drawing from, and the one she's heading to (dot 1 again at the end). */
  const from = pic.dots[(reached - 1) % n];
  const target = reached < n ? pic.dots[reached] : pic.dots[0];

  const band = (to: Pt | null) => {
    const el = bandRef.current;
    if (!el) return;
    if (!to) {
      el.setAttribute('opacity', '0');
      return;
    }
    el.setAttribute('x1', String(from[0]));
    el.setAttribute('y1', String(from[1]));
    el.setAttribute('x2', String(to[0]));
    el.setAttribute('y2', String(to[1]));
    el.setAttribute('opacity', '1');
  };

  const arrive = () => {
    if (reached < n) {
      Sound.pop();
      say(NUMBER_WORDS[reached] ?? String(reached + 1));
      setReached(reached + 1);
      return;
    }
    // Back at dot 1: the shape is closed.
    Sound.pop();
    setReached(n + 1);
    setFinished(true);
    active.current = null;
    band(null);
    settle.current = window.setTimeout(() => {
      Sound.yay();
      celebrate(160);
      say(`It's ${pic.say}!`);
      if (!done.includes(pic.id)) {
        const next = [...done, pic.id];
        setDone(next);
        save('dotsDone', next);
      }
    }, SETTLE_MS);
  };

  const down = (e: PointerEvent) => {
    e.preventDefault();
    if (finished || active.current !== null) return;
    const p = toPic(e);
    if (!p) return;
    if (dist(p, from) > START) {
      // Touched somewhere else. If it's another dot, say which one she needs. Once per touch.
      const onDot = pic.dots.findIndex((d) => dist(p, d) <= HIT);
      if (onDot >= 0 && !warned.current) {
        warned.current = true;
        say(`Find ${NUMBER_WORDS[reached - 1]}!`);
        setHint(Date.now());
      }
      return;
    }
    warned.current = false;
    active.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    band(p);
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    e.preventDefault();
    const p = toPic(e);
    if (!p) return;
    band(p);
    if (dist(p, target) <= HIT) arrive();
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    active.current = null;
    warned.current = false;
    band(null);
  };

  const restart = () => {
    window.clearTimeout(settle.current);
    setReached(1);
    setFinished(false);
    say('Start at one!');
  };
  const go = (by: number) => setIdx((i) => (i + by + DOT_PICTURES.length) % DOT_PICTURES.length);

  const joined = pic.dots.slice(0, Math.min(reached, n));
  const points = (finished ? pic.dots : joined).map((d) => d.join(',')).join(' ');

  return (
    <section className="screen dots-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Start this picture again" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className="stage dots-stage">
        <RoundButton label="Back" big onPress={() => go(-1)}><PrevIcon /></RoundButton>
        <div className={`dots-paper ${finished ? 'finished' : ''}`}>
          <svg
            ref={svgRef}
            viewBox="0 0 400 400"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            {/* A whisper of the whole shape, so she can guess what's hiding. */}
            <polygon className="dots-ghost" points={pic.dots.map((d) => d.join(',')).join(' ')} />
            {/* The picture, once the outline is closed. */}
            {finished && (
              <g className="reveal">
                <polygon points={points} fill={pic.fill} stroke="#2b2350" strokeWidth="8" strokeLinejoin="round" />
                {pic.details}
              </g>
            )}
            {/* Lines she has drawn so far. */}
            {!finished && joined.length > 1 && <polyline className="drawn" points={points} />}
            {/* The line following her finger. */}
            <line ref={bandRef} className="band" opacity="0" />
            {/* The dots, numbered. Finished pictures keep their dots small and quiet. */}
            {pic.dots.map((d, i) => {
              const state = finished ? 'joined' : i < reached ? 'joined' : i === reached % n ? 'next' : 'todo';
              return (
                <g key={`${i}-${state === 'next' ? hint : 0}`} className={`dot ${state}`} transform={`translate(${d[0]} ${d[1]})`}>
                  <circle r={finished ? 7 : 18} />
                  {!finished && <text y="1">{i + 1}</text>}
                </g>
              );
            })}
          </svg>
        </div>
        <RoundButton label="Next" big pulse={finished} onPress={() => go(1)}><NextIcon /></RoundButton>
      </div>
    </section>
  );
}
