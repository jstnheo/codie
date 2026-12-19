import { useEffect, useRef, useState, type PointerEvent } from 'react';
import './hidden.css';
import { SCENES, type Thing } from './scenes';
import { FOODS } from '../../shared/foods';
import { ANIMALS } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { GridIcon, HomeIcon, NextIcon, PrevIcon, RestartIcon, StarIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press, tap } from '../../shared/tap';

// Hidden pictures: a busy scene with six foods and animals tucked into it. The things to find are
// pictured along the bottom. She draws a loop around each one with her finger or pencil (a scribble
// on it counts too). Found things get a pink ring and a check. All six is a cheer.
// She picks a scene from a grid first, like the coloring pictures; finished scenes have a star.

const FOOD_R = 30; // how big a hidden food is drawn (half size)
const ANIMAL_R = 34;
const IDLE_MS = 14000; // quiet for this long, and the voice names something left to find
const SETTLE_MS = 750;

type Pt = [number, number];
type Found = Record<string, string[]>;

function art(id: string) {
  const f = FOODS.find((x) => x.id === id);
  if (f) return { say: f.say, animal: false, node: f.art };
  const a = ANIMALS.find((x) => x.id === id)!;
  return { say: a.name, animal: true, node: a.art };
}
/** Is the point inside the loop she drew? (Ray casting; the loop is closed back to its start.) */
function inside(p: Pt, poly: Pt[]): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

export function HiddenActivity({ onHome }: { onHome: () => void }) {
  const [open, setOpen] = useState<number | null>(null);
  if (open !== null) return <HiddenScene start={open} onHome={onHome} onScenes={() => setOpen(null)} />;
  return <HiddenScenes onHome={onHome} onPick={setOpen} />;
}

/** The grid of scenes to pick from. Finished ones get a star. */
function HiddenScenes({ onHome, onPick }: { onHome: () => void; onPick: (i: number) => void }) {
  const [found] = useState<Found>(() => load('hiddenFound', {}));
  useEffect(() => {
    const t = setTimeout(() => say('Pick a picture!'), 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="screen hidden-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
      </div>
      <div className="hid-grid" data-scroll>
        {SCENES.map((s, i) => {
          const done = (found[s.id]?.length ?? 0) >= s.things.length;
          return (
            <button
              key={s.id}
              className="hid-thumb"
              aria-label={s.say}
              {...tap(() => {
                Sound.tap();
                onPick(i);
              })}
            >
              <svg viewBox="0 0 800 500">{s.back}{s.front}</svg>
              {done && <span className="badge"><StarIcon /></span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function HiddenScene({ start, onHome, onScenes }: { start: number; onHome: () => void; onScenes: () => void }) {
  const [found, setFound] = useState<Found>(() => load('hiddenFound', {}));
  const [idx, setIdx] = useState(start);
  const [stroke, setStroke] = useState<Pt[]>([]);
  const [hint, setHint] = useState<{ id: string; key: number } | null>(null);
  const [pop, setPop] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const active = useRef<number | null>(null);
  const idle = useRef(0);
  const timers = useRef<number[]>([]);

  const scene = SCENES[idx];
  const got = found[scene.id] ?? [];
  const done = got.length === scene.things.length;

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const armIdle = () => {
    window.clearTimeout(idle.current);
    if (done) return;
    idle.current = window.setTimeout(() => {
      const left = scene.things.filter((t) => !got.includes(t.id));
      const t = left[Math.floor(Math.random() * left.length)];
      say(`Can you find the ${art(t.id).say}?`);
      setHint({ id: t.id, key: Date.now() });
      armIdle();
    }, IDLE_MS);
  };

  // The intro, and any timer waiting to run (like the cheer after the last find), belong to the
  // scene: they're only cancelled when she turns to another scene or leaves. They used to be
  // cancelled on every find too, which threw away the cheer and replayed the intro.
  useEffect(() => {
    later(() => {
      if (done) say(`You found everything in ${scene.say}!`);
      else say(`Look at ${scene.say}! Find the things at the bottom and draw a circle around them.`);
    }, 500);
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  // The quiet-time hint starts over after every find.
  useEffect(() => {
    armIdle();
    return () => window.clearTimeout(idle.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, got.length]);

  const toPic = (e: PointerEvent): Pt | null => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };

  const down = (e: PointerEvent) => {
    if (active.current !== null) return;
    if (e.pointerType === 'touch' && e.width > 60) return; // a resting palm
    const p = toPic(e);
    if (!p) return;
    active.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    setStroke([p]);
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    e.preventDefault();
    const p = toPic(e);
    if (p) setStroke((s) => [...s, p]);
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    active.current = null;
    judge(stroke);
    later(() => setStroke([]), 250);
  };

  /** Which hidden thing did the loop go around (or the scribble land on)? */
  const judge = (pts: Pt[]) => {
    if (pts.length < 2) return;
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const w = Math.max(...xs) - Math.min(...xs);
    const h = Math.max(...ys) - Math.min(...ys);
    if (w > 360 || h > 300) return; // a loop around half the scene doesn't count
    const hitThing = (t: Thing) => {
      const r = art(t.id).animal ? ANIMAL_R : FOOD_R;
      const c: Pt = [t.x, t.y];
      const onIt = pts.every((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < r * 1.6);
      return onIt || (pts.length > 8 && inside(c, pts));
    };
    const t = scene.things.find((x) => !got.includes(x.id) && hitThing(x));
    if (!t) {
      const again = scene.things.find((x) => got.includes(x.id) && hitThing(x));
      if (again) say(`You already found the ${art(again.id).say}!`);
      return;
    }
    Sound.pop();
    setPop(t.id);
    setHint(null);
    const now = { ...found, [scene.id]: [...got, t.id] };
    setFound(now);
    save('hiddenFound', now);
    const all = now[scene.id].length === scene.things.length;
    say(all ? `The ${art(t.id).say}!` : `You found the ${art(t.id).say}!`);
    if (all) {
      later(() => {
        Sound.yay();
        celebrate();
        say(`You found everything in ${scene.say}!`);
      }, SETTLE_MS);
    }
  };

  const go = (d: number) => {
    setIdx((i) => (i + d + SCENES.length) % SCENES.length);
    setStroke([]);
    setHint(null);
  };
  const restart = () => {
    const now = { ...found, [scene.id]: [] };
    setFound(now);
    save('hiddenFound', now);
    setHint(null);
  };

  const Thing = ({ t, ring }: { t: Thing; ring: boolean }) => {
    const a = art(t.id);
    const r = a.animal ? ANIMAL_R : FOOD_R;
    const k = a.animal ? (r * 2) / 200 : (r * 2) / 100;
    return (
      <g key={hint?.id === t.id ? `h${hint.key}` : t.id} className={`hid-thing ${hint?.id === t.id ? 'hint' : ''} ${pop === t.id ? 'pop' : ''}`} transform={`translate(${t.x} ${t.y})`}>
        <g transform={`translate(${-r} ${-r}) scale(${k})`}>{a.node}</g>
        {ring && <circle className="hid-ring" r={r + 10} />}
      </g>
    );
  };

  return (
    <section className="screen hidden-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <RoundButton label="Hide everything again" onPress={restart}><RestartIcon /></RoundButton>
        <RoundButton label="Pictures" onPress={onScenes}><GridIcon /></RoundButton>
      </div>
      <div className="stage hidden-stage">
        <RoundButton label="Back" big onPress={() => go(-1)}><PrevIcon /></RoundButton>
        <div className="hidden-main">
          <div className="hidden-paper">
            <svg ref={svgRef} viewBox="0 0 800 500" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
              {scene.back}
              {scene.things.map((t) => (
                <Thing key={t.id} t={t} ring={got.includes(t.id)} />
              ))}
              {scene.front}
              {/* Rings sit on top of everything, so a found thing stays marked even behind a bush. */}
              {scene.things.filter((t) => got.includes(t.id)).map((t) => (
                <circle key={`r${t.id}`} className="hid-ring" cx={t.x} cy={t.y} r={(art(t.id).animal ? ANIMAL_R : FOOD_R) + 10} />
              ))}
              {stroke.length > 1 && <polyline className="hid-stroke" points={stroke.map((p) => p.join(',')).join(' ')} />}
            </svg>
          </div>
          <div className="hidden-list" aria-label="Things to find">
            {scene.things.map((t) => {
              const a = art(t.id);
              const ok = got.includes(t.id);
              return (
                <button
                  key={t.id}
                  className={`hid-target ${ok ? 'ok' : ''}`}
                  aria-label={a.say}
                  {...press(() => {
                    Sound.tap();
                    say(ok ? `You found the ${a.say}!` : `Find the ${a.say}.`);
                  })}
                >
                  <svg viewBox={a.animal ? '0 0 200 200' : '0 0 100 100'}>{a.node}</svg>
                  {ok && <span className="hid-check">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
        <RoundButton label="Next" big pulse={done} onPress={() => go(1)}><NextIcon /></RoundButton>
      </div>
    </section>
  );
}
