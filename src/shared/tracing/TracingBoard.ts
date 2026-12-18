// The drawing surface for letter tracing. It draws the guide letter, records Codie's
// strokes from finger or Apple Pencil, and works out when each stroke is traced.
// It is plain TypeScript (no React) because it updates on every pointer move.

const SVGNS = 'http://www.w3.org/2000/svg';
const RAINBOW = ['#ff4d4d', '#ff9a2e', '#ffd23f', '#46c96b', '#4fb3ff', '#9b6bff'];

/** Tuning. Make these more forgiving if tracing feels too hard. */
const ROAD = 26; // width of the pale "road" she traces along, in letter units
const TOL = 14; // how close a touch must be to count, in letter units
const SKIP = 4; // how far ahead (in guide points, 3 units apart) one touch can move her along
const CORNER = 8; // how many guide points she may skip when she rounds off a sharp corner
const RESUME = 10; // after lifting her finger, how close to where she stopped she must start again
// A stroke finishes once she is within END units of its end (about a fingertip), but never
// with more than SHORT of a short stroke left. A flat percentage was too strict on long
// strokes: 7% of A's long legs is only 9 units, so she kept stopping just short.
const END = 18;
const SHORT = 0.2;
const NUDGE = 0.4; // lifting off after getting this far along (but not done) gets a "keep going"
const PALM_MS = 3000; // ignore finger touches this long after the Pencil was used
// Letter help (a grown-up setting): the next stroke's dashes march the way to draw, and a dot
// glides from its start to its end, rests, and goes again.
const HELP_DASH_SPEED = 14; // how fast the dashes march, in letter units a second
const HELP_DOT_SPEED = 55; // how fast the dot glides, in letter units a second
const HELP_REST = 0.9; // seconds the dot waits at the end before it goes again
const HELP_TAIL = 34; // length of the soft trail behind the dot, in letter units

type Pt = { x: number; y: number; w: number };
type GuidePt = { x: number; y: number };
/**
 * fwd: how far she has followed the stroke from its start, without gaps.
 * bwd: the same, following it backwards from its end (so tracing either way counts).
 * fwdBy, bwdBy: the line of ink that last moved each one along.
 */
type Stroke = {
  path: Path2D;
  pts: GuidePt[];
  done: boolean;
  fwd: number;
  bwd: number;
  fwdBy: Ink | null;
  bwdBy: Ink | null;
  /** How far along the stroke each guide point is, in letter units. */
  at: number[];
  nudged: boolean;
};
type Ink = { color: string; pts: Pt[] };

// Working out the guide points for a letter's stroke means measuring an SVG path, which is
// slow-ish. The answer never changes, so each stroke is measured once and remembered. This
// matters most in 3-in-a-row, where three boards load the same letter at the same moment.
const sampled = new Map<string, GuidePt[]>();
let probe: SVGSVGElement | null = null;

function guidePoints(d: string): GuidePt[] {
  let pts = sampled.get(d);
  if (pts) return pts;
  if (!probe) {
    probe = document.createElementNS(SVGNS, 'svg');
    probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    document.body.appendChild(probe);
  }
  const p = document.createElementNS(SVGNS, 'path');
  p.setAttribute('d', d);
  probe.appendChild(p);
  const L = p.getTotalLength();
  const n = Math.max(2, Math.ceil(L / 3));
  pts = [];
  for (let i = 0; i <= n; i++) {
    const q = p.getPointAtLength((L * i) / n);
    pts.push({ x: q.x, y: q.y });
  }
  p.remove();
  sampled.set(d, pts);
  return pts;
}

export type BoardEvents = {
  onStrokeDone: () => void;
  onLetterDone: () => void;
  /** She lifted off partway along a stroke. A gentle "keep going", once per stroke. */
  onNudge: () => void;
};

export class TracingBoard {
  private g: CanvasRenderingContext2D;
  private k: CanvasRenderingContext2D;
  private strokes: Stroke[] = [];
  private ink: Ink[] = [];
  private cur: Ink | null = null;
  private active: number | null = null;
  private won = false;
  private penAt = 0;
  private dpr = 1;
  private T = { s: 1, ox: 0, oy: 0 };
  /** Where the paper sits on screen, measured when a line starts (not on every point). */
  private box = { left: 0, top: 0 };
  private ro: ResizeObserver;
  color = '#ff4d8d';
  private isLocked = false;
  private helpOn = false;
  private h: CanvasRenderingContext2D | null;
  private raf = 0;
  private helpFrom = 0;
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** When true the board ignores touches (used for the waiting slots in 3-in-a-row). */
  get locked() {
    return this.isLocked;
  }
  set locked(v: boolean) {
    this.isLocked = v;
    this.drawGuide();
    this.kickHelp();
  }
  /** Letter help: show which way to draw the next stroke. */
  get help() {
    return this.helpOn;
  }
  set help(v: boolean) {
    this.helpOn = v;
    this.drawGuide();
    this.kickHelp();
  }
  /** Space around the letter, in letter units. Narrow papers (Codie's name) use less, so the letter is bigger. */
  margin = 18;

  constructor(
    private paper: HTMLElement,
    private guide: HTMLCanvasElement,
    private inkCanvas: HTMLCanvasElement,
    private events: BoardEvents,
    /** An optional layer between the guide and the ink, for the letter help animation. */
    private helpCanvas: HTMLCanvasElement | null = null,
  ) {
    this.g = guide.getContext('2d')!;
    this.h = helpCanvas?.getContext('2d') ?? null;
    this.k = inkCanvas.getContext('2d')!;

    inkCanvas.addEventListener('pointerdown', this.down);
    inkCanvas.addEventListener('pointermove', this.move);
    inkCanvas.addEventListener('pointerup', this.up);
    inkCanvas.addEventListener('pointercancel', this.up);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(paper);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.ro.disconnect();
    this.inkCanvas.removeEventListener('pointerdown', this.down);
    this.inkCanvas.removeEventListener('pointermove', this.move);
    this.inkCanvas.removeEventListener('pointerup', this.up);
    this.inkCanvas.removeEventListener('pointercancel', this.up);
  }

  /** Show a new letter, given as its list of stroke paths. */
  setLetter(paths: string[]) {
    this.strokes = paths.map((d) => this.sample(d));
    this.ink = [];
    this.won = false;
    this.active = null;
    this.cur = null;
    this.drawGuide();
    this.drawInk();
    this.helpFrom = performance.now();
    this.kickHelp();
  }

  private sample(d: string): Stroke {
    const pts = guidePoints(d);
    const at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { path: new Path2D(d), pts, done: false, fwd: -1, bwd: pts.length, fwdBy: null, bwdBy: null, at, nudged: false };
  }

  /** How far she has got along a stroke, in letter units, going whichever way is further. */
  private progress(s: Stroke) {
    const last = s.pts.length - 1;
    const f = s.fwd >= 0 ? s.at[s.fwd] : 0;
    const b = s.bwd <= last ? s.at[last] - s.at[s.bwd] : 0;
    return Math.max(f, b);
  }

  private finished(s: Stroke) {
    const L = s.at[s.at.length - 1];
    return L - this.progress(s) <= Math.min(END, SHORT * L);
  }

  /** A small gold star at the end of the next stroke, so she knows where to go. */
  private star(g: CanvasRenderingContext2D, s: Stroke) {
    const p = s.pts[s.pts.length - 1];
    // A loop like O ends where it starts, under the green start dot. Skip the star there.
    if (Math.hypot(p.x - s.pts[0].x, p.y - s.pts[0].y) < 14) return;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 4.2 : 9.5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      g.lineTo(p.x + r * Math.cos(a), p.y + r * Math.sin(a));
    }
    g.closePath();
    g.fillStyle = '#ffc21a';
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = '#fff';
    g.stroke();
  }

  private xf(ctx: CanvasRenderingContext2D) {
    const { dpr, T } = this;
    ctx.setTransform(dpr * T.s, 0, 0, dpr * T.s, dpr * T.ox, dpr * T.oy);
  }

  private clear(ctx: CanvasRenderingContext2D) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  }

  private resize() {
    const r = this.paper.getBoundingClientRect();
    if (!r.width) return;
    this.dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(r.width * this.dpr);
    const h = Math.round(r.height * this.dpr);
    for (const c of [this.guide, this.inkCanvas, this.helpCanvas]) {
      if (!c) continue;
      // Setting a canvas size wipes it and makes the iPad set aside new memory, even when
      // the size is the same. Only do it when the paper really changed size.
      if (c.width !== w) c.width = w;
      if (c.height !== h) c.height = h;
    }
    const m = this.margin;
    const s = Math.min(r.width / (100 + 2 * m), r.height / (140 + 2 * m));
    this.T = { s, ox: (r.width - 100 * s) / 2, oy: (r.height - 140 * s) / 2 };
    this.drawGuide();
    this.drawInk();
  }

  private arrow(g: CanvasRenderingContext2D, s: Stroke) {
    const n = s.pts.length;
    const a = s.pts[Math.min(7, n - 2)];
    const b = s.pts[Math.min(9, n - 1)];
    g.save();
    g.translate(b.x, b.y);
    g.rotate(Math.atan2(b.y - a.y, b.x - a.x));
    g.beginPath();
    g.moveTo(6, 0);
    g.lineTo(-4, -6);
    g.lineTo(-4, 6);
    g.closePath();
    g.fillStyle = '#22c55e';
    g.fill();
    g.restore();
  }

  private drawGuide() {
    const g = this.g;
    this.clear(g);
    this.xf(g);
    g.lineCap = g.lineJoin = 'round';
    let grad: CanvasGradient | null = null;
    if (this.won) {
      grad = g.createLinearGradient(0, 10, 0, 130);
      RAINBOW.forEach((c, i) => grad!.addColorStop(i / (RAINBOW.length - 1), c));
    }
    for (const s of this.strokes) {
      g.lineWidth = ROAD;
      g.strokeStyle = grad ?? (s.done ? '#ffe58a' : '#ece6ff');
      g.stroke(s.path);
    }
    if (this.won) return;
    g.setLineDash([5, 7]);
    g.lineWidth = 2.5;
    g.strokeStyle = '#a899e8';
    const next = this.strokes.findIndex((s) => !s.done);
    // With letter help showing, the next stroke's dashes are drawn moving on the help layer.
    const moving = this.helpStroke();
    for (const s of this.strokes) if (!s.done && s !== moving) g.stroke(s.path);
    g.setLineDash([]);
    // Start dots can sit on the same spot (A, B, D, E, F share a corner). Draw the later
    // strokes first and the next stroke's dot last, so the number on top is always the
    // one Codie should start with.
    for (let i = this.strokes.length - 1; i >= 0; i--) {
      if (i !== next && !this.strokes[i].done) this.badge(g, i, false);
    }
    // With letter help showing, the next stroke's badge goes on the help layer, on top of the
    // moving dashes, so the number stays readable and the dot seems to come out of it.
    if (next >= 0 && !moving) this.badge(g, next, true);
  }

  /** A stroke's numbered start dot. The next stroke's is bigger and green, with its arrow and star. */
  private badge(g: CanvasRenderingContext2D, i: number, isNext: boolean) {
    const s = this.strokes[i];
    const p = s.pts[0];
    if (isNext) {
      this.arrow(g, s);
      this.star(g, s);
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.beginPath();
    g.arc(p.x, p.y, isNext ? 9 : 7, 0, 7);
    g.fillStyle = isNext ? '#22c55e' : '#c9bff5';
    g.fill();
    g.fillStyle = '#fff';
    g.font = `700 ${isNext ? 11 : 9}px Fredoka, sans-serif`;
    g.fillText(String(i + 1), p.x, p.y + 0.5);
  }

  /** The stroke letter help is showing right now, or null when it shouldn't show. */
  private helpStroke(): Stroke | null {
    if (!this.helpOn || !this.h || this.isLocked || this.won || this.still) return null;
    return this.strokes.find((s) => !s.done) ?? null;
  }

  /** Start the help animation if it should be running. It stops itself when it's not needed. */
  private kickHelp() {
    if (this.raf || !this.h) return;
    this.raf = requestAnimationFrame(this.helpFrame);
  }

  private helpFrame = (now: number) => {
    const h = this.h!;
    this.clear(h);
    const s = this.helpStroke();
    if (!s) {
      this.raf = 0;
      return;
    }
    this.raf = requestAnimationFrame(this.helpFrame);
    this.xf(h);
    h.lineCap = h.lineJoin = 'round';
    const t = (now - this.helpFrom) / 1000;

    // Dashes marching from the start of the stroke towards its end.
    h.setLineDash([5, 7]);
    h.lineDashOffset = -t * HELP_DASH_SPEED;
    h.lineWidth = 3;
    h.strokeStyle = '#7b5cff';
    h.stroke(s.path);
    h.setLineDash([]);

    // The gliding dot hides while she is drawing, and starts again from the top when she lifts.
    if (this.active === null) this.helpDot(h, s, t);
    this.badge(h, this.strokes.indexOf(s), true);
  };

  private helpDot(h: CanvasRenderingContext2D, s: Stroke, t: number) {
    const L = s.at[s.at.length - 1];
    const cycle = L / HELP_DOT_SPEED + HELP_REST;
    const d = Math.min(L, (t % cycle) * HELP_DOT_SPEED);
    const i = this.ptAt(s, d);
    const tail = this.ptAt(s, d - HELP_TAIL);
    if (i > tail) {
      h.beginPath();
      h.moveTo(s.pts[tail].x, s.pts[tail].y);
      for (let j = tail + 1; j <= i; j++) h.lineTo(s.pts[j].x, s.pts[j].y);
      h.lineWidth = 12;
      h.strokeStyle = 'rgba(34, 197, 94, 0.28)';
      h.stroke();
    }
    const p = s.pts[i];
    h.beginPath();
    h.arc(p.x, p.y, 7, 0, 7);
    h.fillStyle = '#22c55e';
    h.fill();
    h.lineWidth = 2.5;
    h.strokeStyle = '#fff';
    h.stroke();
  }

  /** The guide point about d letter units along the stroke. */
  private ptAt(s: Stroke, d: number) {
    if (d <= 0) return 0;
    let i = 0;
    while (i < s.at.length - 1 && s.at[i + 1] <= d) i++;
    return i;
  }

  private seg(a: Pt, b: Pt, col: string) {
    const k = this.k;
    k.strokeStyle = col;
    k.lineWidth = (a.w + b.w) / 2;
    k.beginPath();
    k.moveTo(a.x, a.y);
    k.lineTo(b.x, b.y);
    k.stroke();
  }

  private dot(p: Pt, col: string) {
    const k = this.k;
    k.fillStyle = col;
    k.beginPath();
    k.arc(p.x, p.y, p.w / 2, 0, 7);
    k.fill();
  }

  private drawInk() {
    const k = this.k;
    this.clear(k);
    this.xf(k);
    k.lineCap = k.lineJoin = 'round';
    for (const st of this.ink) {
      this.dot(st.pts[0], st.color);
      for (let i = 1; i < st.pts.length; i++) this.seg(st.pts[i - 1], st.pts[i], st.color);
    }
  }

  private toLetter(e: PointerEvent): Pt {
    // Apple Pencil gets a line that thickens with pressure. Fingers get a steady line.
    const w = e.pointerType === 'pen' ? 6 + 6 * (e.pressure || 0.5) : 9;
    return { x: (e.clientX - this.box.left - this.T.ox) / this.T.s, y: (e.clientY - this.box.top - this.T.oy) / this.T.s, w };
  }

  // A stroke counts only when her finger has followed it, without jumping, nearly to the end.
  // We track where along the stroke her finger is, not how much of the road it has brushed:
  // before, a touch counted for the road up to 14 units ahead, so short strokes finished
  // early, and a P or O could finish with a piece missing.
  private hit(p: { x: number; y: number }) {
    if (this.won) return;
    const d2 = (q: GuidePt) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
    /**
     * Where along the stroke she is now, given she had got to point i (-1 or past the end:
     * not started). step 1 follows the stroke forwards, -1 backwards. sameLine is true while
     * the finger hasn't lifted since she last moved along this stroke.
     */
    const follow = (pts: GuidePt[], i: number, step: 1 | -1, sameLine: boolean) => {
      const inside = (j: number) => j >= 0 && j < pts.length;
      if (!inside(i)) {
        // Not started: she has to begin at this end.
        i = step === 1 ? 0 : pts.length - 1;
        if (d2(pts[i]) >= TOL * TOL) return step === 1 ? -1 : pts.length;
      } else if (!sameLine) {
        // A new line must start close to where she stopped. This stops another stroke that
        // starts at the same corner (like the bottom bar of an E) from finishing this one.
        if (d2(pts[i]) >= RESUME * RESUME) return i;
      } else if (d2(pts[i]) >= TOL * TOL) {
        // Rounding off a sharp corner (like the points of a W) can leave the tip behind.
        let best = -1;
        for (let j = i + step; inside(j) && Math.abs(j - i) <= CORNER; j += step) {
          if (d2(pts[j]) < TOL * TOL && (best < 0 || d2(pts[j]) < d2(pts[best]))) best = j;
        }
        if (best < 0) return i;
        i = best;
      }
      // Slide along to the point of the stroke nearest her finger.
      for (;;) {
        let best = i;
        for (let j = i + step; inside(j) && Math.abs(j - i) <= SKIP; j += step) {
          if (d2(pts[j]) < d2(pts[best])) best = j;
        }
        if (best === i) return i;
        i = best;
      }
    };
    let changed = false;
    for (const s of this.strokes) {
      if (s.done) continue;
      const fwd = follow(s.pts, s.fwd, 1, s.fwdBy === this.cur);
      const bwd = follow(s.pts, s.bwd, -1, s.bwdBy === this.cur);
      if (fwd !== s.fwd) s.fwdBy = this.cur;
      if (bwd !== s.bwd) s.bwdBy = this.cur;
      s.fwd = fwd;
      s.bwd = bwd;
      if (this.finished(s)) {
        s.done = true;
        changed = true;
      }
    }
    if (!changed) return;
    this.helpFrom = performance.now();
    if (this.strokes.every((s) => s.done)) {
      this.won = true;
      this.drawGuide();
      this.events.onLetterDone();
    } else {
      this.drawGuide();
      this.events.onStrokeDone();
    }
  }

  private addPt(e: PointerEvent) {
    const cur = this.cur!;
    const p = this.toLetter(e);
    const last = cur.pts[cur.pts.length - 1];
    if (last) {
      const d = Math.hypot(p.x - last.x, p.y - last.y);
      if (d < 0.6) return;
      // Fill in fast strokes so quick swipes still count.
      for (let t = 4; t < d; t += 4) this.hit({ x: last.x + ((p.x - last.x) * t) / d, y: last.y + ((p.y - last.y) * t) / d });
      cur.pts.push(p);
      this.seg(last, p, cur.color);
    } else {
      cur.pts.push(p);
      this.dot(p, cur.color);
    }
    this.hit(p);
  }

  private down = (e: PointerEvent) => {
    e.preventDefault();
    if (this.locked) return;
    if (e.pointerType === 'pen') this.penAt = Date.now();
    else if (e.pointerType === 'touch' && Date.now() - this.penAt < PALM_MS) return; // palm resting while using the Pencil
    if (this.active !== null) return;
    this.active = e.pointerId;
    try {
      this.inkCanvas.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    // The Pencil reports up to 240 points a second. Measure the paper once per line here,
    // so each of those points is just arithmetic.
    const r = this.inkCanvas.getBoundingClientRect();
    this.box = { left: r.left, top: r.top };
    this.cur = { color: this.color, pts: [] };
    this.ink.push(this.cur);
    this.xf(this.k);
    this.k.lineCap = this.k.lineJoin = 'round';
    this.addPt(e);
  };

  private move = (e: PointerEvent) => {
    if (e.pointerId !== this.active) return;
    e.preventDefault();
    if (e.pointerType === 'pen') this.penAt = Date.now();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (evs.length ? evs : [e]).forEach((ev) => this.addPt(ev));
  };

  private up = (e: PointerEvent) => {
    if (e.pointerId === this.active) {
      // She stopped partway along a stroke this line was tracing: cheer her on to the star.
      const cur = this.cur;
      const s = this.strokes.find(
        (s) => !s.done && (s.fwdBy === cur || s.bwdBy === cur) && this.progress(s) >= NUDGE * s.at[s.at.length - 1],
      );
      if (s && !s.nudged && !this.won) {
        s.nudged = true;
        this.events.onNudge();
      }
      this.active = null;
      this.cur = null;
      // Letter help: the dot starts again from the beginning of the stroke.
      this.helpFrom = performance.now();
    }
  };
}
