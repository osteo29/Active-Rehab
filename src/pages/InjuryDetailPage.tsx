import {lazy, Suspense, useEffect, useState} from 'react';
import {Activity, AlertTriangle, ArrowRight, CheckCircle2, ChevronDown, Clock3, LockKeyhole, Pill, Play, Printer, ShieldAlert, Sparkles, Stethoscope, Tags, Library} from 'lucide-react';
import {Link, Navigate, useParams, useSearchParams} from 'react-router-dom';
import {guidelineBasisByInjury} from '../services/guidelineBasis';
import {translateNutritionText} from '../services/injuryI18n/translateNutrition';
import Seo from '../components/seo/Seo';
import {getCurrentUser, isSupabaseConfigured, onSupabaseAuthChange, type User} from '../lib/supabase';
import type {InjuryPhase, InjuryProtocol} from '../services/injuryDatabase';
import {getInjuryExerciseLinks} from '../services/injuryExerciseLinks';
import {getMuscleLinksForSlugs, getMuscleSlugsForBodyRegion, getMusclesForBodyRegion} from '../services/crossLinks';
import {getVideoExercisesForMuscles} from '../services/exerciseBiomechanicsService';
import {getNutritionGoalMatches} from '../services/injuryNutritionMatcher';
import {getInjuryRehabLinks} from '../services/injuryRehabLinks';
import {getRehabStagePlans} from '../services/injuryRehabProtocols';
import {
  translateExerciseLabel,
  translatePhaseDuration,
  translatePhaseLabel,
} from '../services/injuryI18n/translateLabels';
import {isTruncatedClinicalLine, translateClinicalList, translateClinicalText} from '../services/injuryI18n/translateClinicalText';
import {PROTOCOL_UNIQUE_COPY} from '../services/injuryI18n/protocolUniqueCopy.generated';
import ProtocolPrintSheet from '../components/injury/ProtocolPrintSheet';
import {translateActivityContext, translateInjury} from '../services/injuryI18n';
import {
  getCatalogInjuries,
  getInjuryProtocolBySlugWithFallback,
  type InjuryCatalogEntry,
  type InjuryCatalogSource,
} from '../services/injuryService';
import {INJURY_CANONICAL_PARENT_MAP} from '../services/seoAliases';
import {decodeMojibake} from '../services/textEncoding';
import {buildAbsoluteUrl} from '../services/site';
import {
  injuryBadge,
  injuryHeading,
  injuryHeroShell,
  injuryHeroTitle,
  injuryPanel,
  injuryPanelInset,
  injuryPanelMuted,
  injuryStatCard,
  injurySubtle,
  injuryTitle,
} from './injuryPageStyles';
import ConnectedRail from '../components/library/ConnectedRail';
import {findLibraryExerciseForPlan} from '../services/exerciseNameIndex';
import PageLayout from './PageLayout';
import {navigationPaths} from '../utils/langUrlHelper';
import usePreferredLang from './usePreferredLang';
import {useMyRecovery} from '../hooks/useMyRecovery';
import Breadcrumbs from '../components/common/Breadcrumbs';

const DrugNutrientChecker = lazy(() => import('../components/ai/DrugNutrientChecker'));

function normalizeCopy(value: string) {
  return decodeMojibake(value);
}

function normalizeStringList(items?: string[] | null) {
  return (items || []).map(normalizeCopy).filter(Boolean);
}

function buildPath(id: string, lang: string) {
  return `/${lang}/injuries/${id.replace(/_/g, '-')}`;
}

function getSourceMeta(source: InjuryCatalogSource, isAr: boolean) {
  if (source === 'supabase') {
    return {
      label: isAr ? 'متصل بقاعدة البيانات' : 'Live Supabase data',
      description: isAr
        ? 'الصفحة معروضة من نفس بيانات الباك إند الحالية.'
        : 'This page is rendering from the current backend protocol record.',
      className:
        'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-200',
    };
  }

  if (source === 'generated') {
    return {
      label: isAr ? 'بروتوكول مستورد' : 'Imported generated protocol',
      description: isAr
        ? 'تم استخدام البروتوكول المستورد مع تغذية وربط محليين عند الحاجة.'
        : 'The imported protocol is being used, with local nutrition enrichment when needed.',
      className:
        'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-950/50 dark:text-sky-200',
    };
  }

  return {
    label: isAr ? 'وضع احتياطي محلي' : 'Local fallback',
    description: isAr
      ? 'تعذر الوصول للسجل البعيد، لذلك تم استخدام نسخة محلية للحفاظ على تماسك الصفحة.'
      : 'The remote record was unavailable, so the page is using the local fallback to stay consistent.',
    className:
      'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/50 dark:text-amber-200',
  };
}

type ExercisePlanCardProps = {
  plan: import('../services/injuryDatabase').ExercisePlan;
  isAr: boolean;
  panelClass: string;
  libraryHref?: string | null;
};

function ExercisePlanCard({plan, isAr, panelClass, libraryHref}: ExercisePlanCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const tags = (plan.alternatives || []).map(normalizeCopy).filter(Boolean);
  const hasDetails = tags.length > 0 || (plan.cues?.length ?? 0) > 0;

  return (
    <div
      className={`${panelClass} ${hasDetails ? 'cursor-pointer transition hover:border-line hover:shadow-md' : ''}`}
      onClick={hasDetails ? () => setIsOpen((v) => !v) : undefined}
      role={hasDetails ? 'button' : undefined}
      tabIndex={hasDetails ? 0 : undefined}
      onKeyDown={
        hasDetails
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen((v) => !v);
              }
            }
          : undefined
      }
      aria-expanded={hasDetails ? isOpen : undefined}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-lg font-black text-ink">{normalizeCopy(translateExerciseLabel(plan.label, isAr ? 'ar' : 'en'))}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {plan.sets ? (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line dark:bg-[#17140f] dark:text-ink-soft">
                {isAr ? 'الجرعة' : 'Dose'}: <span className="num">{normalizeCopy(plan.sets)}</span>
              </span>
            ) : null}
            {plan.reps ? (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line dark:bg-[#17140f] dark:text-ink-soft">
                {isAr ? 'العدّات' : 'Reps'}: <span className="num">{normalizeCopy(plan.reps)}</span>
              </span>
            ) : null}
            {plan.rest ? (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line dark:bg-[#17140f] dark:text-ink-soft">
                {isAr ? 'الراحة' : 'Rest'}: <span className="num">{normalizeCopy(plan.rest)}</span>
              </span>
            ) : null}
            {plan.equipment ? (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line dark:bg-[#17140f] dark:text-ink-soft">
                {isAr ? 'الأداة' : 'Equipment'}: {normalizeCopy(plan.equipment)}
              </span>
            ) : null}
          </div>
          {libraryHref ? (
            <Link
              to={libraryHref}
              onClick={(event) => event.stopPropagation()}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-ink transition hover:text-ink"
            >
              <Library className="h-3.5 w-3.5" />
              {isAr ? 'افتح التمرين في مكتبة التمارين' : 'Open in the exercise library'}
            </Link>
          ) : null}
        </div>
        {hasDetails ? (
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-gold-ink">
            {isOpen ? (isAr ? 'إخفاء' : 'Hide') : (isAr ? 'التفاصيل' : 'Details')}
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </span>
        ) : null}
      </div>

      {isOpen && plan.cues?.length ? (
        <div className="mt-4">
          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">
            {isAr ? 'ملاحظات التنفيذ' : 'Execution cues'}
          </div>
          {renderBulletList(plan.cues.map(normalizeCopy), 'accent')}
        </div>
      ) : null}

      {isOpen && tags.length ? (
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">
            <Tags className="h-3 w-3" />
            {isAr ? 'الوسوم' : 'Tags'}
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full bg-paper-deep/60 px-3 py-1 text-xs font-semibold text-ink-soft dark:bg-white/5 dark:text-ink-soft">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function renderBulletList(items: string[], tone: 'neutral' | 'success' | 'warning' | 'accent') {
  const dotClass =
    tone === 'success'
      ? 'text-emerald-500'
      : tone === 'warning'
        ? 'text-amber-500'
        : tone === 'accent'
          ? 'text-gold-ink'
          : 'text-ink-soft/80';

  return (
    <ul className="space-y-3 text-sm text-ink-soft">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className={`mt-1 text-base leading-none ${dotClass}`}>•</span>
          <span className="leading-7">{normalizeCopy(item)}</span>
        </li>
      ))}
    </ul>
  );
}

function PhaseSummaryCard({
  phase,
  index,
  active,
  isAr,
  locked,
  onClick,
}: {
  phase: InjuryPhase;
  index: number;
  active: boolean;
  isAr: boolean;
  locked: boolean;
  onClick: () => void;
}) {
  const summaryLine = (() => {
    const goalText = normalizeCopy(phase.goals[0] || '');
    if (!isAr) {
      const englishLine = phase.focus ? normalizeCopy(phase.focus) : goalText;
      return isTruncatedClinicalLine(englishLine) ? '' : englishLine;
    }
    const raw = normalizeCopy(phase.focus || phase.goals[0] || '');
    if (/[\u0600-\u06FF]/.test(raw)) return raw;
    const translated = translateClinicalText(raw, 'markers', 'ar');
    if (translated !== raw) return translated;
    const goal = translateClinicalText(goalText, 'goals', 'ar');
    // No reviewed Arabic for this line yet: leave it out rather than repeat the
    // protocol overview on every card.
    return goal !== goalText ? goal : '';
  })();

  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-4 text-start transition ${
        active
          ? 'border-ink bg-ink text-paper'
          : 'border-line bg-white text-ink hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-[#17140f] dark:text-ink dark:hover:bg-paper-deep/60'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className={`text-xs font-bold uppercase tracking-[0.18em] ${active ? 'text-white/80' : 'text-ink-soft/80'}`}>
          {isAr ? `المرحلة ${index + 1}` : `Phase ${index + 1}`}
        </div>
        <div className="flex items-center gap-2">
          {locked ? <LockKeyhole className={`h-3.5 w-3.5 ${active ? 'text-white/80' : 'text-amber-500'}`} /> : null}
          {normalizeCopy(translatePhaseDuration(phase.duration, isAr ? 'ar' : 'en')) ? (
            <div className={`text-xs ${active ? 'text-white/80' : 'text-ink-soft'}`}>
              {normalizeCopy(translatePhaseDuration(phase.duration, isAr ? 'ar' : 'en'))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="mt-2 text-base font-black">{normalizeCopy(translatePhaseLabel(phase.label, isAr ? 'ar' : 'en'))}</div>
      {summaryLine ? (
        <div className={`mt-2 text-sm leading-6 ${active ? 'text-white/90' : 'text-ink-soft'}`}>{summaryLine}</div>
      ) : null}
    </button>
  );
}

function LockedProtocolGate({
  lang,
  isAr,
}: {
  lang: 'en' | 'ar';
  isAr: boolean;
}) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-ink/45 p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-xl rounded-2xl border border-white/20 bg-white/95 p-6 text-center shadow-2xl ">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <LockKeyhole className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-xl font-black text-ink">
          {isAr ? 'افتح باقي البروتوكول بالحساب' : 'Unlock the rest of this protocol'}
        </h3>
        <p className="mt-3 text-sm leading-7 text-ink-soft">
          {isAr
            ? 'أول مرحلتين ظاهرين بالكامل. باقي المراحل ومحتوى التغذية متاحين بعد إنشاء حساب أو تسجيل الدخول.'
            : 'The first two phases stay fully visible. The remaining phases and nutrition guidance unlock after signup or sign in.'}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={`${navigationPaths.auth(lang)}?mode=signup`}
            className="inline-flex items-center justify-center rounded-2xl bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
          >
            {isAr ? 'إنشاء حساب' : 'Create account'}
          </Link>
          <Link
            to={`${navigationPaths.auth(lang)}?mode=signin`}
            className="inline-flex items-center justify-center rounded-2xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink-soft transition hover:border-line hover:text-ink"
          >
            {isAr ? 'تسجيل الدخول' : 'Sign in'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function InjuryDetailPage() {
  const {slug = ''} = useParams();
  const [searchParams] = useSearchParams();
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  // `?print=1` opens the patient sheet directly, so the home page can link straight to it.
  const [printMode, setPrintMode] = useState(() => searchParams.get('print') === '1');
  const [injury, setInjury] = useState<InjuryProtocol | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [catalogInjuries, setCatalogInjuries] = useState<InjuryCatalogEntry[]>([]);
  const [protocolSource, setProtocolSource] = useState<InjuryCatalogSource>('local');
  const [activeTab, setActiveTab] = useState<number>(0);
  const {isInjuryTracked, startJourney, getJourneyBySlug} = useMyRecovery();

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      const [result, catalog] = await Promise.all([
        getInjuryProtocolBySlugWithFallback(slug, lang),
        getCatalogInjuries(lang),
      ]);

      if (!active) return;
      setInjury(result.injury);
      setProtocolSource(result.source);
      setCatalogInjuries(catalog.injuries);
      setLoading(false);
    };

    void load();
    return () => {
      active = false;
    };
  }, [lang, slug]);

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      if (!isSupabaseConfigured) return;
      try {
        const currentUser = await getCurrentUser();
        if (mounted) setUser(currentUser);
      } catch {
        if (mounted) setUser(null);
      }
    };

    void loadUser();

    const subscription = isSupabaseConfigured
      ? onSupabaseAuthChange((_, session) => {
          if (!mounted) return;
          setUser(session?.user || null);
        }).data.subscription
      : null;

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const phaseCount = injury?.phases?.length ?? 0;
    if (injury && activeTab > phaseCount) {
      setActiveTab(0);
    }
  }, [injury, activeTab]);

  if (!injury && !loading) {
    return <Navigate to={`/${lang}/injuries`} replace />;
  }

  if (!injury) {
    return (
      <PageLayout title={isAr ? 'جارٍ تحميل البروتوكول' : 'Loading protocol'} hideTitle wide flat libraryNav>
        <div className={`${injuryPanelMuted} text-sm text-ink-soft dark:text-ink-soft/80`}>
          {isAr ? 'جارٍ تحميل تفاصيل الإصابة...' : 'Loading injury details...'}
        </div>
      </PageLayout>
    );
  }

  const translated = translateInjury(
    {
      slugOrId: injury.id,
      nameEn: injury.name,
      category: injury.category,
      regionEn: injury.bodyRegion,
      overviewEn: injury.overview || '',
      phaseCount: injury.phases?.length ?? 0,
    },
    lang,
  );
  const injuryDisplayName = translated.name;
  const categoryDisplay = translated.category;
  const bodyRegionDisplay = translated.bodyRegion;
  const localizedOverview = translated.overview;
  // Per-protocol copy built from this protocol's own record; only protocols that have it use it.
  const uniqueCopy = PROTOCOL_UNIQUE_COPY[(injury?.id || '').replace(/_/g, '-')]?.[isAr ? 'ar' : 'en'];
  const phases = injury.phases || [];
  const printPlans = getRehabStagePlans(injury, lang);
  const redFlags = translateClinicalList(normalizeStringList(injury.redFlags), 'redFlags', isAr ? 'ar' : 'en');
  const commonIn = (injury.commonIn || [])
    .map((item) => translateActivityContext(normalizeCopy(item), lang))
    .filter(Boolean);
  const nt = (value: string) => normalizeCopy(translateNutritionText(normalizeCopy(value), isAr ? 'ar' : 'en'));
  const medicationNotes = [...normalizeStringList(injury.safetyNotes?.medications), ...normalizeStringList(injury.safetyNotes?.supplements)].map(nt);
  const symptoms = normalizeStringList(injury.pageContent?.symptoms);
  const rehabNotes = normalizeStringList(injury.pageContent?.rehabNotes);
  const isNutritionTab = activeTab === phases.length;
  const currentPhase = !isNutritionTab ? phases[activeTab] : null;
  const sourceMeta = getSourceMeta(protocolSource, isAr);
  const totalExercisePlans = phases.reduce((count, phase) => count + (phase.exercisePlans?.length || 0), 0);
  const phasesWithNutrition = phases.filter(
    (phase) => phase.nutritionFocus?.length || phase.recommendedFoods?.length || phase.supplements?.length,
  ).length;
  const phasesWithExercises = phases.filter((phase) => (phase.exercisePlans?.length || 0) > 0).length;
  const isLockedPhase = activeTab >= 2 && activeTab < phases.length && !user;
  const isLockedNutritionTab = activeTab === phases.length && phases.length > 2 && !user;
  const showLockedOverlay = isLockedPhase || isLockedNutritionTab;
  const nutritionGoalMatches = currentPhase ? getNutritionGoalMatches(injury, currentPhase).slice(0, 4) : [];

  const isTracked = isInjuryTracked(injury.id);
  const activeJourneyRecord = getJourneyBySlug(injury.id);

  const relatedInjuries = catalogInjuries
    .filter((item) => item.id !== injury.id)
    .filter((item) => item.category === categoryDisplay || item.bodyRegion === bodyRegionDisplay)
    .slice(0, 6);

  // Previous and next inside the same body region, in catalog order.
  const regionSiblings = catalogInjuries.filter((item) => item.bodyRegion === bodyRegionDisplay);
  const siblingIndex = regionSiblings.findIndex((item) => item.id === injury.id);
  const previousInRegion = siblingIndex > 0 ? regionSiblings[siblingIndex - 1] : null;
  const nextInRegion =
    siblingIndex >= 0 && siblingIndex < regionSiblings.length - 1 ? regionSiblings[siblingIndex + 1] : null;

  const relatedExerciseLinks = getInjuryExerciseLinks({
    injuryId: injury.id,
    bodyRegion: injury.bodyRegion,
    lang,
  });

  const regionMuscleSlugs = getMuscleSlugsForBodyRegion(injury.bodyRegion);
  const relatedMuscleLinks = getMusclesForBodyRegion(injury.bodyRegion, lang, 6);
  const muscleLabelBySlug = new Map(
    getMuscleLinksForSlugs(regionMuscleSlugs, lang).map((link) => [link.href.split('/').pop() || '', link.label]),
  );
  const guidedVideoExercises = getVideoExercisesForMuscles(regionMuscleSlugs, 3);

  const relatedRehabLinks = getInjuryRehabLinks({
    injuryId: injury.id,
    bodyRegion: injury.bodyRegion,
    lang,
  });

  const askPhasePrompt = isAr
    ? `أنا في مرحلة التعافي من ${injuryDisplayName}. اشرح لي ماذا أركز عليه الآن، ما التمارين المناسبة، ومتى أستطيع الانتقال للمرحلة التالية؟`
    : `I am recovering from ${injuryDisplayName}. Explain what I should focus on now, which exercises fit this phase, and when I can move to the next phase.`;
  const askPhaseLink = `/${lang}/assistant?prompt=${encodeURIComponent(askPhasePrompt)}`;

  const liveFaq = injury.pageContent?.faq || [];
  const liveFaqIsArabic = liveFaq.some((item) => /[\u0600-\u06FF]/.test(`${item.q} ${item.a}`));
  const arabicFaq = [
    {
      q: 'ما هو الهدف الأساسي من هذا البروتوكول؟',
      a: 'التدرج الآمن في التحميل وإعادة الأنسجة لطبيعتها لتجنب الإصابة مرة أخرى.',
    },
    {
      q: 'كم عدد التمارين في هذا المسار؟',
      a: `يضم هذا المسار ${totalExercisePlans} تمرينًا في المراحل الظاهرة، مع الجرعات والملاحظات والاحتياطات ومعايير التقدم حيث تتوفر.`,
    },
    {
      q: 'متى أراجع طبيبًا؟',
      a: 'إذا زاد الألم بشكل حاد، أو ظهر تورم مفاجئ، أو عدم استقرار ملحوظ في المفصل.',
    },
  ];
  const englishFaq = [
    {
      q: 'What is the main goal of this protocol?',
      a: 'Gradual safe loading and restoring tissue capacity to prevent re-injury.',
    },
    {
      q: 'When should I see a doctor?',
      a: 'If you experience sharp pain, sudden swelling, or noticeable joint instability.',
    },
  ];
  // The FAQ comes from stored page content that is written in English; an Arabic page shows
  // reviewed Arabic questions instead of leaving the English ones on the page.
  const faqItems = isAr ? (liveFaqIsArabic ? liveFaq : arabicFaq) : liveFaq.length ? liveFaq : englishFaq;

  const canonicalParentId = INJURY_CANONICAL_PARENT_MAP[injury.id];
  const canonicalInjuryId =
    canonicalParentId && catalogInjuries.some((item) => item.id === canonicalParentId)
      ? canonicalParentId
      : injury.id;
  const canonicalPath = buildPath(canonicalInjuryId, lang);
  const labels = {
    title: isAr ? `بروتوكول ${injuryDisplayName}` : `${injuryDisplayName} Recovery Protocol`,
    description: isAr
      ? `خطة علاج وتأهيل متدرجة لـ ${injuryDisplayName} تشمل التمارين، التغذية، والمحاذير في كل مرحلة.`
      : `A phased rehab plan for ${injuryDisplayName} including exercises, nutrition support, and safety guidance.`,
  } as const;

  const hreflangs = [
    {lang: 'en', href: buildAbsoluteUrl(buildPath(canonicalInjuryId, 'en'))},
    {lang: 'ar', href: buildAbsoluteUrl(buildPath(canonicalInjuryId, 'ar'))},
  ];
  const canonicalUrl = buildAbsoluteUrl(canonicalPath);
  const structuredData = [
    {
      id: `injury-page-${canonicalInjuryId}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: labels.title,
        description: labels.description,
        url: canonicalUrl,
        inLanguage: lang,
        about: {
          '@type': 'MedicalCondition',
          name: injuryDisplayName,
          bodyLocation: bodyRegionDisplay,
        },
      },
    },
    {
      id: `injury-breadcrumb-${canonicalInjuryId}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isAr ? 'الرئيسية' : 'Home',
            item: buildAbsoluteUrl(`/${lang}/`),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isAr ? 'الإصابات' : 'Injuries',
            item: buildAbsoluteUrl(navigationPaths.injuries(lang)),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: injuryDisplayName,
            item: canonicalUrl,
          },
        ],
      },
    },
    {
      id: `injury-faq-${canonicalInjuryId}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: normalizeCopy(item.q),
          acceptedAnswer: {
            '@type': 'Answer',
            text: normalizeCopy(item.a),
          },
        })),
      },
    },
  ];

  if (printMode) {
    return (
      <PageLayout title={labels.title} hideTitle wide flat libraryNav>
        <ProtocolPrintSheet
          injury={injury}
          displayName={injuryDisplayName}
          plans={printPlans}
          lang={lang}
          onDone={() => setPrintMode(false)}
        />
      </PageLayout>
    );
  }

  return (
    <>
      <Seo
        title={labels.title}
        description={uniqueCopy ? uniqueCopy.description : labels.description}
        canonicalPath={canonicalPath}
        structuredData={structuredData}
        hreflangs={hreflangs}
      />
      <PageLayout title={labels.title} hideTitle wide flat libraryNav>
        <div className="space-y-8 not-prose">
          <section className={injuryHeroShell}>
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5">
                <Breadcrumbs
                  isAr={isAr}
                  crumbs={[
                    {label: isAr ? 'الرئيسية' : 'Home', href: `/${lang}/`},
                    {label: isAr ? 'البروتوكولات' : 'Protocols', href: `/${lang}/injuries`},
                    {label: bodyRegionDisplay, href: `/${lang}/injuries?region=${encodeURIComponent(injury.bodyRegion || '')}`},
                    {label: injuryDisplayName},
                  ]}
                />
                <div>
                  <h1 className={injuryHeroTitle}>{injuryDisplayName}</h1>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-soft sm:text-base">
                    {uniqueCopy ? uniqueCopy.intro : normalizeCopy(localizedOverview)}
                  </p>
                  {uniqueCopy?.faq.length ? (
                    <div className="mt-6 max-w-3xl space-y-3">
                      <h2 className="text-sm font-black uppercase tracking-[0.16em] text-ink-soft/80">
                        {isAr ? 'أسئلة عن هذا البروتوكول' : 'Questions about this protocol'}
                      </h2>
                      <dl className="space-y-3">
                        {uniqueCopy.faq.map((item) => (
                          <div key={item.q} className="rounded-xl border border-line bg-white/60 p-3 dark:bg-white/5">
                            <dt className="text-sm font-bold text-ink">{item.q}</dt>
                            <dd className="mt-1 text-sm leading-7 text-ink-soft">{item.a}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className={injuryBadge}>{categoryDisplay}</span>
                  <span className={injuryBadge}>{bodyRegionDisplay}</span>
                  <span className={injuryBadge}>
                    {phases.length} {isAr ? 'مراحل' : 'phases'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPrintMode(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-bold text-ink transition hover:border-ink/30"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    {isAr ? 'طباعة البروتوكول' : 'Print protocol'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {isTracked ? (
                    <Link
                      to={navigationPaths.dashboard(lang)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-health-green px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-health-green-dark"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {isAr
                          ? `الإصابة قيد المتابعة (المرحلة ${activeJourneyRecord?.currentPhase || 1}) - افتح لوحة المتابعة`
                          : `Currently Tracking (Phase ${activeJourneyRecord?.currentPhase || 1}) - Open Dashboard`}
                      </span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        startJourney({
                          injurySlug: injury.id,
                          injuryName: injury.name,
                          injuryNameAr: injuryDisplayName,
                          bodyRegion: bodyRegionDisplay,
                          totalPhases: phases.length || 3,
                        });
                      }}
                      className="btn btn-gold inline-flex items-center gap-2 px-5 py-3 text-sm font-bold"
                    >
                      <Activity className="h-4 w-4" />
                      <span>
                        {isAr ? 'ابدأ خطة التعافي لهذه الإصابة في ملفي' : 'Track this Injury in My Recovery'}
                      </span>
                    </button>
                  )}
                </div>

                {isTracked ? (
                  <div className="max-w-sm">
                    <div className="flex items-center justify-between text-xs font-bold text-ink-soft">
                      <span>
                        {isAr
                          ? `المرحلة ${activeJourneyRecord?.currentPhase || 1} من ${phases.length || activeJourneyRecord?.totalPhases || 1}`
                          : `Phase ${activeJourneyRecord?.currentPhase || 1} of ${phases.length || activeJourneyRecord?.totalPhases || 1}`}
                      </span>
                      <span className="text-gold-ink">
                        {Math.round(
                          ((activeJourneyRecord?.currentPhase || 1) /
                            (phases.length || activeJourneyRecord?.totalPhases || 1)) *
                            100,
                        )}
                        %
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-deep dark:bg-white/10">
                      <div
                        className="phase-progress h-full rounded-full bg-gold-ink"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round(
                              ((activeJourneyRecord?.currentPhase || 1) /
                                (phases.length || activeJourneyRecord?.totalPhases || 1)) *
                                100,
                            ),
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className={injuryStatCard}>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'ملخص الخطة' : 'Plan focus'}</div>
                    <div className="mt-2 text-sm font-semibold leading-6 text-ink-soft">
                      {isAr
                        ? phases.length
                          ? `${phases.length} ${phases.length <= 10 ? 'مراحل تأهيلية' : 'مرحلة تأهيلية'} لمنطقة ${bodyRegionDisplay} تشمل ${totalExercisePlans} تمرينًا تفصيليًا، مع أهداف ومحاذير وقواعد تدرّج لكل مرحلة.`
                          : 'تدرّج تأهيلي منظم.'
                        : normalizeCopy(injury.rehabSummary || (currentPhase?.focus || ''))}
                    </div>
                  </div>
                  <div className={injuryStatCard}>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'المخاطر المهمة' : 'Red flags'}</div>
                    <div className="mt-2 text-2xl font-black text-ink">{redFlags.length}</div>
                  </div>
                  <div className={injuryStatCard}>
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'مراحل الخطة' : 'Plan phases'}</div>
                    <div className="mt-2 text-2xl font-black text-ink">{phases.length}</div>
                  </div>
                </div>

                {commonIn.length > 0 ? (
                  <div>
                    <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">
                      {isAr ? 'شائعة في' : 'Common in'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {commonIn.map((item) => (
                        <span key={item} className="rounded-full border border-line bg-paper-deep/60 px-3 py-1 text-sm font-medium text-gold-ink">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-line bg-ink p-4 text-paper shadow-lg ">
                    <div className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">{isAr ? 'التمارين المسجلة' : 'Logged exercises'}</div>
                    <div className="mt-2 text-3xl font-black">{totalExercisePlans}</div>
                    <div className="mt-2 text-sm text-white/70">
                      {isAr ? 'إجمالي التمارين التفصيلية عبر كل المراحل' : 'Detailed exercise entries across all phases'}
                    </div>
                  </div>
                  <div className={injuryStatCard}>
                    <div className={injurySubtle}>{isAr ? 'مراحل التمارين' : 'Exercise phases'}</div>
                    <div className="mt-2 text-3xl font-black text-ink">{phasesWithExercises}</div>
                    <div className="mt-2 text-sm text-ink-soft dark:text-ink-soft/80">
                      {isAr ? 'مراحل فيها وصف حركي عملي' : 'Phases with actionable exercise plans'}
                    </div>
                  </div>
                  <div className={injuryStatCard}>
                    <div className={injurySubtle}>{isAr ? 'مراحل التغذية' : 'Nutrition phases'}</div>
                    <div className="mt-2 text-3xl font-black text-ink">{phasesWithNutrition}</div>
                    <div className="mt-2 text-sm text-ink-soft dark:text-ink-soft/80">
                      {isAr ? 'مراحل فيها دعم غذائي أو مكملات' : 'Phases with nutrition or supplement guidance'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-line bg-ink p-6 text-paper shadow-xl ">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                    <Sparkles className="h-4 w-4 text-gold-ink" />
                    <span>{isAr ? 'المرحلة الحالية' : 'Current focus'}</span>
                  </div>
                  <div className="mt-4 text-2xl font-black">
                    {isNutritionTab
                      ? isAr
                        ? 'التغذية والمكملات'
                        : 'Nutrition and supplements'
                      : currentPhase
                        ? normalizeCopy(translatePhaseLabel(currentPhase.label, isAr ? 'ar' : 'en'))
                        : ''}
                  </div>
                  <div className="mt-3 text-sm leading-7 text-white/75">
                    {isNutritionTab
                      ? isAr
                        ? 'راجع نقاط التغذية، الوجبات، والمكملات الآمنة خلال التعافي.'
                        : 'Review recovery nutrition, meal examples, and supplement safety.'
                      : isAr
                        ? /[\u0600-\u06FF]/.test(currentPhase?.focus || '')
                          ? normalizeCopy(currentPhase?.focus || '')
                          : localizedOverview
                        : [currentPhase?.focus, currentPhase?.goals?.[0]].map((line) => normalizeCopy(line || '')).find((line) => line && !isTruncatedClinicalLine(line)) || ''}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to={askPhaseLink}
                      className="inline-flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-ink"
                    >
                      {isAr ? 'اسأل المساعد' : 'Ask the assistant'}
                      <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveTab(phases.length)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white/90 transition hover:bg-white/10"
                    >
                      <Pill className="h-4 w-4" />
                      {isAr ? 'افتح التغذية' : 'Open nutrition'}
                    </button>
                  </div>
                </div>

                {redFlags.length > 0 ? (
                  <div className="rounded-[1.6rem] border border-amber-200 bg-amber-50 p-5 shadow-sm dark:border-amber-500/40 dark:bg-amber-950/50">
                    <div className="mb-3 flex items-center gap-2 text-sm font-black text-amber-900 dark:text-amber-200">
                      <AlertTriangle className="h-4 w-4" />
                      <span>{isAr ? 'علامات تستدعي الانتباه' : 'Watch-outs'}</span>
                    </div>
                    {renderBulletList(redFlags, 'warning')}
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          <ConnectedRail
            lang={lang}
            groups={[
              {
                key: 'exercises',
                title: isAr ? 'تمارين هذه المنطقة' : 'Exercises for this region',
                links: relatedExerciseLinks.map((item) => ({label: item.label, href: item.href})),
              },
              {
                key: 'muscles',
                title: isAr ? 'العضلات المستهدفة' : 'Targeted muscles',
                links: relatedMuscleLinks.map((item) => ({label: item.label, href: item.href})),
              },
              {
                key: 'protocols',
                title: isAr ? 'بروتوكولات مشابهة' : 'Similar protocols',
                links: relatedInjuries.map((item) => ({
                  label: item.name,
                  href: navigationPaths.injuryDetail(lang, item.slug || item.id),
                })),
              },
            ]}
          />


          <section className="grid gap-6 xl:grid-cols-[0.32fr_0.68fr]">
            <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
              <div className={`${injuryPanel} p-4`}>
                <div className={`mb-3 ${injuryHeading}`}>{isAr ? 'مراحل التعافي' : 'Recovery phases'}</div>
                <div className="space-y-3">
                  {phases.map((phase, index) => (
                    <PhaseSummaryCard
                      key={phase.id}
                      phase={phase}
                      index={index}
                      active={activeTab === index}
                      isAr={isAr}
                      locked={index >= 2 && !user}
                      onClick={() => setActiveTab(index)}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => setActiveTab(phases.length)}
                    className={`w-full rounded-2xl border px-4 py-4 text-start transition ${
                      isNutritionTab
                        ? 'border-amber-400 bg-amber-500 text-white shadow-lg shadow-amber-500/20'
                        : 'border-line bg-white text-ink hover:border-amber-300 hover:bg-amber-50 dark:border-line dark:bg-[#17140f] dark:text-ink dark:hover:bg-amber-950/40'
                    }`}
                  >
                    <div className={`text-xs font-bold uppercase tracking-[0.18em] ${isNutritionTab ? 'text-white/80' : 'text-ink-soft/80'}`}>
                      {isAr ? 'قسم إضافي' : 'Bonus section'}
                    </div>
                    <div className="mt-2 text-base font-black">{isAr ? 'التغذية والمكملات' : 'Nutrition and supplements'}</div>
                  </button>
                </div>
              </div>

              {(symptoms.length > 0 || rehabNotes.length > 0) && (
                <div className={injuryPanel}>
                  <div className={`mb-4 ${injuryHeading}`}>{isAr ? 'لمحة سريعة' : 'Quick context'}</div>
                  {symptoms.length > 0 ? (
                    <div className="mb-5">
                      <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'الأعراض' : 'Symptoms'}</div>
                      {renderBulletList(symptoms.slice(0, 4), 'neutral')}
                    </div>
                  ) : null}
                  {rehabNotes.length > 0 ? (
                    <div>
                      <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'ملاحظات التأهيل' : 'Rehab notes'}</div>
                      {renderBulletList(rehabNotes.slice(0, 3), 'accent')}
                    </div>
                  ) : null}
                </div>
              )}
            </aside>

            <div className="space-y-6">
              {currentPhase ? (
                <>
                  <section className={`${injuryPanel} relative overflow-hidden`}>
                    <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                      <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft/80">
                          {isAr ? `المرحلة ${activeTab + 1}` : `Phase ${activeTab + 1}`}
                        </div>
                        <h2 className="mt-2 text-2xl font-black text-ink">{normalizeCopy(translatePhaseLabel(currentPhase.label, isAr ? 'ar' : 'en'))}</h2>
                      </div>
                      {normalizeCopy(currentPhase.duration) ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-deep/40 px-4 py-2 text-sm font-semibold text-ink-soft dark:border-line dark:bg-white/5 dark:text-ink-soft">
                          <Clock3 className="h-4 w-4 text-gold-ink" />
                          <span>{normalizeCopy(translatePhaseDuration(currentPhase.duration, isAr ? 'ar' : 'en'))}</span>
                        </div>
                      ) : null}
                    </div>

                    {currentPhase.focus ? (
                      <div className="mt-5 rounded-2xl border border-line bg-paper-deep/50 p-4 text-sm leading-7 text-ink-soft dark:border-line dark:bg-white/5 dark:text-ink-soft">
                        {normalizeCopy(currentPhase.focus)}
                      </div>
                    ) : null}

                      <div className="mt-6 grid gap-4 md:grid-cols-3">
                      <div className={injuryPanelMuted}>
                        <div className="mb-3 flex items-center gap-2 text-sm font-black text-ink">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span>{isAr ? 'الأهداف' : 'Goals'}</span>
                        </div>
                        {renderBulletList(translateClinicalList(currentPhase.goals.map(normalizeCopy), 'goals', isAr ? 'ar' : 'en'), 'success')}
                      </div>
                      <div className={injuryPanelMuted}>
                        <div className="mb-3 flex items-center gap-2 text-sm font-black text-ink">
                          <AlertTriangle className="h-4 w-4 text-amber-500" />
                          <span>{isAr ? 'المحاذير' : 'Precautions'}</span>
                        </div>
                        {renderBulletList(
                          translateClinicalList((currentPhase.cautions?.length ? currentPhase.cautions : [isAr ? 'لا توجد محاذير إضافية.' : 'No extra precautions.']).map(normalizeCopy), 'cautions', isAr ? 'ar' : 'en'),
                          'warning',
                        )}
                      </div>
                      <div className={injuryPanelMuted}>
                        <div className="mb-3 flex items-center gap-2 text-sm font-black text-ink">
                          <Activity className="h-4 w-4 text-gold-ink" />
                          <span>{isAr ? 'الانتقال للمرحلة التالية' : 'Progression markers'}</span>
                        </div>
                        {renderBulletList(
                          translateClinicalList((currentPhase.progressionMarkers?.length
                            ? currentPhase.progressionMarkers
                            : [isAr ? 'حسب تقييم الأخصائي.' : 'Follow clinician guidance.']).map(normalizeCopy), 'markers', isAr ? 'ar' : 'en'),
                          'accent',
                        )}
                      </div>
                    </div>
                    </div>
                    {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                  </section>

                  <section className={`${injuryPanel} relative overflow-hidden`}>
                    <div className="mb-4 flex items-center gap-2 text-sm font-black text-ink">
                      <Sparkles className="h-4 w-4 text-gold-ink" />
                      <span>{isAr ? 'التمارين العلاجية' : 'Therapeutic exercises'}</span>
                    </div>
                    <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                    {currentPhase.exercisePlans?.length ? (
                      <div className="grid gap-4">
                        {currentPhase.exercisePlans.map((plan, idx) => (
                          <ExercisePlanCard
                            key={`${plan.label}-${idx}`}
                            plan={plan}
                            isAr={isAr}
                            panelClass={injuryPanelInset}
                            libraryHref={findLibraryExerciseForPlan(plan.label, lang)?.href ?? null}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-[1.6rem] border border-dashed border-line bg-paper-deep/40 p-6 text-center text-sm text-ink-soft">
                        {isAr
                          ? 'لا توجد تمارين خاصة بهذه المرحلة — تابع تمارين المرحلة السابقة كصيانة حسب توجيهات الأخصائي.'
                          : 'No separate exercises are prescribed for this phase — continue the previous phase\u2019s exercises as maintenance, as guided by your clinician.'}
                      </div>
                    )}
                    </div>
                    {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                  </section>

                  <section className="grid gap-6 lg:grid-cols-2">
                    <div className={`${injuryPanel} relative overflow-hidden`}>
                      <div className="mb-4 text-sm font-black text-ink">{isAr ? 'تغذية هذه المرحلة' : 'Phase nutrition'}</div>
                      <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                      {nutritionGoalMatches.length ? (
                        <div className="mb-5">
                          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">
                            {isAr ? 'أهداف التعافي' : 'Recovery goals'}
                          </div>
                          <div className="grid gap-3">
                            {nutritionGoalMatches.map((goal) => (
                              <div key={goal.key} className={injuryPanelMuted}>
                                <div className="font-bold text-ink">{nt(goal.label)}</div>
                                <p className="mt-2 text-sm leading-7 text-ink-soft dark:text-ink-soft">{nt(goal.reason)}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      {currentPhase.nutritionFocus?.length ? (
                        <div className="mb-5">
                          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'نقاط التركيز' : 'Focus points'}</div>
                          {renderBulletList(currentPhase.nutritionFocus.map(nt), 'accent')}
                        </div>
                      ) : null}
                      {currentPhase.recommendedFoods?.length ? (
                        <div className="mb-5">
                          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'أطعمة مقترحة' : 'Recommended foods'}</div>
                          {renderBulletList(currentPhase.recommendedFoods.map(nt), 'success')}
                        </div>
                      ) : null}
                      {currentPhase.avoidFoods?.length ? (
                        <div>
                          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'يفضل تقليل' : 'Best to reduce'}</div>
                          {renderBulletList(currentPhase.avoidFoods.map(nt), 'warning')}
                        </div>
                      ) : null}
                      </div>
                      {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                    </div>

                    <div className={`${injuryPanel} relative overflow-hidden`}>
                      <div className="mb-4 text-sm font-black text-ink">{isAr ? 'الوجبات والمكملات' : 'Meals and supplements'}</div>
                      <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                      <div className="grid gap-3">
                        {currentPhase.meals.breakfast ? (
                          <div className={`${injuryPanelMuted} text-sm leading-7 text-ink-soft`}>
                            <span className="font-bold text-ink">{isAr ? 'فطور:' : 'Breakfast:'}</span> {nt(currentPhase.meals.breakfast)}
                          </div>
                        ) : null}
                        {currentPhase.meals.lunch ? (
                          <div className={`${injuryPanelMuted} text-sm leading-7 text-ink-soft`}>
                            <span className="font-bold text-ink">{isAr ? 'غداء:' : 'Lunch:'}</span> {nt(currentPhase.meals.lunch)}
                          </div>
                        ) : null}
                        {currentPhase.meals.dinner ? (
                          <div className={`${injuryPanelMuted} text-sm leading-7 text-ink-soft`}>
                            <span className="font-bold text-ink">{isAr ? 'عشاء:' : 'Dinner:'}</span> {nt(currentPhase.meals.dinner)}
                          </div>
                        ) : null}
                      </div>

                      {currentPhase.supplements?.length ? (
                        <div className="mt-5 border-t border-line pt-5">
                          <div className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">{isAr ? 'مكملات داعمة' : 'Supportive supplements'}</div>
                          <div className="space-y-3">
                            {currentPhase.supplements.map((item) => (
                              <div key={`${item.name}-${item.dose}`} className={injuryPanelMuted}>
                                <div className="font-bold text-ink">{nt(item.name)}</div>
                                <div className="mt-1 text-sm text-ink-soft">{nt(item.dose)}</div>
                                <div className="mt-2 text-sm leading-7 text-ink-soft">{nt(item.reason)}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      </div>
                      {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                    </div>
                  </section>
                </>
              ) : (
                <section className="grid gap-6 lg:grid-cols-2">
                  <div className={`${injuryPanel} relative overflow-hidden`}>
                    <div className="mb-4 flex items-center gap-2 text-sm font-black text-ink">
                      <Pill className="h-4 w-4 text-gold-ink" />
                      <span>{isAr ? 'ملاحظات التغذية' : 'Nutrition notes'}</span>
                    </div>
                    <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                    {injury.pageContent?.nutritionNotes?.length ? (
                      renderBulletList(injury.pageContent.nutritionNotes.map(nt), 'accent')
                    ) : (
                      <div className={`${injuryPanelMuted} text-sm text-ink-soft`}>
                        {isAr ? 'حافظ على نظام غذائي متوازن وغني بالبروتين لدعم الاستشفاء.' : 'Maintain a balanced, protein-rich diet to support recovery.'}
                      </div>
                    )}
                    </div>
                    {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                  </div>

                  <div className={`${injuryPanel} relative overflow-hidden`}>
                    <div className="mb-4 flex items-center gap-2 text-sm font-black text-ink">
                      <ShieldAlert className="h-4 w-4 text-gold-ink" />
                      <span>{isAr ? 'السلامة الدوائية والمكملات' : 'Supplement safety'}</span>
                    </div>
                    <div className={showLockedOverlay ? 'pointer-events-none select-none blur-[5px]' : ''}>
                    {medicationNotes.length > 0 ? (
                      renderBulletList(medicationNotes, 'warning')
                    ) : (
                      <div className={`${injuryPanelMuted} text-sm text-ink-soft`}>
                        {isAr ? 'لا توجد ملاحظات خاصة مسجلة لهذه الإصابة.' : 'No specific safety notes are recorded for this injury.'}
                      </div>
                    )}
                    <div className="mt-6 border-t border-line pt-6">
                      <div className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft/80">
                        {isAr ? 'فحص سريع' : 'Quick checker'}
                      </div>
                      <Suspense fallback={<div className="text-sm text-ink-soft">Loading...</div>}>
                        <DrugNutrientChecker lang={lang} embedded initialQuery="" />
                      </Suspense>
                    </div>
                    </div>
                    {showLockedOverlay ? <LockedProtocolGate lang={lang} isAr={isAr} /> : null}
                  </div>
                </section>
              )}

              <section className={injuryPanel}>
                <div className="mb-4 text-sm font-black text-ink">{isAr ? 'أسئلة شائعة' : 'FAQ'}</div>
                <div className="grid gap-3 md:grid-cols-2">
                  {faqItems.map((item) => (
                    <div key={item.q} className="rounded-2xl border border-line bg-paper-deep/40 p-5">
                      <div className="font-bold text-ink">{normalizeCopy(item.q)}</div>
                      <p className="mt-2 text-sm leading-7 text-ink-soft dark:text-ink-soft">{normalizeCopy(item.a)}</p>
                    </div>
                  ))}
                </div>
              </section>

              {relatedExerciseLinks.length > 0 && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">{isAr ? 'تمارين مرتبطة' : 'Related exercises'}</div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {relatedExerciseLinks.map((item) => (
                      <Link
                        key={item.slug}
                        to={item.href}
                        className="rounded-2xl border border-line bg-paper-deep/40 p-5 transition hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-white/5 dark:hover:bg-white/10"
                      >
                        <div className="text-lg font-black text-ink">{item.label}</div>
                        {item.reason ? (
                          <p className="mixed-text mt-2 text-sm leading-7 text-ink-soft">{item.reason}</p>
                        ) : null}
                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
                          {isAr ? 'افتح القسم' : 'Open section'}
                          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {relatedMuscleLinks.length > 0 && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">{isAr ? 'العضلات المعنية في المكتبة التشريحية' : 'Muscles involved (anatomy library)'}</div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {relatedMuscleLinks.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="rounded-2xl border border-line bg-paper-deep/40 p-5 transition hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-white/5 dark:hover:bg-white/10"
                      >
                        <div className="text-lg font-black text-ink">{item.label}</div>
                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
                          {isAr ? 'افتح المكتبة التشريحية' : 'Open anatomy library'}
                          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                        </div>
                      </Link>
                    ))}
                    {regionMuscleSlugs.length > relatedMuscleLinks.length && (
                      <Link
                        to={`/${lang}/anatomy`}
                        className="rounded-2xl border border-dashed border-line bg-paper-deep/50 p-5 transition hover:bg-paper-deep/60"
                      >
                        <div className="text-lg font-black text-gold-ink">
                          {isAr ? `كل عضلات المنطقة (${regionMuscleSlugs.length})` : `All ${regionMuscleSlugs.length} region muscles`}
                        </div>
                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
                          {isAr ? 'افتح المكتبة التشريحية' : 'Open anatomy library'}
                          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                        </div>
                      </Link>
                    )}
                  </div>
                </section>
              )}

              {guidedVideoExercises.length > 0 && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">{isAr ? 'تمارين مصورة موجهة لهذه المنطقة' : 'Guided video exercises for this region'}</div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {guidedVideoExercises.map(({muscleSlug, exercise}) => (
                      <Link
                        key={exercise.id}
                        to={`/${lang}/anatomy/${muscleSlug}`}
                        className="rounded-2xl border border-line bg-paper-deep/40 p-5 transition hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-white/5 dark:hover:bg-white/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
                            {muscleLabelBySlug.get(muscleSlug) || muscleSlug}
                          </div>
                          {exercise.youtube_id ? (
                            <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                              <Play className="h-2.5 w-2.5 fill-current" />
                              <span>{isAr ? 'فيديو' : 'Video'}</span>
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-3 text-lg font-black text-ink">
                          {isAr
                            ? /[\u0600-\u06FF]/.test(exercise.name_ar || '')
                              ? exercise.name_ar
                              : translateExerciseLabel(exercise.name, 'ar')
                            : exercise.name}
                        </div>
                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
                          {isAr ? 'افتح الفيديو في صفحة العضلة' : 'Open video on the muscle page'}
                          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {relatedRehabLinks.length > 0 && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">{isAr ? 'صفحات تأهيل مرتبطة' : 'Related rehab pages'}</div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {relatedRehabLinks.map((item) => (
                      <Link
                        key={item.slug}
                        to={item.href}
                        className="rounded-2xl border border-line bg-paper-deep/40 p-5 transition hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-white/5 dark:hover:bg-white/10"
                      >
                        <div className="text-lg font-black text-ink">{item.label}</div>
                        <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
                          {isAr ? 'افتح الصفحة' : 'Open page'}
                          <ArrowRight className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {(previousInRegion || nextInRegion) && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">
                    {isAr ? `المزيد في ${bodyRegionDisplay}` : `More in ${bodyRegionDisplay}`}
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {previousInRegion ? (
                      <Link
                        to={buildPath(previousInRegion.id, lang)}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper-deep/40 px-4 py-4 transition hover:border-ink/30 hover:bg-paper-deep/60"
                      >
                        <ArrowRight className={`h-4 w-4 shrink-0 text-ink-soft ${isAr ? '' : 'rotate-180'}`} />
                        <div className="min-w-0 text-end">
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                            {isAr ? 'السابق' : 'Previous'}
                          </div>
                          <div className="mt-1 truncate font-bold text-ink">{previousInRegion.name}</div>
                        </div>
                      </Link>
                    ) : (
                      <span />
                    )}
                    {nextInRegion ? (
                      <Link
                        to={buildPath(nextInRegion.id, lang)}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper-deep/40 px-4 py-4 transition hover:border-ink/30 hover:bg-paper-deep/60"
                      >
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                            {isAr ? 'التالي' : 'Next'}
                          </div>
                          <div className="mt-1 truncate font-bold text-ink">{nextInRegion.name}</div>
                        </div>
                        <ArrowRight className={`h-4 w-4 shrink-0 text-ink-soft ${isAr ? 'rotate-180' : ''}`} />
                      </Link>
                    ) : (
                      <span />
                    )}
                  </div>
                </section>
              )}

              {guidelineBasisByInjury[injury.id] && (() => {
                const basis = guidelineBasisByInjury[injury.id];
                const k = isAr ? 'ar' : 'en';
                const kindLabel = {do: isAr ? 'يُوصى به' : 'Recommended', may: isAr ? 'يمكن استخدامه' : 'May be used', avoid: isAr ? 'لا يُوصى به' : 'Not recommended'};
                return (
                  <section className={injuryPanel} id="guideline-basis">
                    <div className="mb-2 text-sm font-black text-ink">{isAr ? 'ما تقوله الإرشادات السريرية' : 'What the clinical guideline says'}</div>
                    <ul className="space-y-3">
                      {basis.items.map((item) => (
                        <li key={item.text.en} className="text-sm leading-7 text-ink-soft">
                          <span className="me-2 text-xs font-black uppercase tracking-[0.14em] text-ink">{kindLabel[item.kind]}</span>
                          {item.text[k]}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs leading-6 text-ink-soft">
                      <a href={basis.source.url} target="_blank" rel="noopener noreferrer" className="underline">{basis.source.label}</a>
                      {isAr ? ' (تم التحقق ' : ' (checked '}{basis.source.verifiedOn}). {isAr ? 'تعليمي فقط. يقرر المعالج الخطة لكل مريض.' : 'Educational only. Your clinician decides the plan for you.'}
                    </p>
                  </section>
                );
              })()}

              {!guidelineBasisByInjury[injury.id] && (
                <section className={injuryPanel} id="guideline-basis">
                  <div className="mb-2 text-sm font-black text-ink">{isAr ? 'ما تقوله الإرشادات السريرية' : 'What the clinical guideline says'}</div>
                  <p className="text-sm leading-7 text-ink-soft">
                    {isAr ? 'لا يوجد ملخص إرشادات سريرية لهذه الإصابة بعد. تعليمي فقط. يقرر المعالج الخطة لكل مريض.' : 'No guideline summary is available for this injury yet. Educational only. Your clinician decides the plan for you.'}
                  </p>
                </section>
              )}

              <p className="no-print text-sm">
                <Link to={`/${lang}/compare?a=${injury.id.replace(/_/g, '-')}`} className="font-bold text-ink underline decoration-line underline-offset-4">
                  {isAr ? 'قارن هذا البروتوكول ببروتوكول آخر' : 'Compare this protocol with another'}
                </Link>
              </p>

              {relatedInjuries.length > 0 && (
                <section className={injuryPanel}>
                  <div className="mb-4 text-sm font-black text-ink">{isAr ? 'إصابات مشابهة' : 'Related injury pages'}</div>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {relatedInjuries.map((item) => (
                      <Link
                        key={item.id}
                        to={buildPath(item.id, lang)}
                        className="flex items-center justify-between rounded-2xl border border-line bg-paper-deep/40 px-4 py-4 transition hover:border-line hover:bg-paper-deep/50 dark:border-line dark:bg-white/5 dark:hover:bg-white/10"
                      >
                        <div>
                          <div className="font-bold text-ink">{item.name}</div>
                          <div className="mt-1 text-xs text-ink-soft dark:text-ink-soft/80">{item.category} • {item.bodyRegion}</div>
                        </div>
                        <ArrowRight className={`h-4 w-4 text-ink-soft/80 ${isAr ? 'rotate-180' : ''}`} />
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
