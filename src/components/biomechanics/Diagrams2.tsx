import {useState} from 'react';
import {FEMUR} from './anatomy';
import {AnatomyDefs, PelvisRing} from './AnatomyArt';
import {FOOT_LATERAL, HIP_BONE} from './boneArt';

type DiagramProps = {isAr: boolean};
type Pt = {x: number; y: number};
const fmt = (p: Pt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const Defs = AnatomyDefs;

const LABEL = {
  stroke: 'var(--paper-halo)',
  strokeWidth: 2.4,
  paintOrder: 'stroke' as const,
  strokeLinejoin: 'round' as const,
};

function Slider({label, min, max, value, onChange}: {label: string; min: number; max: number; value: number; onChange: (v: number) => void; isAr?: boolean}) {
  return (
    <label className="mt-6 block text-center text-xs font-bold text-ink-soft">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 w-full accent-current"
        aria-label={label}
      />
    </label>
  );
}

/** A muscle belly with a tendon at each end. */
function Belly({from, to, width, gold = false, bulge = 0}: {from: [number, number]; to: [number, number]; width: number; gold?: boolean; bulge?: number}) {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (width / 2 + bulge);
  const ny = (dx / len) * (width / 2 + bulge);
  const d = `M${from[0]} ${from[1]} Q${mx + nx} ${my + ny} ${to[0]} ${to[1]} Q${mx - nx} ${my - ny} ${from[0]} ${from[1]} Z`;
  return <path d={d} fill={gold ? 'var(--brand-accent-fill)' : 'var(--muscle-fill)'} stroke={gold ? 'var(--brand-accent)' : 'var(--muscle-edge)'} strokeWidth="1.1" opacity="0.95" />;
}


/**
 * The lateral foot skeleton traced from Gray 291. Units are 1000 to the foot's
 * length with the heel at the origin, so `k` is pixels per foot length; the
 * traced foot faces -x and is mirrored to face the direction of travel.
 * `rotate` turns the foot about `pivot`, given in pixels from the heel.
 */
function Foot({x, y, k = 0.15, rotate = 0, pivot = {x: 0, y: 0}}: {x: number; y: number; k?: number; rotate?: number; pivot?: {x: number; y: number}}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate} ${pivot.x} ${pivot.y}) scale(${-k} ${k})`}>
      {FOOT_LATERAL.map((d, i) => (
        <path key={i} d={d} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="4.2" strokeLinejoin="round" />
      ))}
    </g>
  );
}

/* ============================================================ load curve ==== */

/**
 * Stress against strain for a tendon, drawn as a chart: axes, ticks, the toe
 * region, the linear region, yield and failure, and the same tissue after
 * progressive loading.
 */
export function LoadToleranceDiagram({isAr}: DiagramProps) {
  const x0 = 58;
  const y0 = 214;
  const w = 214;
  const h = 148;
  const x = (v: number) => x0 + (v / 12) * w;
  const y = (v: number) => y0 - (v / 100) * h;
  const curve = (k: number) =>
    `M${x(0)} ${y(0)} C${x(0.6)} ${y(1)} ${x(1.2)} ${y(4 * k)} ${x(2.4)} ${y(30 * k)} C${x(3.6)} ${y(58 * k)} ${x(5)} ${y(80 * k)} ${x(6.6)} ${y(92 * k)} C${x(7.4)} ${y(96 * k)} ${x(8)} ${y(90 * k)} ${x(8.6)} ${y(72 * k)}`;
  return (
    <figure className="my-10">
      <div className="mx-auto max-w-2xl">
        <svg viewBox="0 0 300 262" role="img" aria-label={isAr ? 'منحنى الإجهاد والانفعال للوتر' : 'Stress-strain curve of a tendon'} className="mx-auto w-full">
          <AnatomyDefs id="load" />
          {[25, 50, 75, 100].map((t) => (
            <line key={t} x1={x0} y1={y(t)} x2={x0 + w} y2={y(t)} stroke="currentColor" strokeWidth="0.5" opacity="0.12" />
          ))}
          {[2, 4, 6, 8, 10, 12].map((t) => (
            <g key={t}>
              <line x1={x(t)} y1={y0} x2={x(t)} y2={y0 + 4} stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
              <text x={x(t)} y={y0 + 14} textAnchor="middle" fontSize="7" fill="currentColor" opacity="0.55">
                {t}
              </text>
            </g>
          ))}
          {[25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={x0 - 4} y1={y(t)} x2={x0} y2={y(t)} stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
              <text x={x0 - 7} y={y(t) + 2.5} textAnchor="end" fontSize="7" fill="currentColor" opacity="0.55">
                {t}
              </text>
            </g>
          ))}
          <line x1={x0} y1={y0} x2={x0 + w + 6} y2={y0} stroke="currentColor" strokeWidth="1" opacity="0.55" markerEnd="url(#load-arrow)" />
          <line x1={x0} y1={y0} x2={x0} y2={y0 - h - 10} stroke="currentColor" strokeWidth="1" opacity="0.55" markerEnd="url(#load-arrow)" />
          <text x={x0 + w + 4} y={y0 + 26} textAnchor="end" fontSize="8.5" fill="currentColor" opacity="0.7">
            {isAr ? 'الانفعال %' : 'strain %'}
          </text>
          <text x={x0 - 34} y={y0 - h - 4} fontSize="8.5" fill="currentColor" opacity="0.7">
            {isAr ? 'الإجهاد %' : 'stress %'}
          </text>

          <path d={curve(1)} fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />
          <path d={curve(1.1)} fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2" strokeDasharray="5 3.5" />

          <line x1={x(2.4)} y1={y0} x2={x(2.4)} y2={y(30)} stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.35" />
          <line x1={x(6.6)} y1={y0} x2={x(6.6)} y2={y(92)} stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.35" />
          <circle cx={x(6.6)} cy={y(92)} r="2.4" fill="var(--brand-accent)" />

          <text x={x(0.35)} y={y(14)} fontSize="7.5" fill="currentColor" opacity="0.75">
            {isAr ? 'منطقة الانثناء' : 'toe'}
          </text>
          <text x={x(3.2)} y={y(46)} fontSize="7.5" fill="currentColor" opacity="0.75">
            {isAr ? 'خطي: الصلابة' : 'linear: stiffness'}
          </text>
          <text x={x(6.8)} y={y(92) - 7} fontSize="7.5" fill="var(--brand-accent)">
            {isAr ? 'الاستسلام' : 'yield'}
          </text>
          <text x={x(8.6)} y={y(58)} textAnchor="middle" fontSize="7.5" fill="currentColor" opacity="0.75">
            {isAr ? 'الفشل' : 'failure'}
          </text>
          <text x={x0 + 6} y={y0 + 30} fontSize="8" fill="var(--brand-accent)">
            {isAr ? 'متقطع: بعد التحميل التدريجي' : 'dashed: after progressive loading'}
          </text>
        </svg>
      </div>
      <figcaption className="mx-auto mt-4 max-w-2xl text-center text-xs leading-6 text-ink-soft">
        {isAr
          ? 'الرسم توضيحي للشكل العام للمنحنى فقط، وليس بيانات مقاسة. التحميل التدريجي يرفع المنحنى ولا يغيّر تسلسل مراحله.'
          : 'The drawing shows the general shape of the curve only, not measured data. Progressive loading raises the curve; it does not change the order of its phases.'}
      </figcaption>
    </figure>
  );
}

/* ================================================================ balance ==== */

/** The centre of mass steering over the base of support, on the foot skeleton. */
export function BalanceDiagram({isAr}: DiagramProps) {
  const [sway, setSway] = useState(6);
  const heel = 40;
  const k = 0.225;
  const length = 1000 * k;
  const floor = 202;
  const ball = heel + length * 0.72;
  const mid = heel + length * 0.46;
  const com = {x: mid + sway, y: 108};
  const cop = {x: mid + sway * 0.55, y: floor - 4};
  const loop = Array.from({length: 13}, (_, i) => {
    const t = (i / 12) * Math.PI * 2;
    return {x: mid + Math.cos(t) * sway * 1.7, y: 102 + Math.sin(t * 2) * sway};
  });
  const loopPath = loop.map((p, i) => `${i === 0 ? 'M' : 'L'}${fmt(p)}`).join(' ');
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 250" role="img" aria-label={isAr ? 'مركز الكتلة فوق قاعدة الارتكاز' : 'Centre of mass over the base of support'} className="mx-auto w-full max-w-md">
          <Defs id="bal" />
          <line x1={24} y1={floor} x2={282} y2={floor} stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          <Foot x={heel} y={floor} k={k} />

          <path d={`M${heel + 2} ${floor + 6} L${ball} ${floor + 6}`} stroke="var(--brand-accent-fill)" strokeWidth="6" opacity="0.6" strokeLinecap="round" />
          <text x={heel + length * 0.3} y={floor + 38} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.72" {...LABEL}>
            {isAr ? 'قاعدة الارتكاز' : 'base of support'}
          </text>

          <path d={loopPath} fill="none" stroke="var(--brand-accent)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.65" />
          <line x1={com.x} y1={com.y} x2={cop.x} y2={cop.y} stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" opacity="0.45" />
          <circle cx={com.x} cy={com.y} r="5.5" fill="currentColor" opacity="0.85" />
          <circle cx={cop.x} cy={cop.y} r="3.4" fill="var(--brand-accent)" />
          <text x={com.x + 9} y={com.y - 4} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'مركز الكتلة' : 'centre of mass'}
          </text>
          <text x={cop.x + 9} y={floor + 22} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'مركز الضغط' : 'centre of pressure'}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'مقدار التمايل' : 'Sway'} min={1} max={26} value={sway} onChange={setSway} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'مركز الضغط يتحرك قبل مركز الكتلة ويقوده. حجم الحلقة توضيحي، وليس قياسًا لتمايل شخص.'
          : 'The centre of pressure moves ahead of the centre of mass and steers it. The loop is illustrative, not a measurement of anyone\u2019s sway.'}
      </figcaption>
    </figure>
  );
}

/* =================================================================== hand ==== */

/** The two arches of the hand, with a flexor tendon held by its pulleys. */
export function HandArchesDiagram({isAr}: DiagramProps) {
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 216" role="img" aria-label={isAr ? 'أقواس اليد وبكرات الأوتار' : 'The arches of the hand and the flexor pulleys'} className="mx-auto w-full max-w-md">
          <Defs id="hand" />
          <path
            d="M96 78 C86 96 84 124 90 148 C94 164 106 176 124 180 C146 185 172 178 188 162 C202 148 208 126 204 106 C200 88 188 76 172 72 C150 66 116 66 96 78 Z"
            fill="var(--bone-fill-muted)" stroke="var(--bone-edge)" strokeWidth="1.4" strokeLinejoin="round"
          />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${122 + i * 20} 74 C${120 + i * 20} 52 ${122 + i * 20} 34 ${128 + i * 20} 22`}
              fill="none" stroke="var(--bone-edge)" strokeWidth="4.6" strokeLinecap="round" opacity="0.5"
            />
          ))}
          <path d="M100 106 C118 116 156 118 186 106" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.9" />
          <path d="M126 168 C150 176 176 168 192 148" fill="none" stroke="var(--brand-accent-fill)" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.9" />
          <path d="M140 176 C146 140 148 108 142 84" fill="none" stroke="var(--muscle-edge)" strokeWidth="3.4" opacity="0.75" />
          {[112, 136, 158].map((y, i) => (
            <rect key={i} x={139} y={y} width="9" height="5" rx="2" fill="var(--tendon-fill)" stroke="var(--bone-edge)" strokeWidth="0.8" />
          ))}
          <text x={150} y={58} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'القوس العرضي' : 'transverse arch'}
          </text>
          <text x={196} y={150} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'القوس الطولي' : 'longitudinal arch'}
          </text>
          <text x={154} y={130} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'البكرات' : 'pulleys'}
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'الرسم يوضح الفكرة: القوسان يحفظان شكل اليد، والبكرات تُبقي الوتر قريبًا من العظم. الشكل تخطيطي لا تشريحي.'
          : 'The drawing shows the idea: two arches hold the shape of the hand, and the pulleys keep the tendon close to the bone. The shape is schematic, not anatomical.'}
      </figcaption>
    </figure>
  );
}

/* ==================================================================== hip ==== */

/** Single-leg stance: the abductor force against body weight, and the pelvis when it fails. */
export function HipAbductorDiagram({isAr}: DiagramProps) {
  const [force, setForce] = useState(2);
  const drop = Math.max(0, 3 - force) * 6;
  const stance = {x: 186, y: 132};
  const swing = {x: 114, y: 132 + drop};
  const crest = {x: 186, y: 74};
  const troch = {x: 200, y: 146};
  const com = {x: 186, y: 44};
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 250" role="img" aria-label={isAr ? 'قوة المُبعِدات مقابل وزن الجسم' : 'Abductor force against body weight'} className="mx-auto w-full max-w-md">
          <Defs id="hip" />
          {/* pelvis: two wings and a bar between the hips */}
          <path d={`M${swing.x - 6} ${swing.y - 26} C${swing.x + 8} ${swing.y - 44} ${swing.x + 30} ${swing.y - 42} ${swing.x + 36} ${swing.y - 22} L${crest.x + 16} ${crest.y + 8} C${crest.x + 10} ${crest.y - 10} ${crest.x - 12} ${crest.y - 12} ${crest.x - 18} ${crest.y + 6} Z`} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={`M${swing.x + 12} ${swing.y} L${stance.x - 12} ${stance.y}`} stroke="var(--bone-edge)" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
          <circle cx={stance.x} cy={stance.y} r="8" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.3" />
          <circle cx={swing.x} cy={swing.y} r="8" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.3" opacity="0.7" />
          <path d={`M${stance.x} ${stance.y + 6} C${stance.x + 3} ${stance.y + 40} ${stance.x + 5} ${stance.y + 70} ${stance.x + 7} ${stance.y + 92}`} fill="none" stroke="var(--bone-edge)" strokeWidth="7" strokeLinecap="round" opacity="0.5" />

          {/* reference line for level */}
          <line x1={swing.x - 10} y1={stance.y} x2={stance.x + 10} y2={stance.y} stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />

          <line x1={com.x} y1={com.y} x2={com.x} y2={com.y + 40} stroke="currentColor" strokeWidth="1.8" markerEnd="url(#hip-arrow)" opacity="0.8" />
          <text x={com.x + 8} y={com.y + 16} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'وزن الجسم' : 'body weight'}
          </text>
          <line x1={troch.x + 26} y1={troch.y + 20} x2={stance.x + 4} y2={stance.y + 4} stroke="var(--brand-accent-fill)" strokeWidth="2.4" markerEnd="url(#hip-arrow-gold)" />
          <text x={troch.x + 34} y={troch.y - 14} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'المُبعِدات' : 'abductors'}
          </text>

          <line x1={stance.x} y1={stance.y + 34} x2={com.x} y2={stance.y + 34} stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.55" />
          <line x1={stance.x} y1={stance.y + 34} x2={troch.x} y2={stance.y + 34} stroke="var(--brand-accent)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" />
          <text x={stance.x - 4} y={stance.y + 46} textAnchor="end" fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'ذراع الوزن' : 'weight arm'}
          </text>
          <text x={stance.x + 26} y={stance.y + 70} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'ذراع المُبعِدات' : 'abductor arm'}
          </text>

          <text x={20} y={32} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? `قوة المُبعِدات ×${force}` : `abductor force x${force}`}
          </text>
          <text x={20} y={52} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {drop > 3 ? (isAr ? 'الحوض: هبوط' : 'pelvis: dropping') : isAr ? 'الحوض: مستوٍ' : 'pelvis: level'}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'قوة المُبعِدات' : 'Abductor force'} min={1} max={3} value={force} onChange={setForce} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'ذراع الوزن أطول من ذراع المُبعِدات، فتحتاج المُبعِدات قوة أكبر من وزن الجسم فوق الورك لتُبقي الحوض أفقيًا. الأرقام على الرسم نسبية.'
          : 'The weight arm is longer than the abductor arm, so the abductors must produce more than the body weight above the hip to keep the pelvis level. The figures on the drawing are relative, not measured.'}
      </figcaption>
    </figure>
  );
}

/* =================================================================== foot ==== */

/** The three rockers, drawn on the foot skeleton as it rolls over each point. */
export function FootRockerDiagram({isAr}: DiagramProps) {
  const [phase, setPhase] = useState(0);
  const labels = isAr
    ? ['محور الكعب', 'محور الكاحل', 'محور مشط القدم']
    : ['heel rocker', 'ankle rocker', 'forefoot rocker'];
  const notes = isAr
    ? ['الكعب يلمس أولًا، والقدم تدور حوله حتى تنزل المشطية الأولى.',
       'القدم تدور حول الكاحل والجسم يمر فوقها.',
       'المشطية الأولى محور ثابت، والكعب يرتفع حتى الدفع.']
    : ['The heel lands first and the foot rolls over it until the forefoot comes down.',
       'The foot rolls over the ankle while the body passes over it.',
       'The first metatarsal head stays fixed while the heel lifts into push-off.'];
  const heel = 34;
  const k = 0.235;
  const length = 1000 * k;
  const floor = 208;
  const ankle = heel + length * 0.3;
  const ball = heel + length * 0.72;
  const toe = heel + length;
  const pivot = [{x: heel, y: floor}, {x: ankle, y: floor}, {x: ball, y: floor}][phase];
  const turn = [{x: heel, y: floor}, {x: ankle, y: floor}, {x: toe, y: floor - 9}][phase];
  const tilt = [-13, 0, 12][phase];
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 250" role="img" aria-label={isAr ? 'محاور دوران القدم الثلاثة' : 'The three rockers of the foot'} className="mx-auto w-full max-w-md">
          <Defs id="foot" />
          <line x1={20} y1={floor} x2={284} y2={floor} stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          <Foot x={heel} y={floor} k={k} rotate={tilt} pivot={turn} />
          <circle cx={pivot.x} cy={pivot.y} r="4.2" fill="var(--brand-accent)" />
          <line x1={pivot.x} y1={pivot.y} x2={pivot.x} y2={pivot.y - 30} stroke="var(--brand-accent)" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
          <text x={150} y={26} textAnchor="middle" fontSize="11" fill="currentColor" {...LABEL}>
            {labels[phase]}
          </text>
          <text x={150} y={228} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7" {...LABEL}>
            {isAr ? `${phase + 1} من 3` : `${phase + 1} of 3`}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'مرحلة الارتكاز' : 'Stance phase'} min={0} max={2} value={phase} onChange={setPhase} />
        <p className="mx-auto mt-3 max-w-sm text-center text-xs text-ink-soft">{notes[phase]}</p>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'في كل مرحلة تدور القدم حول نقطة مختلفة. فقدان أي محور ينقل العمل إلى المحورين الآخرين.'
          : 'In each phase the foot rolls over a different point. Losing one rocker moves the work to the other two.'}
      </figcaption>
    </figure>
  );
}

/* ================================================================== spine ==== */

/** Sagittal spine: three curves, and the moment arm of the head. */
export function SpineCurveDiagram({isAr}: DiagramProps) {
  const [offset, setOffset] = useState(10);
  const base = {x: 150, y: 200};
  const head = {x: base.x + offset, y: 46};
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 236" role="img" aria-label={isAr ? 'انحناءات العمود الفقري وذراع حمل الرأس' : 'The curves of the spine and the moment arm of the head'} className="mx-auto w-full max-w-md">
          <Defs id="spine" />
          <path d={`M${base.x} ${base.y} C${base.x + 26} 172 ${base.x + 30} 140 ${base.x + 12} 116 C${base.x - 10} 92 ${base.x - 12} 70 ${head.x} ${head.y + 12}`} fill="none" stroke="var(--bone-edge)" strokeWidth="9" strokeLinecap="round" opacity="0.55" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const t = i / 7;
            const y = base.y - t * (base.y - head.y - 12);
            const x = base.x + Math.sin(t * Math.PI * 2.2) * 12 + offset * t * t;
            return <line key={i} x1={x - 9} y1={y} x2={x + 9} y2={y} stroke="var(--bone-edge)" strokeWidth="2.2" opacity="0.6" />;
          })}
          <circle cx={head.x} cy={head.y} r="14" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1.4" />
          <circle cx={head.x} cy={head.y} r="2.4" fill="currentColor" opacity="0.8" />
          <line x1={head.x} y1={head.y} x2={head.x} y2={head.y + 62} stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.65" markerEnd="url(#spine-arrow)" />
          <line x1={head.x} y1={head.y + 12} x2={base.x} y2={head.y + 12} stroke="var(--brand-accent)" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
          <line x1={base.x} y1={head.y + 12} x2={base.x} y2={base.y} stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.4" />
          <text x={base.x + offset + 6} y={head.y + 66} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'وزن الرأس' : 'head weight'}
          </text>
          <text x={(head.x + base.x) / 2} y={head.y + 6} textAnchor="middle" fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? `ذراع ${offset}` : `arm ${offset}`}
          </text>
          <text x={base.x + 18} y={base.y - 6} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'قَعَس عنقي' : 'cervical lordosis'}
          </text>
          <text x={base.x + 6} y={116} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'حُداب صدري' : 'thoracic kyphosis'}
          </text>
          <text x={base.x + 10} y={176} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'قَعَس قطني' : 'lumbar lordosis'}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'انزياح الرأس للأمام' : 'Head offset forward'} min={0} max={30} value={offset} onChange={setOffset} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'كلما تقدم مركز كتلة الرأس زاد ذراع قوة الجاذبية، وزاد عزم البسط الذي يجب أن تحمله عضلات الرقبة. الأرقام نسبية في وحدات الرسم.'
          : 'The further forward the head\u2019s centre of mass, the longer the moment arm of gravity and the larger the extensor moment the neck muscles must hold. The numbers are relative drawing units.'}
      </figcaption>
    </figure>
  );
}

/* ================================================================= lumbar ==== */

/** Trunk flexion with a load: distance sets the moment before weight does. */
export function LumbarMomentDiagram({isAr}: DiagramProps) {
  const [distance, setDistance] = useState(30);
  const joint = {x: 96, y: 150};
  const shoulder = {x: joint.x + 96, y: joint.y - 74};
  const load = {x: shoulder.x + distance, y: shoulder.y + 54};
  const moment = ((distance + 40) / 20).toFixed(1);
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 236" role="img" aria-label={isAr ? 'عزم البسط ومسافة الحمل' : 'Extensor moment and the distance of the load'} className="mx-auto w-full max-w-md">
          <Defs id="lumbar" />
          <line x1={40} y1={196} x2={262} y2={196} stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
          <circle cx={joint.x} cy={joint.y} r="5" fill="currentColor" />
          <line x1={joint.x} y1={joint.y} x2={shoulder.x} y2={shoulder.y} stroke="var(--bone-edge)" strokeWidth="9" strokeLinecap="round" opacity="0.5" />
          <line x1={joint.x} y1={joint.y} x2={joint.x} y2={196} stroke="var(--bone-edge)" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
          <circle cx={load.x} cy={load.y} r="9" fill="var(--brand-accent-fill)" stroke="var(--brand-accent)" strokeWidth="1.2" />
          <line x1={load.x} y1={load.y + 8} x2={load.x} y2={load.y + 44} stroke="currentColor" strokeWidth="1.6" markerEnd="url(#lumbar-arrow)" opacity="0.75" />
          <line x1={joint.x} y1={joint.y} x2={load.x} y2={joint.y} stroke="var(--brand-accent)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.75" />
          <line x1={load.x} y1={joint.y} x2={load.x} y2={load.y} stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.4" />
          <text x={load.x + 10} y={load.y + 34} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'وزن الجسم' : 'load'}
          </text>
          <text x={(joint.x + load.x) / 2} y={joint.y - 8} textAnchor="middle" fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? `ذراع ${distance}` : `arm ${distance}`}
          </text>
          <text x={joint.x - 8} y={joint.y + 18} textAnchor="end" fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'المفصل' : 'joint'}
          </text>
          <text x={44} y={40} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? `العزم النسبي ${moment}` : `relative moment ${moment}`}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'المسافة إلى الحمل' : 'Distance to the load'} min={0} max={60} value={distance} onChange={setDistance} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'العزم = القوة × المسافة. مضاعفة المسافة تضاعف العزم عند الوزن نفسه، ولهذا تُقاس المسافة قبل الوزن. القيم نسبية.'
          : 'Moment equals force times distance. Doubling the distance doubles the moment at the same weight, which is why distance is read before weight. The values are relative.'}
      </figcaption>
    </figure>
  );
}

/* ===================================================================== sij ==== */

/** The pelvic ring: load in through the sacrum, out through both hips. */
export function SijForceDiagram({isAr}: DiagramProps) {
  return (
    <figure className="my-10">
      <div className="mx-auto max-w-2xl">
        <svg viewBox="0 0 300 260" role="img" aria-label={isAr ? 'حلقة الحوض وانتقال الحمل' : 'The pelvic ring and load transfer'} className="mx-auto w-full">
          <AnatomyDefs id="sij" />
          <g transform="translate(0 22)">
            <PelvisRing />
          </g>
          <line x1={150} y1={34} x2={150} y2={86} stroke="currentColor" strokeWidth="1.9" markerEnd="url(#sij-arrow)" opacity="0.8" />
          <text x={150} y={28} textAnchor="middle" fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'من العمود الفقري' : 'from the spine'}
          </text>
          <line x1={116} y1={196} x2={86} y2={232} stroke="var(--brand-accent-fill)" strokeWidth="1.9" markerEnd="url(#sij-arrow-gold)" />
          <line x1={184} y1={196} x2={214} y2={232} stroke="var(--brand-accent-fill)" strokeWidth="1.9" markerEnd="url(#sij-arrow-gold)" />
          <text x={64} y={248} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'إلى الورك' : 'to the hip'}
          </text>
          <text x={200} y={248} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'إلى الورك' : 'to the hip'}
          </text>
          <text x={216} y={132} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'الإغلاق بالقوة' : 'force closure'}
          </text>
          <text x={26} y={92} fontSize="9" fill="currentColor" opacity="0.7" {...LABEL}>
            {isAr ? 'الإغلاق الشكلي' : 'form closure'}
          </text>
        </svg>
      </div>
      <figcaption className="mx-auto mt-4 max-w-2xl text-center text-xs leading-6 text-ink-soft">
        {isAr
          ? 'الحمل النازل ينقسم عند العجز ويخرج عبر الوركين. الحركة هنا صغيرة جدًا، والثبات يأتي من الشكل والضغط لا من مدى واسع.'
          : 'Load coming down splits at the sacrum and leaves through both hips. Movement here is very small; stability comes from shape and compression, not from range.'}
      </figcaption>
    </figure>
  );
}
