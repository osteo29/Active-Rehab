import {Printer, X} from 'lucide-react';
import {useEffect} from 'react';
import type {InjuryProtocol} from '../../services/injuryDatabase';
import type {RehabStagePlan} from '../../services/injuryRehabProtocols';
import {translateExerciseLabel, translatePhaseLabel} from '../../services/injuryI18n/translateLabels';
import {translateClinicalText} from '../../services/injuryI18n/translateClinicalText';

type ProtocolPrintSheetProps = {
  injury: InjuryProtocol;
  displayName: string;
  plans: RehabStagePlan[];
  lang: 'en' | 'ar';
  sourceLabel?: string;
  onDone: () => void;
};

/**
 * Clean, printer-friendly rendering of a full protocol: every phase, its exercises
 * with dosage, progression markers and cautions. Shown on screen as a preview and
 * handed to the browser's print dialog unchanged.
 */
export default function ProtocolPrintSheet({injury, displayName, plans, lang, sourceLabel, onDone}: ProtocolPrintSheetProps) {
  const isAr = lang === 'ar';

  useEffect(() => {
    const after = () => onDone();
    window.addEventListener('afterprint', after);
    const timer = window.setTimeout(() => window.print(), 350);
    return () => {
      window.removeEventListener('afterprint', after);
      window.clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <div className="print-sheet mx-auto max-w-3xl bg-white px-6 py-8 text-ink">
      <div className="print-hide mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3 text-sm">
        <span className="text-ink-soft">
          {isAr ? 'معاينة الطباعة: كل المراحل في صفحات نظيفة بدون قوائم أو أزرار.' : 'Print preview: every phase, without menus or buttons.'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 font-bold text-paper"
          >
            <Printer className="h-4 w-4" />
            {isAr ? 'طباعة / حفظ PDF' : 'Print / save PDF'}
          </button>
          <button
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 font-bold text-ink-soft"
          >
            <X className="h-4 w-4" />
            {isAr ? 'رجوع' : 'Back'}
          </button>
        </div>
      </div>

      <header className="border-b border-ink/20 pb-4">
        <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-soft">
          Active Rehab {sourceLabel ? `· ${sourceLabel}` : ''}
        </div>
        <h1 className="mt-2 text-2xl font-black leading-tight">{displayName}</h1>
        <p className="mt-1 text-xs text-ink-soft">
          {(isAr ? 'المنطقة' : 'Region')}: {injury.bodyRegion} · {(isAr ? 'الفئة' : 'Category')}: {injury.category} ·{' '}
          {plans.length} {isAr ? 'مراحل' : 'phases'}
        </p>
        {injury.overview ? <p className="mt-3 text-sm leading-6">{injury.overview}</p> : null}
      </header>

      <div className="mt-6 space-y-6">
        {plans.map((plan, index) => {
          const phase = injury.phases[index];
          const exercisePlans = phase?.exercisePlans ?? [];
          const hasNotes = exercisePlans.some((item) => item.equipment || item.rest);
          const showFocus = Boolean(plan.focus) && plan.focus.trim().toLowerCase() !== (injury.overview || '').trim().toLowerCase();
          return (
            <section key={plan.phaseId} className="break-inside-avoid border-b border-ink/10 pb-5 last:border-0">
              <h2 className="text-base font-black">
                {index + 1}. {translatePhaseLabel(plan.phaseLabel, isAr ? 'ar' : 'en')}
                {plan.duration ? <span className="font-normal text-ink-soft"> · {plan.duration}</span> : null}
              </h2>
              {showFocus ? <p className="mt-1 text-sm leading-6 text-ink-soft">{plan.focus}</p> : null}

              {exercisePlans.length > 0 ? (
                <table className="mt-3 w-full border-collapse text-left text-xs">
                  <caption className="sr-only">{isAr ? 'تمارين هذه المرحلة وجرعاتها' : 'Exercises and doses in this phase'}</caption>
                <thead>
                    <tr className="border-b border-ink/20 text-[10px] uppercase tracking-wider text-ink-soft">
                      <th scope="col" className="py-1 pr-2 font-bold">{isAr ? 'التمرين' : 'Exercise'}</th>
                      <th scope="col" className="py-1 pr-2 font-bold">{isAr ? 'الجرعة' : 'Dose'}</th>
                      {hasNotes ? <th scope="col" className="py-1 font-bold">{isAr ? 'ملاحظات' : 'Notes'}</th> : null}
                    </tr>
                  </thead>
                  <tbody>
                    {exercisePlans.map((item, itemIndex) => {
                      const dose = [item.sets, item.reps].filter(Boolean).join(' · ') || '-';
                      const notes = [item.equipment, item.rest ? `${item.rest} ${isAr ? 'راحة' : 'rest'}` : '']
                        .filter(Boolean)
                        .join(' · ');
                      return (
                        <tr key={`${plan.phaseId}-${item.label}-${itemIndex}`} className="border-b border-ink/10 align-top">
                          <td className="py-1.5 pr-2 font-bold">{translateExerciseLabel(item.label, isAr ? 'ar' : 'en')}</td>
                          <td className="py-1.5 pr-2"><span className="num">{dose}</span></td>
                          {hasNotes ? <td className="py-1.5">{notes || '-'}</td> : null}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {plan.exercises.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {plan.progressionMarkers.length > 0 ? (
                <p className="mt-2 text-xs">
                  <span className="font-bold">{isAr ? 'معايير التقدم' : 'Progress when'}: </span>
                  {plan.progressionMarkers.map((marker) => translateClinicalText(marker, 'markers', isAr ? 'ar' : 'en')).join(' · ')}
                </p>
              ) : null}
              {plan.cautions.length > 0 ? (
                <p className="mt-1 text-xs">
                  <span className="font-bold">{isAr ? 'احتياطات' : 'Cautions'}: </span>
                  {plan.cautions.map((caution) => translateClinicalText(caution, 'cautions', isAr ? 'ar' : 'en')).join(' · ')}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>

      <footer className="mt-6 border-t border-ink/20 pt-3 text-[10px] leading-5 text-ink-soft">
        {isAr
          ? 'محتوى تعليمي. اتبع تعليمات أخصائي العلاج الطبيعي المسؤول عن حالتك، وتوقف عند أي ألم غير طبيعي.'
          : 'Educational content. Follow the instructions of the physiotherapist managing your case, and stop if pain is unusual.'}
        {' '}
        activerehab.vercel.app
      </footer>
    </div>
  );
}
