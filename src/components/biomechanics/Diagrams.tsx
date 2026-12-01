import {useState} from 'react';

type DiagramProps = {isAr: boolean};

/** Sagittal / frontal / transverse planes, clickable to highlight one at a time. */
export function PlanesDiagram({isAr}: DiagramProps) {
  const [active, setActive] = useState<'sagittal' | 'frontal' | 'transverse'>('sagittal');
  const planes = [
    {id: 'sagittal' as const, en: 'Sagittal', ar: 'سهمي', moves: isAr ? 'ثني وتمديد' : 'flexion / extension'},
    {id: 'frontal' as const, en: 'Frontal', ar: 'أمامي', moves: isAr ? 'إبعاد وتقريب' : 'abduction / adduction'},
    {id: 'transverse' as const, en: 'Transverse', ar: 'مستعرض', moves: isAr ? 'دوران' : 'rotation'},
  ];
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 420 260" role="img" aria-label={isAr ? 'مستويات الحركة الثلاثة' : 'The three planes of movement'} className="mx-auto w-full max-w-lg">
          <g opacity={active === 'sagittal' ? 1 : 0.25}>
            <ellipse cx="210" cy="130" rx="46" ry="112" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2" />
            <text x="210" y="26" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.7">SAGITTAL</text>
          </g>
          <g opacity={active === 'frontal' ? 1 : 0.25}>
            <ellipse cx="210" cy="130" rx="120" ry="112" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2" />
            <text x="210" y="252" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.7">FRONTAL</text>
          </g>
          <g opacity={active === 'transverse' ? 1 : 0.25}>
            <ellipse cx="210" cy="130" rx="120" ry="34" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2" />
            <text x="344" y="126" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.7">TRANSVERSE</text>
          </g>
          <circle cx="210" cy="130" r="4" fill="currentColor" opacity="0.6" />
        </svg>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {planes.map((plane) => (
            <button
              key={plane.id}
              type="button"
              onClick={() => setActive(plane.id)}
              aria-pressed={active === plane.id}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${active === plane.id ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/30'}`}
            >
              {isAr ? plane.ar : plane.en}
              <span className="ms-2 font-normal opacity-70">{plane.moves}</span>
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr ? 'اختر مستوى لترى الحركة التي تحدث فيه.' : 'Pick a plane to see the movement it carries.'}
      </figcaption>
    </figure>
  );
}

/** Three lever classes; clicking a class redraws the axis / load / effort order. */
export function LeverDiagram({isAr}: DiagramProps) {
  const [cls, setCls] = useState<1 | 2 | 3>(3);
  const order: Record<1 | 2 | 3, Array<'A' | 'L' | 'E'>> = {1: ['L', 'A', 'E'], 2: ['A', 'L', 'E'], 3: ['A', 'E', 'L']};
  const labels = {A: isAr ? 'محور' : 'axis', L: isAr ? 'حمل' : 'load', E: isAr ? 'جهد' : 'effort'};
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 420 170" role="img" aria-label={isAr ? 'فئات الروافع الثلاث' : 'The three lever classes'} className="mx-auto w-full max-w-lg">
          <line x1="40" y1="120" x2="380" y2="120" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
          {order[cls].map((item, index) => {
            const x = 90 + index * 120;
            return (
              <g key={`${cls}-${item}-${index}`}>
                {item === 'A' ? <polygon points={`${x},120 ${x - 12},142 ${x + 12},142`} fill="var(--brand-accent-fill)" /> : null}
                {item === 'L' ? <rect x={x - 16} y={70} width="32" height="32" rx="6" fill="none" stroke="currentColor" strokeWidth="2.5" /> : null}
                {item === 'E' ? <path d={`M${x} 70 v34 M${x - 10} 82 h20`} stroke="currentColor" strokeWidth="2.5" fill="none" /> : null}
                <text x={x} y={160} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{labels[item]}</text>
              </g>
            );
          })}
        </svg>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[1, 2, 3].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCls(value as 1 | 2 | 3)}
              aria-pressed={cls === value}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${cls === value ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/30'}`}
            >
              {isAr ? `الفئة ${value}` : `Class ${value}`}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'الفئة الثالثة هي حال معظم عضلات الجسم: الجهد بين المحور والحمل.'
          : 'Class 3 is most of the body: the effort sits between the axis and the load.'}
      </figcaption>
    </figure>
  );
}

/** Convex-on-concave vs concave-on-convex roll and glide. */
export function RollGlideDiagram({isAr}: DiagramProps) {
  const [convexMoving, setConvexMoving] = useState(true);
  const roll = convexMoving ? -1 : 1;
  const glide = convexMoving ? 1 : -1;
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 420 200" role="img" aria-label={isAr ? 'التدحرج والانزلاق' : 'Roll and glide'} className="mx-auto w-full max-w-lg">
          <path d="M60 150 q150 -70 300 0" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.5" />
          <circle cx="210" cy="95" r="40" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="3" />
          <path d={`M${210 + roll * 26} 78 a26 26 0 0 1 ${roll * 18} 12`} fill="none" stroke="currentColor" strokeWidth="2.5" markerEnd="url(#arrowRoll)" />
          <path d={`M210 140 l${glide * 46} 0`} stroke="currentColor" strokeWidth="2.5" markerEnd="url(#arrowGlide)" />
          <defs>
            <marker id="arrowRoll" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
            </marker>
            <marker id="arrowGlide" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill="currentColor" />
            </marker>
          </defs>
          <text x="210" y="186" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">
            {convexMoving ? (isAr ? 'سطح محدب يتحرك' : 'convex surface moving') : (isAr ? 'سطح مقعر يتحرك' : 'concave surface moving')}
          </text>
        </svg>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[true, false].map((value) => (
            <button
              key={String(value)}
              type="button"
              onClick={() => setConvexMoving(value)}
              aria-pressed={convexMoving === value}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${convexMoving === value ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/30'}`}
            >
              {value ? (isAr ? 'محدب على مقعر' : 'convex on concave') : (isAr ? 'مقعر على محدب' : 'concave on convex')}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {convexMoving
          ? (isAr ? 'محدب على مقعر: التدحرج والانزلاق في اتجاهين متعاكسين.' : 'Convex on concave: roll and glide travel in opposite directions.')
          : (isAr ? 'مقعر على محدب: التدحرج والانزلاق في الاتجاه نفسه.' : 'Concave on convex: roll and glide travel the same way.')}
      </figcaption>
    </figure>
  );
}
