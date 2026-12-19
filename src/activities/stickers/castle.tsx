// The winter castle page: an ice-blue castle on a snowy hill, with mountains and a frozen lake,
// in an 800 x 500 box. The middle and bottom stay open snow, so the stickers have room (the
// pine trees that stood there came out on 2026-12-18 so she can fill it herself). Its stickers
// are below: a princess, a snowman, a reindeer and other wintry things.
// Everything here is drawn for this app; it's a winter-castle feeling, not any film's characters.

import type { Sticker } from './stickers';

const INK = '#2b2350';
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** A five-pointed star centered at (cx, cy). */
function star(cx: number, cy: number, R: number, r = R * 0.45) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r : R;
    return `${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join('L')}Z`;
}

/** A tower with a pointed roof, its foot at (x, y). */
function Tower({ x, y, w, h, roof }: { x: number; y: number; w: number; h: number; roof: number }) {
  const top = y - h;
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={h} fill="#e3f2ff" {...line} />
      <path d={`M${x - w / 2 - 8} ${top}L${x} ${top - roof}L${x + w / 2 + 8} ${top}z`} fill="#7aa6e6" {...line} />
      <path d={`M${x - w / 2 - 4} ${top - 4}q${w / 4 + 2} 10 ${w / 2 + 4} 0t${w / 2 + 4} 0`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d={`M${x} ${top - roof}v-22`} stroke={INK} strokeWidth="3" />
      <path d={`M${x} ${top - roof - 22}l20 6-20 6z`} fill="#ff8fab" {...line} strokeWidth="3" />
      <path d={`M${x - 9} ${top + 44}v-14a9 9 0 0 1 18 0v14z`} fill="#ffe49a" {...line} strokeWidth="3" />
    </g>
  );
}

export function CastleArt() {
  return (
    <g>
      <rect width="800" height="500" rx="24" fill="#c3d0f5" />
      {/* soft lights in the sky */}
      <path d="M40 110q120-70 240-20t260-30t220 20" fill="none" stroke="#9ff0d8" strokeWidth="22" strokeLinecap="round" opacity="0.45" />
      <path d="M80 150q140-50 260-10t240-30" fill="none" stroke="#d0b8ff" strokeWidth="16" strokeLinecap="round" opacity="0.5" />
      {/* stars */}
      {[[60, 40], [190, 60], [330, 30], [420, 80], [760, 50], [300, 130], [110, 200], [780, 180]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={star(x, y, 7)} fill="#fff" />
      ))}
      {/* mountains */}
      <path d="M0 320l120-150 90 90 110-140 130 160 120-120 140 110 90-60v140H0z" fill="#8fa8d8" />
      <path d="M0 320l120-150 90 90 110-140 130 160 120-120 140 110 90-60" fill="none" {...line} />
      <path d="M95 200l25-30 25 30-12 8-13-10-13 10zM295 150l25-30 26 32-14 6-12-10-14 10zM535 190l25-30 24 28-12 8-12-10-14 10z" fill="#fff" />
      {/* the castle */}
      <rect x="470" y="210" width="260" height="130" fill="#e3f2ff" {...line} />
      <path d="M470 210v-14h20v14M510 210v-14h20v14M670 210v-14h20v14M710 210v-14h20v14" fill="#e3f2ff" {...line} />
      <Tower x={460} y={340} w={50} h={190} roof={70} />
      <Tower x={740} y={340} w={50} h={190} roof={70} />
      <Tower x={600} y={250} w={70} h={130} roof={90} />
      <Tower x={540} y={260} w={40} h={80} roof={50} />
      <Tower x={660} y={260} w={40} h={80} roof={50} />
      {/* door and windows */}
      <path d="M572 340v-56a28 28 0 0 1 56 0v56z" fill="#5e8fd6" {...line} />
      <path d="M600 260v80" stroke={INK} strokeWidth="3" />
      <circle cx="590" cy="304" r="3" fill="#ffd23f" /><circle cx="610" cy="304" r="3" fill="#ffd23f" />
      <path d="M500 300v-18a12 12 0 0 1 24 0v18zM676 300v-18a12 12 0 0 1 24 0v18z" fill="#ffe49a" {...line} strokeWidth="3" />
      <path d={star(600, 158, 12)} fill="#bde0fe" {...line} strokeWidth="3" />
      {/* icicles under the wall */}
      <path d="M484 340l5 14 5-14M520 340l5 12 5-12M664 340l5 12 5-12M704 340l5 14 5-14" fill="#fff" stroke="#9ec5f0" strokeWidth="2" />
      {/* snow on the ground */}
      <path d="M0 330q200-30 400-6t400 6v146a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24z" fill="#fff" />
      <path d="M0 330q200-30 400-6t400 6" fill="none" {...line} />
      <path d="M0 410q200-24 400 0t400 0" fill="none" stroke="#dbe7fb" strokeWidth="6" />
      {/* a path from the door */}
      <path d="M572 336q-20 70-90 160h170q-40-90-26-160z" fill="#e3ecfb" />
      {/* the frozen lake */}
      <ellipse cx="190" cy="430" rx="150" ry="40" fill="#bfe6ff" {...line} />
      <path d="M110 420l40-12M190 440l50-14M250 418l24-6" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* falling snow */}
      {[[150, 260], [250, 230], [400, 200], [420, 300], [40, 280], [780, 280], [330, 260], [210, 320]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#fff" />
      ))}
    </g>
  );
}

export const CASTLE_STICKERS: Sticker[] = [
  {
    id: 'princess',
    say: 'the princess',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M42 42q-16 26-18 52h52q-2-26-18-52z" fill="#c8b6ff" />
        <path d="M38 30q-4 22 0 30h24q4-8 0-30z" fill="#8b5a2b" />
        <path d="M43 48l-9 16M57 48l9 16" stroke={INK} strokeWidth="10" />
        <path d="M43 48l-9 16M57 48l9 16" stroke="#f6c79b" strokeWidth="4" />
        <path d="M28 94q4-26 14-42h16q10 16 14 42z" fill="#9fd3ff" />
        <path d="M44 80l12-8M44 72l12 8M50 70v12" stroke="#fff" strokeWidth="3" />
        <rect x="41" y="42" width="18" height="14" rx="4" fill="#6fb4f0" />
        <circle cx="50" cy="30" r="11" fill="#f6c79b" />
        <path d="M39 28q2-12 11-12t11 12q-6-6-11-4q-5-2-11 4z" fill="#8b5a2b" />
        <path d="M42 17l1-10 4 5 3-7 3 7 4-5 1 10z" fill="#ffd23f" strokeWidth="3" />
        <circle cx="46" cy="30" r="2" fill={INK} stroke="none" />
        <circle cx="54" cy="30" r="2" fill={INK} stroke="none" />
        <path d="M46 35q4 3 8 0" fill="none" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'snowman',
    say: 'a snowman',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M37 46L20 32M63 46l17-14M24 35l-6-1M76 35l6-1" stroke="#8d6e63" strokeWidth="4" />
        <circle cx="50" cy="74" r="20" fill="#fff" />
        <circle cx="50" cy="46" r="14" fill="#fff" />
        <circle cx="50" cy="23" r="11" fill="#fff" />
        <path d="M38 32q12 6 24 0v6q-12 6-24 0z" fill="#e63946" />
        <path d="M55 36l5 14h-8z" fill="#e63946" />
        <rect x="42" y="2" width="16" height="11" rx="2" fill={INK} />
        <path d="M37 13h26" strokeWidth="5" />
        <circle cx="46" cy="21" r="2" fill={INK} stroke="none" />
        <circle cx="54" cy="21" r="2" fill={INK} stroke="none" />
        <path d="M50 24l12 3-12 3z" fill="#ff9f43" strokeWidth="2" />
        <circle cx="50" cy="46" r="2.5" fill={INK} stroke="none" />
        <circle cx="50" cy="66" r="2.5" fill={INK} stroke="none" />
        <circle cx="50" cy="78" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'reindeer',
    say: 'a reindeer',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M74 22q-4-12-12-16M68 14l-8 2M84 22q2-12 10-16M90 12l6 4" fill="none" stroke="#6b3f1f" strokeWidth="5" />
        <path d="M26 60v28M38 62v26M62 62v26M74 60v28" stroke={INK} strokeWidth="10" />
        <path d="M26 60v26M38 62v24M62 62v24M74 60v26" stroke="#b07a4a" strokeWidth="4" />
        <rect x="18" y="42" width="64" height="26" rx="13" fill="#b07a4a" />
        <path d="M18 50q-8-6-4-12" fill="#fff" />
        <path d="M66 48l6-18h14l-2 22Z" fill="#b07a4a" />
        <ellipse cx="80" cy="28" rx="12" ry="10" fill="#b07a4a" />
        <ellipse cx="90" cy="33" rx="7" ry="6" fill="#e0b07a" />
        <circle cx="95" cy="31" r="3" fill="#4a2c17" stroke="none" />
        <ellipse cx="70" cy="22" rx="6" ry="3" fill="#b07a4a" transform="rotate(-30 70 22)" />
        <circle cx="81" cy="25" r="2.5" fill={INK} stroke="none" />
        <ellipse cx="48" cy="60" rx="18" ry="5" fill="#e0b07a" stroke="none" />
      </g>
    ),
  },
  {
    id: 'xmastree',
    say: 'a Christmas tree',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="43" y="80" width="14" height="14" fill="#8d6e63" />
        <path d="M50 48l36 36H14zM50 30l30 36H20zM50 14l24 32H26z" fill="#2d8a4e" />
        <circle cx="38" cy="58" r="4" fill="#e63946" strokeWidth="2" />
        <circle cx="60" cy="52" r="4" fill="#48cae4" strokeWidth="2" />
        <circle cx="30" cy="78" r="4" fill="#ffd23f" strokeWidth="2" />
        <circle cx="54" cy="72" r="4" fill="#ff8fab" strokeWidth="2" />
        <circle cx="72" cy="78" r="4" fill="#e63946" strokeWidth="2" />
        <circle cx="46" cy="38" r="4" fill="#ffd23f" strokeWidth="2" />
        <path d={star(50, 12, 11)} fill="#ffd23f" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'sleigh',
    say: 'a sleigh',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M28 70v12M68 70v12" strokeWidth="5" />
        <path d="M8 82h74q12 0 12-12" fill="none" strokeWidth="6" />
        <path d="M14 36h18q2 22 16 22h26q8 0 10-14h8q0 28-20 28H30q-16 0-16-36z" fill="#e63946" />
        <path d="M22 62q30 4 64-2" fill="none" stroke="#ffd23f" strokeWidth="4" />
        <path d="M14 36q-2-8 6-8h10q4 0 2 8" fill="#e63946" />
      </g>
    ),
  },
  {
    id: 'present',
    say: 'a present',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="22" y="46" width="56" height="44" rx="4" fill="#c77dff" />
        <rect x="18" y="36" width="64" height="14" rx="4" fill="#c77dff" />
        <path d="M50 36v54" stroke="#ffd23f" strokeWidth="10" strokeLinecap="butt" />
        <path d="M50 36q-22-22-20-4q2 6 20 4zM50 36q22-22 20-4q-2 6-20 4z" fill="#ffd23f" />
      </g>
    ),
  },
  {
    id: 'snowflake',
    say: 'a snowflake',
    art: (
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={`o${a}`} d="M50 50V12M50 26l-10-9M50 26l10-9" stroke={INK} strokeWidth="11" transform={`rotate(${a} 50 50)`} />
        ))}
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={`i${a}`} d="M50 50V12M50 26l-10-9M50 26l10-9" stroke="#bde0fe" strokeWidth="5" transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="7" fill="#fff" stroke={INK} strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'polarbear',
    say: 'a polar bear',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="28" cy="88" rx="11" ry="6" fill="#f4f6fb" />
        <ellipse cx="72" cy="88" rx="11" ry="6" fill="#f4f6fb" />
        <ellipse cx="50" cy="66" rx="30" ry="26" fill="#f4f6fb" />
        <circle cx="32" cy="26" r="9" fill="#f4f6fb" />
        <circle cx="68" cy="26" r="9" fill="#f4f6fb" />
        <circle cx="32" cy="26" r="4" fill="#ffc2d9" stroke="none" />
        <circle cx="68" cy="26" r="4" fill="#ffc2d9" stroke="none" />
        <circle cx="50" cy="36" r="22" fill="#f4f6fb" />
        <path d="M30 56q20 12 40 0v8q-20 10-40 0z" fill="#48cae4" />
        <path d="M64 64q8 6 6 16" fill="none" stroke="#48cae4" strokeWidth="8" />
        <ellipse cx="50" cy="44" rx="10" ry="7" fill="#fff" strokeWidth="3" />
        <circle cx="50" cy="42" r="4" fill={INK} stroke="none" />
        <circle cx="41" cy="32" r="2.5" fill={INK} stroke="none" />
        <circle cx="59" cy="32" r="2.5" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    id: 'penguin',
    say: 'a penguin',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="40" cy="90" rx="9" ry="4" fill="#ff9f43" />
        <ellipse cx="60" cy="90" rx="9" ry="4" fill="#ff9f43" />
        <path d="M28 50q-12 14-6 26M72 50q12 14 6 26" fill="#2b3a55" />
        <ellipse cx="50" cy="56" rx="24" ry="34" fill="#2b3a55" />
        <path d="M50 30q-16 0-16 18v16q0 20 16 20t16-20V48q0-18-16-18z" fill="#fff" />
        <circle cx="43" cy="38" r="2.5" fill={INK} stroke="none" />
        <circle cx="57" cy="38" r="2.5" fill={INK} stroke="none" />
        <path d="M44 45h12l-6 7z" fill="#ff9f43" strokeWidth="3" />
      </g>
    ),
  },
  {
    id: 'bunny',
    say: 'a snow bunny',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="38" cy="26" rx="8" ry="20" fill="#f4f6fb" transform="rotate(-10 38 26)" />
        <ellipse cx="62" cy="26" rx="8" ry="20" fill="#f4f6fb" transform="rotate(10 62 26)" />
        <ellipse cx="38" cy="28" rx="3.5" ry="13" fill="#ffc2d9" stroke="none" transform="rotate(-10 38 28)" />
        <ellipse cx="62" cy="28" rx="3.5" ry="13" fill="#ffc2d9" stroke="none" transform="rotate(10 62 28)" />
        <ellipse cx="50" cy="74" rx="26" ry="20" fill="#f4f6fb" />
        <ellipse cx="34" cy="90" rx="10" ry="5" fill="#f4f6fb" />
        <ellipse cx="66" cy="90" rx="10" ry="5" fill="#f4f6fb" />
        <circle cx="78" cy="68" r="7" fill="#fff" />
        <circle cx="50" cy="52" r="20" fill="#f4f6fb" />
        <circle cx="42" cy="48" r="2.5" fill={INK} stroke="none" />
        <circle cx="58" cy="48" r="2.5" fill={INK} stroke="none" />
        <circle cx="36" cy="58" r="4" fill="#ffc2d9" stroke="none" />
        <circle cx="64" cy="58" r="4" fill="#ffc2d9" stroke="none" />
        <path d="M46 56h8l-4 5z" fill="#ff7aa8" strokeWidth="2" />
        <path d="M50 61v4M45 65q5 4 10 0" fill="none" strokeWidth="2.5" />
        <path d="M30 56l-10-2M30 60l-10 2M70 56l10-2M70 60l10 2" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    id: 'wand',
    say: 'a magic wand',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 86L58 42" stroke={INK} strokeWidth="11" />
        <path d="M22 86L58 42" stroke="#c77dff" strokeWidth="5" />
        <path d={star(66, 32, 22)} fill="#ffd23f" stroke={INK} strokeWidth="4" />
        <path d="M86 62v10M81 67h10M20 30v8M16 34h8M80 12v6M77 15h6" stroke="#48cae4" strokeWidth="4" />
      </g>
    ),
  },
  {
    id: 'igloo',
    say: 'an igloo',
    art: (
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 76a40 40 0 0 1 80 0z" fill="#e3f2ff" />
        <path d="M14 60h72M22 44h56M38 60v16M62 60v16M30 44v16M50 44v16M70 44v16M44 36v8M56 36v8" stroke="#9fd3ff" strokeWidth="3" />
        <path d="M48 76v-14a14 14 0 0 1 28 0v14z" fill="#e3f2ff" />
        <path d="M54 76v-12a8 8 0 0 1 16 0v12z" fill="#2b3a55" />
        <path d="M6 76h88" strokeWidth="5" />
        <path d="M50 36v-10M50 22l6 6" fill="none" strokeWidth="3" />
        <path d="M24 66q4-3 8 0M72 50q4-3 8 0" fill="none" stroke="#fff" strokeWidth="3" />
      </g>
    ),
  },
];
