import {lazy, Suspense} from 'react';
import type {CalculatorType} from '../../features/tools/app/types';
import {useAIDietPlan} from '../../hooks/useAIDietPlan';
import {useAppDerivedContent} from '../../hooks/useAppDerivedContent';
import {useArchitectProfile} from '../../hooks/useArchitectProfile';
import {useCalculatorWorkspace} from '../../hooks/useCalculatorWorkspace';
import {translations, type Language} from '../../services/translations';

const HealthProfileSection = lazy(() => import('../architect/HealthProfileSection'));
const CalculatorSection = lazy(() => import('../app/CalculatorSection'));
const SupportToolsSection = lazy(() => import('../home/SupportToolsSection'));

/**
 * The calculator and nutrition tools used to be embedded in the home page.
 * They live here so each one can render on its own page without duplicating
 * the workspace wiring.
 */
export default function ToolsWorkspace({
  lang,
  view,
  initialCalculatorId = null,
}: {
  lang: Language;
  view: 'calculators' | 'nutrition';
  initialCalculatorId?: CalculatorType | null;
}) {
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

  const {aiDietPlan, generateAIDietPlan, isGeneratingPlan} = useAIDietPlan({
    architectMetrics,
    architectProfile,
    lang,
  });

  const calculator = useCalculatorWorkspace({
    architectProfile,
    initialArchitectProfile,
    initialCalculatorId: initialCalculatorId ?? undefined,
    lang,
    setArchitectProfile,
    t,
  });

  const {assessmentSnapshot, practicalGuide} = useAppDerivedContent({
    activeCalculator: calculator.activeCalculator,
    healthInterpretation: calculator.healthInterpretation,
    lang,
    result: calculator.result,
  });

  const fallback = <div className="h-40 animate-pulse rounded-2xl bg-paper-deep/50 dark:bg-white/5" />;

  if (view === 'nutrition') {
    return (
      <Suspense fallback={fallback}>
        <SupportToolsSection
          embedded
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
      </Suspense>
    );
  }

  return (
    <div className="space-y-12">
      <Suspense fallback={fallback}>
        <CalculatorSection
          embedded
          assessmentSnapshot={assessmentSnapshot}
          controller={calculator}
          lang={lang}
          practicalGuide={practicalGuide}
          t={t}
        />
      </Suspense>

      <Suspense fallback={fallback}>
        <HealthProfileSection
          embedded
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
      </Suspense>
    </div>
  );
}
