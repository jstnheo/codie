import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import './stickers.css';
import { PAGES, type Page } from './scenes';
import type { Sticker } from './stickers';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { load, save } from '../../shared/storage';
import { tap } from '../../shared/tap';

// Sticker book: a picture page (the road-trip map, the farm) with a tray of stickers beside it.
// Codie drags a sticker from the tray onto the page, as many of each as she likes. A sticker
// on the page can be dragged somewhere else, or back to the tray to take it off. Tapping a
// sticker in the tray puts one on the page for her. The buttons at the top turn to another
// page. Every page is saved, so her pictures are still there next time.

/** One sticker on a page. x and y are its center in the page's own units. */
type Placed = { key: number; id: string; x: number; y: number; rot: number };
type Book = Record<string, Placed[]>;

const MAX = 60; // the oldest sticker comes off once a page has this many
const START = 12; // how far (px) a press has to slide before it becomes a drag
const SLOP = 30; // a press that lifts within this many px of where it started is a tap
const PALM_MS = 1500; // ignore finger touches this long after the Pencil was used

/** A press that may turn into a drag. `from` is 'tray' or the key of a sticker on the page. */
type Gesture = { pointerId: number; id: string; from: 'tray' | number; x0: number; y0: number; dragging: boolean };
/** The sticker following her finger while she drags. */
type Ghost = { id: string; x: number; y: number; rot: number; from: 'tray' | number };

const randomTilt = () => Math.round(Math.random() * 24 - 12);
const keep = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const findSticker = (p: Page, id: string) => p.stickers.find((s) => s.id === id);

function loadBook(): Book {
  const book = load<Book>('stickerPages', {});
  // The first version had one page, saved on its own.
  if (!book.road) {
    const old = load<Placed[] | null>('stickerBook', null);
    if (Array.isArray(old)) book.road = old;
  }
  return book;
}

export function StickerActivity({ onHome }: { onHome: () => void }) {
  const [pageId, setPageId] = useState(() => {
    const saved = load('stickerPage', PAGES[0].id);
    return PAGES.some((p) => p.id === saved) ? saved : PAGES[0].id;
  });
  const [book, setBook] = useState<Book>(loadBook);
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const [wiggle, setWiggle] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const lastPen = useRef(-Infinity);

  const page = PAGES.find((p) => p.id === pageId) ?? PAGES[0];
  const placed = book[page.id] ?? [];
  // The latest page and stickers, and the dragged sticker's tilt, for the window listeners below.
  const now = useRef({ page, placed, book, rot: 0 });
  now.current = { page, placed, book, rot: ghost?.rot ?? 0 };

  const update = (next: Placed[]) => {
    const { page: pg, book: bk } = now.current;
    const trimmed = next.length > MAX ? next.slice(next.length - MAX) : next;
    const nextBook = { ...bk, [pg.id]: trimmed };
    now.current = { ...now.current, book: nextBook, placed: trimmed };
    setBook(nextBook);
    save('stickerPages', nextBook);
  };

  useEffect(() => {
    const t = setTimeout(() => say('Make a picture! Drag a sticker onto the page.'), 400);
    return () => clearTimeout(t);
  }, []);

  const turnTo = (p: Page) => {
    if (p.id === pageId) return;
    gesture.current = null;
    setGhost(null);
    setPageId(p.id);
    save('stickerPage', p.id);
    say(p.say);
  };

  /** Screen point to page units, or null if the page isn't on screen yet. */
  const toPage = (cx: number, cy: number) => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const pt = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  };
  /** How many screen pixels one page unit is, so the dragged sticker matches the page. */
  const scale = () => svgRef.current?.getScreenCTM()?.a ?? 1;

  const add = (s: Sticker, x: number, y: number, rot = randomTilt()) => {
    const { page: pg, placed: pl } = now.current;
    const r = pg.size / 2;
    update([...pl, { key: Date.now() + Math.random(), id: s.id, x: keep(x, r, pg.w - r), y: keep(y, r, pg.h - r), rot }]);
    Sound.pop();
    say(s.say);
  };

  /** A tap on the tray: the sticker lands somewhere on the page. */
  const addSomewhere = (s: Sticker) => {
    const { w, h } = now.current.page;
    add(s, w * (0.15 + Math.random() * 0.7), h * (0.15 + Math.random() * 0.7));
  };

  // Following the finger happens on the window, so it keeps working over the page, the tray, anywhere.
  useEffect(() => {
    const portrait = window.matchMedia('(orientation: portrait)');

    const move = (e: PointerEvent) => {
      const g = gesture.current;
      if (!g || e.pointerId !== g.pointerId) return;
      const dx = e.clientX - g.x0;
      const dy = e.clientY - g.y0;
      if (!g.dragging) {
        if (Math.hypot(dx, dy) < START) return;
        // In the tray, sliding along it scrolls it (the browser takes that over and cancels the
        // press). Sliding toward the page picks the sticker up. Landscape: the tray scrolls up
        // and down, so a sideways slide picks up. Portrait: it scrolls sideways, so up picks up.
        if (g.from === 'tray' && (portrait.matches ? Math.abs(dx) > Math.abs(dy) : Math.abs(dy) > Math.abs(dx))) {
          gesture.current = null;
          return;
        }
        g.dragging = true;
        const rot = g.from === 'tray' ? randomTilt() : (now.current.placed.find((p) => p.key === g.from)?.rot ?? 0);
        setGhost({ id: g.id, x: e.clientX, y: e.clientY, rot, from: g.from });
        return;
      }
      setGhost((gh) => (gh ? { ...gh, x: e.clientX, y: e.clientY } : gh));
    };

    const up = (e: PointerEvent) => {
      const g = gesture.current;
      if (!g || e.pointerId !== g.pointerId) return;
      gesture.current = null;
      const { page: pg, placed: pl, rot } = now.current;
      const s = findSticker(pg, g.id);
      if (!s) return;

      if (!g.dragging) {
        // A tap.
        if (Math.hypot(e.clientX - g.x0, e.clientY - g.y0) > SLOP) return;
        if (g.from === 'tray') {
          addSomewhere(s);
        } else {
          Sound.tap();
          say(s.say);
          setWiggle(g.from);
        }
        return;
      }

      setGhost(null);
      const p = toPage(e.clientX, e.clientY);
      // A little leeway past the edge still counts as on the page; it's pulled back inside.
      const m = pg.size / 4;
      const onPage = !!p && p.x > -m && p.x < pg.w + m && p.y > -m && p.y < pg.h + m;
      if (g.from === 'tray') {
        if (onPage) add(s, p.x, p.y, rot);
        return;
      }
      const rest = pl.filter((q) => q.key !== g.from);
      if (onPage) {
        // Moved: it goes on top of the others.
        const moved = pl.find((q) => q.key === g.from);
        const r = pg.size / 2;
        if (moved) update([...rest, { ...moved, x: keep(p.x, r, pg.w - r), y: keep(p.y, r, pg.h - r) }]);
        Sound.tap();
      } else {
        // Dragged off the page: the sticker comes off.
        update(rest);
        Sound.boop();
      }
    };

    const cancel = (e: PointerEvent) => {
      const g = gesture.current;
      if (!g || e.pointerId !== g.pointerId) return;
      gesture.current = null;
      setGhost(null);
    };

    // Once a sticker is picked up, the page must not scroll under her finger.
    const stopScroll = (e: TouchEvent) => {
      if (gesture.current?.dragging) e.preventDefault();
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    document.addEventListener('touchmove', stopScroll, { passive: false, capture: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      document.removeEventListener('touchmove', stopScroll, { capture: true });
    };
    // The handlers read the page through `now`, so they're set up once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** A press on a tray sticker or a page sticker. Returns false if it should be ignored. */
  const begin = (e: ReactPointerEvent, id: string, from: 'tray' | number) => {
    if (e.button !== 0) return false;
    if (e.pointerType === 'pen') lastPen.current = e.timeStamp;
    else if (e.pointerType === 'touch' && e.timeStamp - lastPen.current < PALM_MS) return false; // a palm resting while she uses the Pencil
    if (gesture.current) return false; // one sticker at a time
    gesture.current = { pointerId: e.pointerId, id, from, x0: e.clientX, y0: e.clientY, dragging: false };
    return true;
  };

  const restart = () => {
    update([]);
    say('A fresh page!');
  };

  const ghostSticker = ghost && findSticker(page, ghost.id);
  const ghostPx = page.size * scale() * 1.1;
  const S = page.size;

  return (
    <section className="screen stick-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <div className="stick-tabs">
          {PAGES.map((p) => (
            <button
              key={p.id}
              className={`stick-tab ${p.id === page.id ? 'on' : ''}`}
              aria-label={p.say}
              aria-pressed={p.id === page.id}
              {...tap(() => turnTo(p))}
            >
              <svg viewBox={`0 0 ${p.w} ${p.h}`} preserveAspectRatio="xMidYMid slice">{p.art}</svg>
            </button>
          ))}
        </div>
        <div className="grow" />
        <RoundButton label="Take all the stickers off" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className="stick-stage">
        <div className="stick-paper" style={{ '--aspect': `${page.w} / ${page.h}` } as CSSProperties}>
          <svg ref={svgRef} className="stick-page" viewBox={`0 0 ${page.w} ${page.h}`}>
            <StickerEdge id="stick-edge" />
            {page.art}
            {placed.map((p) => {
              const s = findSticker(page, p.id);
              if (!s) return null;
              return (
                <g
                  key={p.key}
                  transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}
                  style={ghost?.from === p.key ? { opacity: 0 } : undefined}
                >
                  <g
                    className={`stick-placed ${wiggle === p.key ? 'wiggle' : ''}`}
                    onAnimationEnd={() => setWiggle(null)}
                    onPointerDown={(e) => {
                      if (begin(e, p.id, p.key)) e.preventDefault();
                    }}
                  >
                    <g transform={`translate(${-S / 2} ${-S / 2}) scale(${S / 100})`} filter="url(#stick-edge)">
                      {/* An invisible square so the whole sticker takes touches, not just its lines. */}
                      <rect width="100" height="100" fill="transparent" />
                      {s.art}
                    </g>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="stick-tray" data-scroll key={page.id}>
          {page.stickers.map((s) => (
            <button
              key={s.id}
              className="stick-item"
              aria-label={s.say}
              onPointerDown={(e) => begin(e, s.id, 'tray')}
              // A keyboard or VoiceOver click has no pointer behind it, so it still adds one.
              onClick={(e) => {
                if (e.detail === 0) addSomewhere(s);
              }}
            >
              <svg viewBox="-8 -8 116 116">
                <StickerEdge id={`stick-edge-${s.id}`} />
                <g filter={`url(#stick-edge-${s.id})`}>{s.art}</g>
              </svg>
            </button>
          ))}
        </div>
      </div>
      {ghost && ghostSticker && (
        <svg
          className="stick-ghost"
          viewBox="-8 -8 116 116"
          style={{
            width: ghostPx * 1.16,
            height: ghostPx * 1.16,
            transform: `translate(${ghost.x}px, ${ghost.y}px) translate(-50%, -50%) rotate(${ghost.rot}deg)`,
          }}
        >
          <StickerEdge id="stick-edge-ghost" />
          <g filter="url(#stick-edge-ghost)">{ghostSticker.art}</g>
        </svg>
      )}
    </section>
  );
}

/** The white border and soft shadow that make a drawing look like a sticker. */
function StickerEdge({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-15%" y="-15%" width="130%" height="135%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="grown" />
        <feFlood floodColor="#ffffff" />
        <feComposite in2="grown" operator="in" result="edge" />
        <feOffset in="grown" dy="3" result="drop" />
        <feFlood floodColor="rgba(43, 35, 80, 0.25)" />
        <feComposite in2="drop" operator="in" result="shadow" />
        <feMerge>
          <feMergeNode in="shadow" />
          <feMergeNode in="edge" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}
