import termBase from './termBase.ar.json';

type TermBase = {nouns: Record<string, string>; modifiers: Record<string, string>; phases: Record<string, string>};

const base = termBase as TermBase;

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const containsWord = (haystack: string, needle: string) =>
  new RegExp(`(?<![A-Za-z])${escapeRegExp(needle)}(?![A-Za-z])`, 'i').test(haystack);

/** Longest core term that appears in the English label. */
function findNoun(label: string) {
  let best: string | null = null;
  for (const noun of Object.keys(base.nouns)) {
    if (containsWord(label, noun) && (best === null || noun.length > best.length)) best = noun;
  }
  return best;
}

/**
 * Composes an Arabic label from the reviewed term base: core term plus modifiers.
 * Returns null when the label has no reviewed core term, so callers keep the English.
 */
export function translateExerciseLabel(label: string, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !label) return label;
  const noun = findNoun(label);
  if (!noun) return label;
  const arabicNoun = base.nouns[noun];
  const parts: string[] = [];
  for (const [modifier, arabic] of Object.entries(base.modifiers)) {
    if (modifier.toLowerCase() === noun.toLowerCase()) continue;
    if (noun.toLowerCase().includes(modifier.toLowerCase())) continue;
    if (!containsWord(label, modifier)) continue;
    if (arabicNoun.includes(arabic) || parts.includes(arabic)) continue;
    parts.push(arabic);
  }
  return parts.length ? `${arabicNoun} ${parts.join(' ')}` : arabicNoun;
}

/** Phase titles use the same base, looked up whole rather than composed. */
export function translatePhaseLabel(label: string, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !label) return label;
  return base.phases[label] ?? base.phases[label.trim()] ?? label;
}

export function hasReviewedTerms() {
  return Object.keys(base.nouns).length + Object.keys(base.phases).length > 0;
}

const AR_MONTH_NAMES = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/**
 * Phase timing such as "Week 0–2", "Month 4–9" or "Week 6" in Arabic, keeping the
 * numeric range left-to-right inside the isolate.
 */
export function translatePhaseDuration(duration: string, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !duration) return duration;
  const cleaned = duration.trim().replace(/\s+/g, ' ');
  const week = /^Weeks?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)$/i.exec(cleaned);
  if (week) return `الأسبوع \u2066${week[1].replace(/\s*[–-]\s*/g, '–')}\u2069`;
  const month = /^Months?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)$/i.exec(cleaned);
  if (month) return `الشهر \u2066${month[1].replace(/\s*[–-]\s*/g, '–')}\u2069`;
  const day = /^Days?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)$/i.exec(cleaned);
  if (day) return `اليوم \u2066${day[1].replace(/\s*[–-]\s*/g, '–')}\u2069`;
  return duration;
}

export {AR_MONTH_NAMES};
