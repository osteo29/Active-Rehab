import {useState} from 'react';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {ONE_RM_MAX_REPS, ONE_RM_SOURCE, estimateOneRepMax, loadAtPercent} from '../services/oneRepMax';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';

const PERCENTS = [50, 60, 70, 80, 90];

export default function OneRepMaxPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const oneRm = estimateOneRepMax(Number(weight), Number(reps));
  const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString(isAr ? 'ar-EG' : 'en-US');
  const inputCls = 'mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink';

  return (
    <>
      <Seo
        title={isAr ? 'حاسبة الحد الأقصى لتكرار واحد | Active Rehab' : 'One-rep max calculator | Active Rehab'}
        description={isAr ? 'تقدير الحد الأقصى لتكرار واحد من عدد التكرارات حتى الإجهاد.' : 'Estimate a one-rep max from reps to fatigue.'}
        canonicalPath="/one-rep-max"
        hreflangs={buildHreflangs('/one-rep-max')}
      />
      <PageLayout
        title={isAr ? 'حاسبة الحد الأقصى لتكرار واحد' : 'One-rep max calculator'}
        relatedLinks={[
          {label: isAr ? 'المصادر والمراجع' : 'Sources and references', href: navigationPaths.sources(lang), description: isAr ? 'من أين جاءت الأرقام.' : 'Where the numbers come from.'},
        ]}
      >
        <p className="text-sm leading-7 text-ink-soft">
          {isAr
            ? `أدخل الوزن وعدد التكرارات التي أتممتها حتى الإجهاد (من 1 إلى ${ONE_RM_MAX_REPS}). الناتج تقدير تقريبي وليس اختباراً مباشراً.`
            : `Enter the weight and the number of reps you completed to fatigue (1 to ${ONE_RM_MAX_REPS}). The result is a rough estimate, not a direct test.`}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold text-ink">
            {isAr ? 'الوزن' : 'Weight'}
            <input inputMode="decimal" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)} />
          </label>
          <label className="text-sm font-bold text-ink">
            {isAr ? 'التكرارات حتى الإجهاد' : 'Reps to fatigue'}
            <input inputMode="numeric" className={inputCls} value={reps} onChange={(e) => setReps(e.target.value)} />
          </label>
        </div>
        <div className="mt-6" aria-live="polite">
          {oneRm !== null ? (
            <>
              <div className="text-2xl font-black text-ink">{isAr ? 'التقدير: ' : 'Estimate: '}{fmt(oneRm)}</div>
              <table className="mt-4 w-full max-w-sm text-sm">
                <thead>
                  <tr className="text-start text-ink-soft"><th className="py-1 text-start">%</th><th className="py-1 text-start">{isAr ? 'الوزن' : 'Weight'}</th></tr>
                </thead>
                <tbody>
                  {PERCENTS.map((p) => (
                    <tr key={p} className="border-t border-line"><td className="py-1">{p}%</td><td className="py-1">{fmt(loadAtPercent(oneRm, p) ?? 0)}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-ink-soft">{isAr ? 'الجدول حساب نسبة مئوية فقط، وليس وصفة تدريب.' : 'The table is plain percentage arithmetic, not a training prescription.'}</p>
            </>
          ) : (weight || reps) ? (
            <p className="text-sm text-ink-soft">
              {isAr ? `أدخل وزناً أكبر من صفر وعدداً صحيحاً من التكرارات بين 1 و${ONE_RM_MAX_REPS}.` : `Enter a weight above zero and a whole number of reps from 1 to ${ONE_RM_MAX_REPS}.`}
            </p>
          ) : null}
        </div>
        <section className="mt-10 text-xs leading-6 text-ink-soft">
          <p>
            {isAr
              ? 'المعادلة: الوزن ÷ (1.0278 − 0.0278 × التكرارات). تذكر الورقة أنها صالحة فقط لأقل من نحو 10 تكرارات حتى الإجهاد، وأن الأفراد يختلفون وراثياً في ذلك.'
              : 'Formula: weight ÷ (1.0278 − 0.0278 × reps). The paper says it is only valid for fewer than about 10 reps to fatigue, and that people differ in how they relate to it.'}
          </p>
          <p className="mt-2">
            <a href={ONE_RM_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">{ONE_RM_SOURCE.label}</a>
            {isAr ? ' (تم التحقق ' : ' (checked '}{ONE_RM_SOURCE.verifiedOn})
          </p>
          <p className="mt-2">{isAr ? 'لا تحاول رفع أقصى وزن دون إشراف، خاصة أثناء التأهيل. استشر معالجك.' : 'Do not test a true max without supervision, especially during rehab. Ask your clinician.'}</p>
        </section>
      </PageLayout>
    </>
  );
}
