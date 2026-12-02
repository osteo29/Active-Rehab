import {useEffect, useMemo, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import type {InjuryCatalogEntry} from '../../services/injuryService';
import {translateBodyRegion} from '../../services/injuryI18n';
import type {Language} from '../../services/translations';
import useReveal from '../../hooks/useReveal';
import {navigationPaths} from '../../utils/langUrlHelper';

/** Canonical English keys, so a region link keeps working when the language changes. */
const REGION_KEYS = ['Knee', 'Shoulder', 'Back', 'Neck', 'Ankle', 'Hip', 'Wrist', 'Elbow'];

export default function InjuryProtocolsHighlight({lang}: {lang: Language}) {
  const isAr = lang === 'ar';
  const {ref, isIn} = useReveal<HTMLDivElement>();
  const [injuries, setInjuries] = useState<InjuryCatalogEntry[]>([]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const {getCatalogInjuries} = await import('../../services/injuryService');
      const {injuries: nextInjuries} = await getCatalogInjuries(lang);
      if (active) setInjuries(nextInjuries);
    };
    void load();
    return () => {
      active = false;
    };
  }, [lang]);

  const regions = useMemo(
    () =>
      REGION_KEYS.map((key) => ({
        key,
        label: translateBodyRegion(key, lang),
        count: injuries.filter((injury) => injury.bodyRegion === translateBodyRegion(key, lang)).length,
      })).filter((region) => region.count > 0),
    [injuries, lang],
  );

  return (
    <section className="border-b border-line bg-paper-deep/40 dark:bg-[#0b0906]">
      <div className="shell-wide section-pad">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{isAr ? 'مكتبة البروتوكولات' : 'Protocol library'}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {isAr ? 'اختار منطقة الجسم وابدأ منها' : 'Start from a body region'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              {isAr
                ? 'كل بروتوكول مقسّم لمراحل، وفيه التمارين ومعايير الانتقال للمرحلة اللي بعدها.'
                : 'Every protocol is split into phases with exercises and the criteria for moving to the next one.'}
            </p>
          </div>
          <Link to={navigationPaths.injuries(lang)} className="link-arrow shrink-0">
            {isAr ? 'كل البروتوكولات' : 'All protocols'}
            <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div ref={ref} className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {regions.length === 0
            ? Array.from({length: 8}).map((_, index) => (
                <div key={index} className="card-flat h-[74px] animate-pulse bg-white/40 dark:bg-white/5" />
              ))
            : regions.map((region, index) => (
                <Link
                  key={region.key}
                  to={`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(region.key)}`}
                  className={`card-surface group flex items-center justify-between px-4 py-4 reveal ${isIn ? 'is-in' : ''}`}
                  style={{transitionDelay: isIn ? `${index * 45}ms` : undefined}}
                >
                  <div>
                    <div className="text-sm font-bold text-ink">{region.label}</div>
                    <div className="mt-0.5 text-xs font-semibold text-ink-soft">
                      {isAr ? `${region.count} بروتوكول` : `${region.count} protocols`}
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 text-gold-ink transition group-hover:translate-x-0.5 ${
                      isAr ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                    }`}
                  />
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
