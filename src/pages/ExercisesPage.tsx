import {ArrowRight, Activity, Layers3, Network, Search} from 'lucide-react';
import {Link} from 'react-router-dom';

import ExerciseFinder, {
  EXERCISE_FINDER_STATIC_LABELS,
  EXERCISE_FINDER_STATIC_SLUGS,
} from '../components/common/ExerciseFinder';
import {EXERCISE_FINDER_STATIC_ARABIC_LABELS} from '../components/common/exercise-finder/constants';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {navigationPaths} from '../utils/langUrlHelper';
import type {StaticMuscleSlug} from '../components/common/exercise-finder/types';

const HUB_REGIONS: StaticMuscleSlug[] = ['chest', 'back', 'shoulders', 'arms', 'core', 'legs'];
const REHAB_REGIONS: StaticMuscleSlug[] = ['neck', 'hip', 'wrist-rehab', 'full-body-rehab'];

export default function ExercisesPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const title = isAr ? 'دليل التمارين' : 'Exercise Finder';
  const regionLabel = (region: StaticMuscleSlug) =>
    isAr ? EXERCISE_FINDER_STATIC_ARABIC_LABELS[region] : EXERCISE_FINDER_STATIC_LABELS[region];

  const entryPoints = [
    {
      icon: Activity,
      label: isAr ? 'مكتبة العضلات' : 'Anatomy',
      title: isAr ? 'التشريح والعضلات' : 'Muscle anatomy index',
      body: isAr ? '107 عضلة موثقة ومربوطة بتمارين التأهيل والقوة.' : '107 verified muscles linked to rehab and strength exercises.',
      href: navigationPaths.anatomy(lang),
      anchor: false,
    },
    {
      icon: Network,
      label: isAr ? 'أنظمة التمرين' : 'Systems',
      title: isAr ? 'صفحات الأنظمة' : 'System guides',
      body: isAr ? 'كل نظام له صفحة مستقلة وخطة أسبوعية وروابط تمارين.' : 'Every system has its own page, weekly structure, and exercise links.',
      href: navigationPaths.exerciseSystems(lang),
      anchor: false,
    },
    {
      icon: Search,
      label: isAr ? 'التصفح المباشر' : 'Browse now',
      title: isAr ? 'افتح المكتبة' : 'Open the library',
      body: isAr ? 'ابحث وفلتر من نفس الصفحة الأساسية.' : 'Search and filter straight from this page.',
      href: '#exercise-finder-hub',
      anchor: true,
    },
  ];

  return (
    <PageLayout title={title} wide flat libraryNav>
      <div className="space-y-12">
        <section>
          <p className="eyebrow">{isAr ? 'مركز التمارين' : 'Exercises hub'}</p>
          <p className="lede mt-3 max-w-2xl">
            {isAr
              ? 'ابحث في مكتبة التمارين حسب العضلة والمستوى والمعدات، أو ادخل من صفحة منطقة عضلية أو نظام تدريبي.'
              : 'Search the exercise library by muscle, level and equipment, or start from a muscle-region page or a training system.'}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {entryPoints.map((entry) => {
              const Icon = entry.icon;
              const content = (
                <>
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                    <Icon className="h-3.5 w-3.5" />
                    {entry.label}
                  </div>
                  <div className="mt-2 text-base font-bold text-ink">{entry.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{entry.body}</p>
                </>
              );
              return entry.anchor ? (
                <a key={entry.title} href={entry.href} className="card-surface p-4">
                  {content}
                </a>
              ) : (
                <Link key={entry.title} to={entry.href} className="card-surface p-4">
                  {content}
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-black tracking-tight text-ink sm:text-2xl">
                {isAr ? 'صفحات المناطق العضلية' : 'Muscle region pages'}
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                {isAr
                  ? 'كل صفحة فيها تشريح مبسط، مكتبة التمارين الكاملة، وأنظمة مرتبطة.'
                  : 'Each page has simple anatomy, the full exercise library, and related systems.'}
              </p>
            </div>
            <Layers3 className="hidden h-5 w-5 text-gold-ink sm:block" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HUB_REGIONS.map((region) => (
              <Link key={region} to={navigationPaths.exercisesMuscle(lang, region)} className="card-surface group p-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {isAr ? 'منطقة' : 'Region'}
                </div>
                <div className="mt-1 text-lg font-black text-ink">{regionLabel(region)}</div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft transition group-hover:text-ink">
                  {isAr ? 'افتح الصفحة' : 'Open page'}
                  <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div>
            <h2 className="text-xl font-black tracking-tight text-ink sm:text-2xl">
              {isAr ? 'صفحات التأهيل الموجّه' : 'Targeted rehab pages'}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {isAr
                ? 'صفحات مركزة للرقبة والورك والرسغ، ومسار أوسع للعودة للتدريب.'
                : 'Focused pages for neck, hip and wrist, plus a broader return-to-training path.'}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REHAB_REGIONS.map((region) => (
              <Link key={region} to={navigationPaths.exercisesMuscle(lang, region)} className="card-surface group p-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {isAr ? 'تأهيل' : 'Rehab'}
                </div>
                <div className="mt-1 text-base font-bold text-ink">{regionLabel(region)}</div>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft transition group-hover:text-ink">
                  {isAr ? 'افتح' : 'Open'}
                  <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="exercise-finder-hub" className="scroll-mt-24">
          <ExerciseFinder
            canonicalBasePath="/exercises"
            enableSeo
            lang={lang}
            pathMuscle={null}
            headingLevel="h2"
            key={`exercises-hub-${lang}-${EXERCISE_FINDER_STATIC_SLUGS.length}`}
          />
        </section>
      </div>
    </PageLayout>
  );
}

export const EXERCISE_ROUTE_LABELS = EXERCISE_FINDER_STATIC_LABELS;
