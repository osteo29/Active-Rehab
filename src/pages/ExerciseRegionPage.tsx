import NotFound from './NotFound';
import {useEffect, useMemo, useState} from 'react';
import {Activity, ArrowRight, ChevronRight, Dumbbell, Network, Play} from 'lucide-react';
import {Link, Navigate, useParams} from 'react-router-dom';

import {ExerciseCard} from '../components/common/exercise-finder/ExerciseCard';
import {Badge} from '../components/common/exercise-finder/FilterField';
import {useExerciseCatalog} from '../hooks/useExerciseCatalog';
import {
 REGION_CONTENT,
 getSystemsForRegion,
 getWeeklyPlanForSystem,
} from '../components/common/exercise-finder/content';
import {
 EXERCISE_FINDER_STATIC_ARABIC_LABELS,
 EXERCISE_FINDER_STATIC_LABELS,
 EXERCISE_FINDER_STATIC_SLUGS,
 STATIC_GROUP_MUSCLES,
} from '../components/common/exercise-finder/constants';
import {TrainingSystemCard} from '../components/common/exercise-finder/TrainingSystemCard';
import {WeeklyPlanCard} from '../components/common/exercise-finder/WeeklyPlanCard';
import type {StaticMuscleSlug} from '../components/common/exercise-finder/types';

import Seo from '../components/seo/Seo';
import {getLocalCatalogInjuries, getRelatedCatalogInjuriesByIds, type InjuryCatalogEntry} from '../services/injuryService';
import {
 countProtocolsForExerciseRegion,
 getExerciseProtocolLinks,
 getLibraryMuscleSlugsForExerciseRegion,
 getMuscleLinksForSlugs,
} from '../services/crossLinks';
import {getVideoExercisesForMuscles} from '../services/exerciseBiomechanicsService';
import {REHAB_REGION_CONFIG} from '../services/rehabRegionConfig';
import {denormalizeExerciseUrlSlug, normalizeExerciseUrlSlug} from '../services/seoAliases';
import {prepareMedicalText} from '../services/textEncoding';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import ConnectedRail from '../components/library/ConnectedRail';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';

function isStaticMuscleSlug(value: string | undefined): value is StaticMuscleSlug {
 return Boolean(value && EXERCISE_FINDER_STATIC_SLUGS.includes(value as StaticMuscleSlug));
}



export default function ExerciseRegionPage() {
 const lang = usePreferredLang();
 const isAr = lang === 'ar';
 const safeText = prepareMedicalText;
 const {muscle} = useParams<{muscle: string}>();
 const normalizedMuscle = denormalizeExerciseUrlSlug(muscle || '');
 const region = isStaticMuscleSlug(normalizedMuscle) ? normalizedMuscle : null;
 const rehabConfig = region ? REHAB_REGION_CONFIG[region] : undefined;
 const {exercises: catalogExercises, loading: catalogLoading} = useExerciseCatalog();
 const [relatedInjuries, setRelatedInjuries] = useState<InjuryCatalogEntry[]>([]);
 const fallbackRelatedInjuries = useMemo(
  () => (rehabConfig ? getLocalCatalogInjuries(lang).filter((injury) => rehabConfig.relatedInjuryIds.includes(injury.id)) : []),
  [lang, rehabConfig],
 );
 const libraryMuscleSlugs = useMemo(
  () =>
   region
    ? getLibraryMuscleSlugsForExerciseRegion(
      catalogExercises.filter((exercise) => exercise.region === region),
     )
    : [],
  [catalogExercises, region],
 );
 const libraryMuscleLinks = useMemo(
  () => getMuscleLinksForSlugs(libraryMuscleSlugs, lang),
  [libraryMuscleSlugs, lang],
 );
 const clinicalVideos = useMemo(
  () => getVideoExercisesForMuscles(libraryMuscleSlugs, 6),
  [libraryMuscleSlugs],
 );
 const regionProtocolLinks = useMemo(
  () => (region ? getExerciseProtocolLinks(region, lang, 4) : []),
  [region, lang],
 );
 const regionProtocolTotal = useMemo(
  () => (region ? countProtocolsForExerciseRegion(region) : 0),
  [region],
 );

 useEffect(() => {
  let active = true;

  const loadRelatedInjuries = async () => {
   if (!rehabConfig) {
    setRelatedInjuries([]);
    return;
   }

   const items = await getRelatedCatalogInjuriesByIds(rehabConfig.relatedInjuryIds, lang);
   if (!active) return;
   setRelatedInjuries(items);
  };

  void loadRelatedInjuries();

  return () => {
   active = false;
  };
 }, [lang, rehabConfig]);

 if (muscle && normalizeExerciseUrlSlug(normalizedMuscle) !== muscle) {
  return <Navigate to={`/${lang}/exercises/${normalizeExerciseUrlSlug(normalizedMuscle)}`} replace />;
 }

 if (!region) {
  return <NotFound />;
 }

 const label = isAr ? EXERCISE_FINDER_STATIC_ARABIC_LABELS[region] : EXERCISE_FINDER_STATIC_LABELS[region];
 const content = REGION_CONTENT[region];
 const regionMuscles = STATIC_GROUP_MUSCLES[region];
 const exercises = catalogExercises.filter(
  (exercise) => exercise.region === region || regionMuscles.includes(exercise.mainMuscle),
 );
 const systems = getSystemsForRegion(region).slice(0, 3);
 const visibleRelatedInjuries = relatedInjuries.length ? relatedInjuries : fallbackRelatedInjuries;
 const showRegionProtocols = regionProtocolLinks.length > 0 && !(rehabConfig && visibleRelatedInjuries.length > 0);
 const muscleLabelByHref = new Map(libraryMuscleLinks.map((link) => [link.href, link.label]));
 const canonicalPath = `/exercises/${normalizeExerciseUrlSlug(region)}`;

 const seoTitle = isAr
  ? safeText(`تمارين ${label} | تشريح مبسط وخطة تمارين كاملة`)
  : safeText(`${label} Exercises | Anatomy, exercise library, and workout systems`);
 const seoDescription = isAr
  ? safeText(`${content.introAr} ستجد أيضًا صفحات الأنظمة المناسبة وروابط الخطة الأسبوعية وتمارين ${label} الكاملة.`)
  : safeText(
    `${content.introEn} Explore full ${EXERCISE_FINDER_STATIC_LABELS[region].toLowerCase()} exercises, simple anatomy notes, linked workout systems, and weekly plan guidance.`,
   );

 return (
  <PageLayout title={safeText(isAr ? `دليل تمارين ${label}` : `${label} Exercise Guide`)} libraryNav>
   <Seo
    title={seoTitle}
    description={seoDescription}
    canonicalPath={canonicalPath}
    hreflangs={buildHreflangs(canonicalPath)}
   />

   <div className="not-prose space-y-8">
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
     <Link to={`/${lang}/`} className="hover:text-gold-ink">{isAr ? 'الرئيسية' : 'Home'}</Link>
     <ChevronRight className="h-4 w-4" />
     <Link to={navigationPaths.exercises(lang)} className="hover:text-gold-ink">{isAr ? 'التمارين' : 'Exercises'}</Link>
     <ChevronRight className="h-4 w-4" />
     <span className="font-semibold text-ink">{label}</span>
    </nav>

    <ConnectedRail
      lang={lang}
      groups={[
        {
          key: 'protocols',
          title: isAr ? 'بروتوكولات تستخدم هذه التمارين' : 'Protocols using these exercises',
          links: regionProtocolLinks.map((item) => ({label: item.label, href: item.href})),
        },
        {
          key: 'muscles',
          title: isAr ? 'العضلات في هذه المنطقة' : 'Muscles in this region',
          links: libraryMuscleLinks.map((item) => ({label: item.label, href: item.href})),
        },
        {
          key: 'systems',
          title: isAr ? 'أنظمة تدريب' : 'Training systems',
          links: [{label: isAr ? 'كل الأنظمة' : 'All systems', href: navigationPaths.exerciseSystems(lang)}],
        },
      ]}
    />

    <section className="overflow-hidden rounded-2xl border border-line bg-paper-deep/40 p-6 sm:p-8">
     <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-3xl space-y-4">
       <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-deep/60 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold-ink">
        <Activity className="h-4 w-4" />
        <span>{rehabConfig ? (isAr ? 'دليل تأهيل' : 'Rehab guide') : isAr ? 'منطقة عضلية' : 'Region page'}</span>
       </div>
       <p className="mixed-text text-base leading-8 text-ink-soft">{safeText(isAr ? content.introAr : content.introEn)}</p>
       {rehabConfig ? (
        <div className="mixed-text rounded-2xl border border-line bg-white dark:bg-white/5 p-4 text-sm leading-7 text-ink-soft">
         {safeText(isAr ? rehabConfig.summaryAr : rehabConfig.summaryEn)}
        </div>
       ) : null}
      </div>
      <div className="grid gap-3 sm:min-w-[220px]">
       <div className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-4">
        <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{isAr ? 'عدد التمارين' : 'Exercises'}</div>
        <div className="mt-2 text-2xl font-black text-ink">{exercises.length}</div>
        {catalogLoading ? <div className="mt-1 text-xs text-ink-soft/80">{isAr ? 'تحديث الكتالوج...' : 'Catalog updating...'}</div> : null}
       </div>
       <div className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-4">
        <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{isAr ? 'أنظمة مرتبطة' : 'Related systems'}</div>
        <div className="mt-2 text-2xl font-black text-ink">{systems.length}</div>
       </div>
       {rehabConfig ? (
        <div className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-4">
         <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{isAr ? 'إصابات مرتبطة' : 'Related injuries'}</div>
         <div className="mt-2 text-2xl font-black text-ink">{visibleRelatedInjuries.length}</div>
        </div>
       ) : null}
      </div>
     </div>

     <div className="mt-6 flex flex-wrap gap-3">
      <a href="#region-anatomy" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
       {isAr ? 'ملخص المنطقة' : 'Region overview'}
      </a>
      {libraryMuscleLinks.length > 0 ? (
       <a href="#region-hub" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
        {isAr ? 'مكتبة التشريح' : 'Anatomy library'}
       </a>
      ) : null}
      {clinicalVideos.length > 0 ? (
       <a href="#clinical-videos" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
        {isAr ? 'تمارين تأهيلية مصورة' : 'Clinical videos'}
       </a>
      ) : null}
      {rehabConfig ? (
       <a href="#rehab-guidance" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
        {isAr ? 'التوجيه العلاجي' : 'Rehab guidance'}
       </a>
      ) : null}
      {rehabConfig ? (
       <a href="#related-injuries" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
        {isAr ? 'الإصابات المرتبطة' : 'Related injuries'}
       </a>
      ) : null}
      <a href="#region-exercises" className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
       {isAr ? 'التمارين الكاملة' : 'Exercise library'}
      </a>
      <Link to={navigationPaths.exerciseSystems(lang)} className="rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
       {isAr ? 'صفحات الأنظمة' : 'Training systems'}
      </Link>
     </div>
    </section>

    {rehabConfig ? (
     <section id="rehab-guidance" className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <article className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-6 sm:p-8">
       <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
        <Activity className="h-4 w-4 text-gold-ink" />
        <span>{isAr ? 'توجيه علاجي مختصر' : 'Rehab focus'}</span>
       </div>
       <div className="mt-4 space-y-3">
        {(isAr ? rehabConfig.medicalNotesAr : rehabConfig.medicalNotesEn).map((item) => (
         <div key={item} className="mixed-text rounded-2xl border border-line bg-paper-deep/40 dark:bg-white/5 px-4 py-3 text-sm leading-7 text-ink-soft">
          {safeText(item)}
         </div>
        ))}
       </div>
      </article>

      <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
       <div className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
        {isAr ? 'متى تخفف الحمل أو تطلب تقييمًا' : 'When to scale back'}
       </div>
       <div className="mt-4 space-y-3">
        {(isAr ? rehabConfig.redFlagNotesAr : rehabConfig.redFlagNotesEn).map((item) => (
         <div key={item} className="mixed-text rounded-2xl border border-amber-200 bg-white dark:bg-[#17140f] px-4 py-3 text-sm leading-7 text-ink-soft">
          {safeText(item)}
         </div>
        ))}
       </div>
      </article>
     </section>
    ) : null}

    <section id="region-anatomy" className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
     <article className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-6 sm:p-8">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
       <Network className="h-4 w-4 text-gold-ink" />
       <span>{isAr ? 'عرض محايد للمنطقة' : 'Neutral region visual'}</span>
      </div>

      <div className="mt-4 space-y-3">
       {(isAr ? content.anatomyAr : content.anatomyEn).map((item) => (
        <div key={item} className="mixed-text rounded-2xl border border-line bg-paper-deep/40 dark:bg-white/5 px-4 py-3 text-sm leading-7 text-ink-soft">
         {safeText(item)}
        </div>
       ))}
      </div>
     </article>

     <article className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-6 sm:p-8">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
       <Dumbbell className="h-4 w-4 text-gold-ink" />
       <span>{isAr ? 'نقاط التركيز' : 'Coaching focus'}</span>
      </div>
      <div className="mt-4 space-y-3">
       {(isAr ? content.cuesAr : content.cuesEn).map((item) => (
        <div key={item} className="mixed-text rounded-2xl border border-line bg-paper-deep/40 dark:bg-white/5 px-4 py-3 text-sm leading-7 text-ink-soft">
         {safeText(item)}
        </div>
       ))}
      </div>
      <div className="mt-6 rounded-2xl border border-line bg-paper-deep/50 p-4">
       <div className="text-xs font-bold uppercase tracking-[0.16em] text-gold-ink">
        {isAr ? 'كلمات مفتاحية مستهدفة' : 'Target search intent'}
       </div>
       <div className="mt-3 flex flex-wrap gap-2">
        {(isAr ? content.keywordsAr : content.keywordsEn).map((keyword) => (
         <Badge key={keyword}>{safeText(keyword)}</Badge>
        ))}
       </div>
      </div>
     </article>
    </section>

    {libraryMuscleLinks.length > 0 || showRegionProtocols ? (
     <section id="region-hub" className={`grid gap-6${libraryMuscleLinks.length > 0 && showRegionProtocols ? ' lg:grid-cols-2' : ''}`}>
      {libraryMuscleLinks.length > 0 ? (
       <article className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
         <Network className="h-4 w-4 text-gold-ink" />
         <span>{isAr ? 'عضلات المنطقة في مكتبة التشريح' : 'Region muscles in the anatomy library'}</span>
        </div>
        <p className="mixed-text mt-3 text-sm leading-7 text-ink-soft">
         {isAr
          ? 'كل عضلة هنا تفتح صفحة التشريح الكاملة لها: المنشأ والارتكاز والوظيفة والتعصيب وتمارينها المصورة.'
          : 'Each muscle opens its full anatomy page: origin, insertion, action, innervation, and its video exercises.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
         {libraryMuscleLinks.map((link) => (
          <Link
           key={link.href}
           to={link.href}
           className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30 dark:bg-[#17140f]"
          >
           <span>{link.label}</span>
           <ChevronRight className="h-3 w-3 text-ink-soft/80 rtl:rotate-180" />
          </Link>
         ))}
        </div>
        <Link to={navigationPaths.anatomy(lang)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink transition hover:text-gold-ink">
         <span>{isAr ? 'افتح مكتبة التشريح كاملة' : 'Open the full anatomy library'}</span>
         <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
        </Link>
       </article>
      ) : null}

      {showRegionProtocols ? (
       <article className="rounded-2xl border border-line bg-white dark:bg-[#17140f] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
         <Activity className="h-4 w-4 text-gold-ink" />
         <span>{isAr ? 'بروتوكولات تأهيل تستخدم تمارين هذه المنطقة' : 'Rehab protocols using these exercises'}</span>
        </div>
        <p className="mixed-text mt-3 text-sm leading-7 text-ink-soft">
         {isAr
          ? 'صفحات الإصابات دي بتوصي بتمارين من نفس المنطقة داخل برامج التأهيل بتاعتها.'
          : 'These injury guides recommend exercises from this region inside their rehab programs.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
         {regionProtocolLinks.map((link) => (
          <Link
           key={link.href}
           to={link.href}
           className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30 dark:bg-[#17140f]"
          >
           <span>{link.label}</span>
           <ChevronRight className="h-3 w-3 text-ink-soft/80 rtl:rotate-180" />
          </Link>
         ))}
         {regionProtocolTotal > regionProtocolLinks.length ? (
          <Link
           to={navigationPaths.injuries(lang)}
           className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-line bg-paper-deep/50 px-3 py-1.5 text-xs font-bold text-gold-ink transition hover:bg-paper-deep"
          >
           <span>{isAr ? `كل البروتوكولات (${regionProtocolTotal})` : `All ${regionProtocolTotal} protocols`}</span>
           <ArrowRight className="h-3 w-3 rtl:-scale-x-100" />
          </Link>
         ) : null}
        </div>
       </article>
      ) : null}
     </section>
    ) : null}

    {clinicalVideos.length > 0 ? (
     <section id="clinical-videos" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
       <div>
        <h2 className="text-2xl font-black text-ink">{isAr ? 'تمارين تأهيلية مصورة لنفس العضلات' : 'Clinical video exercises for the same muscles'}</h2>
        <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
         {isAr
          ? 'من مكتبة التشريح: العضلات نفسها التي تستهدفها تمارين هذه المنطقة، بتمارين تأهيلية بالفيديو والإرشاد داخل صفحة كل عضلة.'
          : 'From the anatomy library: the same muscles this region trains, with guided rehab videos inside each muscle page.'}
        </p>
       </div>
       <Link to={navigationPaths.anatomy(lang)} className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
        <span>{isAr ? 'مكتبة التشريح' : 'Anatomy library'}</span>
        <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
       </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
       {clinicalVideos.map(({muscleSlug, exercise}) => {
        const muscleHref = `${navigationPaths.anatomy(lang)}/${muscleSlug}`;
        return (
         <Link
          key={exercise.id}
          to={muscleHref}
          className="group rounded-2xl border border-line bg-white dark:bg-[#17140f] p-5 transition hover:-translate-y-0.5 hover:border-ink/30"
         >
          <div className="flex items-center justify-between gap-2">
           <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
            {muscleLabelByHref.get(muscleHref) || muscleSlug}
           </div>
           {exercise.youtube_id ? (
            <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
             <Play className="h-2.5 w-2.5 fill-current" />
             <span>{isAr ? 'فيديو' : 'Video'}</span>
            </span>
           ) : null}
          </div>
          <div className="mixed-text mt-3 text-lg font-black leading-8 text-ink">
           {safeText(isAr ? exercise.name_ar || exercise.name : exercise.name)}
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink transition group-hover:text-gold-ink">
           <span>{isAr ? 'افتح في مكتبة التشريح' : 'Open in the anatomy library'}</span>
           <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </div>
         </Link>
        );
       })}
      </div>
     </section>
    ) : null}

    {rehabConfig && visibleRelatedInjuries.length > 0 ? (
     <section id="related-injuries" className="space-y-5">
      <div>
       <h2 className="text-2xl font-black text-ink">{isAr ? 'إصابات مرتبطة بهذا التأهيل' : 'Related injury pages'}</h2>
       <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
        {isAr
         ? 'هذه الروابط تجمع بين صفحة التأهيل العامة وصفحات الإصابات الأقرب لها، حتى يقرأ المستخدم التمرين داخل سياق إصابة أو مرحلة تعافٍ أكثر دقة.'
         : 'These links connect the general rehab page with the injury guides most likely to need this exercise focus, giving users more condition-specific context.'}
       </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
       {visibleRelatedInjuries.map((injury) => (
        <Link
         key={injury.id}
         to={`/${lang}/injuries/${injury.slug}`}
         className="group rounded-2xl border border-line bg-white dark:bg-[#17140f] p-5 transition hover:-translate-y-0.5 hover:border-ink/30"
        >
         <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
          {isAr ? 'صفحة إصابة' : 'Injury guide'}
         </div>
         <div className="mixed-text mt-3 text-lg font-black leading-8 text-ink">
          {safeText(injury.name)}
         </div>
         <div className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
          {safeText(`${injury.category} • ${injury.bodyRegion}`)}
         </div>
         <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-ink transition group-hover:text-gold-ink">
          <span>{isAr ? 'افتح دليل الإصابة' : 'Open injury guide'}</span>
          <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
         </div>
        </Link>
       ))}
      </div>
     </section>
    ) : null}

    <section className="space-y-5">
     <div className="flex items-center justify-between gap-4">
      <div>
       <h2 className="text-2xl font-black text-ink">{isAr ? 'أنظمة مناسبة لهذه المنطقة' : 'Related training systems'}</h2>
       <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
        {isAr ? 'كل نظام من دول له صفحة مفصلة وخطة أسبوعية وروابط مباشرة للتمارين.' : 'Each system below has its own detail page, weekly template, and direct exercise links.'}
       </p>
      </div>
      <Link to={navigationPaths.exerciseSystems(lang)} className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-ink/30 hover:text-gold-ink">
       <span>{isAr ? 'كل الأنظمة' : 'All systems'}</span>
       <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
      </Link>
     </div>

     <div className="grid gap-4 lg:grid-cols-3">
      {systems.map((system) => (
       <div key={system.id} className="space-y-3">
        <TrainingSystemCard system={system} isAr={isAr} />
        <Link to={navigationPaths.exerciseSystemDetail(lang, system.id)} className="inline-flex items-center gap-2 text-sm font-semibold text-gold-ink transition hover:text-gold-ink">
         <span>{isAr ? 'افتح صفحة النظام' : 'Open system page'}</span>
         <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
        </Link>
       </div>
      ))}
     </div>
    </section>

    <section id="region-exercises" className="space-y-5">
     <div>
      <h2 className="text-2xl font-black text-ink">{isAr ? `كل تمارين ${label}` : `All ${EXERCISE_FINDER_STATIC_LABELS[region]} exercises`}</h2>
      <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
       {isAr
        ? 'القائمة هنا مخصصة بالكامل لهذه المنطقة، مع ملاحظات تقنية وتفاصيل إضافية عند الفتح.'
        : 'This page collects the full exercise library for the region, with technique notes and expandable details.'}
      </p>
     </div>
     <div className="grid gap-4 xl:grid-cols-2">
      {exercises.map((exercise) => (
       <ExerciseCard key={exercise.name} exercise={exercise} isAr={isAr} />
      ))}
     </div>
    </section>

    {systems.length > 0 ? (
     <section className="space-y-5">
      <div>
       <h2 className="text-2xl font-black text-ink">{isAr ? 'مثال ربط مع الخطة الأسبوعية' : 'Linked weekly plan example'}</h2>
       <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">
        {isAr
         ? 'الجزء ده يوضح كيف ترتبط تمارين هذه المنطقة مباشرة بأسبوع تدريبي حقيقي.'
         : 'This section shows how the region connects to a real weekly training structure.'}
       </p>
      </div>
      {systems.slice(0, 1).map((system) => {
       const plan = getWeeklyPlanForSystem(system.id);
       if (!plan) return null;
       return <WeeklyPlanCard key={system.id} title={system.title} titleAr={system.titleAr} plan={plan} isAr={isAr} lang={lang} />;
      })}
     </section>
    ) : null}
   </div>
  </PageLayout>
 );
}
