import {useState} from 'react';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {COMPENDIUM_SOURCES, estimateActivityKcal, metActivities} from '../services/activityCalories';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';

export default function ActivityCaloriesPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const k = isAr ? 'ar' : 'en';
  const [code, setCode] = useState(metActivities[0].code);
  const [weight, setWeight] = useState('');
  const [minutes, setMinutes] = useState('');
  const activity = metActivities.find((a) => a.code === code) ?? metActivities[0];
  const kcal = estimateActivityKcal(activity.met, Number(weight), Number(minutes));
  const inputCls = 'mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink';

  return (
    <>
      <Seo
        title={isAr ? 'حاسبة سعرات النشاط | Active Rehab' : 'Activity calories calculator | Active Rehab'}
        description={isAr ? 'تقدير السعرات المحروقة في نشاط من قيم MET المنشورة.' : 'Estimate calories burned in an activity from published MET values.'}
        canonicalPath="/activity-calories"
        hreflangs={buildHreflangs('/activity-calories')}
      />
      <PageLayout
        title={isAr ? 'حاسبة سعرات النشاط' : 'Activity calories calculator'}
        relatedLinks={[{label: isAr ? 'المصادر والمراجع' : 'Sources and references', href: navigationPaths.sources(lang), description: isAr ? 'من أين جاءت الأرقام.' : 'Where the numbers come from.'}]}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="text-sm font-bold text-ink sm:col-span-3">
            {isAr ? 'النشاط' : 'Activity'}
            <select className={inputCls} value={code} onChange={(e) => setCode(e.target.value)}>
              {metActivities.map((a) => <option key={a.code} value={a.code}>{a.name[k]} ({a.met} MET)</option>)}
            </select>
          </label>
          <label className="text-sm font-bold text-ink">
            {isAr ? 'وزن الجسم (كجم)' : 'Body weight (kg)'}
            <input inputMode="decimal" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)} />
          </label>
          <label className="text-sm font-bold text-ink">
            {isAr ? 'المدة (دقائق)' : 'Duration (minutes)'}
            <input inputMode="decimal" className={inputCls} value={minutes} onChange={(e) => setMinutes(e.target.value)} />
          </label>
        </div>
        <div className="mt-6" aria-live="polite">
          {kcal !== null ? (
            <div className="text-2xl font-black text-ink">
              {isAr ? 'التقدير: ' : 'Estimate: '}{Math.round(kcal).toLocaleString(isAr ? 'ar-EG' : 'en-US')} {isAr ? 'سعرة' : 'kcal'}
            </div>
          ) : (weight || minutes) ? (
            <p className="text-sm text-ink-soft">{isAr ? 'أدخل وزناً ومدة أكبر من صفر.' : 'Enter a weight and a duration above zero.'}</p>
          ) : null}
        </div>
        <section className="mt-10 text-xs leading-6 text-ink-soft">
          <p>
            {isAr
              ? 'المعادلة: MET × الوزن بالكيلوجرام × الساعات. الـ MET الواحد يساوي 1 سعرة لكل كجم في الساعة بحسب Compendium. ينص المرجع على أنه لم يوضع لتحديد الطاقة الدقيقة لشخص بعينه، فالناتج تقدير تقريبي.'
              : 'Formula: MET × body weight in kg × hours. One MET is 1 kcal per kg per hour in the Compendium. The Compendium states it was not developed to give the exact energy cost for one person, so this is a rough estimate.'}
          </p>
          <ul className="mt-2 list-disc space-y-1 ps-5">
            {COMPENDIUM_SOURCES.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>{isAr ? ' (تم التحقق ' : ' (checked '}{s.verifiedOn})</li>
            ))}
          </ul>
        </section>
      </PageLayout>
    </>
  );
}
