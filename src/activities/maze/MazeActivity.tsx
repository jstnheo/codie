import { useEffect, useRef, useState, type PointerEvent } from 'react';
import './maze.css';
import { FOODS, type Food } from '../../shared/foods';
import { ANIMALS, type Animal } from '../../shared/animals';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, NextIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { makeMaze, canStep, cellAt, type Cell, type Maze } from './maze';

// Feed the animal: an animal on one side, its food on the other, a maze in between. She draws the
// path with her finger or pencil. Walls stop the line with a soft bump, nothing else. When the line
// reaches the food, the animal runs along her path and eats it.

const S = 100; // cell size in picture units
const WALL = 14;
/** Who eats what. */
const PAIRS: [string, string][] = [
  ['kitty', 'fish'], ['puppy', 'meat'], ['piglet', 'apple'], ['bunny', 'pear'], ['duck', 'bread'], ['panda', 'grape'],
  ['elephant', 'donut'], ['tiger', 'egg'], ['owl', 'corn'], ['lion', 'pizza'], ['turtle', 'lemon'], ['frog', 'cake'],
];
/** Grid size and how much of the maze shows at each level. She moves up after MAZES_UP mazes with few bumps. */
const LEVELS = [
  { cols: 4, rows: 4, keep: 'road' as const },
  { cols: 5, rows: 5, keep: 'short' as const },
  { cols: 7, rows: 6, keep: 'all' as const },
];
const MAZES_UP = 3;
const CLEAN_BUMPS = 3; // at most this many bumps still counts as a clean run
const RUN_MS_PER_CELL = 260; // the animal's running pace, so long roads take longer
const RUN_MS_MIN = 2400;
const SETTLE_MS = 750;

type Pt = [number, number];
type Progress = { level: number; streak: number };
type Pair = { animal: Animal; food: Food };

const rand = (n: number) => Math.floor(Math.random() * n);
const portrait = () => window.innerHeight > window.innerWidth;

function newPair(avoid?: string): Pair {
  const pool = PAIRS.filter(([a]) => a !== avoid);
  const [a, f] = pool[rand(pool.length)];
  return { animal: ANIMALS.find((x) => x.id === a)!, food: FOODS.find((x) => x.id === f)! };
}
function newMaze(level: number): Maze {
  const { cols, rows, keep } = LEVELS[Math.min(level, LEVELS.length - 1)];
  return portrait() ? makeMaze(rows, cols, keep) : makeMaze(cols, rows, keep);
}
const center = (c: Cell): Pt => [c.x * S + S / 2, c.y * S + S / 2];

export function MazeActivity({ onHome }: { onHome: () => void }) {
  const [progress, setProgress] = useState<Progress>(() => load('maze', { level: 0, streak: 0 }));
  const [pair, setPair] = useState<Pair>(() => newPair());
  const [maze, setMaze] = useState<Maze>(() => newMaze(progress.level));
  // The cells her line has passed through, in order. The line is drawn through their middles, so it
  // stays tidy however wobbly her finger is; going back the way she came erases.
  const [trail, setTrail] = useState<Cell[]>(() => [maze.start]);
  const [won, setWon] = useState(false);
  const [eaten, setEaten] = useState(false);
  const [hint, setHint] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const runner = useRef<SVGGElement>(null);
  const active = useRef<number | null>(null);
  const bumps = useRef(0);
  const lastBump = useRef(0);
  const timers = useRef<number[]>([]);
  const raf = useRef(0);
  const W = maze.cols * S;
  const H = maze.rows * S;
  const cell = trail[trail.length - 1];

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => {
    // The run animation moves the animal by hand, so put it back at the start by hand too: React
    // skips the transform when the start hasn't changed.
    runner.current?.setAttribute('transform', `translate(${center(maze.start).join(' ')})`);
    later(() => say(`${pair.animal.name} is hungry! Draw the way to the ${pair.food.say}.`), 500);
    return () => {
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [maze]);

  const toPic = (e: PointerEvent): Pt | null => {
    const svg = svgRef.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };
  const cellOf = (p: Pt) => cellAt(maze, Math.floor(p[0] / S), Math.floor(p[1] / S));

  const bump = () => {
    const now = Date.now();
    if (now - lastBump.current < 350) return;
    lastBump.current = now;
    bumps.current++;
    Sound.boop();
  };

  const down = (e: PointerEvent) => {
    if (won || active.current !== null) return;
    if (e.pointerType === 'touch' && e.width > 60) return; // a resting palm, not a finger
    const p = toPic(e);
    if (!p) return;
    const c = cellOf(p);
    if (c !== cell) {
      // She has to pick up where the line is. Point at it.
      Sound.tap();
      say(trail.length > 1 ? 'Start where the line stopped!' : `Start at ${pair.animal.name}!`);
      setHint(Date.now());
      return;
    }
    active.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const move = (e: PointerEvent) => {
    if (e.pointerId !== active.current || won) return;
    e.preventDefault();
    const p = toPic(e);
    if (!p) return;
    const c = cellOf(p);
    if (c === cell) return;
    if (!c || !c.open || !canStep(cell, c)) {
      bump();
      return;
    }
    const back = trail.indexOf(c);
    const next = back >= 0 ? trail.slice(0, back + 1) : [...trail, c];
    setTrail(next);
    if (c === maze.goal) finish(next);
  };

  const up = (e: PointerEvent) => {
    if (e.pointerId !== active.current) return;
    active.current = null;
  };

  const finish = (cells: Cell[]) => {
    setWon(true);
    active.current = null;
    Sound.pop();
    say(`You did it! Here comes ${pair.animal.name}.`);
    // The animal runs along her line.
    const full = cells.map(center);
    const lens = [0];
    for (let i = 1; i < full.length; i++) lens.push(lens[i - 1] + Math.hypot(full[i][0] - full[i - 1][0], full[i][1] - full[i - 1][1]));
    const total = lens[lens.length - 1];
    const runMs = Math.max(RUN_MS_MIN, (full.length - 1) * RUN_MS_PER_CELL);
    const t0 = performance.now() + 500;
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / runMs));
      const d = k * total;
      let i = 1;
      while (i < lens.length - 1 && lens[i] < d) i++;
      const a = full[i - 1];
      const b = full[i];
      const f = lens[i] === lens[i - 1] ? 0 : (d - lens[i - 1]) / (lens[i] - lens[i - 1]);
      runner.current?.setAttribute('transform', `translate(${a[0] + (b[0] - a[0]) * f} ${a[1] + (b[1] - a[1]) * f})`);
      if (k < 1) raf.current = requestAnimationFrame(step);
      else {
        later(() => {
          setEaten(true);
          Sound.yay();
          celebrate();
          say(`${pair.animal.name} ate the ${pair.food.say}. Yum!`);
          const clean = bumps.current <= CLEAN_BUMPS;
          const streak = clean ? progress.streak + 1 : 0;
          const upLevel = streak >= MAZES_UP && progress.level < LEVELS.length - 1;
          const p = { level: upLevel ? progress.level + 1 : progress.level, streak: upLevel ? 0 : streak };
          setProgress(p);
          save('maze', p);
        }, SETTLE_MS);
      }
    };
    raf.current = requestAnimationFrame(step);
  };

  const reset = (level: number, samePair: boolean) => {
    timers.current.forEach(clearTimeout);
    cancelAnimationFrame(raf.current);
    const m = newMaze(level);
    if (!samePair) setPair(newPair(pair.animal.id));
    setMaze(m);
    setTrail([m.start]);
    setWon(false);
    setEaten(false);
    bumps.current = 0;
    active.current = null;
  };

  // Walls: every closed side of an open cell, drawn as a thick line.
  const walls: string[] = [];
  for (const c of maze.cells) {
    if (!c.open) continue;
    const x = c.x * S;
    const y = c.y * S;
    if (!c.doors[0]) walls.push(`M${x} ${y}h${S}`);
    if (!c.doors[1]) walls.push(`M${x + S} ${y}v${S}`);
    if (!c.doors[2]) walls.push(`M${x} ${y + S}h${S}`);
    if (!c.doors[3]) walls.push(`M${x} ${y}v${S}`);
  }
  const start = center(maze.start);
  const goal = center(maze.goal);
  const tip = center(cell);

  return (
    <section className="screen maze-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Start this maze again" onPress={() => reset(progress.level, true)}><RestartIcon /></RoundButton>
      </div>
      <div className="stage maze-stage">
        <div className="maze-paper">
          <svg
            ref={svgRef}
            viewBox={`${-WALL} ${-WALL} ${W + WALL * 2} ${H + WALL * 2}`}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
          >
            {/* The open cells: the paths she can take. */}
            {maze.cells.filter((c) => c.open).map((c) => (
              <rect key={`${c.x},${c.y}`} className="maze-floor" x={c.x * S} y={c.y * S} width={S} height={S} />
            ))}
            {/* Her line so far. */}
            <polyline className="maze-line" points={trail.map((c) => center(c).join(',')).join(' ')} />
            <path className="maze-walls" d={walls.join('')} />
            {/* The food at the end. */}
            {!eaten && (
              <g className={`maze-food ${won ? '' : 'wait'}`} transform={`translate(${goal[0] - 34} ${goal[1] - 34}) scale(0.68)`}>
                {pair.food.art}
              </g>
            )}
            {/* The tip of the line: where to pick up again. */}
            {!won && <circle key={hint} className={`maze-tip ${hint ? 'hint' : ''}`} cx={tip[0]} cy={tip[1]} r={14} />}
            {/* The animal at the start; it runs along the line when she's done. */}
            <g ref={runner} className={`maze-animal ${eaten ? 'happy' : ''}`} transform={`translate(${start[0]} ${start[1]})`}>
              <circle r={42} fill={pair.animal.bg} stroke="#fff" strokeWidth={5} />
              <g transform="translate(-36 -36) scale(0.36)">{pair.animal.art}</g>
            </g>
          </svg>
        </div>
        <div className="maze-next">
          <RoundButton label="Next maze" big pulse={eaten} onPress={() => reset(progress.level, false)}><NextIcon /></RoundButton>
        </div>
      </div>
    </section>
  );
}
