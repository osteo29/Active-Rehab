import phrases from './clinicalPhrases.ar.json';

type PhraseBase = {
  goals: Record<string, string>;
  cautions: Record<string, string>;
  markers: Record<string, string>;
  redFlags: Record<string, string>;
};
const base = phrases as PhraseBase;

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
  {test: new RegExp(`^${NUM}% weekly (.+)$`, 'i'), build: (m) => `${m[1]}% أسبوعيًا: ${m[2]}`},
];

export type ClinicalKind = 'goals' | 'cautions' | 'markers' | 'redFlags';

/**
 * Arabic for a short clinical phrase. Exact reviewed wording first, then a small set of
 * numeric patterns, and English unchanged when neither applies: an untranslated instruction
 * is better than an invented one.
 */
export function translateClinicalText(text: string, kind: ClinicalKind, lang: 'en' | 'ar'): string {
  if (lang !== 'ar' || !text) return text;
  const exact = base[kind][text.trim()];
  if (exact) return exact;
  const cleaned = text.trim().replace(/\s+/g, ' ');
  const hit = base[kind][cleaned];
  if (hit) return hit;
  for (const rule of RULES) {
    const match = cleaned.match(rule.test);
    if (match) return rule.build(match);
  }
  return text;
}
