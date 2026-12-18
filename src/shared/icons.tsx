// Picture icons for buttons. Codie can't read, so every button is a picture.
const INK = '#2b2350';

export const HomeIcon = () => (
  <svg viewBox="0 0 48 48"><path d="M8 22L24 8L40 22V40H29V29H19V40H8Z" fill="#ff4d8d" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></svg>
);
export const PrevIcon = () => (
  <svg viewBox="0 0 48 48"><path d="M30 10L16 24L30 38" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const NextIcon = () => (
  <svg viewBox="0 0 48 48"><path d="M18 10L32 24L18 38" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const RestartIcon = () => (
  <svg viewBox="0 0 48 48">
    <path d="M38 24A14 14 0 1 1 33 13" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M27 6L36 12L29 20" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const GridIcon = () => (
  <svg viewBox="0 0 48 48">
    <g stroke={INK} strokeWidth="3">
      <rect x="7" y="7" width="15" height="15" rx="4" fill="#7b5cff" />
      <rect x="26" y="7" width="15" height="15" rx="4" fill="#ffd23f" />
      <rect x="7" y="26" width="15" height="15" rx="4" fill="#22c55e" />
      <rect x="26" y="26" width="15" height="15" rx="4" fill="#ff4d8d" />
    </g>
  </svg>
);
export const SoundOnIcon = () => (
  <svg viewBox="0 0 48 48">
    <path d="M8 18H16L26 9V39L16 30H8Z" fill={INK} />
    <path d="M32 16Q38 24 32 32M36 11Q46 24 36 37" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
);
export const SoundOffIcon = () => (
  <svg viewBox="0 0 48 48">
    <path d="M8 18H16L26 9V39L16 30H8Z" fill={INK} />
    <path d="M32 18L44 30M44 18L32 30" stroke="#ff4d8d" strokeWidth="5" strokeLinecap="round" />
  </svg>
);
export const StarIcon = () => (
  <svg viewBox="-60 -60 120 120">
    <path d="M0-55L15-18L55-17L24 8L35 48L0 25L-35 48L-24 8L-55-17L-15-18Z" fill="#ffd23f" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
  </svg>
);
export const GearIcon = () => (
  <svg viewBox="0 0 48 48">
    <path
      d="M19.3 10.3L20.1 3.9L27.9 3.9L28.7 10.3L30.4 11.0L35.5 7.0L41.0 12.5L37.0 17.6L37.7 19.3L44.1 20.1L44.1 27.9L37.7 28.7L37.0 30.4L41.0 35.5L35.5 41.0L30.4 37.0L28.7 37.7L27.9 44.1L20.1 44.1L19.3 37.7L17.6 37.0L12.5 41.0L7.0 35.5L11.0 30.4L10.3 28.7L3.9 27.9L3.9 20.1L10.3 19.3L11.0 17.6L7.0 12.5L12.5 7.0L17.6 11.0Z"
      fill="#7b5cff" stroke={INK} strokeWidth="3" strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="6.5" fill="#fff" stroke={INK} strokeWidth="3" />
  </svg>
);
export const CloseIcon = () => (
  <svg viewBox="0 0 48 48"><path d="M13 13L35 35M35 13L13 35" stroke={INK} strokeWidth="7" strokeLinecap="round" /></svg>
);
