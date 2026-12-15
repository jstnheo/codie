import { INK, isRegion, type Picture } from './pictures';

type Props = {
  picture: Picture;
  /** play: white regions with numbers. thumb: pale preview. done: full color. */
  mode: 'play' | 'thumb' | 'done';
  filled?: Set<number>;
  /** Regions whose number label should wiggle (after a wrong tap). Changing the key restarts it. */
  wiggle?: { index: number; key: number } | null;
  hideLabels?: boolean;
  onTapRegion?: (index: number) => void;
};

export function PictureSvg({ picture: p, mode, filled, wiggle, hideLabels, onTapRegion }: Props) {
  const clipId = `clip-${p.id}-${mode}`;
  return (
    <svg viewBox="0 0 400 400">
      <defs>
        <clipPath id={clipId}><rect width="400" height="400" rx="34" /></clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {p.items.map((it, i) => {
          const region = isRegion(it);
          const fill = !region ? it.deco : mode === 'play' && !filled?.has(i) ? '#fff' : p.colors[it.n - 1];
          return (
            <path
              key={i}
              d={it.d}
              transform={it.t}
              fill={fill}
              fillOpacity={mode === 'thumb' && region ? 0.3 : undefined}
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
              strokeLinecap="round"
              className={region && mode === 'play' ? 'rg' : undefined}
              style={!region ? { pointerEvents: 'none' } : undefined}
              onPointerDown={
                region && onTapRegion
                  ? (e) => {
                      e.preventDefault();
                      onTapRegion(i);
                    }
                  : undefined
              }
            />
          );
        })}
        {mode === 'play' && (
          <g style={{ pointerEvents: 'none' }}>
            {p.items.map((it, i) =>
              isRegion(it) ? (
                <g key={i} transform={`translate(${it.l[0]} ${it.l[1]})`}>
                  <g
                    key={wiggle?.index === i ? `w${wiggle.key}` : 'still'}
                    className={`lab ${hideLabels || filled?.has(i) ? 'gone' : ''} ${wiggle?.index === i ? 'wig' : ''}`}
                  >
                    <circle r="19" fill="#fff" stroke={p.colors[it.n - 1]} strokeWidth="5" />
                    <text textAnchor="middle" dominantBaseline="central" y="1">{it.n}</text>
                  </g>
                </g>
              ) : null,
            )}
          </g>
        )}
      </g>
      <rect x="2" y="2" width="396" height="396" rx="33" fill="none" stroke={INK} strokeWidth="4" />
    </svg>
  );
}
