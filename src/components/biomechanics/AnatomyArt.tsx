import React from 'react';

/**
 * Anatomical line art for the biomechanics course, drawn here rather than
 * traced: vertebrae, pelvis, hand and foot are built from landmarks so the
 * shapes stay consistent at any size. Nothing is copied from a textbook plate.
 */

export const BONE_FILL = 'var(--bone-fill)';
export const BONE_EDGE = 'var(--bone-edge)';

const P = (n: number) => Math.round(n * 10) / 10;

/** A tapered bone shaft with rounded ends: the workhorse for phalanges and metacarpals. */
export function capsule(x1: number, y1: number, x2: number, y2: number, w1: number, w2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const r1 = w1 / 2;
  const r2 = w2 / 2;
  const a = {x: x1 + nx * r1, y: y1 + ny * r1};
  const b = {x: x2 + nx * r2, y: y2 + ny * r2};
  const c = {x: x2 - nx * r2, y: y2 - ny * r2};
  const d = {x: x1 - nx * r1, y: y1 - ny * r1};
  return [
    `M${P(a.x)} ${P(a.y)}`,
    `L${P(b.x)} ${P(b.y)}`,
    `A${P(r2)} ${P(r2)} 0 0 1 ${P(c.x)} ${P(c.y)}`,
    `L${P(d.x)} ${P(d.y)}`,
    `A${P(r1)} ${P(r1)} 0 0 1 ${P(a.x)} ${P(a.y)}`,
    'Z',
  ].join(' ');
}

/** Catmull-Rom through a list of points, returned as a smooth polyline of samples. */
export function smooth(points: [number, number][], samples = 24): [number, number][] {
  const out: [number, number][] = [];
  const n = points.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(n - 1, i + 2)];
    for (let s = 0; s < samples; s++) {
      const t = s / samples;
      const t2 = t * t;
      const t3 = t2 * t;
      const x = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
  }
  out.push(points[n - 1]);
  return out;
}

/** Shared defs: the bone and muscle shading used by every figure. */
export function AnatomyDefs({id}: {id: string}) {
  return (
    <defs>
      <linearGradient id={`${id}-bone`} x1="0.15" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="var(--bone-hi)" />
        <stop offset="45%" stopColor="var(--bone-hi)" stopOpacity="0.04" />
        <stop offset="100%" stopColor="var(--bone-lo)" />
      </linearGradient>
      <linearGradient id={`${id}-muscle`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="var(--muscle-hi)" />
        <stop offset="60%" stopColor="var(--muscle-hi)" stopOpacity="0.05" />
        <stop offset="100%" stopColor="var(--muscle-lo)" />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="var(--brand-accent-fill)" stopOpacity="0.95" />
        <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.55" />
      </linearGradient>
      <marker id={`${id}-arrow`} markerWidth="7" markerHeight="7" refX="5.6" refY="2.6" orient="auto">
        <path d="M0,0 L6,2.6 L0,5.2 z" fill="currentColor" />
      </marker>
      <marker id={`${id}-arrow-gold`} markerWidth="7" markerHeight="7" refX="5.6" refY="2.6" orient="auto">
        <path d="M0,0 L6,2.6 L0,5.2 z" fill="var(--brand-accent-fill)" />
      </marker>
    </defs>
  );
}

/** One bone shape: fill, gradient, cortex line. */
export function BoneShape({d, gradient, opacity = 1}: {d: string; gradient?: string; opacity?: number}) {
  return (
    <g opacity={opacity}>
      <path d={d} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1.2" strokeLinejoin="round" />
      {gradient ? <path d={d} fill={`url(#${gradient})`} /> : null}
      <path d={d} fill="none" stroke={BONE_EDGE} strokeWidth="0.6" opacity="0.45" strokeLinejoin="round" />
    </g>
  );
}

/* ---------------------------------------------------------------- spine ---- */

type Vertebra = {x: number; y: number; w: number; h: number; rot: number; kind: 'c' | 't' | 'l' | 's'};

const SPINE_CURVE: [number, number][] = [
  [0, -8], [0.06, -16], [0.16, 2], [0.3, 16], [0.45, 18], [0.58, 4], [0.68, -14], [0.8, -16], [0.9, -2], [1, 6],
];

/** Vertebral column in lateral view, from the skull base to the sacrum. */
export function spineVertebrae(height: number, top = 0): Vertebra[] {
  const pts = smooth(SPINE_CURVE, 18);
  const out: Vertebra[] = [];
  const count = 24;
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const idx = Math.min(pts.length - 1, Math.round(t * (pts.length - 1)));
    const [ox, oy] = pts[idx];
    const kind: Vertebra['kind'] = t < 0.1 ? 'c' : t < 0.55 ? 't' : 'l';
    const h = kind === 'c' ? 9 : kind === 't' ? 10.5 : 13;
    const w = kind === 'c' ? 11 : kind === 't' ? 14 : 17;
    const prevIdx = Math.min(pts.length - 1, Math.round(Math.max(0, t - 0.02) * (pts.length - 1)));
    const nextIdx = Math.min(pts.length - 1, Math.round(Math.min(1, t + 0.02) * (pts.length - 1)));
    const rot = (Math.atan2(pts[nextIdx][0] - pts[prevIdx][0], (0.04 * height)) * 180) / Math.PI;
    out.push({x: ox, y: top + oy + t * height, w, h, rot: Math.max(-14, Math.min(14, rot)), kind});
  }
  return out;
}

export function SpineColumn({height = 300, top = 0, showSacrum = true}: {height?: number; top?: number; showSacrum?: boolean}) {
  const vs = spineVertebrae(height, top);
  return (
    <g>
      {vs.map((v, i) => (
        <g key={i} transform={`rotate(${v.rot} ${v.x} ${v.y})`}>
          {/* body */}
          <rect x={v.x - v.w / 2} y={v.y - v.h / 2} width={v.w} height={v.h} rx={Math.min(v.w, v.h) * 0.28} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1" />
          {/* disc below, drawn only between bodies */}
          {i < vs.length - 1 ? (
            <rect x={v.x - v.w / 2 + 1} y={v.y + v.h / 2 - 1} width={v.w - 2} height={Math.max(2, vs[i + 1].y - v.y - v.h)} rx="1.4" fill="var(--tendon-fill)" stroke="var(--bone-edge)" strokeWidth="0.5" opacity="0.75" />
          ) : null}
          {/* spinous process */}
          <path
            d={`M${v.x + v.w * 0.42} ${v.y - v.h * 0.34} L${v.x + v.w * 0.42 + (v.kind === 'l' ? 13 : 11)} ${v.y + (v.kind === 'c' ? 2 : 1)} L${v.x + v.w * 0.42 + (v.kind === 'l' ? 12 : 10)} ${v.y + v.h * 0.42} L${v.x + v.w * 0.4} ${v.y + v.h * 0.2} Z`}
            fill={BONE_FILL}
            stroke={BONE_EDGE}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          {/* posterior arch */}
          <rect x={v.x + v.w * 0.1} y={v.y - v.h * 0.18} width={v.w * 0.34} height={v.h * 0.36} rx={v.h * 0.16} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.8" opacity="0.9" />
        </g>
      ))}
      {showSacrum ? (
        <g>
          <path
            d={`M${vs[23].x - 12} ${vs[23].y + 10} C${vs[23].x - 16} ${vs[23].y + 30} ${vs[23].x - 8} ${vs[23].y + 58} ${vs[23].x + 2} ${vs[23].y + 74} C${vs[23].x + 12} ${vs[23].y + 58} ${vs[23].x + 18} ${vs[23].y + 28} ${vs[23].x + 14} ${vs[23].y + 10} Z`}
            fill={BONE_FILL}
            stroke={BONE_EDGE}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {[0.25, 0.45, 0.62].map((f, i) => (
            <line key={i} x1={vs[23].x - 12 + f * 4} y1={vs[23].y + 14 + f * 54} x2={vs[23].x + 13 - f * 2} y2={vs[23].y + 14 + f * 54} stroke={BONE_EDGE} strokeWidth="0.8" opacity="0.5" />
          ))}
        </g>
      ) : null}
    </g>
  );
}

/* --------------------------------------------------------------- pelvis ---- */

/** Pelvic ring in anterior view: two iliac wings, the sacrum and the symphysis. */
export function PelvisRing() {
  const wing = (dir: 1 | -1) =>
    `M${150 + dir * 6} 74 C${150 + dir * 34} 62 ${150 + dir * 62} 70 ${150 + dir * 70} 96 C${150 + dir * 76} 120 ${150 + dir * 64} 140 ${150 + dir * 52} 150 C${150 + dir * 40} 158 ${150 + dir * 26} 154 ${150 + dir * 20} 142 L${150 + dir * 16} 116 C${150 + dir * 14} 100 ${150 + dir * 10} 84 ${150 + dir * 6} 74 Z`;
  return (
    <g>
      {[1, -1].map((dir) => (
        <g key={dir}>
          <path d={wing(dir as 1 | -1)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d={`M${150 + dir * 30} 78 C${150 + dir * 44} 84 ${150 + dir * 54} 96 ${150 + dir * 56} 112`} fill="none" stroke={BONE_EDGE} strokeWidth="0.9" opacity="0.45" />
          {/* acetabulum */}
          <circle cx={150 + dir * 48} cy={150} r="15" fill="none" stroke={BONE_EDGE} strokeWidth="2.4" opacity="0.8" />
          <circle cx={150 + dir * 48} cy={150} r="10" fill="var(--paper-halo)" stroke={BONE_EDGE} strokeWidth="0.8" opacity="0.9" />
          {/* ischium and pubis */}
          <path d={`M${150 + dir * 44} 164 C${150 + dir * 40} 184 ${150 + dir * 28} 194 ${150 + dir * 16} 192`} fill="none" stroke={BONE_EDGE} strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          <path d={`M${150 + dir * 18} 170 C${150 + dir * 12} 182 ${150 + dir * 6} 188 ${150} 190`} fill="none" stroke={BONE_EDGE} strokeWidth="5" strokeLinecap="round" opacity="0.65" />
        </g>
      ))}
      {/* sacrum */}
      <path d="M132 62 C140 52 160 52 168 62 C172 84 170 108 162 122 C156 130 144 130 138 122 C130 108 128 84 132 62 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1.2" strokeLinejoin="round" />
      {[0.18, 0.36, 0.54, 0.72].map((f, i) => (
        <line key={i} x1={134 + f * 2} y1={64 + f * 58} x2={166 - f * 2} y2={64 + f * 58} stroke={BONE_EDGE} strokeWidth="0.8" opacity="0.5" />
      ))}
      {/* symphysis */}
      <rect x={144} y={188} width={12} height={10} rx="3" fill="var(--tendon-fill)" stroke={BONE_EDGE} strokeWidth="0.9" />
    </g>
  );
}

/* ------------------------------------------------------------------ hand ---- */

/** Hand skeleton, palmar view: carpals, metacarpals and phalanges. */
export function HandBones() {
  const carpals: [number, number, number, number][] = [
    [96, 128, 13, 11], [110, 126, 12, 10], [124, 128, 12, 10], [94, 142, 12, 10], [108, 142, 12, 10], [122, 143, 11, 9], [100, 156, 11, 9], [114, 156, 11, 9],
  ];
  const meta: [number, number, number, number, number, number][] = [
    [92, 170, 72, 118, 7, 6],
    [106, 172, 96, 112, 7.5, 6.5],
    [120, 172, 120, 110, 7.5, 6.5],
    [132, 170, 142, 116, 7, 6],
    [140, 164, 160, 132, 6.5, 5.5],
  ];
  const fingers: {start: [number, number]; dir: [number, number]; lengths: number[]; w: number}[] = [
    {start: [72, 118], dir: [-0.16, -1], lengths: [26, 18, 15], w: 6.4},
    {start: [96, 112], dir: [-0.04, -1], lengths: [30, 20, 16], w: 6.8},
    {start: [120, 110], dir: [0.03, -1], lengths: [32, 22, 17], w: 6.8},
    {start: [142, 116], dir: [0.1, -1], lengths: [28, 19, 15], w: 6.2},
  ];
  return (
    <g>
      {carpals.map(([x, y, w, h], i) => (
        <rect key={i} x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h * 0.36} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
      ))}
      {meta.map(([x1, y1, x2, y2, w1, w2], i) => (
        <path key={i} d={capsule(x1, y1, x2, y2, w1, w2)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
      ))}
      {fingers.map((f, fi) => {
        let px = f.start[0];
        let py = f.start[1];
        const segs = f.lengths.map((len, si) => {
          const nx = px + f.dir[0] * len;
          const ny = py + f.dir[1] * len;
          const d = capsule(px, py, nx, ny, f.w - si * 0.9, f.w - si * 0.9 - 0.9);
          const seg = <path key={si} d={d} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.85" />;
          px = nx;
          py = ny;
          return seg;
        });
        return <g key={fi}>{segs}</g>;
      })}
      {/* thumb */}
      <path d={capsule(150, 156, 172, 140, 7, 6)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
      <path d={capsule(172, 140, 186, 126, 6, 5)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
      <path d={capsule(186, 126, 196, 114, 5, 4)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
    </g>
  );
}

/* ------------------------------------------------------------------ foot ---- */

/** Foot skeleton in lateral view, heel to toes, arch intact. */
export function FootBones() {
  return (
    <g>
      {/* calcaneus */}
      <path d="M36 176 C30 158 40 140 58 136 C74 133 86 142 88 156 C90 168 82 178 68 180 C56 182 42 184 36 176 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1.1" strokeLinejoin="round" />
      {/* talus */}
      <path d="M74 134 C72 120 82 110 96 110 C110 110 118 120 116 132 C114 142 104 148 92 146 C82 145 76 141 74 134 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1.1" strokeLinejoin="round" />
      {/* navicular and cuboid */}
      <path d="M112 132 C124 126 138 130 142 140 C146 150 138 158 126 156 C116 154 110 144 112 132 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1" />
      <path d="M92 152 C104 148 118 152 120 162 C122 172 112 180 100 178 C90 176 86 162 92 152 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="1" />
      {/* cuneiforms */}
      <path d="M140 136 C150 132 160 136 162 144 C164 152 156 158 146 156 C138 154 136 142 140 136 Z" fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.9" />
      {/* metatarsals, fanning to the toes */}
      {[
        [162, 146, 216, 168, 6.4, 5.4],
        [160, 152, 212, 176, 5.8, 5],
        [156, 158, 204, 182, 5.4, 4.6],
        [150, 162, 192, 186, 5, 4.2],
        [142, 164, 178, 186, 4.6, 3.8],
      ].map(([x1, y1, x2, y2, w1, w2], i) => (
        <path key={i} d={capsule(x1, y1, x2, y2, w1, w2)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.85" />
      ))}
      {/* phalanges */}
      {[
        [216, 168, 232, 174, 5.2, 4.2],
        [212, 176, 226, 181, 4.6, 3.8],
        [204, 182, 216, 186, 4.2, 3.4],
        [192, 186, 202, 189, 3.8, 3],
        [178, 186, 186, 189, 3.4, 2.6],
      ].map(([x1, y1, x2, y2, w1, w2], i) => (
        <path key={i} d={capsule(x1, y1, x2, y2, w1, w2)} fill={BONE_FILL} stroke={BONE_EDGE} strokeWidth="0.8" />
      ))}
    </g>
  );
}
