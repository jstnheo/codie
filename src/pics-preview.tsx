import { createRoot } from 'react-dom/client';
import { PICTURES, isRegion } from './activities/coloring/pictures';
const q = new URLSearchParams(location.search);
const from = Number(q.get('from') ?? 0), to = Number(q.get('to') ?? 4);
createRoot(document.getElementById('root')!).render(
  <>
    {PICTURES.slice(from, to).map((p) => (
      <svg key={p.id} viewBox="-80 0 560 400">
        {p.items.map((it, i) => (
          <path key={i} d={it.d} transform={it.t} fill={isRegion(it) ? p.colors[it.n - 1] : it.deco} stroke="#2b2350" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
        {p.items.map((it, i) => isRegion(it) ? <g key={`l${i}`}><circle cx={it.l[0]} cy={it.l[1]} r={13} fill="#fff" opacity={0.85} /><text x={it.l[0]} y={it.l[1]} textAnchor="middle" dominantBaseline="central">{it.n}</text></g> : null)}
      </svg>
    ))}
  </>,
);
