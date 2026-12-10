import phrases from './clinicalPhrases.ar.json';
import {composeClinical} from './composeClinical';
import {PROTOCOL_TRANSLATIONS} from './protocolDictionary.generated';
import {CLINICAL_LINE_TAILS} from './clinicalLineContinuations.generated';

type PhraseBase = {
  goals: Record<string, string>;
  cautions: Record<string, string>;
  markers: Record<string, string>;
  redFlags: Record<string, string>;
};
const base = phrases as PhraseBase;

const TITLE_TO_AR: Record<string, string> = Object.fromEntries(
  Object.values(PROTOCOL_TRANSLATIONS).map((entry) => [entry.titleEn, entry.nameAr]),
);

const NUM = '(\\d+(?:\\.\\d+)?)';
const RULES: Array<{test: RegExp; build: (match: RegExpMatchArray) => string}> = [
  {test: new RegExp(`^Pain\\s*[≤<]\\s*${NUM}\\/10 at rest$`, 'i'), build: (m) => `ألم ≤${m[1]}/10 وقت الراحة`},
  {test: new RegExp(`^Pain\\s*[≤<]\\s*${NUM}\\/10 with daily activities$`, 'i'), build: (m) => `ألم ≤${m[1]}/10 مع أنشطة اليوم`},
  {test: new RegExp(`^Pain\\s*[≤<]\\s*${NUM}\\/10 during (.+)$`, 'i'), build: (m) => `ألم ≤${m[1]}/10 أثناء ${m[2]}`},
  {test: new RegExp(`^Running\\s+${NUM}\\s*min pain-free$`, 'i'), build: (m) => `جري ${m[1]} دقيقة بدون ألم`},
  {test: new RegExp(`^Strength\\s*[≥>]\\s*${NUM}% limb symmetry$`, 'i'), build: (m) => `قوة ≥${m[1]}% من تماثل الطرف`},
  {test: new RegExp(`^Hop test LSI\\s*[≥>]\\s*${NUM}%$`, 'i'), build: (m) => `اختبار الحجل LSI ≥${m[1]}%`},
  {test: new RegExp(`^LSI\\s*[≥>]\\s*${NUM}%$`, 'i'), build: (m) => `مؤشر تماثل الطرفين ≥${m[1]}%`},
  {test: new RegExp(`^ROM\\s*${NUM}°?\\s*[–-]\\s*${NUM}°?$`, 'i'), build: (m) => `مدى الحركة ${m[1]}–${m[2]}°`},
  {test: new RegExp(`^${NUM}\\s*[-–]\\s*${NUM}° ROM$`, 'i'), build: (m) => `مدى حركة ${m[1]}–${m[2]}°`},
  {test: new RegExp(`^Full ROM ${NUM}\\s*[-–]\\s*${NUM}°$`, 'i'), build: (m) => `مدى حركة كامل ${m[1]}–${m[2]}°`},
  {test: new RegExp(`^Achieve ${NUM}\\s*[-–]\\s*${NUM}° ROM$`, 'i'), build: (m) => `الوصول لمدى حركة ${m[1]}–${m[2]}°`},
  {test: new RegExp(`^${NUM}° flexion$`, 'i'), build: (m) => `ثني ${m[1]}°`},
  {test: new RegExp(`^${NUM}% weekly (.+)$`, 'i'), build: (m) => `${m[1]}% أسبوعيًا: ${m[2]}`},
  {test: new RegExp(`^Walking\\s+${NUM}\\s*min pain-free$`, 'i'), build: (m) => `مشي ${m[1]} دقيقة بدون ألم`},
  {test: new RegExp(`^Jogging pain-free\\s*[-–]\\s*(.+)$`, 'i'), build: (m) => `هرولة بدون ألم: ${m[1]}`},
  {test: new RegExp(`^Functional tests\\s*[≥>]\\s*${NUM}% symmetry$`, 'i'), build: (m) => `اختبارات وظيفية ≥${m[1]}% تماثل`},
  {test: new RegExp(`^Grip strength\\s*[≥>]\\s*${NUM}% (?:of uninvolved hand|symmetry)$`, 'i'), build: (m) => `قوة القبض ≥${m[1]}% من اليد السليمة`},
  {test: new RegExp(`^VISA-P\\s*[≥>]\\s*${NUM}$`, 'i'), build: (m) => `استبيان VISA-P ≥${m[1]}`},
  {test: new RegExp(`^Hip abductor strength\\s*[≥>]\\s*${NUM}% symmetry$`, 'i'), build: (m) => `قوة مُبعِد الورك ≥${m[1]}% تماثل`},
  {test: new RegExp(`^Wrist AROM\\s*[>≥]\\s*${NUM}% of contralateral side$`, 'i'), build: (m) => `مدى حركة الرسغ النشط ≥${m[1]}% من الجانب المقابل`},
  {test: new RegExp(`^Isometric strength\\s+${NUM}% or greater of contralateral side$`, 'i'), build: (m) => `قوة ثابتة ${m[1]}% أو أكثر من الجانب المقابل`},
];

export type ClinicalKind = 'goals' | 'cautions' | 'markers' | 'redFlags';

/**
 * Arabic for a short clinical phrase. Exact reviewed wording first, then a small set of
 * numeric patterns, and English unchanged when neither applies: an untranslated instruction
 * is better than an invented one.
 */
export function translateClinicalText(text: string, kind: ClinicalKind, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !text) return text;
  // Imported protocol data files the same sentence under goals, cautions, markers and
  // watch-outs inconsistently, so the matching dictionary is tried first and the reviewed
  // wording from the others is the fallback.
  const dicts = [base[kind], base.goals, base.cautions, base.markers, base.redFlags].filter(
    (dict, index, all) => all.indexOf(dict) === index,
  );
  const lookup = (key: string) => {
    for (const dict of dicts) if (dict[key]) return dict[key];
    return undefined;
  };
  const exact = lookup(text.trim());
  if (exact) return exact;
  // Imported data sometimes keeps the stage number in front of the criterion
  // ("3 Grip strength ≥90% of uninvolved hand"). The stage is already the
  // heading, so the number is dropped before matching.
  const cleaned = text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^\d{1,2}\s+(?=[A-Za-z])/, '');
  const hit = lookup(cleaned);
  if (hit) return hit;
  for (const rule of RULES) {
    const match = cleaned.match(rule.test);
    if (match) return rule.build(match);
  }
  // Goals written against the protocol itself ("Reduce pain and inflammation in Baker's Cyst")
  // are translated with the protocol's reviewed Arabic name.
  const aboutProtocol = /^Reduce pain and inflammation in (.+)$/i.exec(cleaned);
  if (aboutProtocol) {
    const nameAr = TITLE_TO_AR[aboutProtocol[1].trim()];
    if (nameAr) return `تقليل الألم والالتهاب في ${nameAr}`;
  }
  // Short goals, cautions and criteria are built from a reviewed term plus a fixed
  // frame ("Avoid X", "Full X", "Zero X"); anything the frames do not cover stays English.
  const composed = composeClinical(cleaned);
  if (composed) return composed;
  // Composite lines are written as segments separated by a middle dot or a bullet.
  // Translate the segments we know and keep the rest in English.
  const separator = cleaned.includes(' · ') ? ' · ' : cleaned.includes(' • ') ? ' • ' : null;
  if (separator) {
    const parts = cleaned.split(separator);
    let translatedCount = 0;
    const translatedParts = parts.map((part) => {
      const partText = translateClinicalText(part, kind, 'ar');
      if (partText !== part) translatedCount += 1;
      return partText;
    });
    if (translatedCount > 0) return translatedParts.join(separator);
  }
  return text;
}

const DANGLING_WORDS = new Set([
  'and', 'or', 'of', 'in', 'to', 'for', 'with', 'the', 'a', 'an', 'by', 'on', 'at', 'as', 'if', 'per', 'via',
  'than', 'vs', 'from', 'without', 'between', 'into', 'that', 'which', 'when', 'while', 'not', 'is', 'are', 'be',
  'may', 'can', 'during', 'after', 'before', 'beyond', 'over', 'under', 'above', 'below', 'within', 'against', 'even',
]);
const CITATION_FRAGMENT = /^(?:[A-Za-z&]+\s){0,3}(?:J|Med|Ther|Surg|Sci|Res|Rev|Clin|Orthop|Phys|Sports|Br|Am)\.?$/;

function hasOpenBracket(text: string) {
  const open = (text.match(/[(\[]/g) || []).length;
  const close = (text.match(/[)\]]/g) || []).length;
  return open > close;
}

function endsWithDanglingWord(text: string) {
  if (!/[A-Za-z]$/.test(text)) return false;
  const lastWord = text.split(/\s+/).pop()?.toLowerCase() || '';
  return DANGLING_WORDS.has(lastWord);
}

/**
 * True when a line still stops mid-sentence after wrapped fragments have been rejoined: an open
 * bracket, a dangling connective, a leading lowercase fragment or a citation leftover. Arabic
 * text is treated as complete.
 */
export function isTruncatedClinicalLine(text: string): boolean {
  const t = (text || '').trim();
  if (!t) return false;
  if (/[\u0600-\u06FF]/.test(t)) return false;
  if (hasOpenBracket(t)) return true;
  if (/[,;:(\[/&+×→><≥≤–—-]$/.test(t)) return true;
  if (endsWithDanglingWord(t)) return true;
  if (/^[a-z]/.test(t)) return true;
  if (t.split(/\s+/).length <= 4 && CITATION_FRAGMENT.test(t)) return true;
  return false;
}

/**
 * Rejoins bullets that the import pipeline hard-wrapped. A lowercase fragment, a fragment after
 * a dangling connective, and a fragment that closes an open bracket all continue the bullet
 * before them. A first half whose tail survives only in another data source takes its tail from
 * the generated map.
 */
export function joinWrappedClinicalLines(items: string[]): string[] {
  const joined: string[] = [];
  for (const raw of items) {
    for (const piece of (raw || '').split(' • ')) {
      const fragment = piece.trim();
      if (!fragment) continue;
      const previous = joined[joined.length - 1];
      const continuesPrevious =
        Boolean(previous) &&
        !/[\u0600-\u06FF]/.test(fragment) &&
        (/^[a-z]/.test(fragment) || hasOpenBracket(previous) || endsWithDanglingWord(previous));
      if (continuesPrevious) {
        joined[joined.length - 1] = `${previous} ${fragment}`;
        continue;
      }
      joined.push(fragment);
    }
  }
  return joined.map((line) => {
    const tail = CLINICAL_LINE_TAILS[line];
    return tail ? `${line} ${tail}` : line;
  });
}

/**
 * Translates a list of goals, cautions, markers or watch-outs. Wrapped bullets are rejoined first,
 * so one sentence shows as one bullet. A line that still stops mid-sentence and has no reviewed
 * Arabic is left out, because half a sentence is worse than none. `onSuppressed` receives each
 * dropped English line so it can be rewritten.
 */
export function translateClinicalList(
  items: string[],
  kind: ClinicalKind,
  lang: 'en' | 'ar',
  onSuppressed?: (line: string) => void,
): string[] {
  const out: string[] = [];
  for (const line of joinWrappedClinicalLines(items)) {
    const translated = translateClinicalText(line, kind, lang);
    const reviewed = lang === 'ar' && translated !== line;
    if (!reviewed && isTruncatedClinicalLine(line)) {
      onSuppressed?.(line);
      continue;
    }
    out.push(translated);
  }
  return out;
}
