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

const LABEL_SEPARATORS: Array<{pattern: RegExp; joiner: string}> = [
  {pattern: /\s+&\s+/, joiner: ' و'},
  {pattern: /\s+\/\s+/, joiner: ' / '},
  {pattern: /\s+—\s+/, joiner: ' — '},
  {pattern: /\s+–\s+/, joiner: ' — '},
  {pattern: /\s+-\s+/, joiner: ' — '},
];

/**
 * A title built from named stages ("Pain Reduction & Neural Desensitisation",
 * "Acute Phase — Pain Management & Containment") translated stage by stage. Nested
 * separators are handled, and null means at least one stage has no reviewed Arabic.
 */
function composePhaseTitle(title: string): string | null {
  const direct = base.phases[title];
  if (direct) return direct;
  for (const {pattern, joiner} of LABEL_SEPARATORS) {
    if (!pattern.test(title)) continue;
    const parts = title.split(pattern).map((part) => part.trim()).filter(Boolean);
    if (parts.length < 2) continue;
    const translated = parts.map((part) => composePhaseTitle(part));
    if (translated.every((part): part is string => Boolean(part))) return translated.join(joiner);
  }
  return null;
}

/**
 * Phase titles use the same base, looked up whole rather than composed. Titles that join
 * two named stages ("Pain Reduction & Activity Modification") are translated stage by stage
 * when every stage is in the base; otherwise the English stays.
 */
export function translatePhaseLabel(label: string, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !label) return label;
  // A trailing "(Week 3" that lost its closing bracket is a timing fragment, not a title.
  const trimmed = label.trim().replace(/\s*\([^)]*$/, '').trim();
  const direct = base.phases[trimmed];
  if (direct) return direct;
  const composed = composePhaseTitle(trimmed);
  if (composed) return composed;
  // Records also label phases as "Phase 4: Long-term Maintenance & Return to Sport".
  const numbered = /^Phase\s*(\d+)\s*[:.\-–]\s*(.+)$/i.exec(trimmed);
  if (numbered) {
    const inner = base.phases[numbered[2].trim()];
    if (inner) return `المرحلة \u2066${numbered[1]}\u2069: ${inner}`;
  }
  return label;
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
  const week = /^Weeks?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)\s*(\+)?$/i.exec(cleaned);
  if (week) return `الأسبوع \u2066${week[1].replace(/\s*[–-]\s*/g, '–')}${week[2] ? '+' : ''}\u2069`;
  const weekAfterCast = /^Weeks?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)\s+(?:post-cast removal|after cast removal)$/i.exec(cleaned);
  if (weekAfterCast) return `الأسبوع \u2066${weekAfterCast[1].replace(/\s*[–-]\s*/g, '–')}\u2069 بعد إزالة الجبس`;
  const month = /^Months?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)\s*(\+)?$/i.exec(cleaned);
  if (month) return `الشهر \u2066${month[1].replace(/\s*[–-]\s*/g, '–')}${month[2] ? '+' : ''}\u2069`;
  const day = /^Days?\s*([0-9]+(?:\s*[–-]\s*[0-9]+)?)\s*(\+)?$/i.exec(cleaned);
  if (day) return `اليوم \u2066${day[1].replace(/\s*[–-]\s*/g, '–')}${day[2] ? '+' : ''}\u2069`;
  const dayToWeek = /^Days?\s*([0-9]+)\s*[-–]\s*Weeks?\s*([0-9]+)$/i.exec(cleaned);
  if (dayToWeek) return `اليوم \u2066${dayToWeek[1]}\u2069 حتى الأسبوع \u2066${dayToWeek[2]}\u2069`;
  const afterSurgery = /^Days?\s*([0-9]+\s*[–-]\s*[0-9]+)\s+after surgery$/i.exec(cleaned);
  if (afterSurgery) return `اليوم \u2066${afterSurgery[1].replace(/\s*[–-]\s*/g, '–')}\u2069 بعد الجراحة`;
  if (/^Ongoing$/i.test(cleaned)) return 'مستمر';
  return duration;
}

export {AR_MONTH_NAMES};
