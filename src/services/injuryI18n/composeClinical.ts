import compose from './clinicalCompose.ar.json';

type Term = {ar: string; g?: 'm' | 'f'};
const TERMS = (compose as {terms: Record<string, Term>}).terms;

/** Leading word, then the noun phrase it acts on. */
const VERBAL: Record<string, string> = {
  avoid: 'تجنّب',
  no: 'لا',
  zero: 'لا',
  monitor: 'راقب',
  maintain: 'حافظ على',
  reduce: 'قلّل',
  protect: 'احمِ',
  improve: 'حسّن',
  prevent: 'امنع',
  identify: 'حدّد',
  address: 'عالج',
  strengthen: 'قوِّ',
  build: 'ابنِ',
  limit: 'حدّ من',
  correct: 'صحّح',
  continue: 'استمر في',
  progress: 'تدرّج في',
  achieve: 'حقّق',
  establish: 'ثبّت',
  introduce: 'أدخل',
  resolve: 'حلّ',
  regain: 'استعد',
  reach: 'الوصول إلى',
  complete: 'أكمل',
  return: 'العودة إلى',
  restore: 'استعادة',
  focus: 'التركيز على',
  prioritise: 'إعطاء أولوية لـ',
  prioritize: 'إعطاء أولوية لـ',
  encourage: 'تشجيع',
  allow: 'السماح بـ',
  optimise: 'تحسين',
  optimize: 'تحسين',
  normalise: 'تقويم',
  normalize: 'تقويم',
  desensitise: 'إزالة التحسس تجاه',
  desensitize: 'إزالة التحسس تجاه',
  clear: 'تصريف',
  settle: 'تهدئة',
};

/** Leading adjective, then the noun it qualifies; Arabic puts the adjective after the noun. */
const ADJECTIVAL: Record<string, {m: string; f: string}> = {
  full: {m: 'كامل', f: 'كاملة'},
  stable: {m: 'مستقر', f: 'مستقرة'},
  early: {m: 'مبكر', f: 'مبكرة'},
  gentle: {m: 'لطيف', f: 'لطيفة'},
  gradual: {m: 'تدريجي', f: 'تدريجية'},
  minimal: {m: 'بسيط', f: 'بسيطة'},
  reduced: {m: 'منخفض', f: 'منخفضة'},
  improved: {m: 'محسّن', f: 'محسّنة'},
  symmetric: {m: 'متماثل', f: 'متماثلة'},
  symmetrical: {m: 'متماثل', f: 'متماثلة'},
  integrated: {m: 'متكامل', f: 'متكاملة'},
  active: {m: 'نشط', f: 'نشطة'},
  independent: {m: 'مستقل', f: 'مستقلة'},
  initial: {m: 'مبدئي', f: 'مبدئية'},
};

const LEADING_FILLER = /^(?:for|to|of|the|a|an|with|against)\s+/i;

function lookup(tail: string): Term | null {
  let key = tail.trim().replace(/[.;,]$/, '').toLowerCase();
  for (let i = 0; i < 3 && LEADING_FILLER.test(key); i += 1) key = key.replace(LEADING_FILLER, '');
  return TERMS[key] ?? null;
}

/**
 * Arabic for a short clinical phrase built from a reviewed term and a fixed frame
 * ("Avoid X", "Full X", "Zero X"). Returns null when the phrase is not covered, so
 * the caller keeps the English rather than inventing a sentence.
 */
export function composeClinical(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const whole = TERMS[trimmed.toLowerCase().replace(/[.;,]$/, '')];
  if (whole) return whole.ar;

  const [first, ...rest] = trimmed.split(/\s+/);
  if (!rest.length) return null;
  const lead = first.toLowerCase().replace(/[.,;:]$/, '');
  const tail = rest.join(' ');

  const verbal = VERBAL[lead];
  if (verbal) {
    const term = lookup(tail);
    return term ? `${verbal} ${term.ar}` : null;
  }

  const adjective = ADJECTIVAL[lead];
  if (adjective) {
    const term = lookup(tail);
    return term ? `${term.ar} ${term.g === 'f' ? adjective.f : adjective.m}` : null;
  }

  if (lead === 'pain-free') {
    const term = lookup(tail);
    return term ? `${term.ar} بدون ألم` : null;
  }

  return null;
}
