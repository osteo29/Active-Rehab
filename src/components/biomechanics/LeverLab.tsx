import {useState} from 'react';

/**
 * Lever lab: place the load and the effort anywhere along a beam and read the torque.
 * Purely illustrative arithmetic: torque = force × perpendicular distance from the axis.
 */
export default function LeverLab({isAr}: {isAr: boolean}) {
  const [loadDistance, setLoadDistance] = useState(30);
  const [effortDistance, setEffortDistance] = useState(15);
  const [loadForce, setLoadForce] = useState(200);

  const loadTorque = (loadForce * loadDistance) / 100;
  const requiredEffort = effortDistance === 0 ? 0 : (loadTorque * 100) / effortDistance;
  const beamStart = 40;
  const beamEnd = 360;
  const axisX = beamStart + 20;
  const scale = (beamEnd - axisX) / 50;
  const loadX = axisX + loadDistance * scale;
  const effortX = axisX + effortDistance * scale;

  return (
    <div className="my-10 space-y-5 rounded-[1.8rem] border border-line bg-white/70 p-6">
      <svg viewBox="0 0 400 190" role="img" aria-label={isAr ? 'مختبر الروافع' : 'Lever lab'} className="w-full">
        <line x1={beamStart} y1="120" x2={beamEnd} y2="120" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
        <polygon points={`${axisX},120 ${axisX - 12},144 ${axisX + 12},144`} fill="var(--brand-accent-fill)" />
        <text x={axisX} y="162" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{isAr ? 'محور' : 'axis'}</text>
        <rect x={loadX - 15} y="78" width="30" height="30" rx="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x={loadX} y="70" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{loadForce} N</text>
        <text x={loadX} y="162" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{loadDistance} cm</text>
        <path d={`M${effortX} 78 v30 M${effortX - 9} 88 h18`} stroke="var(--brand-accent-fill)" strokeWidth="2.5" fill="none" />
        <text x={effortX} y="70" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{Math.round(requiredEffort)} N</text>
        <text x={effortX} y="162" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.75">{effortDistance} cm</text>
      </svg>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block space-y-2">
          <span className="flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            <span>{isAr ? 'بعد الحمل' : 'Load distance'}</span><span className="text-ink num">{loadDistance} cm</span>
          </span>
          <input type="range" min={5} max={45} step={5} value={loadDistance} onChange={(e) => setLoadDistance(Number(e.target.value))} className="w-full accent-[var(--brand-accent-fill)]" aria-label={isAr ? 'بعد الحمل بالسنتيمتر' : 'Load distance in centimetres'} />
        </label>
        <label className="block space-y-2">
          <span className="flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            <span>{isAr ? 'بعد الجهد' : 'Effort distance'}</span><span className="text-ink num">{effortDistance} cm</span>
          </span>
          <input type="range" min={5} max={45} step={5} value={effortDistance} onChange={(e) => setEffortDistance(Number(e.target.value))} className="w-full accent-[var(--brand-accent-fill)]" aria-label={isAr ? 'بعد الجهد بالسنتيمتر' : 'Effort distance in centimetres'} />
        </label>
        <label className="block space-y-2">
          <span className="flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
            <span>{isAr ? 'وزن الحمل' : 'Load force'}</span><span className="text-ink num">{loadForce} N</span>
          </span>
          <input type="range" min={50} max={600} step={25} value={loadForce} onChange={(e) => setLoadForce(Number(e.target.value))} className="w-full accent-[var(--brand-accent-fill)]" aria-label={isAr ? 'قوة الحمل بالنيوتن' : 'Load force in newtons'} />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-paper px-4 py-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{isAr ? 'عزم الحمل' : 'Load torque'}</div>
          <div className="mt-1 text-lg font-black text-ink"><span className="num">{loadTorque.toFixed(1)} N·m</span></div>
        </div>
        <div className="rounded-2xl border border-line bg-paper px-4 py-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">{isAr ? 'الجهد المطلوب للتوازن' : 'Effort needed to balance'}</div>
          <div className="mt-1 text-lg font-black text-ink"><span className="num">{Math.round(requiredEffort)} N</span></div>
        </div>
      </div>
      <p className="text-xs leading-6 text-ink-soft">
        {isAr
          ? 'الحساب توضيحي: العزم = القوة × المسافة العمودية من المحور. قلّل بعد الجهد أو زد بعد الحمل وشاهد الجهد المطلوب يتغير.'
          : 'Illustrative arithmetic: torque = force × perpendicular distance from the axis. Shorten the effort distance or lengthen the load distance and watch the effort needed change.'}
      </p>
    </div>
  );
}
