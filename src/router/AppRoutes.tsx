import {lazy, useEffect} from 'react';
import {Navigate, Route, Routes, useLocation, useParams} from 'react-router-dom';
import {getCalculatorPageBySlug, type CalculatorPageSlug} from '../services/calculatorPages';
import {getPreferredLanguage} from '../services/languagePreference';
import {normalizeExerciseUrlSlug} from '../services/seoAliases';
import HomeRoute from '../pages/HomeRoute';
import {navigationPaths} from '../utils/langUrlHelper';

const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('../pages/TermsOfService'));
const CookiePolicy = lazy(() => import('../pages/CookiePolicy'));
const MedicalDisclaimer = lazy(() => import('../pages/MedicalDisclaimer'));
const AttributionPage = lazy(() => import('../pages/AttributionPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const ContactPage = lazy(() => import('../pages/ContactPage'));
const ArticlePage = lazy(() => import('../pages/ArticlePage'));
const InsightsPage = lazy(() => import('../pages/InsightsPage'));
const InjuryProtocolsPage = lazy(() => import('../pages/InjuryProtocolsPage'));
const SearchPage = lazy(() => import('../pages/SearchPage'));
const BiomechanicsPage = lazy(() => import('../pages/BiomechanicsPage'));
const SourcesPage = lazy(() => import('../pages/SourcesPage'));
const OneRepMaxPage = lazy(() => import('../pages/OneRepMaxPage'));
const ActivityCaloriesPage = lazy(() => import('../pages/ActivityCaloriesPage'));
const GlossaryPage = lazy(() => import('../pages/GlossaryPage'));
const ComparePage = lazy(() => import('../pages/ComparePage'));
const ElectrotherapyPage = lazy(() => import('../pages/ElectrotherapyPage'));
const BiomechanicsTopicPage = lazy(() => import('../pages/BiomechanicsTopicPage'));
const InjuryDetailPage = lazy(() => import('../pages/InjuryDetailPage'));
const SpecialTestsPage = lazy(() => import('../pages/SpecialTestsPage'));
const SpecialTestDetailPage = lazy(() => import('../pages/SpecialTestDetailPage'));
const SpecialTestSourcesPage = lazy(() => import('../pages/SpecialTestSourcesPage'));
const ArticleStudioPage = lazy(() => import('../pages/ArticleStudioPage'));
const AdminDashboardPage = lazy(() => import('../pages/AdminDashboardPage'));
const AdminContentPage = lazy(() => import('../pages/AdminContentPage'));
const AdminHomepagePage = lazy(() => import('../pages/AdminHomepagePage'));
const AdminExercisesPage = lazy(() => import('../pages/AdminExercisesPage'));
const AdminMediaPage = lazy(() => import('../pages/AdminMediaPage'));
const AdminSeoPage = lazy(() => import('../pages/AdminSeoPage'));
const AdminUsersPage = lazy(() => import('../pages/AdminUsersPage'));
const AssistantPage = lazy(() => import('../pages/AssistantPage'));
const AdminInjuryManager = lazy(() => import('../pages/AdminInjuryManager'));
const DietsRegimensPage = lazy(() => import('../pages/DietsRegimensPage'));
const DietDetailPage = lazy(() => import('../pages/DietDetailPage'));
const ExercisesPage = lazy(() => import('../pages/ExercisesPage'));
const AnatomyPage = lazy(() => import('../pages/AnatomyPage'));
const ExerciseRegionPage = lazy(() => import('../pages/ExerciseRegionPage'));
const ExerciseSystemsPage = lazy(() => import('../pages/ExerciseSystemsPage'));
const ExerciseSystemDetailPage = lazy(() => import('../pages/ExerciseSystemDetailPage'));
const TrackingDashboardPage = lazy(() => import('../pages/TrackingDashboardPage'));
const AuthPage = lazy(() => import('../pages/AuthPage'));
const AuthCallbackPage = lazy(() => import('../pages/AuthCallbackPage'));
const CalculatorsPage = lazy(() => import('../pages/CalculatorsPage'));
const NutritionToolsPage = lazy(() => import('../pages/NutritionToolsPage'));
const NotFound = lazy(() => import('../pages/NotFound'));

/** Route chunks to warm when a link is hovered or focused. Importing a loaded module again is free. */
const prefetchers: [RegExp, () => Promise<unknown>][] = [
  [/^\/(en|ar)\/injuries\/[^/]+/, () => import('../pages/InjuryDetailPage')],
  [/^\/(en|ar)\/injuries\/?$/, () => import('../pages/InjuryProtocolsPage')],
  [/^\/(en|ar)\/tests\/[^/]+/, () => import('../pages/SpecialTestDetailPage')],
  [/^\/(en|ar)\/tests\/?$/, () => import('../pages/SpecialTestsPage')],
  [/^\/(en|ar)\/exercises\/[^/]+/, () => import('../pages/ExerciseRegionPage')],
  [/^\/(en|ar)\/anatomy/, () => import('../pages/AnatomyPage')],
  [/^\/(en|ar)\/biomechanics\/[^/]+/, () => import('../pages/BiomechanicsTopicPage')],
  [/^\/(en|ar)\/glossary/, () => import('../pages/GlossaryPage')],
  [/^\/(en|ar)\/electrotherapy/, () => import('../pages/ElectrotherapyPage')],
];

function usePrefetchOnIntent() {
  useEffect(() => {
    const warm = (event: Event) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="/"]');
      if (!link) return;
      const path = (link.getAttribute('href') ?? '').split(/[?#]/)[0];
      prefetchers.find(([re]) => re.test(path))?.[1]().catch(() => undefined);
    };
    document.addEventListener('pointerover', warm, {passive: true});
    document.addEventListener('focusin', warm);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('focusin', warm);
    };
  }, []);
}

function RootRedirect() {
  const location = useLocation();
  return <Navigate to={`/${getPreferredLanguage()}/${location.search}${location.hash}`} replace />;
}

function LegacyRouteRedirect() {
  const location = useLocation();
  const preferredLang = getPreferredLanguage();
  return <Navigate to={`/${preferredLang}${location.pathname}${location.search}${location.hash}`} replace />;
}

function MusclesRedirect() {
  const {lang = 'en'} = useParams<{lang: 'en' | 'ar'}>();
  return <Navigate to={navigationPaths.anatomy(lang)} replace />;
}

function InjuryProtocolsRedirect() {
  const {lang = 'en'} = useParams<{lang: 'en' | 'ar'}>();
  return <Navigate to={navigationPaths.injuries(lang)} replace />;
}

function AdminArticlesRedirect() {
  const {lang = 'en'} = useParams<{lang: 'en' | 'ar'}>();
  return <Navigate to={navigationPaths.adminArticles(lang)} replace />;
}

function CalculatorDetailRoute() {
  const {lang = 'en', calculator} = useParams<{lang: 'en' | 'ar'; calculator: CalculatorPageSlug}>();
  const page = getCalculatorPageBySlug(calculator);
  if (!page) {
    return <Navigate to={navigationPaths.calculators(lang)} replace />;
  }

  return <CalculatorsPage initialCalculatorId={page.calculatorId} />;
}

function LegacyExerciseSlugRedirect() {
  const {lang = 'en', muscle = ''} = useParams<{lang: 'en' | 'ar'; muscle: string}>();
  return <Navigate to={`/${lang}/exercises/${normalizeExerciseUrlSlug(muscle)}`} replace />;
}

export default function AppRoutes({theme, onToggleTheme}: {theme: 'light' | 'dark'; onToggleTheme: () => void}) {
  usePrefetchOnIntent();
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<HomeRoute theme={theme} onToggleTheme={onToggleTheme} />} />
      <Route path="/:lang/calculators" element={<CalculatorsPage />} />
      <Route path="/:lang/calculators/:calculator" element={<CalculatorDetailRoute />} />
      <Route path="/:lang/tools/nutrition" element={<NutritionToolsPage />} />

      <Route path="/:lang/privacy" element={<PrivacyPolicy />} />
      <Route path="/:lang/terms" element={<TermsOfService />} />
      <Route path="/:lang/cookies" element={<CookiePolicy />} />
      <Route path="/:lang/disclaimer" element={<MedicalDisclaimer />} />
      <Route path="/:lang/attribution" element={<AttributionPage />} />
      <Route path="/:lang/about" element={<AboutPage />} />
      <Route path="/:lang/contact" element={<ContactPage />} />
      <Route path="/:lang/insights" element={<InsightsPage />} />
      <Route path="/:lang/injury-protocols" element={<InjuryProtocolsRedirect />} />
      <Route path="/:lang/injuries" element={<InjuryProtocolsPage />} />
      <Route path="/:lang/search" element={<SearchPage />} />
      <Route path="/:lang/biomechanics" element={<BiomechanicsPage />} />
      <Route path="/:lang/biomechanics/:slug" element={<BiomechanicsTopicPage />} />
      <Route path="/:lang/sources" element={<SourcesPage />} />
      <Route path="/:lang/one-rep-max" element={<OneRepMaxPage />} />
      <Route path="/:lang/activity-calories" element={<ActivityCaloriesPage />} />
      <Route path="/:lang/glossary" element={<GlossaryPage />} />
      <Route path="/:lang/compare" element={<ComparePage />} />
      <Route path="/:lang/electrotherapy" element={<ElectrotherapyPage />} />
      <Route path="/:lang/injuries/:slug" element={<InjuryDetailPage />} />
      <Route path="/:lang/tests" element={<SpecialTestsPage />} />
      <Route path="/:lang/tests/sources" element={<SpecialTestSourcesPage />} />
      <Route path="/:lang/tests/:slug" element={<SpecialTestDetailPage />} />
      <Route path="/:lang/admin" element={<AdminDashboardPage />} />
      <Route path="/:lang/admin/content" element={<AdminContentPage />} />
      <Route path="/:lang/admin/homepage" element={<AdminHomepagePage />} />
      <Route path="/:lang/admin/injuries" element={<AdminInjuryManager />} />
      <Route path="/:lang/admin/articles" element={<ArticleStudioPage />} />
      <Route path="/:lang/admin/exercises" element={<AdminExercisesPage />} />
      <Route path="/:lang/admin/media" element={<AdminMediaPage />} />
      <Route path="/:lang/admin/seo" element={<AdminSeoPage />} />
      <Route path="/:lang/admin/users" element={<AdminUsersPage />} />
      <Route path="/:lang/diets" element={<DietsRegimensPage />} />
      <Route path="/:lang/diets/:slug" element={<DietDetailPage />} />
      <Route path="/:lang/exercises" element={<ExercisesPage />} />
      <Route path="/:lang/anatomy/:muscle" element={<AnatomyPage />} />
      <Route path="/:lang/anatomy" element={<AnatomyPage />} />
      <Route path="/:lang/muscles" element={<MusclesRedirect />} />
      <Route path="/:lang/exercises/systems" element={<ExerciseSystemsPage />} />
      <Route path="/:lang/exercises/systems/:systemId" element={<ExerciseSystemDetailPage />} />
      <Route path="/:lang/exercises/lower_back" element={<LegacyExerciseSlugRedirect />} />
      <Route path="/:lang/exercises/:muscle" element={<ExerciseRegionPage />} />
      <Route path="/:lang/insights/:slug" element={<ArticlePage />} />
      <Route path="/:lang/studio/articles" element={<AdminArticlesRedirect />} />
      <Route path="/:lang/assistant" element={<AssistantPage theme={theme} onToggleTheme={onToggleTheme} />} />
      <Route path="/:lang/auth" element={<AuthPage theme={theme} onToggleTheme={onToggleTheme} />} />
      <Route path="/:lang/auth/callback" element={<AuthCallbackPage />} />
      <Route path="/:lang/dashboard" element={<TrackingDashboardPage />} />
      <Route path="/auth/callback" element={<AuthCallbackPage />} />

      {[
        '/calculators',
        '/calculators/:calculator',
        '/tools/nutrition',
        '/privacy',
        '/terms',
        '/cookies',
        '/disclaimer',
        '/attribution',
        '/about',
        '/contact',
        '/insights',
        '/injury-protocols',
        '/injuries',
        '/injuries/:slug',
        '/insights/:slug',
        '/admin',
        '/admin/content',
        '/admin/homepage',
        '/admin/injuries',
        '/admin/articles',
        '/admin/exercises',
        '/admin/media',
        '/admin/seo',
        '/admin/users',
        '/studio/articles',
        '/assistant',
        '/auth',
        '/auth/callback',
        '/dashboard',
        '/diets',
        '/exercises',
        '/anatomy',
        '/muscles',
        '/exercises/systems',
        '/exercises/systems/:systemId',
        '/exercises/lower_back',
        '/exercises/:muscle',
      ].map((path) => (
        <Route key={path} path={path} element={<LegacyRouteRedirect />} />
      ))}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
