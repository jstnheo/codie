import { useEffect, useRef } from 'react';

// Any activity calls celebrate() to show the star and confetti. <Celebration /> is mounted once in App.
const EVENT = 'codie:celebrate';

export function celebrate(pieces = 90): void {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: pieces }));
}

/** Run fn whenever something celebrates. Returns a function that stops listening. */
export function onCelebrate(fn: () => void): () => void {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

const COLORS = ['#ff4d8d', '#ffd23f', '#22c55e', '#1fb6ff', '#7b5cff', '#ff8a00'];
/** The confetti was tuned at 60 frames a second. One "step" is one of those frames. */
const STEP_MS = 1000 / 60;

type Piece = { x: number; y: number; vx: number; vy: number; s: number; c: string; r: number; vr: number; t: number };

export function Celebration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const cv = canvasRef.current!;
    const c = cv.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let pieces: Piece[] = [];
    let raf = 0;
    let last = 0;
    let w = 0;
    let h = 0;

    // The confetti canvas covers the whole screen, so it is only shown while confetti is
    // falling. Fast-moving confetti doesn't need retina sharpness, so it is drawn at normal
    // resolution: a quarter of the pixels to clear and fill on every frame.
    const fit = () => {
      w = innerWidth;
      h = innerHeight;
      if (cv.width !== w) cv.width = w;
      if (cv.height !== h) cv.height = h;
    };

    const stop = () => {
      raf = 0;
      pieces = [];
      cv.style.display = 'none';
    };

    const tick = (now: number) => {
      // Move by how much time has passed, so confetti falls at the same speed on a 120Hz iPad
      // as on a 60Hz one, and doesn't crawl if a frame is late.
      const k = Math.min((now - last) / STEP_MS, 3);
      last = now;
      const drag = Math.pow(0.99, k);
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of pieces) {
        p.vy += 0.35 * k;
        p.vx *= drag;
        p.x += p.vx * k;
        p.y += p.vy * k;
        p.r += p.vr * k;
        if (p.y >= h + 40) continue;
        pieces[alive++] = p;
        const cos = Math.cos(p.r);
        const sin = Math.sin(p.r);
        c.setTransform(cos, sin, -sin, cos, p.x, p.y);
        c.fillStyle = p.c;
        if (p.t === 0) c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else {
          c.beginPath();
          if (p.t === 1) c.arc(0, 0, p.s / 2, 0, 7);
          else {
            const R = p.s * 0.7;
            for (let i = 0; i < 10; i++) {
              const r = i % 2 ? R * 0.45 : R;
              const a = (i * Math.PI) / 5 - Math.PI / 2;
              c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            c.closePath();
          }
          c.fill();
        }
      }
      pieces.length = alive;
      if (alive) raf = requestAnimationFrame(tick);
      else stop();
    };

    const onBurst = (e: Event) => {
      const n = (e as CustomEvent<number>).detail;
      const s = starRef.current!;
      s.classList.remove('go');
      void s.getBoundingClientRect();
      s.classList.add('go');
      if (still.matches) return;
      fit();
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 6 + Math.random() * 12;
        pieces.push({
          x: w / 2,
          y: h / 2,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 6,
          s: 10 + Math.random() * 12,
          c: COLORS[i % COLORS.length],
          r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4,
          t: i % 3,
        });
      }
      if (!raf) {
        cv.style.display = 'block';
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener(EVENT, onBurst);
    return () => {
      window.removeEventListener(EVENT, onBurst);
      cancelAnimationFrame(raf);
      stop();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="party" style={{ display: 'none' }} />
      <svg ref={starRef} className="cheer" viewBox="-60 -60 120 120" aria-hidden="true">
        <path d="M0-55L15-18L55-17L24 8L35 48L0 25L-35 48L-24 8L-55-17L-15-18Z" fill="#ffd23f" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="-12" cy="0" r="4" fill="#2b2350" />
        <circle cx="12" cy="0" r="4" fill="#2b2350" />
        <path d="M-12 12Q0 22 12 12" stroke="#2b2350" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </>
  );
}
