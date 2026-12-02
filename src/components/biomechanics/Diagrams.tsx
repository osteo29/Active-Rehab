import {useState} from 'react';
import {FEMUR, HUMERUS, PATELLA, RADIUS, TIBIA, ULNA} from './anatomy';

type DiagramProps = {isAr: boolean};
type Pt = {x: number; y: number};

const DEG = Math.PI / 180;

/** Rotate a point about the origin. */
function rotatePoint(point: Pt, angleDeg: number): Pt {
  const a = angleDeg * DEG;
  return {
    x: point.x * Math.cos(a) - point.y * Math.sin(a),
    y: point.x * Math.sin(a) + point.y * Math.cos(a),
  };
}

/**
 * A point given in bone units (1000 units = the bone's reference length, origin
 * at its joint) placed into the figure: rotated about the joint, then scaled.
 */
function placeJoint(origin: Pt, angleDeg: number, pxPerUnit: number, local: Pt): Pt {
  const p = rotatePoint(local, angleDeg);
  return {x: origin.x + (p.x / 1000) * pxPerUnit, y: origin.y + (p.y / 1000) * pxPerUnit};
}

const fmt = (point: Pt) => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;

/** A muscle belly: a spindle from its origin tendon to its insertion tendon. */
function spindlePath(from: Pt, to: Pt, width: number): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return [
    `M${fmt(from)}`,
    `Q${fmt({x: mx + nx * width * 2, y: my + ny * width * 2})} ${fmt(to)}`,
    `Q${fmt({x: mx - nx * width * 2, y: my - ny * width * 2})} ${fmt(from)}`,
    'Z',
  ].join(' ');
}

/** A fan-shaped muscle: a broad origin narrowing onto one insertion. */
function fanPath(a: Pt, b: Pt, tip: Pt, bulge: number, away: Pt): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = tip.x - mx;
  const dy = tip.y - my;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  if ((mx - away.x) * nx + (my - away.y) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const m1 = {x: (a.x + tip.x) / 2 + nx * bulge, y: (a.y + tip.y) / 2 + ny * bulge};
  const m2 = {x: (b.x + tip.x) / 2 + nx * bulge, y: (b.y + tip.y) / 2 + ny * bulge};
  return `M${fmt(a)} Q${fmt(m1)} ${fmt(tip)} Q${fmt(m2)} ${fmt(b)} Z`;
}

/** A tendon: a short band running from a to a + (b - a) * fraction. */
function tendonPath(from: Pt, to: Pt, fraction: number, width: number): string {
  const dx = (to.x - from.x) * fraction;
  const dy = (to.y - from.y) * fraction;
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const nx = (-(to.y - from.y) / len) * width;
  const ny = ((to.x - from.x) / len) * width;
  const a = from;
  const b = {x: from.x + dx, y: from.y + dy};
  return `M${fmt({x: a.x + nx, y: a.y + ny})} L${fmt({x: b.x + nx * 0.6, y: b.y + ny * 0.6})} L${fmt({x: b.x - nx * 0.6, y: b.y - ny * 0.6})} L${fmt({x: a.x - nx, y: a.y - ny})} Z`;
}

/** Shading gradients shared by the bone figures. */
function BoneDefs({id}: {id: string}) {
  return (
    <defs>
      <linearGradient id={`${id}-bone`} x1="0.1" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="var(--bone-hi)" />
        <stop offset="52%" stopColor="var(--bone-hi)" stopOpacity="0.06" />
        <stop offset="100%" stopColor="var(--bone-lo)" />
      </linearGradient>
      <linearGradient id={`${id}-muscle`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="var(--muscle-hi)" />
        <stop offset="60%" stopColor="var(--muscle-hi)" stopOpacity="0.05" />
        <stop offset="100%" stopColor="var(--muscle-lo)" />
      </linearGradient>
      <marker id={`${id}-arrow`} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
        <path d="M0,0 L6,2.6 L0,5.2 z" fill="currentColor" />
      </marker>
      <marker id={`${id}-arrow-gold`} markerWidth="7" markerHeight="7" refX="5.5" refY="2.6" orient="auto">
        <path d="M0,0 L6,2.6 L0,5.2 z" fill="var(--brand-accent-fill)" />
      </marker>
    </defs>
  );
}

/** A bone: fill, a cortex line, and a soft light from the upper left. */
function Bone({d, transform, gradient, muted = false}: {d: string; transform?: string; gradient: string; muted?: boolean}) {
  return (
    <g transform={transform}>
      <path d={d} fill={muted ? 'var(--bone-fill-muted)' : 'var(--bone-fill)'} stroke="var(--bone-edge)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={d} fill={`url(#${gradient})`} />
      <path d={d} fill="none" stroke="var(--bone-edge)" strokeWidth="0.8" opacity="0.5" strokeLinejoin="round" />
    </g>
  );
}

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

/** Perpendicular distance from a point to the line through a and b. */
function perpendicularDistance(point: Pt, a: Pt, b: Pt) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy) || 1;
  return Math.abs(dy * (point.x - a.x) - dx * (point.y - a.y)) / length;
}

/** Foot of the perpendicular from a point to the line through a and b. */
function perpendicularFoot(point: Pt, a: Pt, b: Pt): Pt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy || 1);
  return {x: a.x + t * dx, y: a.y + t * dy};
}

/** A label sitting on the paper, not on the drawing: the halo keeps it legible if a leader crosses art. */
const LABEL = {
  stroke: 'var(--paper-halo)',
  strokeWidth: 2.4,
  paintOrder: 'stroke' as const,
  strokeLinejoin: 'round' as const,
};

/** Right scapula, anterior view: a triangular plate with a spine, acromion, coracoid and glenoid. */
const SCAPULA =
  'M146 131 C139 139 132 148 127 157 L104 184 C101 187 99 186 99 182 L100 118 C100 110 105 104 113 103 L120 103 C130 104 136 108 140 117 C143 122 145 127 146 131 Z';
/** The spine of the scapula: the ridge that runs out to the acromion. */
const SCAPULA_SPINE = 'M100 116 C110 112 124 112 137 116 L136 124 C124 120 111 120 100 124 Z';
const ACROMION =
  'M136 115 C146 105 160 99 173 104 C181 108 180 117 171 117 C159 118 146 122 139 127 C135 123 134 118 136 115 Z';
const CORACOID = 'M125 119 C132 121 136 127 134 133 C132 138 125 137 123 132 C121 127 122 121 125 119 Z';
/** Gray's plates draw the long bones slender; widen the shaft so it reads at figure size. */
const HUMERUS_WIDEN = 1.3;

/**
 * Coronal abduction at three angles, on the humerus and scapula from Gray's
 * plates. The geometry is drawn from the bone and tendon positions only; the
 * lever is shown in the drawing's own units, never as a millimetre value.
 */
export function ShoulderAbductionDiagram({isAr}: DiagramProps) {
  const [angle, setAngle] = useState(60);
  const joint = {x: 150, y: 128};
  const armLength = 150;
  const s = armLength / 1000;
  const acromionEdge = {x: 174, y: 109};
  const anteriorOrigin = {x: 140, y: 123};
  const posteriorOrigin = {x: 120, y: 121};
  const tuberosity = placeJoint(joint, -angle, armLength, {x: 40 * HUMERUS_WIDEN, y: 421});
  const foot = perpendicularFoot(joint, acromionEdge, tuberosity);
  const lever = perpendicularDistance(joint, acromionEdge, tuberosity);
  const arcRadius = 46;

  // Leaders run from a fixed label column on the left into clear space, so no
  // label can land on the bone, the muscle or another label at any angle.
  const leaderMoment = {x: 76, y: 39};
  const leaderJoint = {x: 76, y: 56};
  const leaderAcromion = {x: 70, y: 73};

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="2 22 322 272" role="img" aria-label={isAr ? 'ذراع عزم الدالية الوسطى في البسط الجانبي' : 'Middle deltoid moment arm in coronal abduction'} className="mx-auto w-full max-w-md">
          <BoneDefs id="shoulder" />
          <g>
            <path d={SCAPULA} fill="var(--bone-fill-muted)" stroke="var(--bone-edge)" strokeWidth="1.4" strokeLinejoin="round" />
            <path d={SCAPULA} fill="url(#shoulder-bone)" opacity="0.85" />
            <path d={SCAPULA_SPINE} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="0.9" strokeLinejoin="round" />
            <ellipse cx="146" cy="132" rx="5.5" ry="10.5" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.1" transform="rotate(-22 146 132)" />
            <path d={CORACOID} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.1" strokeLinejoin="round" />
          </g>

          <Bone d={HUMERUS} transform={`translate(${joint.x} ${joint.y}) rotate(${-angle}) scale(${s * HUMERUS_WIDEN} ${s})`} gradient="shoulder-bone" />

          <g>
            <path d={fanPath(posteriorOrigin, {x: 130, y: 126}, tuberosity, 9, joint)} fill="var(--muscle-fill)" stroke="var(--muscle-edge)" strokeWidth="1" opacity="0.95" />
            <path d={fanPath({x: 160, y: 101}, acromionEdge, tuberosity, 15, joint)} fill="var(--brand-accent-fill)" stroke="var(--brand-accent)" strokeWidth="1.1" opacity="0.9" />
            <path d={fanPath({x: 160, y: 101}, acromionEdge, tuberosity, 15, joint)} fill="url(#shoulder-muscle)" />
            <path d={fanPath(anteriorOrigin, {x: 150, y: 131}, tuberosity, 8, joint)} fill="var(--muscle-fill)" stroke="var(--muscle-edge)" strokeWidth="1" opacity="0.95" />
            <path d={ACROMION} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.3" strokeLinejoin="round" />
            <path d={tendonPath(tuberosity, acromionEdge, 0.13, 4.6)} fill="var(--tendon-fill)" stroke="var(--bone-edge)" strokeWidth="0.6" />
          </g>

          <line x1={acromionEdge.x} y1={acromionEdge.y} x2={tuberosity.x} y2={tuberosity.y} stroke="var(--brand-accent)" strokeWidth="1.1" strokeDasharray="5 3" opacity="0.75" />
          <line x1={joint.x} y1={joint.y} x2={foot.x} y2={foot.y} stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.65" />
          <circle cx={joint.x} cy={joint.y} r="3.2" fill="currentColor" />
          <circle cx={foot.x} cy={foot.y} r="2.5" fill="var(--brand-accent)" />
          <circle cx={tuberosity.x} cy={tuberosity.y} r="2.4" fill="currentColor" opacity="0.75" />

          <path
            d={`M ${joint.x} ${joint.y + arcRadius} A ${arcRadius} ${arcRadius} 0 ${angle > 180 ? 1 : 0} 1 ${joint.x + arcRadius * Math.sin(angle * DEG)} ${joint.y + arcRadius * Math.cos(angle * DEG)}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.4"
          />

          <g strokeLinecap="round">
            <line x1={leaderMoment.x} y1={leaderMoment.y} x2={foot.x} y2={foot.y} stroke="var(--brand-accent)" strokeWidth="0.7" strokeDasharray="2 2.5" opacity="0.55" />
            <line x1={leaderJoint.x} y1={leaderJoint.y} x2={joint.x} y2={joint.y} stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
            <line x1={leaderAcromion.x} y1={leaderAcromion.y} x2={acromionEdge.x} y2={acromionEdge.y} stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
          </g>

          <text x={14} y={42} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? `ذراع القوة ${lever.toFixed(0)}` : `moment arm ${lever.toFixed(0)}`}
          </text>
          <text x={14} y={59} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'مركز المفصل' : 'joint centre'}
          </text>
          <text x={14} y={76} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'الأخرمية' : 'acromion'}
          </text>
          <text x={14} y={268} fontSize="10.5" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? `بسط ${angle}°` : `abduction ${angle}°`}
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

/**
 * Knee extensor mechanism in a lateral view, on the femur, tibia and patella
 * taken from Gray's sagittal section of the knee.
 */
export function KneeExtensorDiagram({isAr}: DiagramProps) {
  const [flexion, setFlexion] = useState(45);
  const axis = {x: 148, y: 190};
  const pxPerUnit = 88;
  const s = pxPerUnit / 1000;
  const femurT = `translate(${axis.x} ${axis.y}) scale(${s})`;
  const tibiaT = `translate(${axis.x} ${axis.y + 3}) rotate(${flexion}) scale(${s})`;
  const patellaCentre = placeJoint(axis, 0, pxPerUnit, {x: 638, y: -224});
  const patellaTop = placeJoint(axis, 0, pxPerUnit, {x: 620, y: -470});
  const patellaBottom = placeJoint(axis, 0, pxPerUnit, {x: 660, y: 20});
  const tuberosity = placeJoint(axis, flexion, pxPerUnit, {x: 400, y: 600});
  const quadA = {x: 178, y: 16};
  const quadB = {x: 212, y: 16};
  const lever = perpendicularDistance(axis, patellaCentre, tuberosity);
  const foot = perpendicularFoot(axis, patellaCentre, tuberosity);
  const midLever = {x: (axis.x + foot.x) / 2, y: (axis.y + foot.y) / 2};

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="-38 4 274 358" role="img" aria-label={isAr ? 'جهاز بسط الركبة وذراع عزم وتر الرضفة' : 'Knee extensor mechanism and patellar tendon moment arm'} className="mx-auto w-full max-w-md">
          <BoneDefs id="knee" />
          <Bone d={TIBIA} transform={tibiaT} gradient="knee-bone" />
          <g transform={tibiaT} fill="none" stroke="var(--bone-edge)" opacity="0.28">
            <path d="M-230 545 C-100 495 110 495 250 545" strokeWidth="13" />
          </g>

          <Bone d={FEMUR} transform={femurT} gradient="knee-bone" />
          <g transform={femurT} fill="none" stroke="var(--bone-edge)" opacity="0.26">
            <path d="M-400 250 A 372 352 0 0 1 330 240" strokeWidth="12" />
            <path d="M175 -980 C215 -720 255 -430 300 -70" strokeWidth="10" />
          </g>
          <Bone d={PATELLA} transform={femurT} gradient="knee-bone" />

          <g>
            <path d={spindlePath(quadA, patellaTop, 17)} fill="var(--muscle-fill)" stroke="var(--muscle-edge)" strokeWidth="1.1" />
            <path d={spindlePath(quadA, patellaTop, 17)} fill="url(#knee-muscle)" />
            <path d={tendonPath({x: patellaTop.x, y: patellaTop.y - 30}, patellaTop, 1, 5)} fill="var(--tendon-fill)" stroke="var(--bone-edge)" strokeWidth="0.6" />
          </g>

          <path d={tendonPath(patellaBottom, tuberosity, 1, 3.4)} fill="var(--brand-accent-fill)" stroke="var(--brand-accent)" strokeWidth="0.9" opacity="0.95" />

          <line x1={axis.x} y1={axis.y} x2={foot.x} y2={foot.y} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" />
          <circle cx={axis.x} cy={axis.y} r="3.2" fill="currentColor" />
          <circle cx={foot.x} cy={foot.y} r="2.5" fill="var(--brand-accent)" />
          <circle cx={tuberosity.x} cy={tuberosity.y} r="2.3" fill="currentColor" opacity="0.7" />
          <path
            d={`M ${axis.x + 28} ${axis.y} A 28 28 0 0 0 ${axis.x + 28 * Math.cos(flexion * DEG)} ${axis.y + 28 * Math.sin(flexion * DEG)}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.4"
          />

          <text x={midLever.x + 6} y={midLever.y + 3} fontSize="8.5" fill="currentColor" opacity="0.8">
            {isAr ? `ذراع ${lever.toFixed(0)}` : `lever ${lever.toFixed(0)}`}
          </text>
          <text x={quadA.x - 6} y={quadA.y + 6} textAnchor="end" fontSize="9" fill="currentColor" opacity="0.8">
            {isAr ? 'رباعية' : 'quadriceps'}
          </text>
          <text x={axis.x - 9} y={axis.y + 3} textAnchor="end" fontSize="9" fill="currentColor" opacity="0.75">
            {isAr ? 'محور' : 'axis'}
          </text>
          <text x={100} y={352} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.8">
            {isAr ? `ثني ${flexion}° · ذراع ${lever.toFixed(0)}` : `flexion ${flexion}° · lever ${lever.toFixed(0)}`}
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

/** Carrying angle and forearm rotation, on the humerus and forearm bones. */
export function ElbowCarryDiagram({isAr}: DiagramProps) {
  const [view, setView] = useState<'carry' | 'rotate'>('carry');
  const [carryAngle, setCarryAngle] = useState(15);
  const [rotation, setRotation] = useState(0);

  const shoulder = {x: 150, y: 18};
  const elbow = {x: 150, y: 122};
  const upperLength = 102;
  const foreLength = 88;
  const arcRadius = 44;
  const arcEnd = {
    x: elbow.x + arcRadius * Math.sin(carryAngle * DEG),
    y: elbow.y + arcRadius * Math.cos(carryAngle * DEG),
  };

  const ulnaCentre = {x: 160, y: 96};
  const orbit = 34;
  const radialHead = {
    x: ulnaCentre.x + orbit * Math.cos(rotation * DEG),
    y: ulnaCentre.y + orbit * Math.sin(rotation * DEG) * 0.62,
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
            <svg viewBox="108 4 102 222" role="img" aria-label={isAr ? 'الزاوية الحاملة للكوع' : 'The carrying angle of the elbow'} className="mx-auto w-full max-w-md">
              <BoneDefs id="elbow" />
              <Bone d={HUMERUS} transform={`translate(${shoulder.x} ${shoulder.y}) scale(${(upperLength * HUMERUS_WIDEN) / 1000} ${upperLength / 1000})`} gradient="elbow-bone" />
              <Bone d={ULNA} transform={`translate(${elbow.x} ${elbow.y}) rotate(${-carryAngle}) scale(${foreLength / 1000})`} gradient="elbow-bone" />
              <Bone d={RADIUS} transform={`translate(${elbow.x} ${elbow.y}) rotate(${-carryAngle}) scale(${foreLength / 1000})`} gradient="elbow-bone" />

              {/* humeral axis against the forearm axis */}
              <line x1={elbow.x} y1={elbow.y} x2={elbow.x} y2={elbow.y + arcRadius} stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />
              <path
                d={`M ${elbow.x} ${elbow.y + arcRadius} A ${arcRadius} ${arcRadius} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
                fill="none"
                stroke="var(--brand-accent-fill)"
                strokeWidth="2"
              />
              <circle cx={elbow.x} cy={elbow.y} r="2.4" fill="currentColor" />

              <text x={shoulder.x + 12} y={shoulder.y + 12} fontSize="4.4" fill="currentColor" opacity="0.75">
                {isAr ? 'الكتف' : 'shoulder'}
              </text>
              <text x={elbow.x + 10} y={elbow.y + 2} fontSize="4.4" fill="currentColor" opacity="0.75">
                {isAr ? 'الكوع' : 'elbow'}
              </text>
              <text x={arcEnd.x + 7} y={arcEnd.y + 4} fontSize="4.8" fill="currentColor" opacity="0.85">
                {`${carryAngle}\u00b0`}
              </text>
              <text x={elbow.x + 6} y={elbow.y + 96} fontSize="4.2" fill="currentColor" opacity="0.7">
                {isAr ? 'الرسغ' : 'wrist'}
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
              <BoneDefs id="elbowrot" />
              <circle cx={ulnaCentre.x} cy={ulnaCentre.y} r={orbit} fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.4" />
              {/* ulna in cross-section: shaft with the olecranon behind */}
              <path d="M160 62 C176 62 188 76 188 96 C188 116 176 130 160 130 C150 130 142 124 138 114 C146 110 150 104 150 96 C150 88 146 82 138 78 C142 68 150 62 160 62 Z" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M160 62 C176 62 188 76 188 96 C188 116 176 130 160 130 C150 130 142 124 138 114 C146 110 150 104 150 96 C150 88 146 82 138 78 C142 68 150 62 160 62 Z" fill="url(#elbowrot-bone)" />
              <line x1={ulnaCentre.x} y1={ulnaCentre.y} x2={radialHead.x} y2={radialHead.y} stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
              <ellipse cx={radialHead.x} cy={radialHead.y} rx="13" ry="11" fill="var(--brand-accent-fill)" stroke="var(--brand-accent)" strokeWidth="1.2" />
              <text x={ulnaCentre.x} y={ulnaCentre.y + 4} textAnchor="middle" fontSize="9.5" fill="currentColor" opacity="0.8">
                {isAr ? 'الزند' : 'ulna'}
              </text>
              <text x={radialHead.x} y={radialHead.y - 24} textAnchor="middle" fontSize="9.5" fill="currentColor" opacity="0.85">
                {isAr ? 'رأس الكعبرة' : 'radial head'}
              </text>
              <text x={160} y={180} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.8">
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
