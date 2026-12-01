import {lazy, Suspense, useEffect, useState} from 'react';
import type {CalculatorType} from './features/tools/app/types';
import {useAIDietPlan} from './hooks/useAIDietPlan';
import {useAppDerivedContent} from './hooks/useAppDerivedContent';
import {useArchitectProfile} from './hooks/useArchitectProfile';
import {useCalculatorWorkspace} from './hooks/useCalculatorWorkspace';
import {setPreferredLanguage} from './services/languagePreference';
import {translations, type Language} from './services/translations';
import {usePublishedArticles} from './services/articleStudio';
import {DeferredHomeSection, IconComponent} from './components/home/AppShellHelpers';
import Hero from './components/home/Hero';
import InjuryProtocolsHighlight from './components/home/InjuryProtocolsHighlight';
import Footer from './components/layout/Footer';
import Navigation from './components/layout/Navigation';
import ConsentBanner from './components/monetization/ConsentBanner';

const MyRecoveryJourney = lazy(() => import('./components/dashboard/MyRecoveryJourney'));
const AboutSection = lazy(() => import('./components/home/AboutSection'));
const BlogSection = lazy(() => import('./components/home/BlogSection'));
const SupportToolsSection = lazy(() => import('./components/home/SupportToolsSection'));
const HealthProfileSection = lazy(() => import('./components/architect/HealthProfileSection'));
const CalculatorSection = lazy(() => import('./components/app/CalculatorSection'));

export default function App({
  theme,
  onToggleTheme,
  initialCalculatorId = null,
  lang: routeLang,
}: {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  initialCalculatorId?: CalculatorType;
  lang: Language;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Language follows the URL (routeLang). Local state only gives instant
  // feedback while the language-switch navigation is in flight; the route
  // always wins on the next render.
  const [lang, setLang] = useState<Language>(routeLang);

  useEffect(() => {
    if (routeLang !== lang) {
      setLang(routeLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeLang]);

  const t = translations[lang];
  const {
    architectDraft,
    architectMetrics,
    architectProfile,
    architectResultsRef,
    calculateArchitectProfile,
    initialArchitectProfile,
    setArchitectProfile,
    updateArchitectDraft,
  } = useArchitectProfile();

  const {
    aiDietPlan,
    generateAIDietPlan,
    isGeneratingPlan,
  } = useAIDietPlan({
    architectMetrics,
    architectProfile,
    lang,
  });

  const calculator = useCalculatorWorkspace({
    architectProfile,
    initialArchitectProfile,
    initialCalculatorId,
    lang,
    setArchitectProfile,
    t,
  });

  const {articles} = usePublishedArticles(lang);
  const {assessmentSnapshot, practicalGuide} = useAppDerivedContent({
    activeCalculator: calculator.activeCalculator,
    healthInterpretation: calculator.healthInterpretation,
    lang,
    result: calculator.result,
  });

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    setPreferredLanguage(lang);
  }, [lang]);

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans dark:bg-[#0e0c09]">
      <Navigation
        t={t}
        lang={lang}
        setLang={setLang}
        calculators={calculator.calculators}
        theme={theme}
        onToggleTheme={onToggleTheme}
        setActiveCalculator={(id) => calculator.setActiveCalculator(id as CalculatorType)}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />

        {/* Browse the protocol library by body region */}
        <InjuryProtocolsHighlight lang={lang} />

        {/* Interactive My Recovery Journey Card */}
        <section id="my-recovery" className="border-b border-line py-12 sm:py-16">
          <div className="shell-wide">
            <Suspense fallback={<div className="h-44 animate-pulse rounded-xl bg-white/60 dark:bg-white/5" />}>
              <MyRecoveryJourney lang={lang} />
            </Suspense>
          </div>
        </section>

        {/* Health profile & nutrition architect */}
        <DeferredHomeSection id="architect" className="border-b border-line py-12 dark:bg-transparent sm:py-16">
          <HealthProfileSection
            aiDietPlan={aiDietPlan}
            architectDraft={architectDraft}
            architectMetrics={architectMetrics}
            architectProfile={architectProfile}
            architectResultsRef={architectResultsRef}
            calculateArchitectProfile={calculateArchitectProfile}
            generateAIDietPlan={generateAIDietPlan}
            isGeneratingPlan={isGeneratingPlan}
            lang={lang}
            setArchitectProfile={setArchitectProfile}
            t={t}
            updateArchitectDraft={updateArchitectDraft}
          />
        </DeferredHomeSection>

        {/* Calculators suite */}
        <DeferredHomeSection id="calculators" className="border-b border-line bg-paper-deep/40 py-12 dark:bg-[#0b0906] sm:py-16">
          <CalculatorSection
            assessmentSnapshot={assessmentSnapshot}
            controller={calculator}
            lang={lang}
            practicalGuide={practicalGuide}
            t={t}
          />
        </DeferredHomeSection>

        {/* Food database & drug-nutrient checker */}
        <DeferredHomeSection className="border-b border-line py-12 sm:py-16">
          <SupportToolsSection
            lang={lang}
            t={t}
            foodCategory={calculator.foodCategory}
            setFoodCategory={calculator.setFoodCategory}
            showFoodTable={calculator.showFoodTable}
            setShowFoodTable={calculator.setShowFoodTable}
            foodSearch={calculator.foodSearch}
            setFoodSearch={calculator.setFoodSearch}
            filteredFoods={calculator.filteredFoods}
            addFoodToMeal={calculator.addFoodToMeal}
            setIsCustomModalOpen={calculator.setIsCustomModalOpen}
          />
        </DeferredHomeSection>

        {/* Insights & articles */}
        <DeferredHomeSection id="blog" className="border-b border-line bg-paper-deep/40 py-12 dark:bg-[#0b0906] sm:py-16">
          <BlogSection t={t} lang={lang} articles={articles} IconComponent={IconComponent} />
        </DeferredHomeSection>

        {/* About */}
        <DeferredHomeSection id="about" className="py-12 sm:py-16">
          <AboutSection lang={lang} />
        </DeferredHomeSection>
      </main>

      <Footer t={t} lang={lang} />
      <ConsentBanner lang={lang} />
    </div>
  );
}
