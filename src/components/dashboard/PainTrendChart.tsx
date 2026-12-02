import {useId} from 'react';

type Entry = {date: string; level: number};

/** Plain SVG line of the logged pain readings, 0 to 10. Shows only what the user logged. */
export default function PainTrendChart({history, isAr}: {history: Entry[]; isAr: boolean}) {
  const uid = useId();
  const points = history
    .map((e) => ({t: Date.parse(e.date), level: e.level}))
    .filter((p) => Number.isFinite(p.t) && Number.isFinite(p.level))
    .sort((a, b) => a.t - b.t);

  if (points.length < 2) {
    return (
      <p className="mt-4 text-xs leading-6 text-ink-soft">
        {isAr ? 'سجّل قراءتين للألم على الأقل ليظهر المنحنى.' : 'Log at least two pain readings to see the trend.'}
      </p>
    );
  }

  const W = 320;
  const H = 120;
  const padL = 24;
  const padR = 8;
  const padT = 8;
  const padB = 18;
  const t0 = points[0].t;
  const t1 = points[points.length - 1].t;
  const span = Math.max(t1 - t0, 1);
  const x = (t: number) => padL + ((t - t0) / span) * (W - padL - padR);
  const y = (v: number) => padT + (1 - Math.min(Math.max(v, 0), 10) / 10) * (H - padT - padB);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.t).toFixed(1)} ${y(p.level).toFixed(1)}`).join(' ');
  const fmt = (t: number) => new Date(t).toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', {day: 'numeric', month: 'short'});
  const first = points[0].level;
  const last = points[points.length - 1].level;
  const summary = isAr
    ? `الألم من ${first} إلى ${last} من 10 بين ${fmt(t0)} و${fmt(t1)}`
    : `Pain went from ${first} to ${last} out of 10 between ${fmt(t0)} and ${fmt(t1)}`;

  return (
    <figure className="mt-4">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${uid}-t`} className="w-full">
        <title id={`${uid}-t`}>{summary}</title>
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity="0.15" />
            <text x={padL - 4} y={y(v) + 3} textAnchor="end" fontSize="9" fill="currentColor" fillOpacity="0.6">{v}</text>
          </g>
        ))}
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <circle key={`${p.t}-${i}`} cx={x(p.t)} cy={y(p.level)} r="3" fill="currentColor" />
        ))}
        <text x={padL} y={H - 4} fontSize="9" fill="currentColor" fillOpacity="0.6">{fmt(t0)}</text>
        <text x={W - padR} y={H - 4} textAnchor="end" fontSize="9" fill="currentColor" fillOpacity="0.6">{fmt(t1)}</text>
      </svg>
      <figcaption className="text-xs text-ink-soft">{summary}</figcaption>
    </figure>
  );
}
