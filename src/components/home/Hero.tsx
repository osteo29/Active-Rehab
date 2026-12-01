import {type FormEvent, memo, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {ArrowRight, Search} from 'lucide-react';
import type {Language} from '../../services/translations';
import {navigationPaths} from '../../utils/langUrlHelper';

type RegionChip = {label: string; value: string};

const REGIONS: {en: RegionChip; ar: RegionChip}[] = [
  {en: {label: 'Knee', value: 'Knee'}, ar: {label: 'الركبة', value: 'Knee'}},
  {en: {label: 'Shoulder', value: 'Shoulder'}, ar: {label: 'الكتف', value: 'Shoulder'}},
  {en: {label: 'Lower back', value: 'Back'}, ar: {label: 'أسفل الظهر', value: 'Back'}},
  {en: {label: 'Neck', value: 'Neck'}, ar: {label: 'الرقبة', value: 'Neck'}},
  {en: {label: 'Ankle', value: 'Ankle'}, ar: {label: 'الكاحل', value: 'Ankle'}},
  {en: {label: 'Hip', value: 'Hip'}, ar: {label: 'الورك', value: 'Hip'}},
  {en: {label: 'Wrist', value: 'Wrist'}, ar: {label: 'الرسغ', value: 'Wrist'}},
  {en: {label: 'Elbow', value: 'Elbow'}, ar: {label: 'الكوع', value: 'Elbow'}},
];

const Hero = memo(function Hero({lang}: {lang: Language}) {
  const isAr = lang === 'ar';
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    navigate(`${navigationPaths.injuries(lang)}${term ? `?q=${encodeURIComponent(term)}` : ''}`);
  };

  const steps = isAr
    ? [
        {title: 'اختار إصابتك', body: 'ابحث بالاسم أو بالمنطقة، وافتح البروتوكول المناسب.'},
        {title: 'شوف مرحلتك', body: 'كل بروتوكول مقسّم لمراحل: تمارين، أهداف، ومعايير تقدم.'},
        {title: 'سجّل تقدمك', body: 'تابع الألم والتمارين المكتملة في لوحة المتابعة.'},
      ]
    : [
        {title: 'Pick your injury', body: 'Search by name or body region and open the matching protocol.'},
        {title: 'See your phase', body: 'Every protocol is split into phases with exercises, goals and criteria.'},
        {title: 'Log your progress', body: 'Track pain and completed sessions in the recovery dashboard.'},
      ];

  return (
    <section className="border-b border-line bg-paper">
      <div className="shell-wide grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-16">
        <div>
          <p className="eyebrow">{isAr ? 'منصة تأهيل تعليمية' : 'Educational rehabilitation platform'}</p>
          <h1 className="mt-3 text-[32px] font-black leading-[1.1] tracking-tight text-ink sm:text-[44px] lg:text-[52px]">
            {isAr ? 'ارجع للحركة بخطة واضحة، مرحلة بمرحلة' : 'Get back to movement with a plan that makes sense'}
          </h1>
          <p className="lede mt-4 max-w-xl">
            {isAr
              ? 'اختار إصابتك، اعرف تمرين كل مرحلة، وتابع تقدمك. بروتوكولات مرتبة، مكتبة تمارين، وتشريح مربوط بكل تمرين.'
              : 'Choose your injury, know what each phase asks of you, and track progress. Ordered protocols, an exercise library, and anatomy linked to every exercise.'}
          </p>

          <form onSubmit={submit} role="search" className="mt-7 flex max-w-xl gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                aria-label={isAr ? 'ابحث عن إصابة' : 'Search an injury'}
                placeholder={isAr ? 'ابحث عن إصابة… مثال: تمزق أربطة الكاحل' : 'Search an injury… e.g. ankle sprain'}
                className="h-12 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-sm text-ink outline-none transition focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-white"
              />
            </div>
            <button type="submit" className="btn btn-primary h-12 shrink-0 px-5">
              {isAr ? 'ابحث' : 'Search'}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-soft">{isAr ? 'المناطق:' : 'Regions:'}</span>
            {REGIONS.map((region) => {
              const chip = isAr ? region.ar : region.en;
              return (
                <Link
                  key={chip.value}
                  to={`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(chip.value)}`}
                  className="chip"
                >
                  {chip.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            <Link to={navigationPaths.dashboard(lang)} className="link-arrow">
              {isAr ? 'لوحة متابعة رحلتي' : 'Open my recovery dashboard'}
              <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <Link to={navigationPaths.assistant(lang)} className="link-arrow">
              {isAr ? 'اسأل المساعد' : 'Ask the assistant'}
              <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>

        <div className="card-flat p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">
              {isAr ? 'ابدأ في ٣ خطوات' : 'Start in three steps'}
            </h2>
            <span className="text-xs font-semibold text-gold-ink">{isAr ? 'مجاني' : 'Free'}</span>
          </div>

          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-xs font-black text-ink">
                  {index + 1}
                </span>
                <div>
                  <div className="text-sm font-bold text-ink">{step.title}</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
            <div>
              <div className="text-lg font-black text-ink">100</div>
              <div className="text-[11px] font-semibold text-ink-soft">{isAr ? 'بروتوكول' : 'protocols'}</div>
            </div>
            <div>
              <div className="text-lg font-black text-ink">107</div>
              <div className="text-[11px] font-semibold text-ink-soft">{isAr ? 'عضلة' : 'muscles'}</div>
            </div>
            <div>
              <div className="text-lg font-black text-ink">11</div>
              <div className="text-[11px] font-semibold text-ink-soft">{isAr ? 'حاسبة' : 'calculators'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
