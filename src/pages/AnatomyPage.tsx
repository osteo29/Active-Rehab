import Seo from '../components/seo/Seo';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {useState, useMemo, useRef, useEffect} from 'react';
import {useSearchParams} from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Dumbbell,
  ExternalLink,
  Eye,
  Film,
  Layers,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Video,
  X,
  Zap,
} from 'lucide-react';
import ConnectedRail from '../components/library/ConnectedRail';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {
  getAllMuscles,
  getAllBodyIqExercises,
  getMuscleTargetedExercises,
  type MuscleDetail,
  type MuscleTargetedExercises,
  type BodyIqExerciseEmbed,
} from '../services/exerciseBiomechanicsService';
import {
  countInjuriesForLibraryRegion,
  getExerciseRegionForMuscleRegion,
  getInjuriesForLibraryRegion,
} from '../services/crossLinks';
import {normalizeExerciseUrlSlug} from '../services/seoAliases';
import {
  EXERCISE_FINDER_STATIC_ARABIC_LABELS,
  EXERCISE_FINDER_STATIC_LABELS,
} from '../components/common/exercise-finder/constants';
import type {StaticMuscleSlug} from '../components/common/exercise-finder/types';

const REGION_CATEGORIES = [
  {id: 'all', en: 'All Regions', ar: 'جميع المناطق'},
  {id: 'shoulder', en: 'Shoulder', ar: 'الكتف والكفة المدورة'},
  {id: 'chest', en: 'Chest', ar: 'الصدر'},
  {id: 'arm', en: 'Arm & Hand', ar: 'الذراع والساعد واليد'},
  {id: 'neck', en: 'Neck & Head', ar: 'العنق والرأس'},
  {id: 'spine_core', en: 'Spine & Core', ar: 'الظهر والجذع والبطن'},
  {id: 'hip_pelvis', en: 'Hip & Pelvis', ar: 'الورك والحوض'},
  {id: 'knee_thigh', en: 'Thigh & Knee', ar: 'الفخذ والركبة'},
  {id: 'ankle_foot', en: 'Leg, Ankle & Foot', ar: 'الساق والكاحل والقدم'},
];

export default function AnatomyPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';

  const dialogRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'muscles' | 'videos'>('muscles');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [activeMuscle, setActiveMuscle] = useState<MuscleDetail | null>(null);
  const {muscle: muscleParam} = useParams<{muscle?: string}>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const slug = searchParams.get('muscle');
    if (!slug) return;
    const target = getAllMuscles().find((muscle) => muscle.slug === slug);
    if (target) setActiveMuscle(target);
  }, [searchParams]);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [modalPlayingVideo, setModalPlayingVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!activeMuscle) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    const items = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]') || []).filter(el => el.getClientRects().length > 0);
    document.body.style.overflow = 'hidden';
    items()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {event.preventDefault();navigate(`/${lang}/anatomy`);setModalPlayingVideo(null);return;}
      if (event.key !== 'Tab') return;
      const focusable = items();const first = focusable[0];const last = focusable[focusable.length-1];
      if (!first) {event.preventDefault();return;}
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {event.preventDefault();last.focus();}
      else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {event.preventDefault();first.focus();}
    };
    window.addEventListener('keydown',onKey);
    return () => {window.removeEventListener('keydown',onKey);document.body.style.overflow=previousOverflow;if(opener?.isConnected)opener.focus();};
  }, [activeMuscle?.slug]);

  const allMuscles = useMemo(() => getAllMuscles(lang), [lang]);

  useEffect(() => {
    if (!muscleParam) {
      setActiveMuscle(null);
      return;
    }
    const match = allMuscles.find((m) => m.slug === muscleParam);
    if (match) {
      setActiveMuscle(match);
    } else {
      navigate(`/${lang}/anatomy`, {replace: true});
    }
  }, [muscleParam, allMuscles, lang, navigate]);
  const allVideoExercises = useMemo(() => getAllBodyIqExercises(), []);

  // Filtered Muscles
  const filteredMuscles = useMemo(() => {
    return allMuscles.filter((muscle) => {
      if (selectedRegion !== 'all' && muscle.region !== selectedRegion) {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const matchName = muscle.name.toLowerCase().includes(q);
      const matchNameAr = (muscle.name_ar || '').includes(q);
      const matchAction = (muscle.action || '').toLowerCase().includes(q);
      const matchNerve = (muscle.innervation || '').toLowerCase().includes(q);
      const matchOrigin = (muscle.origin || '').toLowerCase().includes(q);
      const matchInsertion = (muscle.insertion || '').toLowerCase().includes(q);
      return matchName || matchNameAr || matchAction || matchNerve || matchOrigin || matchInsertion;
    });
  }, [allMuscles, selectedRegion, searchQuery]);

  // Filtered Video Exercises
  const filteredVideos = useMemo(() => {
    return allVideoExercises.filter((ex) => {
      if (selectedRegion !== 'all') {
        const r = ex.region.toLowerCase();
        if (selectedRegion === 'shoulder' && !r.includes('shoulder')) return false;
        if (selectedRegion === 'chest' && !r.includes('chest')) return false;
        if (selectedRegion === 'arm' && !r.includes('arm') && !r.includes('forearm') && !r.includes('grip')) return false;
        if (selectedRegion === 'neck' && !r.includes('neck') && !r.includes('head')) return false;
        if (selectedRegion === 'spine_core' && !r.includes('core') && !r.includes('spine') && !r.includes('back')) return false;
        if (selectedRegion === 'hip_pelvis' && !r.includes('hip') && !r.includes('pelvis')) return false;
        if (selectedRegion === 'knee_thigh' && !r.includes('knee')) return false;
        if (selectedRegion === 'ankle_foot' && !r.includes('ankle') && !r.includes('foot')) return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const matchName = ex.nameEn.toLowerCase().includes(q);
      const matchNameAr = (ex.nameAr || '').includes(q);
      const matchJoint = (ex.targetJoint || '').toLowerCase().includes(q);
      const matchPattern = (ex.movementPattern || '').toLowerCase().includes(q);
      const matchPrimary = (ex.primaryMuscle || '').toLowerCase().includes(q);
      const matchSecondary = (ex.secondaryMuscles || '').toLowerCase().includes(q);
      const matchCue = (ex.coachingCue || '').includes(q);
      return matchName || matchNameAr || matchJoint || matchPattern || matchPrimary || matchSecondary || matchCue;
    });
  }, [allVideoExercises, selectedRegion, searchQuery]);

  const activeMuscleExercises: MuscleTargetedExercises = useMemo(() => {
    if (!activeMuscle) return {primary: [], stabilizer: []};
    return getMuscleTargetedExercises(activeMuscle.slug);
  }, [activeMuscle]);

  const activeMuscleInjuries = useMemo(
    () => (activeMuscle ? getInjuriesForLibraryRegion(activeMuscle.region, lang) : []),
    [activeMuscle, lang],
  );
  const activeMuscleInjuryTotal = activeMuscle ? countInjuriesForLibraryRegion(activeMuscle.region) : 0;
  const activeMuscleExerciseRegion = activeMuscle
    ? (getExerciseRegionForMuscleRegion(activeMuscle.region) as StaticMuscleSlug | null)
    : null;

  const pageTitle = isAr ? 'مكتبة التشريح والتمارين المصورة' : 'Clinical Anatomy & Video Rehabilitation Engine';

  return (
    <PageLayout title={pageTitle} hideTitle wide flat libraryNav>
      <ConnectedRail
        lang={lang}
        groups={[
          {
            key: 'protocols',
            title: isAr ? 'بروتوكولات هذه المنطقة' : 'Protocols for this region',
            links: activeMuscleInjuries.map((item) => ({label: item.label, href: item.href})),
          },
          {
            key: 'exercises',
            title: isAr ? 'تمارين هذه المنطقة' : 'Exercises for this region',
            links: activeMuscleExerciseRegion
              ? [{label: isAr ? 'دليل تمارين المنطقة' : 'Region exercise guide', href: navigationPaths.exercisesMuscle(lang, activeMuscleExerciseRegion)}]
              : [],
          },
        ]}
      />
      <Seo
        title={activeMuscle
          ? (isAr ? `تشريح وتمارين ${activeMuscle.name_ar || activeMuscle.name}` : `${activeMuscle.name} anatomy and exercises`)
          : (isAr ? 'مكتبة التشريح والتمارين' : 'Anatomy and exercise library')}
        description={activeMuscle
          ? (isAr ? `${activeMuscle.name_ar || activeMuscle.name}: المنشأ والارتكاز والوظيفة والتعصيب، مع تمارين تأهيل مستهدفة بالفيديو.` : `${activeMuscle.name}: origin, insertion, action, innervation, and targeted rehab exercises with video guidance.`)
          : (isAr ? 'مكتبة تعليمية للعضلات والتشريح الوظيفي والتمارين. ليست بديلًا عن التقييم الطبي.' : 'Educational muscle anatomy and exercise library, not a replacement for medical assessment.')}
        canonicalPath={activeMuscle ? `/anatomy/${activeMuscle.slug}` : '/anatomy'}
        hreflangs={buildHreflangs(activeMuscle ? `/anatomy/${activeMuscle.slug}` : '/anatomy')}
      />
      <div className="not-prose space-y-8">
        {/* Header Hero Section */}
        <section className="relative overflow-hidden rounded-2xl border border-line bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.15),transparent_55%),linear-gradient(180deg,#ffffff,#f8fafc)] p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-health-green/30 bg-health-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-health-green-dark dark:text-health-green">
              <ShieldCheck className="h-4 w-4" />
              <span>{isAr ? 'مكتبة تشريح وتمارين تعليمية' : 'Anatomy and exercise education library'}</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-ink dark:text-white sm:text-4xl">
              {isAr ? 'مكتبة التشريح الوظيفي وتمارين التأهيل' : 'Functional Anatomy & Video Rehabilitation Library'}
            </h1>
            <p className="text-base leading-8 text-ink-soft dark:text-slate-300">
              {isAr
                ? 'مكتبة تشريح تفاعلية وتمارين تعليمية. الفيديوهات من ناشريها الأصليين على يوتيوب، وقد تتغير إتاحتها. ليست بديلا عن التقييم الطبي أو خطة علاج فردية.'
                : 'Interactive clinical anatomy index of 107 human muscles with verified illustrations, full O/I/A/N/B specs, plus 117 rehabilitation exercises with clinical coaching cues and inline video demos where available.'}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-line/80 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/80">
              <div className="text-2xl font-black text-ink dark:text-white">{allMuscles.length}</div>
              <div className="text-xs font-medium text-ink-soft dark:text-ink-soft/80">{isAr ? 'عضلة موثقة بالصور O/I/A/N/B' : 'Muscles with Diagrams'}</div>
            </div>
            <div className="rounded-2xl border border-line/80 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/80">
              <div className="text-2xl font-black text-health-green">{allVideoExercises.filter((exercise) => exercise.youtubeId).length}</div>
              <div className="text-xs font-medium text-ink-soft dark:text-ink-soft/80">{isAr ? 'تمرين بالفيديو المباشر' : 'Video Rehab Exercises'}</div>
            </div>
            <div className="rounded-2xl border border-line/80 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/80">
              <div className="text-2xl font-black text-ink dark:text-white">756</div>
              <div className="text-xs font-medium text-ink-soft dark:text-ink-soft/80">{isAr ? 'إجمالي تمارين المنصة' : 'Total Exercise Catalog'}</div>
            </div>
            <div className="rounded-2xl border border-line/80 bg-white/80 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/80">
              <div className="text-2xl font-black text-amber-500">YouTube</div>
              <div className="text-xs font-medium text-ink-soft dark:text-ink-soft/80">{isAr ? 'قد تظهر إعلانات من يوتيوب' : 'YouTube may show ads'}</div>
            </div>
          </div>
        </section>

        {/* View Switcher Tabs */}
        <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-line pb-4 dark:border-slate-800">
          <div className="inline-flex rounded-2xl bg-paper-deep/60 p-1.5 dark:bg-slate-800">
            <button
              onClick={() => setActiveTab('muscles')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                activeTab === 'muscles'
                  ? 'bg-white text-ink shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-ink-soft hover:text-ink dark:text-ink-soft/80 dark:hover:text-white'
              }`}
            >
              <Activity className="h-4 w-4 text-health-green" />
              <span>{isAr ? 'مكتبة العضلات والتشريح (107)' : 'Anatomy & Muscles (107)'}</span>
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                activeTab === 'videos'
                  ? 'bg-white text-ink shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-ink-soft hover:text-ink dark:text-ink-soft/80 dark:hover:text-white'
              }`}
            >
              <Film className="h-4 w-4 text-rose-500" />
              <span>{isAr ? 'تمارين التأهيل بالفيديو (117)' : 'Video Rehab Library (117)'}</span>
            </button>
          </div>

          <div className="text-xs font-semibold text-ink-soft dark:text-ink-soft/80">
            {activeTab === 'muscles'
              ? isAr ? `${filteredMuscles.length} عضلة مطابقة` : `${filteredMuscles.length} muscles found`
              : isAr ? `${filteredVideos.length} تمرين فيديو مطابق` : `${filteredVideos.length} video exercises found`}
          </div>
        </section>

        {/* Search & Region Filter Bar */}
        <section className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft/80 rtl:left-auto rtl:right-4" />
            <input
              type="text"
              aria-label={activeTab === 'muscles' ? (isAr ? 'ابحث عن عضلة' : 'Search muscles') : (isAr ? 'ابحث عن تمرين' : 'Search exercises')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'muscles'
                  ? isAr
                    ? 'ابحث باسم العضلة، العصب، الحركة أو المنشأ (مثال: Gluteus, القترية, Femoral nerve, Flexion)...'
                    : 'Search by muscle name, nerve, action or origin (e.g. Supraspinatus, VMO, Femoral nerve)...'
                  : isAr
                    ? 'ابحث باسم التمرين، المفصل المستهدف، نمط الحركة، أو العضلة (مثال: Bird-Dog, ركبة, Lumbar, Glute)...'
                    : 'Search by exercise name, target joint, pattern, or muscle (e.g. Bird-Dog, Lumbar, Abduction)...'
              }
              className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-4 text-sm font-medium text-ink shadow-sm placeholder:text-ink-soft/80 focus:border-health-green focus:outline-none focus:ring-2 focus:ring-health-green/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 rtl:pl-4 rtl:pr-12"
            />
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap gap-2">
            {REGION_CATEGORIES.map((cat) => {
              const count =
                activeTab === 'muscles'
                  ? cat.id === 'all'
                    ? allMuscles.length
                    : allMuscles.filter((m) => m.region === cat.id).length
                  : cat.id === 'all'
                    ? allVideoExercises.length
                    : allVideoExercises.filter((ex) => {
                        const r = ex.region.toLowerCase();
                        if (cat.id === 'shoulder') return r.includes('shoulder');
                        if (cat.id === 'chest') return r.includes('chest');
                        if (cat.id === 'arm') return r.includes('arm') || r.includes('forearm') || r.includes('grip');
                        if (cat.id === 'neck') return r.includes('neck') || r.includes('head');
                        if (cat.id === 'spine_core') return r.includes('core') || r.includes('spine') || r.includes('back');
                        if (cat.id === 'hip_pelvis') return r.includes('hip') || r.includes('pelvis');
                        if (cat.id === 'knee_thigh') return r.includes('knee');
                        if (cat.id === 'ankle_foot') return r.includes('ankle') || r.includes('foot');
                        return false;
                      }).length;

              const isActive = selectedRegion === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedRegion(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    isActive
                      ? 'bg-slate-900 text-white shadow dark:bg-health-green dark:text-slate-950'
                      : 'border border-line bg-white text-ink-soft hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{isAr ? cat.ar : cat.en}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                        : 'bg-paper-deep/60 text-ink-soft dark:bg-slate-800 dark:text-ink-soft/80'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ----------------- TAB 1: MUSCLES DIRECT CARDS ----------------- */}
        {activeTab === 'muscles' && (
          <section className="space-y-4">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMuscles.map((muscle) => {
                const exercises = getMuscleTargetedExercises(muscle.slug);
                const totalExercises = exercises.primary.length + exercises.stabilizer.length;

                return (
                  <div
                    key={muscle.slug}
                    onClick={() => {
                      navigate(`/${lang}/anatomy/${muscle.slug}`);
                      setModalPlayingVideo(null);
                    }}
                    className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-health-green/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div>
                      {/* Direct Medical Image Preview */}
                      {muscle.image_url ? (
                        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl border border-line bg-paper-deep/40 p-2 dark:border-slate-800/60 dark:bg-slate-800/50 flex items-center justify-center">
                          <img
                            src={muscle.image_url}
                            alt={muscle.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute top-2 left-2 rtl:left-auto rtl:right-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                            {muscle.id || 'ANATOMY'}
                          </div>
                        </div>
                      ) : (
                        <div className="mb-4 flex h-36 w-full items-center justify-center rounded-xl bg-paper-deep/60 text-ink-soft/80 dark:bg-slate-800">
                          <Activity className="h-10 w-10 opacity-40" />
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-block rounded-md bg-paper-deep/60 px-2.5 py-1 text-[11px] font-bold text-ink-soft dark:bg-slate-800 dark:text-slate-300">
                          {isAr ? REGION_CATEGORIES.find((region) => region.id === muscle.region)?.ar || muscle.region : muscle.region.replace('_', ' ').toUpperCase()}
                        </span>
                        {totalExercises > 0 && (
                          <div className="inline-flex items-center gap-1 rounded-full bg-health-green/10 px-2.5 py-0.5 text-[11px] font-semibold text-health-green-dark dark:text-health-green">
                            <Dumbbell className="h-3 w-3" />
                            <span>{totalExercises} {isAr ? 'تمرين' : 'ex'}</span>
                          </div>
                        )}
                      </div>

                      <div className="mt-3">
                        <h3 className="text-base font-black text-ink group-hover:text-health-green dark:text-white">
                          {muscle.name}
                        </h3>
                        {muscle.name_ar && muscle.name_ar !== muscle.name && (
                          <div className="text-xs font-bold text-ink-soft dark:text-ink-soft/80">{muscle.name_ar}</div>
                        )}
                      </div>

                      {muscle.action && (
                        <p className="mt-3 line-clamp-2 text-xs leading-5 text-ink-soft dark:text-ink-soft/80">
                          <span className="font-bold text-ink-soft dark:text-slate-300">{isAr ? 'الحركة: ' : 'Action: '}</span>
                          {muscle.action}
                        </p>
                      )}

                      {muscle.innervation && (
                        <div className="mt-2 text-[11px] text-ink-soft dark:text-ink-soft/80">
                          <span className="font-semibold text-ink-soft dark:text-slate-300">{isAr ? 'العصب: ' : 'Nerve: '}</span>
                          {muscle.innervation}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-bold text-health-green dark:border-slate-800">
                      <span>{isAr ? 'عرض التفاصيل والتشريح الكامل' : 'View anatomy & exercises'}</span>
                      <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredMuscles.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-paper-deep/40 p-12 text-center text-ink-soft dark:border-slate-800 dark:bg-slate-900/50">
                <BookOpen className="mx-auto h-8 w-8 text-ink-soft/80" />
                <div className="mt-3 text-sm font-bold">{isAr ? 'لم يتم العثور على عضلات مطابقة للبحث' : 'No muscles match your search criteria'}</div>
              </div>
            )}
          </section>
        )}

        {/* ----------------- TAB 2: 117 REHAB VIDEOS CARDS ----------------- */}
        {activeTab === 'videos' && (
          <section className="space-y-4">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.map((ex) => {
                const isPlaying = playingVideoId === ex.id;

                return (
                  <div
                    key={ex.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:border-health-green/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                  >
                    {/* Video Player Header */}
                    <div className="relative aspect-video w-full bg-slate-950">
                      {!ex.youtubeId ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 text-ink-soft">
                          <Film className="h-8 w-8" />
                          <span className="text-xs font-bold">{isAr ? 'فيديو الشرح غير متاح بعد' : 'Video demo not available yet'}</span>
                        </div>
                      ) : isPlaying ? (
                        <iframe
                          src={`${ex.embedVideoUrl?.replace('www.youtube.com/embed/', 'www.youtube-nocookie.com/embed/')}${ex.embedVideoUrl?.includes('?') ? '&' : '?'}autoplay=1&rel=0`}
                          title={ex.nameEn}
                          className="h-full w-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingVideoId(ex.id)}
                          aria-label={`${isAr ? 'تشغيل' : 'Play'} ${isAr ? ex.nameAr : ex.nameEn}`}
                          className="group/thumb relative block h-full w-full cursor-pointer overflow-hidden bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-health-green"
                        >
                          <img
                            src={`https://img.youtube.com/vi/${ex.youtubeId}/hqdefault.jpg`}
                            alt={ex.nameEn}
                            decoding="async"
                            className="h-full w-full object-cover opacity-80 transition duration-300 group-hover/thumb:scale-105 group-hover/thumb:opacity-95"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] transition group-hover/thumb:bg-black/10" />
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-health-green text-slate-950 shadow-xl transition-transform duration-300 group-hover/thumb:scale-110">
                            <Play className="h-6 w-6 fill-current pl-0.5" />
                          </div>
                          <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
                            {ex.id}
                          </div>
                        </button>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        {/* Badges */}
                        <div className="flex flex-wrap gap-1.5">
                          <span className="rounded-md bg-health-green/10 px-2 py-0.5 text-[10px] font-bold text-health-green-dark dark:text-health-green">
                            {ex.region}
                          </span>
                          <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
                            {ex.targetJoint}
                          </span>
                          <span className="rounded-md bg-purple-500/10 px-2 py-0.5 text-[10px] font-bold text-purple-600 dark:text-purple-400">
                            {ex.movementPattern}
                          </span>
                        </div>

                        {/* Titles */}
                        <div className="mt-3">
                          <h3 className="text-base font-black text-ink dark:text-white">
                            {isAr ? ex.nameAr : ex.nameEn}
                          </h3>
                          <div className="text-xs font-semibold text-ink-soft dark:text-ink-soft/80">
                            {isAr ? ex.nameEn : ex.nameAr}
                          </div>
                        </div>

                        {/* Muscles Target */}
                        <div className="mt-3 space-y-1 text-xs">
                          <div>
                            <span className="font-bold text-ink-soft dark:text-slate-300">{isAr ? 'العضلة الأساسية: ' : 'Primary Muscle: '}</span>
                            <span className="font-semibold text-health-green-dark dark:text-health-green">{ex.primaryMuscle}</span>
                          </div>
                          {ex.secondaryMuscles && (
                            <div className="text-[11px] text-ink-soft dark:text-ink-soft/80">
                              <span className="font-medium text-ink-soft dark:text-slate-300">{isAr ? 'عضلات مساعدة: ' : 'Stabilizers: '}</span>
                              <span>{ex.secondaryMuscles}</span>
                            </div>
                          )}
                        </div>

                        {/* Arabic Coaching Cue */}
                        {ex.coachingCue && (
                          <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-50/70 p-3 text-xs leading-5 text-emerald-950 dark:border-emerald-900/30 dark:bg-emerald-950/20 dark:text-emerald-200">
                            <span className="font-bold text-emerald-800 dark:text-emerald-400">{isAr ? 'توجيه الأداء السريري: ' : 'Clinical Cue: '}</span>
                            {ex.coachingCue}
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      {ex.youtubeId ? (
                        <div className="flex items-center justify-between border-t border-line pt-3 text-xs font-bold text-ink-soft dark:border-slate-800 dark:text-ink-soft/80">
                          <button
                            type="button"
                            onClick={() => setPlayingVideoId(isPlaying ? null : ex.id)}
                            className="inline-flex items-center gap-1.5 text-health-green hover:underline"
                          >
                            <Video className="h-3.5 w-3.5" />
                            <span>{isPlaying ? (isAr ? 'إيقاف الفيديو' : 'Stop') : (isAr ? 'تشغيل مباشر' : 'Play Video')}</span>
                          </button>

                          <a
                            href={`https://www.youtube.com/watch?v=${ex.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink-soft/80 hover:text-ink-soft dark:hover:text-slate-200"
                          >
                            <span>YouTube</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredVideos.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-paper-deep/40 p-12 text-center text-ink-soft dark:border-slate-800 dark:bg-slate-900/50">
                <Film className="mx-auto h-8 w-8 text-ink-soft/80" />
                <div className="mt-3 text-sm font-bold">{isAr ? 'لم يتم العثور على تمارين فيديو مطابقة للبحث' : 'No video exercises match your search criteria'}</div>
              </div>
            )}
          </section>
        )}

        {/* ----------------- MODAL DETAIL FOR SELECTED MUSCLE ----------------- */}
        {activeMuscle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
            <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="anatomy-dialog-title" className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              {/* Close Button */}
              <button
                aria-label={isAr ? 'إغلاق تفاصيل العضلة' : 'Close muscle details'}
                onClick={() => {
                  navigate(`/${lang}/anatomy`);
                  setModalPlayingVideo(null);
                }}
                className="absolute right-5 top-5 rounded-full p-2 text-ink-soft/80 hover:bg-paper-deep/60 hover:text-ink-soft dark:hover:bg-slate-800 dark:hover:text-white rtl:left-5 rtl:right-auto"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Header */}
              <div className="pr-10 rtl:pl-10 rtl:pr-0">
                <div className="inline-block rounded-md bg-health-green/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-health-green">
                  {activeMuscle.region.replace('_', ' ')}
                </div>
                <h2 id="anatomy-dialog-title" className="mt-2 text-2xl font-black text-ink dark:text-white">{activeMuscle.name}</h2>
                {activeMuscle.name_ar && (
                  <div className="text-base font-bold text-ink-soft dark:text-ink-soft/80">{activeMuscle.name_ar}</div>
                )}
              </div>

              {/* High-Res Anatomical Diagram Preview */}
              {activeMuscle.image_url && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-paper-deep/40 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
                  <img
                    src={activeMuscle.image_url}
                    alt={activeMuscle.name}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto max-h-72 w-full object-contain"
                  />
                  <div className="mt-2 text-[11px] text-ink-soft/80">
                    {isAr ? activeMuscle.image_caption_ar || 'رسم تشريحي من ويكيميديا كومنز' : activeMuscle.image_caption || 'Anatomical illustration from Wikimedia Commons'}
                    {activeMuscle.image_source && (
                      <div className="mt-1 flex justify-center gap-2">
                        <a href={activeMuscle.image_source} target="_blank" rel="noreferrer" className="underline">
                          {activeMuscle.image_author || 'Wikimedia Commons'}
                        </a>
                        {activeMuscle.image_license_url ? (
                          <a href={activeMuscle.image_license_url} target="_blank" rel="noreferrer" className="underline">{activeMuscle.image_license}</a>
                        ) : <span>{activeMuscle.image_license}</span>}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Active Playing Video inside Modal if selected */}
              {modalPlayingVideo && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-black">
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${modalPlayingVideo}?autoplay=1&rel=0&modestbranding=1`}
                      title="Rehab Exercise"
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 text-xs text-white">
                    <span>{isAr ? 'مشغل الفيديو التأهيلي المباشر' : 'Rehab Video Demonstration'}</span>
                    <button
                      onClick={() => setModalPlayingVideo(null)}
                      className="text-ink-soft/80 hover:text-white"
                    >
                      {isAr ? 'إغلاق الفيديو' : 'Close Video'}
                    </button>
                  </div>
                </div>
              )}

              {/* Anatomy Details Specs */}
              <div className="mt-6 space-y-3 rounded-2xl bg-paper-deep/40 p-4 text-xs leading-6 dark:bg-slate-800/60">
                {activeMuscle.action && (
                  <div>
                    <span className="font-bold text-ink dark:text-white">{isAr ? 'الوظيفة الحركية (Action): ' : 'Action: '}</span>
                    <span className="text-ink-soft dark:text-slate-300">{activeMuscle.action}</span>
                  </div>
                )}
                {activeMuscle.origin && (
                  <div>
                    <span className="font-bold text-ink dark:text-white">{isAr ? 'المنشأ (Origin): ' : 'Origin: '}</span>
                    <span className="text-ink-soft dark:text-slate-300">{activeMuscle.origin}</span>
                  </div>
                )}
                {activeMuscle.insertion && (
                  <div>
                    <span className="font-bold text-ink dark:text-white">{isAr ? 'الاندغام (Insertion): ' : 'Insertion: '}</span>
                    <span className="text-ink-soft dark:text-slate-300">{activeMuscle.insertion}</span>
                  </div>
                )}
                {activeMuscle.innervation && (
                  <div>
                    <span className="font-bold text-ink dark:text-white">{isAr ? 'العصب المغذي (Innervation): ' : 'Innervation: '}</span>
                    <span className="text-ink-soft dark:text-slate-300">{activeMuscle.innervation}</span>
                  </div>
                )}
                {activeMuscle.blood_supply && (
                  <div>
                    <span className="font-bold text-ink dark:text-white">{isAr ? 'التروية الدموية (Blood Supply): ' : 'Blood Supply: '}</span>
                    <span className="text-ink-soft dark:text-slate-300">{activeMuscle.blood_supply}</span>
                  </div>
                )}
              </div>

              {/* Linked Exercises Section */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-black text-ink dark:text-white">
                  <Dumbbell className="h-4 w-4 text-health-green" />
                  <span>{isAr ? 'التمارين المرتبطة بهذه العضلة في المنصة' : 'Targeted Exercises in Active Rehab'}</span>
                </div>

                {activeMuscleExercises.primary.length > 0 && (
                  <div>
                    <div className="mb-2 text-xs font-bold text-ink-soft">{isAr ? 'عضلة محركة أساسية (Primary Target)' : 'Primary Mover'}</div>
                    <div className="flex flex-wrap gap-2">
                      {activeMuscleExercises.primary.map((ex) => (
                        <div
                          key={ex.id}
                          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <span>{isAr ? ex.name_ar || ex.name : ex.name}</span>
                          {ex.youtube_id && (
                            <button
                              type="button"
                              onClick={() => setModalPlayingVideo(ex.youtube_id || null)}
                              className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />
                              <span>{isAr ? 'فيديو' : 'Video'}</span>
                            </button>
                          )}
                          {ex.provenance === 'body_iq_verified' && (
                            <span className="rounded bg-emerald-100 px-1 py-0.2 text-[9px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              ✓ Verified
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeMuscleExercises.stabilizer.length > 0 && (
                  <div>
                    <div className="mb-2 text-xs font-bold text-ink-soft">{isAr ? 'عضلة مثبتة أو مساعدة (Stabilizer / Synergist)' : 'Stabilizer / Synergist'}</div>
                    <div className="flex flex-wrap gap-2">
                      {activeMuscleExercises.stabilizer.map((ex) => (
                        <div
                          key={ex.id}
                          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-paper-deep/40 px-3 py-1.5 text-xs font-medium text-ink-soft dark:border-slate-700 dark:bg-slate-850 dark:text-slate-300"
                        >
                          <span>{isAr ? ex.name_ar || ex.name : ex.name}</span>
                          {ex.youtube_id && (
                            <button
                              type="button"
                              onClick={() => setModalPlayingVideo(ex.youtube_id || null)}
                              className="inline-flex items-center gap-1 rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
                            >
                              <Play className="h-2.5 w-2.5 fill-current" />
                              <span>{isAr ? 'فيديو' : 'Video'}</span>
                            </button>
                          )}
                          {ex.provenance === 'body_iq_verified' && (
                            <span className="rounded bg-emerald-100 px-1 py-0.2 text-[9px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              ✓ Verified
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeMuscleExercises.primary.length === 0 && activeMuscleExercises.stabilizer.length === 0 && (
                  <div className="rounded-xl border border-dashed border-line p-4 text-center text-xs text-ink-soft">
                    {isAr ? 'لا توجد تمارين مسجلة محددة لهذه العضلة بالاسم حتى الآن.' : 'No direct exercises currently recorded for this muscle.'}
                  </div>
                )}
              </div>

              {/* Train this region in the exercise library */}
              {activeMuscleExerciseRegion && (
                <div className="mt-6">
                  <Link
                    to={`${navigationPaths.exercises(lang)}/${normalizeExerciseUrlSlug(activeMuscleExerciseRegion)}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-health-green/30 bg-health-green/5 px-4 py-3 transition hover:border-health-green/60 hover:bg-health-green/10"
                  >
                    <div className="flex items-center gap-2 text-sm font-black text-ink dark:text-white">
                      <Dumbbell className="h-4 w-4 text-health-green" />
                      <span>
                        {isAr
                          ? `تدريب منطقة ${EXERCISE_FINDER_STATIC_ARABIC_LABELS[activeMuscleExerciseRegion]} في مكتبة التمارين`
                          : `Train ${EXERCISE_FINDER_STATIC_LABELS[activeMuscleExerciseRegion]} in the exercise library`}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-health-green rtl:rotate-180" />
                  </Link>
                </div>
              )}

              {/* Related injuries and protocols for this region */}
              {activeMuscleInjuries.length > 0 && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-black text-ink dark:text-white">
                    <Activity className="h-4 w-4 text-health-green" />
                    <span>{isAr ? 'إصابات وبروتوكولات مرتبطة بهذه المنطقة' : 'Injuries and protocols for this region'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeMuscleInjuries.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink shadow-sm transition hover:border-health-green/40 hover:text-health-green dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <span>{link.label}</span>
                        <ChevronRight className="h-3 w-3 text-ink-soft/80 rtl:rotate-180" />
                      </Link>
                    ))}
                    {activeMuscleInjuryTotal > activeMuscleInjuries.length && (
                      <Link
                        to={navigationPaths.injuries(lang)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-health-green/40 bg-health-green/5 px-3 py-1.5 text-xs font-bold text-health-green transition hover:bg-health-green/10"
                      >
                        {isAr
                          ? `كل إصابات المنطقة (${activeMuscleInjuryTotal})`
                          : `All ${activeMuscleInjuryTotal} region protocols`}
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
