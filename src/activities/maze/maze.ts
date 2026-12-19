// Maze making. A grid of cells; each cell remembers which of its four walls are open.
// Level 1 shows only the road from start to finish (no choices). Level 2 adds short dead ends.
// Level 3 is the whole maze.

export type Cell = { x: number; y: number; open: boolean; doors: boolean[] }; // doors: up, right, down, left
export type Maze = { cols: number; rows: number; cells: Cell[]; start: Cell; goal: Cell };

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const rand = (n: number) => Math.floor(Math.random() * n);

export function makeMaze(cols: number, rows: number, keep: 'road' | 'short' | 'all'): Maze {
  const cells: Cell[] = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) cells.push({ x, y, open: true, doors: [false, false, false, false] });
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= cols || y >= rows ? undefined : cells[y * cols + x]);

  // Carve a perfect maze by wandering and backtracking.
  const seen = new Set<Cell>();
  const stack = [cells[0]];
  seen.add(cells[0]);
  while (stack.length) {
    const c = stack[stack.length - 1];
    const options = [0, 1, 2, 3].filter((d) => {
      const n = at(c.x + DX[d], c.y + DY[d]);
      return n && !seen.has(n);
    });
    if (!options.length) {
      stack.pop();
      continue;
    }
    const d = options[rand(options.length)];
    const n = at(c.x + DX[d], c.y + DY[d])!;
    c.doors[d] = true;
    n.doors[(d + 2) % 4] = true;
    seen.add(n);
    stack.push(n);
  }

  const start = cells[0];
  const goal = cells[cells.length - 1];
  // The one road from start to goal.
  const prev = new Map<Cell, Cell | null>([[start, null]]);
  const queue = [start];
  while (queue.length) {
    const c = queue.shift()!;
    if (c === goal) break;
    c.doors.forEach((open, d) => {
      const n = open ? at(c.x + DX[d], c.y + DY[d]) : undefined;
      if (n && !prev.has(n)) {
        prev.set(n, c);
        queue.push(n);
      }
    });
  }
  const road = new Set<Cell>();
  for (let c: Cell | null | undefined = goal; c; c = prev.get(c)) road.add(c);

  if (keep !== 'all') {
    // Keep the road, plus (for 'short') one step off it. Everything else closes up.
    const stay = new Set(road);
    if (keep === 'short') {
      for (const c of road) {
        c.doors.forEach((open, d) => {
          const n = open ? at(c.x + DX[d], c.y + DY[d]) : undefined;
          if (n && !road.has(n)) stay.add(n);
        });
      }
    }
    for (const c of cells) {
      if (stay.has(c)) continue;
      c.open = false;
      c.doors.forEach((open, d) => {
        if (!open) return;
        c.doors[d] = false;
        const n = at(c.x + DX[d], c.y + DY[d]);
        if (n) n.doors[(d + 2) % 4] = false;
      });
    }
  }
  return { cols, rows, cells, start, goal };
}

/** Can she move from cell a to cell b? Only to a neighbor through an open door. */
export function canStep(a: Cell, b: Cell): boolean {
  if (a === b) return true;
  const d = DX.findIndex((dx, i) => a.x + dx === b.x && a.y + DY[i] === b.y);
  return d >= 0 && a.doors[d];
}

export function cellAt(m: Maze, x: number, y: number): Cell | undefined {
  if (x < 0 || y < 0 || x >= m.cols || y >= m.rows) return undefined;
  return m.cells[y * m.cols + x];
}
