import {useState} from 'react';
import {FEMUR} from './anatomy';
import {AnatomyDefs, PelvisRing} from './AnatomyArt';
import {FEMUR_FRONT, FOOT_LATERAL, HAND_DORSAL, HIP_BONE, PELVIS_FRONT, SKULL_LATERAL} from './boneArt';

type DiagramProps = {isAr: boolean};
type Pt = {x: number; y: number};
const fmt = (p: Pt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
const Defs = AnatomyDefs;

/** Catmull-Rom through the points, as cubic segments, for open curves. */
function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return '';
  let d = `M${fmt(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = {x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6};
    const c2 = {x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6};
    d += `C${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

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


/** A muscle with a belly that swells in the middle and thins to a tendon at each end. */
function Muscle({from, to, width, gold = false}: {from: [number, number]; to: [number, number]; width: number; gold?: boolean}) {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const half = width / 2;
  const hw = (t: number) => {
    if (t < 0.16) return 1.4 + (half - 1.4) * (t / 0.16);
    if (t > 0.84) return 1.4 + (half - 1.4) * ((1 - t) / 0.16);
    return half * (1 + 0.16 * Math.sin((Math.PI * (t - 0.16)) / 0.68));
  };
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const cx = x0 + dx * t;
    const cy = y0 + dy * t;
    const w = hw(t);
    left.push({x: cx + nx * w, y: cy + ny * w});
    right.push({x: cx - nx * w, y: cy - ny * w});
  }
  const d = smoothPath([...left, ...right.reverse()]) + 'Z';
  return (
    <path
      d={d}
      fill={gold ? 'var(--brand-accent-fill)' : 'var(--muscle-fill)'}
      stroke={gold ? 'var(--brand-accent)' : 'var(--muscle-edge)'}
      strokeWidth="0.9"
      opacity="0.95"
    />
  );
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


/** A tapered long bone from `a` to `b`: a shaft that flares at both ends. */
function Bone({d, gold = false}: {d: string; gold?: boolean}) {
  return (
    <g>
      <path d={d} fill={gold ? 'var(--brand-accent-fill)' : 'var(--bone-fill)'} stroke={gold ? 'var(--brand-accent)' : 'var(--bone-edge)'} strokeWidth="1" strokeLinejoin="round" />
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

/** The arches of the hand on the hand skeleton: a flexor tendon held by its pulleys. */
/** Hand skeleton, dorsal view, after Gray 220, with the palmar arches and the flexor
 *  pulleys projected onto it from the palmar side. Units: 1000 = wrist to middle
 *  fingertip, origin at the wrist centre, +y distal and +x toward the ulnar side. */
const HAND_K = 0.2;
const HAND_OX = 92;
const HAND_OY = 42;

export function HandArchesDiagram({isAr}: DiagramProps) {
  const p = (x: number, y: number): Pt => ({x: HAND_OX + x * HAND_K, y: HAND_OY + y * HAND_K});
  const archSuper = smoothPath([p(204, 300), p(170, 344), p(106, 362), p(36, 356), p(-30, 338), p(-88, 314)]);
  const archDeep = smoothPath([p(-166, 212), p(-116, 246), p(-46, 264), p(24, 266), p(94, 256), p(148, 238)]);
  const fingerX = (y: number) => 19 + (y - 415) * 0.045;
  const pulleys = [
    {y: 428, w: 44},
    {y: 522, w: 40},
    {y: 700, w: 40},
    {y: 796, w: 36},
    {y: 876, w: 32},
  ];
  const notes: {y: number; at: Pt; text: string}[] = [
    {y: 42, at: p(-46, 262), text: isAr ? 'القوس الراحية العميقة' : 'deep palmar arch'},
    {y: 68, at: p(96, 356), text: isAr ? 'القوس الراحية السطحية' : 'superficial palmar arch'},
    {y: 104, at: p(-20, 80), text: isAr ? 'عظام الرسغ' : 'carpals'},
    {y: 146, at: p(64, 296), text: isAr ? 'عظام المشط' : 'metacarpals'},
    {y: 192, at: p(300, 700), text: isAr ? 'السلاميات' : 'phalanges'},
    {y: 228, at: p(fingerX(560), 560), text: isAr ? 'بكرات الأوتار A1–A5' : 'flexor pulleys A1–A5'},
  ];
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 320 258" role="img" aria-label={isAr ? 'أقواس اليد وبكرات الأوتار على عظام اليد' : 'The arches of the hand and the flexor pulleys on the bones of the hand'} className="mx-auto w-full max-w-md">
          <Defs id="hand" />
          <g transform={`translate(${HAND_OX} ${HAND_OY}) scale(${HAND_K})`}>
            {HAND_DORSAL.filter((b) => b.name !== 'radius' && b.name !== 'ulna').map((b) => (
              <path key={b.name} d={b.d} fill={CARPALS.has(b.name) ? 'var(--bone-fill-muted)' : 'var(--bone-fill)'} stroke="var(--bone-edge)" strokeWidth={CARPALS.has(b.name) ? 9 : 7} strokeLinejoin="round" />
            ))}
          </g>

          <path d={archSuper} fill="none" stroke="var(--muscle-edge)" strokeWidth="2.8" strokeLinecap="round" />
          <path d={archDeep} fill="none" stroke="var(--muscle-edge)" strokeWidth="2.4" strokeLinecap="round" opacity="0.5" strokeDasharray="5 3.5" />

          {pulleys.map((b, i) => {
            const c = p(fingerX(b.y), b.y);
            return (
              <line
                key={i}
                x1={c.x - (b.w * HAND_K) / 2}
                y1={c.y}
                x2={c.x + (b.w * HAND_K) / 2}
                y2={c.y}
                stroke="var(--brand-accent)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}

          {notes.map((n, i) => (
            <g key={i}>
              <line x1={196} y1={n.y - 3} x2={n.at.x} y2={n.at.y} stroke="currentColor" strokeWidth="0.7" opacity="0.45" />
              <circle cx={n.at.x} cy={n.at.y} r="1.6" fill="currentColor" opacity="0.6" />
              <text x={202} y={n.y} fontSize="8.5" fill="currentColor" textAnchor="start" {...LABEL}>
                {n.text}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'قوسا الرسغ والمشط يُبقيان راحة اليد منحنية حتى تلتف الأصابع حول الشيء، وبكرات الأوتار تثبت الأوتار قريبة من العظام حتى تسحب على طول الإصبع بدل أن تنحرف عنها. الشرايين والبكرات مرسومة إسقاطًا على العظام من الناحية الراحية، والشكل توضيحي وليس قياسًا.'
          : 'The carpal and metacarpal arches keep the palm curved so the fingers can wrap around an object, and the flexor pulleys hold the tendons against the bones so they pull along the finger instead of bowing away from it. The arteries and pulleys are drawn projected onto the bones from the palmar side; the figure is illustrative, not a measurement.'}
      </figcaption>
    </figure>
  );
}

/* ==================================================================== hip ==== */

/** Single-leg stance on a traced pelvis and femur: the abductors against body weight,
 *  and the pelvis when they fail. Pelvis units: 1000 across the iliac wings, origin at
 *  the top of the sacrum. Femur units: 1000 from head to condyles, origin at the head. */
const PEL_K = 0.1;
const PEL_X = 150;
const PEL_Y = 10;
const FEM_K = 0.171;
const ACET = {left: {x: -205, y: 468}, right: {x: 205, y: 468}};
const HEAD_OFF = {x: -85, y: -10};
const TROCH = {x: 130, y: -25};

export function HipAbductorDiagram({isAr}: DiagramProps) {
  const [force, setForce] = useState(2);
  const tilt = Math.max(0, 3 - force) * 4.5;
  const pelvisPt = (p: Pt): Pt => ({x: PEL_X + p.x * PEL_K, y: PEL_Y + p.y * PEL_K});
  const acet = {left: pelvisPt(ACET.left), right: pelvisPt(ACET.right)};
  const stanceHip = acet.right;
  const swingHip = acet.left;
  const troch = {x: stanceHip.x + TROCH.x * FEM_K, y: stanceHip.y + TROCH.y * FEM_K};
  const weight = 140;

  const femur = (hip: Pt, mirror: boolean) => (
    <g transform={`rotate(${mirror ? 7 : -7} ${hip.x} ${hip.y}) translate(${hip.x} ${hip.y}) scale(${mirror ? -FEM_K : FEM_K} ${FEM_K}) translate(${-HEAD_OFF.x} ${-HEAD_OFF.y})`}>
      <path d={FEMUR_FRONT} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth={4.6} strokeLinejoin="round" />
    </g>
  );

  const rot = (p: Pt): Pt => {
    const a = (-tilt * Math.PI) / 180;
    const dx = p.x - stanceHip.x;
    const dy = p.y - stanceHip.y;
    return {x: stanceHip.x + dx * Math.cos(a) - dy * Math.sin(a), y: stanceHip.y + dx * Math.sin(a) + dy * Math.cos(a)};
  };
  // Gluteus medius: fibres leave the outer surface of the ilium below the crest and
  // converge on one tendon at the greater trochanter, so the fan narrows toward the femur.
  const origins: Pt[] = [
    {x: 205, y: 86}, {x: 255, y: 62}, {x: 315, y: 48}, {x: 380, y: 58}, {x: 432, y: 94}, {x: 462, y: 150},
  ].map((p) => rot(pelvisPt(p)));
  const tendon: Pt = {x: troch.x + 4, y: troch.y - 2};
  const fan = `M${origins[0].x} ${origins[0].y} ` +
    origins.slice(1).map((p) => `L${p.x} ${p.y}`).join(' ') +
    ` L${tendon.x + 1.6} ${tendon.y - 1} L${tendon.x - 1.6} ${tendon.y - 1} Z`;
  const fibreColor = force < 2 ? 'var(--brand-accent)' : 'var(--muscle-edge)';

  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 258" role="img" aria-label={isAr ? 'قوة المُبعِدات مقابل وزن الجسم' : 'Abductor force against body weight'} className="mx-auto w-full max-w-md">
          <Defs id="hip" />

          <g transform={`rotate(${-tilt} ${stanceHip.x} ${stanceHip.y})`}>
            <g transform={`translate(${PEL_X} ${PEL_Y}) scale(${PEL_K})`}>
              <path d={PELVIS_FRONT} fillRule="evenodd" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth={4.6} strokeLinejoin="round" />
            </g>
            {femur(swingHip, true)}
          </g>
          {femur(stanceHip, false)}

          <path d={fan} fill={force < 2 ? 'var(--brand-accent-fill)' : 'var(--muscle-fill)'} stroke={fibreColor} strokeWidth="0.8" strokeLinejoin="round" opacity="0.9" />
          {origins.slice(1, -1).map((p, i) => (
            <line key={i} x1={p.x} y1={p.y} x2={tendon.x} y2={tendon.y} stroke={fibreColor} strokeWidth="0.5" opacity="0.55" />
          ))}
          <path d={`M${tendon.x} ${tendon.y} L${troch.x - 1} ${troch.y + 5}`} stroke={fibreColor} strokeWidth="2.2" strokeLinecap="round" />
          <text x={origins[0].x - 10} y={10} textAnchor="end" fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'المُبعِدات' : 'abductors'}
          </text>

          <line x1={weight} y1={22} x2={weight} y2={214} stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.6" markerEnd="url(#hip-arrow)" />
          <text x={weight - 5} y={46} textAnchor="end" fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'وزن الجسم' : 'body weight'}
          </text>

          <line x1={stanceHip.x} y1={stanceHip.y} x2={stanceHip.x} y2={112} stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.45" />
          <line x1={troch.x} y1={troch.y} x2={troch.x} y2={112} stroke="var(--brand-accent)" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.5" />
          <line x1={stanceHip.x} y1={96} x2={weight} y2={96} stroke="currentColor" strokeWidth="1.4" opacity="0.75" />
          <line x1={stanceHip.x} y1={104} x2={troch.x} y2={104} stroke="var(--brand-accent)" strokeWidth="1.4" opacity="0.85" />
          <text x={weight - 4} y={92} textAnchor="end" fontSize="8.5" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'ذراع الوزن' : 'weight arm'}
          </text>
          <text x={troch.x + 6} y={92} fontSize="8.5" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? 'ذراع المُبعِدات' : 'abductor arm'}
          </text>

          <text x={16} y={30} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? `قوة المُبعِدات ×${force}` : `abductor force x${force}`}
          </text>
          <text x={16} y={48} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {tilt > 1 ? (isAr ? 'الحوض: هبوط' : 'pelvis: dropping') : isAr ? 'الحوض: مستوٍ' : 'pelvis: level'}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'قوة المُبعِدات' : 'Abductor force'} min={1} max={3} value={force} onChange={setForce} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'ذراع الوزن أطول من ذراع المُبعِدات، فتحتاج المُبعِدات قوة أكبر من وزن الجسم فوق الورك لتُبقي الحوض أفقيًا. لو ضعفت، هبط جانب الحوض في الجهة الأخرى. الأرقام على الرسم نسبية.'
          : 'The weight arm is longer than the abductor arm, so the abductors must produce more than the body weight above the hip to keep the pelvis level. If they fail, the pelvis drops on the other side. The figures on the drawing are relative, not measured.'}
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

type Vertebra = {x: number; y: number; angle: number; h: number; region: 'c' | 't' | 'l'};

const SPINE_BASE = {x: 150, y: 198};
const SPINE_SEGS: Array<['c' | 't' | 'l', number, number]> = [
  ['l', 5, 9.2],
  ['t', 12, 6.6],
  ['c', 7, 5.4],
];
const CERV = 7 * 5.4;
const SPINE_TOTAL = SPINE_SEGS.reduce((a, [, n, h]) => a + n * h, 0);
const bell = (v: number, c: number, w: number) => Math.exp(-(((v - c) / w) ** 2));
/** Anterior-positive offset of the sagittal curve, `s` units up from the sacrum. */
const spineX = (s: number) => 14 * bell(s, 22, 24) - 12 * bell(s, 86, 30) + 8 * bell(s, SPINE_TOTAL - 14, 13);

/** The column from sacrum to atlas. `shear` carries the head and neck forward. */
function spineVertices(scale = 0.95, shear = 0): Vertebra[] {
  const out: Vertebra[] = [];
  let s = 0;
  for (const [region, n, h] of SPINE_SEGS) {
    for (let i = 0; i < n; i++) {
      const sc = s + h / 2;
      const t = region === 'c' ? Math.max(0, (sc - (SPINE_TOTAL - CERV)) / CERV) ** 2 : 0;
      out.push({
        region,
        h: h * scale,
        x: SPINE_BASE.x + (spineX(sc) + shear * t) * scale,
        y: SPINE_BASE.y - sc * scale,
        angle: Math.atan((spineX(sc + 3) - spineX(sc - 3)) / 6) * (180 / Math.PI),
      });
      s += h;
    }
  }
  return out;
}

const SPINE = spineVertices();

/** One vertebra in lateral view: body in front, pedicle and spinous process behind. */
function VertebraShape({v, fill = 'var(--bone-fill)', opacity = 1}: {v: Vertebra; fill?: string; opacity?: number}) {
  const h = v.h;
  const spin = v.region === 'c' ? 0.58 : v.region === 't' ? 0.92 : 0.8;
  const drop = v.region === 't' ? 0.5 : 0.3;
  return (
    <g transform={`translate(${v.x} ${v.y}) rotate(${v.angle})`} opacity={opacity}>
      <path
        d={`M${-h * 0.14} ${-h * 0.18} L${-h * spin} ${h * drop} L${-h * spin * 0.82} ${h * (drop + 0.22)} L${-h * 0.1} ${h * 0.16} Z`}
        fill={fill}
        stroke="var(--bone-edge)"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
      <rect x={-h * 0.2} y={-h * 0.46} width={h * 1.24} height={h * 0.92} rx={h * 0.26} fill={fill} stroke="var(--bone-edge)" strokeWidth="0.85" />
      <path d={`M${h * 0.3} ${-h * 0.34} L${h * 0.86} ${-h * 0.3}`} stroke="var(--bone-edge)" strokeWidth="0.5" opacity="0.4" />
      <path d={`M${h * 0.24} ${h * 0.2} L${h * 0.84} ${h * 0.16}`} stroke="var(--bone-edge)" strokeWidth="0.5" opacity="0.35" />
    </g>
  );
}

/** A lateral skull, face to the right. */
const CARPALS = new Set(['scaphoid', 'lunate', 'triquetrum', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate']);

const SKULL_K = 0.0365;

function Skull({x, y}: Pt) {
  return (
    <g transform={`translate(${x - 500 * SKULL_K + 2} ${y - 19}) scale(${SKULL_K})`}>
      {/* lateral skull traced from Gray's plate 188; orbit and ear canal marked */}
      <path d={SKULL_LATERAL} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth={1.1 / SKULL_K} strokeLinejoin="round" />
      <ellipse cx={298} cy={391} rx={62} ry={56} fill="none" stroke="var(--bone-edge)" strokeWidth={0.9 / SKULL_K} />
      <circle cx={182} cy={413} r={10} fill="var(--bone-edge)" opacity="0.55" />
    </g>
  );
}

/** Sagittal spine: three curves, and the moment arm of the head. */
export function SpineCurveDiagram({isAr}: DiagramProps) {
  const [offset, setOffset] = useState(4);
  const verts = spineVertices(0.95, offset);
  const atlas = verts[verts.length - 1];
  const c7 = verts[verts.length - 8];
  const skull = {x: atlas.x + 3, y: atlas.y - atlas.h - 10};
  const base = {x: SPINE_BASE.x, y: SPINE_BASE.y};
  const arm = Math.round((skull.x - base.x) * 10) / 10;
  const armY = c7.y - 3;
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 236" role="img" aria-label={isAr ? 'انحناءات العمود الفقري وذراع حمل الرأس' : 'The curves of the spine and the moment arm of the head'} className="mx-auto w-full max-w-md">
          <Defs id="spine" />
          <line x1={base.x} y1={30} x2={base.x} y2={220} stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.32" />
          <path d={`M${base.x - 11} ${base.y - 7} L${base.x + 6} ${base.y - 7} C${base.x + 4} ${base.y + 1} ${base.x + 2} ${base.y + 9} ${base.x} ${base.y + 15} C${base.x - 3} ${base.y + 9} ${base.x - 8} ${base.y + 1} ${base.x - 11} ${base.y - 7} Z`} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1" strokeLinejoin="round" />
          {verts.map((v, i) => (
            <VertebraShape key={i} v={v} />
          ))}
          <Muscle from={[skull.x - 13, skull.y + 8]} to={[c7.x - 8, c7.y + 1]} width={9} gold={offset > 14} />
          <Skull x={skull.x} y={skull.y} />
          <line x1={skull.x} y1={skull.y + 16} x2={skull.x} y2={armY + 66} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.7" markerEnd="url(#spine-arrow)" />
          <line x1={base.x} y1={armY} x2={skull.x} y2={armY} stroke="var(--brand-accent)" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.9" />
          <text x={skull.x + 7} y={armY + 13} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? `ذراع ${arm}` : `arm ${arm}`}
          </text>
          <text x={skull.x + 10} y={armY + 68} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'وزن الرأس' : 'head weight'}
          </text>
          <text x={skull.x + 26} y={skull.y - 10} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'باسطات الرقبة' : 'neck extensors'}
          </text>
          <line x1={170} y1={84} x2={atlas.x + 4} y2={76} stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
          <text x={174} y={86} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'قَعَس عنقي' : 'cervical lordosis'}
          </text>
          <line x1={106} y1={116} x2={133} y2={120} stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
          <text x={18} y={116} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
            {isAr ? 'حُداب صدري' : 'thoracic kyphosis'}
          </text>
          <line x1={176} y1={186} x2={159} y2={184} stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
          <text x={180} y={189} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.75" {...LABEL}>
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

/** Trunk flexion with a load, hinged at L5-S1: distance sets the moment first. */
export function LumbarMomentDiagram({isAr}: DiagramProps) {
  const [flex, setFlex] = useState(24);
  const [reach, setReach] = useState(8);
  const pivot = {x: 152, y: 176};
  const lum: Vertebra[] = [0, 1, 2, 3, 4].map((i) => ({
    region: 'l',
    h: 8.6,
    x: pivot.x + [1, 4, 6, 5, 2][i],
    y: pivot.y - 5 - i * 9.2,
    angle: [-7, -5, -1, 2, 5][i],
  }));
  const tho: Vertebra[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
    region: 't',
    h: 6.2,
    x: pivot.x + [1, -1, -3, -4, -5, -5, -4, -3][i],
    y: pivot.y - 50 - i * 6.6,
    angle: [-3, -5, -7, -8, -8, -7, -5, -3][i],
  }));
  const rad = (flex * Math.PI) / 180;
  const dir = {x: Math.sin(rad), y: -Math.cos(rad)};
  const perp = {x: Math.cos(rad), y: Math.sin(rad)};
  const shoulder = {x: pivot.x + dir.x * 100, y: pivot.y + dir.y * 100};
  const hands = {x: shoulder.x + perp.x * 32 + dir.x * 8, y: shoulder.y + perp.y * 32 + dir.y * 8};
  const load = {x: hands.x + reach * 0.6, y: hands.y + 12};
  const arm = Math.max(0, Math.round(load.x - pivot.x));
  const moment = (arm / 11).toFixed(1);
  return (
    <figure className="my-8">
      <div className="rounded-[1.8rem] border border-line bg-white/70 p-6">
        <svg viewBox="0 0 300 236" role="img" aria-label={isAr ? 'عزم البسط ومسافة الحمل' : 'Extensor moment and the distance of the load'} className="mx-auto w-full max-w-md">
          <Defs id="lumbar" />
          <line x1={26} y1={214} x2={276} y2={214} stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
          <path d={`M${pivot.x - 12} ${pivot.y - 5} L${pivot.x + 6} ${pivot.y - 5} C${pivot.x + 4} ${pivot.y + 2} ${pivot.x + 2} ${pivot.y + 9} ${pivot.x} ${pivot.y + 15} C${pivot.x - 3} ${pivot.y + 9} ${pivot.x - 8} ${pivot.y + 2} ${pivot.x - 12} ${pivot.y - 5} Z`} fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="1" strokeLinejoin="round" />
          <g transform={`rotate(${flex} ${pivot.x} ${pivot.y})`}>
            {[0, 1, 2, 3, 4].map((i) => {
              const y = pivot.y - 52 - i * 12;
              return <path key={i} d={`M${pivot.x - 4} ${y} Q${pivot.x + 16} ${y - 7} ${pivot.x + 20} ${y + 12}`} fill="none" stroke="var(--bone-edge)" strokeWidth="1.1" opacity="0.45" />;
            })}
            <rect x={pivot.x + 17} y={pivot.y - 100} width="4.6" height="52" rx="2.3" fill="var(--bone-fill)" stroke="var(--bone-edge)" strokeWidth="0.9" />
            {lum.map((v, i) => (
              <VertebraShape key={`l${i}`} v={v} />
            ))}
            {tho.map((v, i) => (
              <VertebraShape key={`t${i}`} v={v} />
            ))}
            <Muscle from={[pivot.x - 8, pivot.y + 1]} to={[pivot.x - 11, pivot.y - 52]} width={11} gold={flex > 34} />
            <circle cx={pivot.x + 14} cy={pivot.y - 98} r="3.4" fill="var(--bone-edge)" opacity="0.55" />
          </g>
          <path d={`M${shoulder.x} ${shoulder.y} Q${shoulder.x + perp.x * 16 + dir.x * 4} ${shoulder.y + perp.y * 16 + dir.y * 4} ${hands.x} ${hands.y}`} fill="none" stroke="var(--bone-edge)" strokeWidth="3.6" strokeLinecap="round" opacity="0.55" />
          <circle cx={load.x} cy={load.y} r="9" fill="var(--brand-accent-fill)" stroke="var(--brand-accent)" strokeWidth="1.2" />
          <line x1={load.x} y1={load.y + 8} x2={load.x} y2={load.y + 38} stroke="currentColor" strokeWidth="1.6" markerEnd="url(#lumbar-arrow)" opacity="0.75" />
          <line x1={pivot.x} y1={pivot.y - 4} x2={load.x} y2={pivot.y - 4} stroke="var(--brand-accent)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.85" />
          <line x1={load.x} y1={load.y} x2={load.x} y2={pivot.y - 4} stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.35" />
          <text x={load.x - 2} y={pivot.y - 9} textAnchor={isAr ? 'start' : 'end'} fontSize="9" fill="var(--brand-accent)" {...LABEL}>
            {isAr ? `ذراع ${arm}` : `arm ${arm}`}
          </text>
          <text x={load.x + 10} y={load.y + 30} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" {...LABEL}>
            {isAr ? 'الحمل' : 'load'}
          </text>
          <text x={pivot.x - 17} y={pivot.y - 34} textAnchor={isAr ? 'start' : 'end'} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? 'باسطات الظهر' : 'erector spinae'}
          </text>
          <text x={pivot.x - 17} y={pivot.y + 12} textAnchor={isAr ? 'start' : 'end'} fontSize="9" fill="currentColor" opacity="0.7" {...LABEL}>
            {isAr ? 'L5–S1' : 'L5–S1'}
          </text>
          <circle cx={pivot.x} cy={pivot.y} r="2.6" fill="currentColor" opacity="0.7" />
          <text x={26} y={38} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.8" {...LABEL}>
            {isAr ? `العزم النسبي ${moment}` : `relative moment ${moment}`}
          </text>
          <text x={26} y={52} textAnchor={isAr ? 'end' : 'start'} fontSize="9" fill="currentColor" opacity="0.7" {...LABEL}>
            {isAr ? `انثناء ${flex}°` : `flexion ${flex}°`}
          </text>
        </svg>
        <Slider isAr={isAr} label={isAr ? 'انثناء الجذع' : 'Trunk flexion'} min={0} max={60} value={flex} onChange={setFlex} />
        <Slider isAr={isAr} label={isAr ? 'بُعد الحمل عن الجسم' : 'Load further from the body'} min={0} max={40} value={reach} onChange={setReach} />
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-soft">
        {isAr
          ? 'العزم = القوة × المسافة، ويُقاس عند القرص بين الفقرة الخامسة والعجز. كلما زاد الانثناء أو بَعُد الحمل عن الجسم طال الذراع وضاعف العزم عند الوزن نفسه، ولهذا تُقاس المسافة قبل الوزن. القيم نسبية.'
          : 'Moment equals force times distance, measured at the L5-S1 disc. Flexing the trunk or holding the load further away lengthens the arm and multiplies the moment at the same weight, which is why distance is read before weight. The values are relative.'}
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
