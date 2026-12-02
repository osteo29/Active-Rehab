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

const DEG = Math.PI / 180;

/** Perpendicular distance from a point to the line through a and b. */
function perpendicularDistance(
  point: {x: number; y: number},
  a: {x: number; y: number},
  b: {x: number; y: number},
) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy) || 1;
  return Math.abs(dy * (point.x - a.x) - dx * (point.y - a.y)) / length;
}

/**
 * Coronal abduction at three angles. The geometry is drawn from the bone and
 * tendon positions only; the lever is shown in the drawing's own units, never
 * as a millimetre value.
 */
export function ShoulderAbductionDiagram({isAr}: DiagramProps) {
  const [angle, setAngle] = useState(90);
  const armLength = 130;
  const joint = {x: 160, y: 150};
  const humerusEnd = {
    x: joint.x + armLength * Math.sin(angle * DEG),
    y: joint.y + armLength * Math.cos(angle * DEG),
  };
  const deltoidOrigin = {x: joint.x - 10, y: joint.y - 32};
  const tuberosity = {
    x: joint.x + armLength * 0.5 * Math.sin(angle * DEG),
    y: joint.y + armLength * 0.5 * Math.cos(angle * DEG),
  };
  const dx = tuberosity.x - deltoidOrigin.x;
  const dy = tuberosity.y - deltoidOrigin.y;
  const t = ((joint.x - deltoidOrigin.x) * dx + (joint.y - deltoidOrigin.y) * dy) / (dx * dx + dy * dy || 1);
  const foot = {x: deltoidOrigin.x + t * dx, y: deltoidOrigin.y + t * dy};
  const mid = {x: (joint.x + foot.x) / 2, y: (joint.y + foot.y) / 2};
  const labelSide = mid.x > joint.x ? 1 : -1;

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 320 300" role="img" aria-label={isAr ? 'ذراع عزم الدالية الوسطى في البسط الجانبي' : 'Middle deltoid moment arm in coronal abduction'} className="mx-auto w-full max-w-md">
          <line x1={joint.x} y1={joint.y} x2={humerusEnd.x} y2={humerusEnd.y} stroke="currentColor" strokeWidth="12" strokeLinecap="round" opacity="0.65" />
          <line x1={deltoidOrigin.x} y1={deltoidOrigin.y} x2={tuberosity.x} y2={tuberosity.y} stroke="var(--brand-accent-fill)" strokeWidth="3" />
          <line x1={joint.x} y1={joint.y} x2={foot.x} y2={foot.y} stroke="var(--brand-accent-fill)" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx={joint.x} cy={joint.y} r="6" fill="currentColor" />
          <circle cx={foot.x} cy={foot.y} r="3.5" fill="currentColor" />
          <text x={joint.x - 10} y={joint.y + 20} textAnchor="end" fontSize="10" fill="currentColor" opacity="0.75">
            {isAr ? 'مركز المفصل' : 'joint centre'}
          </text>
          <text x={deltoidOrigin.x - 8} y={deltoidOrigin.y - 10} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">
            {isAr ? 'الدالية' : 'deltoid'}
          </text>
          <text x={mid.x + labelSide * 12} y={mid.y - 8} textAnchor={labelSide > 0 ? 'start' : 'end'} fontSize="10" fill="currentColor" opacity="0.8">
            {isAr ? 'ذراع القوة' : 'moment arm'}
          </text>
          <text x={160} y={290} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.8">
            {isAr ? `بسط ${angle}°` : `abduction ${angle}\u00b0`}
          </text>
        </svg>
        <label className="mt-4 block text-center text-xs font-bold text-ink-soft">
          {isAr ? 'زاوية البسط الجانبي' : 'Coronal abduction angle'}
          <input
            type="range"
            min={0}
            max={140}
            value={angle}
            onChange={(event) => setAngle(Number(event.target.value))}
            className="mt-2 w-full accent-current"
            aria-label={isAr ? 'زاوية البسط الجانبي' : 'Coronal abduction angle'}
          />
        </label>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'الخط المتقطع هو المسافة العمودية من مركز المفصل إلى خط شد الدالية: ذراع القوة. الرسم يوضح الهندسة فقط ولا يمثل منحنى مقاسًا؛ ذروة الذراع قرب منتصف المدى مذكورة في المصادر بأرقامها.'
          : 'The dashed line is the perpendicular distance from the joint centre to the deltoid line of pull: the moment arm. The drawing shows the geometry only and is not a measured curve; the mid-range peak is quoted with its numbers in the sources.'}
      </figcaption>
    </figure>
  );
}

export function KneeExtensorDiagram({isAr}: DiagramProps) {
  const [flexion, setFlexion] = useState(45);

  // Lateral view: thigh up and to the left, shank hanging down, front of the knee to the right.
  const axis = {x: 150, y: 140};
  const femurStart = {x: 44, y: 96};
  const tibiaLength = 104;
  const anterior = {x: 36, y: -2}; // patella offset from the joint centre, towards the front
  const patella = {x: axis.x + anterior.x, y: axis.y + anterior.y};
  const shankDir = {x: Math.sin(flexion * DEG), y: Math.cos(flexion * DEG)};
  const tuberosityOffset = {x: -shankDir.y * 9, y: shankDir.x * 9};
  const tuberosity = {
    x: axis.x + tibiaLength * 0.86 * shankDir.x + tuberosityOffset.x,
    y: axis.y + tibiaLength * 0.86 * shankDir.y + tuberosityOffset.y,
  };
  const tibiaEnd = {x: axis.x + tibiaLength * shankDir.x, y: axis.y + tibiaLength * shankDir.y};
  const lever = perpendicularDistance(axis, patella, tuberosity);
  const dx = tuberosity.x - patella.x;
  const dy = tuberosity.y - patella.y;
  const t = ((axis.x - patella.x) * dx + (axis.y - patella.y) * dy) / (dx * dx + dy * dy || 1);
  const foot = {x: patella.x + t * dx, y: patella.y + t * dy};
  const quadricepsStart = {x: patella.x - 26, y: patella.y - 74};
  const midLever = {x: (axis.x + foot.x) / 2, y: (axis.y + foot.y) / 2};

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 320 300" role="img" aria-label={isAr ? 'جهاز بسط الركبة وذراع عزم وتر الرضفة' : 'Knee extensor mechanism and patellar tendon moment arm'} className="mx-auto w-full max-w-md">
          <line x1={femurStart.x} y1={femurStart.y} x2={axis.x} y2={axis.y} stroke="currentColor" strokeWidth="10" strokeLinecap="round" opacity="0.65" />
          <line x1={axis.x} y1={axis.y} x2={tibiaEnd.x} y2={tibiaEnd.y} stroke="currentColor" strokeWidth="9" strokeLinecap="round" opacity="0.65" />
          <line x1={quadricepsStart.x} y1={quadricepsStart.y} x2={patella.x} y2={patella.y} stroke="var(--brand-accent-fill)" strokeWidth="2.5" />
          <line x1={patella.x} y1={patella.y} x2={tuberosity.x} y2={tuberosity.y} stroke="var(--brand-accent-fill)" strokeWidth="2.5" />
          <ellipse cx={patella.x} cy={patella.y} rx="10" ry="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <line x1={axis.x} y1={axis.y} x2={foot.x} y2={foot.y} stroke="var(--brand-accent-fill)" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.9" />
          <circle cx={axis.x} cy={axis.y} r="4" fill="currentColor" />
          <circle cx={foot.x} cy={foot.y} r="3" fill="currentColor" />
          <text x={midLever.x + 8} y={midLever.y + 4} fontSize="9" fill="currentColor" opacity="0.7">
            {isAr ? 'ذراع' : 'lever'}
          </text>
          <text x={quadricepsStart.x - 4} y={quadricepsStart.y - 8} fontSize="9" fill="currentColor" opacity="0.7">
            {isAr ? 'رباعية' : 'quadriceps'}
          </text>
          <text x={axis.x - 78} y={axis.y + 22} fontSize="9" fill="currentColor" opacity="0.7">
            {isAr ? 'محور' : 'axis'}
          </text>
          <text x={160} y={288} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.8">
            {isAr ? `ثني ${flexion}° · ذراع ${lever.toFixed(0)}` : `flexion ${flexion}\u00b0 \u00b7 lever ${lever.toFixed(0)}`}
          </text>
        </svg>
        <label className="mt-4 block text-center text-xs font-bold text-ink-soft">
          {isAr ? 'زاوية ثني الركبة' : 'Knee flexion angle'}
          <input
            type="range"
            min={0}
            max={75}
            value={flexion}
            onChange={(event) => setFlexion(Number(event.target.value))}
            className="mt-2 w-full accent-current"
            aria-label={isAr ? 'زاوية ثني الركبة' : 'Knee flexion angle'}
          />
        </label>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'حرّك الزاوية: تتغير المسافة العمودية من محور الركبة إلى خط وتر الرضفة. الشكل هندسة توضيحية بوحدات الرسم، وليس قياسًا لركبة بعينها.'
          : 'Move the angle: the perpendicular distance from the knee axis to the patellar tendon line changes. The figure is illustrative geometry in the drawing\u2019s own units, not a measurement of any knee.'}
      </figcaption>
    </figure>
  );
}

export function ElbowCarryDiagram({isAr}: DiagramProps) {
  const [view, setView] = useState<'carry' | 'rotate'>('carry');
  const [carryAngle, setCarryAngle] = useState(15);
  const [rotation, setRotation] = useState(0);

  const shoulder = {x: 160, y: 34};
  const elbow = {x: 160, y: 150};
  const forearmLength = 108;
  const hand = {
    x: elbow.x + forearmLength * Math.sin(carryAngle * DEG),
    y: elbow.y + forearmLength * Math.cos(carryAngle * DEG),
  };
  const arcRadius = 46;
  const arcEnd = {
    x: elbow.x + arcRadius * Math.sin(carryAngle * DEG),
    y: elbow.y + arcRadius * Math.cos(carryAngle * DEG),
  };

  const ulnaCentre = {x: 160, y: 100};
  const orbit = 34;
  const radialHead = {
    x: ulnaCentre.x + orbit * Math.cos(rotation * DEG),
    y: ulnaCentre.y + orbit * Math.sin(rotation * DEG) * 0.6 + Math.sin(rotation * DEG) * 5,
  };

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {([
            {id: 'carry' as const, en: 'Carrying angle', ar: 'الزاوية الحاملة'},
            {id: 'rotate' as const, en: 'Forearm rotation', ar: 'دوران الساعد'},
          ]).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setView(option.id)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${view === option.id ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/30'}`}
            >
              {isAr ? option.ar : option.en}
            </button>
          ))}
        </div>

        {view === 'carry' ? (
          <>
            <svg viewBox="0 0 320 300" role="img" aria-label={isAr ? 'الزاوية الحاملة للكوع' : 'The carrying angle of the elbow'} className="mx-auto w-full max-w-md">
              <line x1={shoulder.x} y1={shoulder.y} x2={elbow.x} y2={elbow.y} stroke="currentColor" strokeWidth="12" strokeLinecap="round" opacity="0.65" />
              <line x1={elbow.x} y1={elbow.y} x2={hand.x} y2={hand.y} stroke="currentColor" strokeWidth="10" strokeLinecap="round" opacity="0.45" />
              <line x1={elbow.x} y1={elbow.y} x2={elbow.x} y2={elbow.y + arcRadius} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
              <path
                d={`M ${elbow.x} ${elbow.y + arcRadius} A ${arcRadius} ${arcRadius} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
                fill="none"
                stroke="var(--brand-accent-fill)"
                strokeWidth="2.5"
              />
              <circle cx={shoulder.x} cy={shoulder.y} r="5" fill="currentColor" opacity="0.6" />
              <circle cx={elbow.x} cy={elbow.y} r="6" fill="currentColor" />
              <circle cx={hand.x} cy={hand.y} r="7" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.7" />
              <text x={shoulder.x + 12} y={shoulder.y + 4} fontSize="10" fill="currentColor" opacity="0.75">
                {isAr ? 'الكتف' : 'shoulder'}
              </text>
              <text x={elbow.x + 12} y={elbow.y + 4} fontSize="10" fill="currentColor" opacity="0.75">
                {isAr ? 'الكوع' : 'elbow'}
              </text>
              <text x={arcEnd.x + 8} y={arcEnd.y + 4} fontSize="11" fill="currentColor" opacity="0.85">
                {isAr ? `${carryAngle}°` : `${carryAngle}\u00b0`}
              </text>
              <text x={160} y={288} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.8">
                {isAr ? 'محور العضد مقابل محور الزند' : 'humeral axis against ulnar axis'}
              </text>
            </svg>
            <label className="mt-4 block text-center text-xs font-bold text-ink-soft">
              {isAr ? 'الزاوية الحاملة' : 'Carrying angle'}
              <input
                type="range"
                min={0}
                max={25}
                value={carryAngle}
                onChange={(event) => setCarryAngle(Number(event.target.value))}
                className="mt-2 w-full accent-current"
                aria-label={isAr ? 'الزاوية الحاملة' : 'Carrying angle'}
              />
            </label>
          </>
        ) : (
          <>
            <svg viewBox="0 0 320 196" role="img" aria-label={isAr ? 'رأس الكعبرة يدور حول الزند' : 'The radial head turning around the ulna'} className="mx-auto w-full max-w-md">
              <circle cx={ulnaCentre.x} cy={ulnaCentre.y} r={orbit} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
              <circle cx={ulnaCentre.x} cy={ulnaCentre.y} r="20" fill="currentColor" opacity="0.15" />
              <circle cx={ulnaCentre.x} cy={ulnaCentre.y} r="20" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <line x1={ulnaCentre.x} y1={ulnaCentre.y} x2={radialHead.x} y2={radialHead.y} stroke="currentColor" strokeWidth="2" opacity="0.35" />
              <ellipse cx={radialHead.x} cy={radialHead.y} rx="13" ry="11" fill="var(--brand-accent-fill)" opacity="0.85" />
              <text x={ulnaCentre.x} y={ulnaCentre.y + 4} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.8">
                {isAr ? 'الزند' : 'ulna'}
              </text>
              <text x={radialHead.x} y={radialHead.y - 26} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.85">
                {isAr ? 'رأس الكعبرة' : 'radial head'}
              </text>
              <text x={160} y={180} textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.8">
                {rotation === 0
                  ? isAr
                    ? 'وضع محايد'
                    : 'neutral'
                  : rotation > 0
                    ? isAr
                      ? 'بسط: الرأس ينتقل للخلف'
                      : 'supination: head shifts back'
                    : isAr
                      ? 'كب: الرأس ينتقل للأمام'
                      : 'pronation: head shifts forward'}
              </text>
            </svg>
            <label className="mt-4 block text-center text-xs font-bold text-ink-soft">
              {isAr ? 'الكب والبسط' : 'Pronation and supination'}
              <input
                type="range"
                min={-90}
                max={90}
                value={rotation}
                onChange={(event) => setRotation(Number(event.target.value))}
                className="mt-2 w-full accent-current"
                aria-label={isAr ? 'الكب والبسط' : 'Pronation and supination'}
              />
            </label>
          </>
        )}
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'الرسم يوضح الهندسة فقط. الزاوية الحاملة ومقدار ميل البكرة مذكوران في المصادر بأرقامهما، والنطاقات هناك متوسطات من مراجعة وليست أهدافًا لعلاج.'
          : 'The drawing shows the geometry only. The carrying angle and the trochlear tilt are quoted with their numbers in the sources, and those ranges are review averages, not treatment targets.'}
      </figcaption>
    </figure>
  );
}
