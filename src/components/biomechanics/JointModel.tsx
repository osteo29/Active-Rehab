import {useState} from 'react';

type Joint = 'knee' | 'shoulder';

/**
 * Illustrative joint-angle model.
 *
 * The geometry here is deliberately simple and is labelled as illustrative: the moment arm
 * is drawn as the perpendicular distance from the joint centre to the line of pull of a
 * straight-line muscle, r = L · sin(θ). The force is a hypothetical value the reader sets.
 * Torque is computed as force × perpendicular moment arm, which is the definition.
 *
 * Measured values are shown in a separate panel, quoted as the studies report them, and are
 * never used to fit this curve: they are group findings from specific tasks, not a
 * point-by-point curve for an individual.
 */
export default function JointModel({isAr}: {isAr: boolean}) {
  const [joint, setJoint] = useState<Joint>('knee');
  const [angle, setAngle] = useState(60);
  const [force, setForce] = useState(300);

  const leverLengthCm = joint === 'knee' ? 4 : 3.2;
  const maxAngle = joint === 'knee' ? 130 : 160;
  const radians = (Math.min(angle, maxAngle) * Math.PI) / 180;
  const momentArmCm = leverLengthCm * Math.sin(radians);
  const torqueNm = (force * (momentArmCm / 100));

  const jointLabel = joint === 'knee' ? (isAr ? 'الركبة' : 'Knee') : (isAr ? 'الكتف' : 'Shoulder');
  const motionLabel = joint === 'knee'
    ? (isAr ? 'ثني الركبة' : 'knee flexion')
    : (isAr ? 'إبعاد الكتف' : 'shoulder abduction');

  // Geometry for the drawing: joint at (150,150), segment rotates with the angle.
  const segmentLength = 90;
  const theta = (angle * Math.PI) / 180;
  const tipX = 150 + segmentLength * Math.cos(-theta);
  const tipY = 150 + segmentLength * Math.sin(-theta);
  // line of pull: from the joint centre straight to the segment midpoint offset
  const midX = (150 + tipX) / 2;
  const midY = (150 + tipY) / 2;
  const perpX = midX + (momentArmCm / leverLengthCm) * 60 * Math.cos(-theta + Math.PI / 2);
  const perpY = midY + (momentArmCm / leverLengthCm) * 60 * Math.sin(-theta + Math.PI / 2);

  return (
    <div className="my-10 space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {(['knee', 'shoulder'] as Joint[]).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setJoint(value);
              setAngle(value === 'knee' ? 60 : 90);
            }}
            aria-pressed={joint === value}
            className={`rounded-full border px-4 py-2 text-xs font-bold transition ${joint === value ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/30'}`}
          >
            {value === 'knee' ? (isAr ? 'الركبة' : 'Knee') : (isAr ? 'الكتف' : 'Shoulder')}
          </button>
        ))}
      </div>

      <div className="grid gap-6 rounded-[1.8rem] border border-line bg-white/70 p-6 md:grid-cols-[1.1fr_0.9fr]">
        <svg viewBox="0 0 300 300" role="img" aria-label={isAr ? `نموذج توضيحي لزاوية ${jointLabel}` : `Illustrative ${jointLabel} angle model`} className="mx-auto w-full max-w-sm">
          <line x1="60" y1="150" x2="150" y2="150" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
          <line x1="150" y1="150" x2={tipX} y2={tipY} stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="150" r="6" fill="var(--brand-accent-fill)" />
          <line x1={midX} y1={midY} x2={perpX} y2={perpY} stroke="var(--brand-accent-fill)" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx={perpX} cy={perpY} r="4" fill="var(--brand-accent-fill)" />
          <text x={perpX + 8} y={perpY - 6} fontSize="10" fill="currentColor" opacity="0.75">
            {isAr ? 'ذراع القوة' : 'moment arm'}
          </text>
          <path d={`M150 150 m 34 0 a 34 34 0 0 0 ${34 * Math.cos(-theta)} ${34 * Math.sin(-theta)}`} fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <text x="196" y="142" fontSize="11" fill="currentColor" opacity="0.8">{angle}°</text>
        </svg>

        <div className="space-y-5">
          <label className="block space-y-2">
            <span className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
              <span>{isAr ? 'الزاوية' : 'Angle'}</span>
              <span className="text-ink num">{angle}°</span>
            </span>
            <input
              type="range"
              min={0}
              max={maxAngle}
              step={5}
              value={angle}
              onChange={(event) => setAngle(Number(event.target.value))}
              className="w-full accent-[var(--brand-accent-fill)]"
              aria-label={isAr ? 'زاوية المفصل' : 'Joint angle'}
            />
          </label>

          <label className="block space-y-2">
            <span className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
              <span>{isAr ? 'قوة افتراضية' : 'Hypothetical force'}</span>
              <span className="text-ink num">{force} N</span>
            </span>
            <input
              type="range"
              min={50}
              max={1200}
              step={50}
              value={force}
              onChange={(event) => setForce(Number(event.target.value))}
              className="w-full accent-[var(--brand-accent-fill)]"
              aria-label={isAr ? 'قوة افتراضية بالنيوتن' : 'Hypothetical force in newtons'}
            />
          </label>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl border border-line bg-paper px-4 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{isAr ? 'ذراع القوة' : 'Moment arm'}</dt>
              <dd className="mt-1 text-lg font-black text-ink"><span className="num">{momentArmCm.toFixed(1)} cm</span></dd>
            </div>
            <div className="rounded-2xl border border-line bg-paper px-4 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{isAr ? 'العزم' : 'Torque'}</dt>
              <dd className="mt-1 text-lg font-black text-ink"><span className="num">{torqueNm.toFixed(1)} N·m</span></dd>
            </div>
          </dl>

          <p className="text-xs leading-6 text-ink-soft">
            {isAr
              ? `العزم = القوة × ذراع القوة العمودي. القيم هنا توضيحية: طول الذراع المفترض ${leverLengthCm} سم والقوة التي تختارها، وليست قياسًا لك.`
              : `Torque = force × perpendicular moment arm. Both inputs are illustrative: an assumed lever length of ${leverLengthCm} cm and the force you choose, not a measurement of you.`}
          </p>
        </div>
      </div>

      <div className="rounded-[1.8rem] border border-line bg-paper-deep/50 p-6">
        <h3 className="text-sm font-black uppercase tracking-[0.16em] text-ink-soft">
          {isAr ? 'ما تقيسه الدراسات' : 'What measurements show'}
        </h3>
        <ul className="mt-3 space-y-3 text-sm leading-7 text-ink/85">
          <li>
            <span className="font-bold">{isAr ? 'الركبة (وتر الصابونة):' : 'Knee (patellar tendon):'}</span>{' '}
            {isAr
              ? 'في قياس ديناميكي بالرنين المغناطيسي على ٣٤ مشاركًا، يزداد ذراع القوة عمومًا من نحو ٢٠ مم إلى ٥٠ مم أثناء تمديد الركبة.'
              : 'in a dynamic MRI study of 34 participants the moment arm generally increased from about 20 mm to 50 mm during knee extension.'}{' '}
            <a className="underline decoration-line underline-offset-2" href="https://pubmed.ncbi.nlm.nih.gov/17161841/" target="_blank" rel="noreferrer">PubMed 17161841</a>
          </li>
          <li>
            <span className="font-bold">{isAr ? 'الكتف (الرأس الأوسط للعضلة الدالية):' : 'Shoulder (middle deltoid):'}</span>{' '}
            {isAr
              ? 'مراجعة منهجية تجد ذروة وسط المدى بمتوسط ٢٦٫٨ ± ١٫٧ مم في الإبعاد في المستوى الأمامي، مع اتجاه مختلف في دراسة عالية الجودة أخرى.'
              : 'a systematic review reports a mean mid-range peak of 26.8 ± 1.7 mm for coronal-plane abduction, with a different trend in another high-quality study.'}{' '}
            <a className="underline decoration-line underline-offset-2" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6284439/" target="_blank" rel="noreferrer">PMC6284439</a>
            {' · '}
            <a className="underline decoration-line underline-offset-2" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2644775/" target="_blank" rel="noreferrer">PMC2644775</a>
          </li>
        </ul>
        <p className="mt-4 text-xs leading-6 text-ink-soft">
          {isAr
            ? 'هذه نتائج مجموعات في مهام محددة: ليست منحنى لكل زاوية، ولا طول عضلة، ولا قوة على سطح المفصل، ولا تنطبق على شخص بعينه. مستوى المستوى والمستوى المستخدم لا يُقارنان ببعضهما.'
            : 'These are group findings from specific tasks: not a point-by-point curve, not muscle length, not joint contact force, and not a statement about any individual. Plane and definition are not interchangeable between them.'}
        </p>
      </div>
    </div>
  );
}
