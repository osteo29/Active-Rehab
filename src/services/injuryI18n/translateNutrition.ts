import data from './nutritionPhrases.ar.json';

const PHRASES = (data as {phrases: Record<string, string>}).phrases;

const UNITS: Array<[RegExp, (a: string, b?: string) => string]> = [
  [/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? mg\/day$/i, (a, b) => `${b ? `${a}–${b}` : a} ملجم يوميًا`],
  [/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? g\/day$/i, (a, b) => `${b ? `${a}–${b}` : a} جم يوميًا`],
  [/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? IU\/day$/i, (a, b) => `${b ? `${a}–${b}` : a} وحدة دولية يوميًا`],
  [/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? mg$/i, (a, b) => `${b ? `${a}–${b}` : a} ملجم`],
  [/^(\d+(?:\.\d+)?)(?:-(\d+(?:\.\d+)?))? g$/i, (a, b) => `${b ? `${a}–${b}` : a} جم`],
];

/**
 * Arabic for the short nutrition strings in the injury catalogue: foods, supplement names
 * and reasons, meals, safety notes. Exact reviewed wording only; a string we have not
 * reviewed stays in English rather than being guessed.
 */
export function translateNutritionText(text: string, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !text) return text;
  const key = text.trim();
  const exact = PHRASES[key];
  if (exact) return exact;
  for (const [pattern, build] of UNITS) {
    const m = key.match(pattern);
    if (m) return build(m[1], m[2]);
  }
  return text;
}
