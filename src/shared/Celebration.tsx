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
    let dpr = 1;

    const star = (R: number) => {
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? R * 0.45 : R;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.closePath();
    };

    const tick = () => {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, innerWidth, innerHeight);
      pieces = pieces.filter((p) => p.y < innerHeight + 40);
      for (const p of pieces) {
        p.vy += 0.35;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.r);
        c.fillStyle = p.c;
        if (p.t === 0) c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else if (p.t === 1) {
          c.beginPath();
          c.arc(0, 0, p.s / 2, 0, 7);
          c.fill();
        } else {
          star(p.s * 0.7);
          c.fill();
        }
        c.restore();
      }
      raf = pieces.length ? requestAnimationFrame(tick) : 0;
    };

    const onBurst = (e: Event) => {
      const n = (e as CustomEvent<number>).detail;
      const s = starRef.current!;
      s.classList.remove('go');
      void s.getBoundingClientRect();
      s.classList.add('go');
      if (still.matches) return;
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 6 + Math.random() * 12;
        pieces.push({
          x: innerWidth / 2,
          y: innerHeight / 2,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 6,
          s: 10 + Math.random() * 12,
          c: COLORS[i % COLORS.length],
          r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4,
          t: i % 3,
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener(EVENT, onBurst);
    return () => {
      window.removeEventListener(EVENT, onBurst);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="party" />
      <svg ref={starRef} className="cheer" viewBox="-60 -60 120 120" aria-hidden="true">
        <path d="M0-55L15-18L55-17L24 8L35 48L0 25L-35 48L-24 8L-55-17L-15-18Z" fill="#ffd23f" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="-12" cy="0" r="4" fill="#2b2350" />
        <circle cx="12" cy="0" r="4" fill="#2b2350" />
        <path d="M-12 12Q0 22 12 12" stroke="#2b2350" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </>
  );
}
