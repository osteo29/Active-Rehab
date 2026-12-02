import AskAboutResultChat from '../ai/AskAboutResultChat';
import ResultLeadCapture from '../forms/ResultLeadCapture';

type ResultAssistantPanelProps = {
  analysisPrompt: string | null;
  assessmentSnapshot: {
    valueLabel: string;
    valueNumeric: number | null;
    valueUnit: string | null;
  };
  activeCalculator: string;
  healthInterpretation: any;
  inputs: Record<string, unknown>;
  lang: 'en' | 'ar';
  result: any;
  setAnalysisPrompt: (value: string) => void;
};

/**
 * Save, sign-in and ask-about-result tools. The primary actions (analyze,
 * dashboard, copy result) live in the result card above, so they are not
 * repeated here.
 */
export default function ResultAssistantPanel({
  analysisPrompt,
  assessmentSnapshot,
  activeCalculator,
  healthInterpretation,
  inputs,
  lang,
  result,
}: ResultAssistantPanelProps) {
  return (
    <div className="mt-8">
      <ResultLeadCapture
        lang={lang}
        calculatorName={activeCalculator}
        valueLabel={assessmentSnapshot.valueLabel}
        valueNumeric={assessmentSnapshot.valueNumeric}
        valueUnit={assessmentSnapshot.valueUnit}
      />

      <div id="result-ai-panel">
        <AskAboutResultChat
          calculatorName={activeCalculator}
          lang={lang}
          autoPrompt={analysisPrompt}
          hiddenContext={JSON.stringify(
            {
              calculator: activeCalculator,
              result,
              interpretation: healthInterpretation,
              inputs,
              language: lang,
            },
            null,
            2,
          )}
        />
      </div>
    </div>
  );
}
