import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import './stickers.css';
import { SCENE_H, SCENE_W, SceneArt } from './Scene';
import { STICKERS, type Sticker } from './stickers';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';

// Sticker book: the road-trip map is the page, and the tray on the right holds the stickers.
// Codie drags a sticker from the tray onto the page, as many of each as she likes. A sticker
// on the page can be dragged somewhere else, or back to the tray to take it off. Tapping a
// sticker in the tray puts one on the page for her. The page is saved, so it's still there
// next time.

/** One sticker on the page. x and y are its center in scene units (400 x 300). */
type Placed = { key: number; id: string; x: number; y: number; rot: number };

const SIZE = 64; // a sticker's width on the page, in scene units
const MAX = 60; // the oldest sticker comes off once the page has this many
const CHEER_EVERY = 10; // a celebration every this many stickers on the page
const START = 12; // how far (px) a press has to slide before it becomes a drag
const SLOP = 30; // a press that lifts within this many px of where it started is a tap
const PALM_MS = 1500; // ignore finger touches this long after the Pencil was used

const BY_ID = new Map(STICKERS.map((s) => [s.id, s]));

/** A press that may turn into a drag. `from` is 'tray' or the key of a sticker on the page. */
type Gesture = { pointerId: number; id: string; from: 'tray' | number; x0: number; y0: number; dragging: boolean };
/** The sticker following her finger while she drags. */
type Ghost = { id: string; x: number; y: number; rot: number; from: 'tray' | number };

const randomTilt = () => Math.round(Math.random() * 24 - 12);

export function StickerActivity({ onHome }: { onHome: () => void }) {
  const [page, setPage] = useState<Placed[]>(() => load<Placed[]>('stickerBook', []));
  const [ghost, setGhost] = useState<Ghost | null>(null);
  const [wiggle, setWiggle] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const lastPen = useRef(-Infinity);
  // The latest page, for the window listeners below.
  const pageRef = useRef(page);
  pageRef.current = page;
  // The dragged sticker's tilt, for the same listeners.
  const ghostRot = useRef(0);
  ghostRot.current = ghost?.rot ?? 0;

  const update = (next: Placed[]) => {
    const trimmed = next.length > MAX ? next.slice(next.length - MAX) : next;
    setPage(trimmed);
    save('stickerBook', trimmed);
  };

  useEffect(() => {
    const t = setTimeout(() => say('Make a picture! Drag a sticker onto the map.'), 400);
    return () => clearTimeout(t);
  }, []);

  /** Screen point to scene units, or null if the scene isn't on screen yet. */
  const toScene = (cx: number, cy: number) => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };
  /** How many screen pixels one scene unit is, so the dragged sticker matches the page. */
  const scale = () => svgRef.current?.getScreenCTM()?.a ?? 2;

  const keep = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

  const add = (s: Sticker, x: number, y: number, rot = randomTilt()) => {
    const key = Date.now() + Math.random();
    const next = [
      ...pageRef.current,
      { key, id: s.id, x: keep(x, SIZE / 2, SCENE_W - SIZE / 2), y: keep(y, SIZE / 2, SCENE_H - SIZE / 2), rot },
    ];
    update(next);
    if (next.length % CHEER_EVERY === 0) {
      Sound.yay();
      celebrate();
      say('What a beautiful picture!');
    } else {
      Sound.pop();
      say(s.say);
    }
  };

  /** A tap on the tray: the sticker lands somewhere on the page. */
  const addSomewhere = (s: Sticker) => add(s, 60 + Math.random() * (SCENE_W - 120), 50 + Math.random() * (SCENE_H - 100));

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
        const rot = g.from === 'tray' ? randomTilt() : (pageRef.current.find((p) => p.key === g.from)?.rot ?? 0);
        setGhost({ id: g.id, x: e.clientX, y: e.clientY, rot, from: g.from });
        return;
      }
      setGhost((gh) => (gh ? { ...gh, x: e.clientX, y: e.clientY } : gh));
    };

    const up = (e: PointerEvent) => {
      const g = gesture.current;
      if (!g || e.pointerId !== g.pointerId) return;
      gesture.current = null;
      const s = BY_ID.get(g.id);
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
      const p = toScene(e.clientX, e.clientY);
      // A little leeway past the edge still counts as on the page; it's pulled back inside.
      const onPage = !!p && p.x > -16 && p.x < SCENE_W + 16 && p.y > -16 && p.y < SCENE_H + 16;
      const rot = ghostRot.current;
      if (g.from === 'tray') {
        if (onPage) add(s, p.x, p.y, rot);
        return;
      }
      const rest = pageRef.current.filter((q) => q.key !== g.from);
      if (onPage) {
        // Moved: it goes on top of the others.
        const moved = pageRef.current.find((q) => q.key === g.from);
        if (moved) update([...rest, { ...moved, x: keep(p.x, SIZE / 2, SCENE_W - SIZE / 2), y: keep(p.y, SIZE / 2, SCENE_H - SIZE / 2) }]);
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
    // The handlers read the page through pageRef, so they're set up once.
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

  const ghostSticker = ghost && BY_ID.get(ghost.id);
  const ghostPx = SIZE * scale() * 1.1;

  return (
    <section className="screen stick-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Take all the stickers off" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className="stick-stage">
        <div className="stick-paper">
          <svg ref={svgRef} className="stick-page" viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}>
            <StickerEdge id="stick-edge" />
            <SceneArt />
            {page.map((p) => {
              const s = BY_ID.get(p.id);
              if (!s) return null;
              const lifted = ghost?.from === p.key;
              return (
                <g
                  key={p.key}
                  transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}
                  style={lifted ? { opacity: 0 } : undefined}
                >
                  <g
                    className={`stick-placed ${wiggle === p.key ? 'wiggle' : ''}`}
                    onAnimationEnd={() => setWiggle(null)}
                    onPointerDown={(e) => {
                      if (begin(e, p.id, p.key)) e.preventDefault();
                    }}
                  >
                    <g transform={`translate(${-SIZE / 2} ${-SIZE / 2}) scale(${SIZE / 100})`} filter="url(#stick-edge)">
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
        <div className="stick-tray" data-scroll>
          {STICKERS.map((s) => (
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
