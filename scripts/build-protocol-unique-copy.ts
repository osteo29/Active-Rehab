/**
 * Builds the per-protocol intro, FAQ and meta description from each protocol's own record.
 *
 * Rules this file enforces:
 * - The intro is two sentences: what the protocol is, and what its end point is gated on. The
 *   phase cards already list goals and exit criteria, so the intro does not repeat them.
 * - The FAQ only answers what the page does not already show: exercise counts per phase, where a
 *   milestone like jogging appears, and the record's own citation.
 * - Citations keep author, year and journal; the effect-size sentence is dropped.
 * - Arabic reuses the reviewed dictionary phrases; a definite article is never glued to a Latin word.
 *
 * Regenerate with: npm run generate:protocol-copy
 */
import {readFileSync, writeFileSync} from 'node:fs';
import {translateClinicalText} from '../src/services/injuryI18n/translateClinicalText';
import {translatePhaseLabel} from '../src/services/injuryI18n/translateLabels';
import {translateInjury} from '../src/services/injuryI18n';

/** Every protocol in the record gets the generated copy. */
const ENABLED_SLUGS = (JSON.parse(readFileSync('json/protocols_v3.json', 'utf8')) as Array<{slug: string}>).map(
  (item) => item.slug,
);

type Phase = {
  phase_number?: number;
  title?: string;
  goals?: string[];
  criteria_to_progress?: string[];
  progression_markers?: string[];
  exercises?: unknown[];
};

type Protocol = {
  slug: string;
  title: string;
  region?: string;
  metadata?: {surgical?: boolean};
  references?: Array<{raw?: string; title?: string; authors?: string; year?: string; journal?: string}>;
  phases?: Phase[];
};

const protocols = JSON.parse(readFileSync('json/protocols_v3.json', 'utf8')) as Protocol[];
const clean = (value: string) => value.replace(/\s+/g, ' ').trim();
const lower = (value: string) => (/^[A-Z][a-z]/.test(value) ? value.charAt(0).toLowerCase() + value.slice(1) : value);

function criteriaOf(phase: Phase): string[] {
  return (phase.criteria_to_progress || phase.progression_markers || []).map(clean).filter(Boolean);
}

/** "Grindem H et al. (2016). Simple decision rules can reduce reinjury risk by 84%. BJSM." -> "Grindem H et al., 2016, BJSM." */
function citation(raw?: string): string {
  if (!raw) return '';
  const authors = (raw.match(/^[^.(]+/) || [''])[0].trim();
  const year = (raw.match(/\((\d{4})\)/) || [])[1] || '';
  const parts = raw.split('.').map((part) => part.trim()).filter(Boolean);
  const journal = parts[parts.length - 1] || '';
  return [authors, year, journal].filter(Boolean).join(', ') + '.';
}

/** The reviewed Arabic for a goal sometimes glues "الـ" onto a Latin word; drop the article there. */
const fixArabicLatin = (value: string) => value.replace(/الـ(?=[A-Za-z])/g, '');

/**
 * Small grammar repairs applied to every Arabic slot at the template, so the fix reaches all 100
 * pages: "الفخذ" is masculine, so the adjectives need "عضلات" in front of them.
 */
const fixArabicGrammar = (value: string) =>
  value
    .replace(/في قوة الفخذ الأمامية والخلفية/g, 'في قوة عضلات الفخذ الأمامية والخلفية')
    .replace(/في الفخذ الأمامية والخلفية/g, 'في عضلات الفخذ الأمامية والخلفية');

function buildEnglish(protocol: Protocol) {
  const phases = (protocol.phases || []).filter((phase) => phase.title);
  const region = (protocol.region || '').toLowerCase();
  const surgical = Boolean(protocol.metadata?.surgical);
  const last = phases[phases.length - 1];
  const lastGate = last ? criteriaOf(last) : [];
  const ref = citation((protocol.references || [])[0]?.raw);

  const intro = clean(
    `${protocol.title} is a ${surgical ? 'post-surgical' : 'conservative'} ${region} protocol in ${phases.length} phases, from ${phases[0]?.title || ''} to ${last?.title || ''}.` +
      (lastGate.length ? ` Its end point is gated on ${lastGate.map(lower).join(', ')}.` : ''),
  );

  const description = clean(
    `${phases.length}-phase ${surgical ? 'post-surgical ' : ''}${region} protocol for ${lower(protocol.title)}` +
      (lastGate.length ? `, ending on ${lower(lastGate[0])}.` : '.'),
  );

  const faq: Array<{q: string; a: string}> = [];
  const counts = phases.map((phase) => `Phase ${phase.phase_number}: ${phase.exercises?.length || 0}`).join(', ');
  if (phases.some((phase) => phase.exercises?.length)) {
    faq.push({
      q: `How many exercises does each ${protocol.title} phase carry?`,
      a: `${counts} (${phases.reduce((sum, phase) => sum + (phase.exercises?.length || 0), 0)} in total).`,
    });
  }
  const jogPhase = phases.find((phase) => (phase.goals || []).some((goal) => /jog/i.test(goal)));
  if (jogPhase) {
    const gate = criteriaOf(jogPhase).find((item) => /jog/i.test(item));
    faq.push({
      q: `Which ${protocol.title} phase introduces jogging?`,
      a: `Phase ${jogPhase.phase_number}, ${jogPhase.title}${gate ? `, which closes on ${lower(gate)}` : ''}.`,
    });
  }
  if (last && lastGate.length) {
    faq.push({
      q: `What does the ${protocol.title} record test before return to sport?`,
      a: `${lastGate.join(', ')}.`,
    });
  }
  if (ref) faq.push({q: `What is the ${protocol.title} protocol based on?`, a: ref});

  return {intro, description, faq};
}

function buildArabic(protocol: Protocol) {
  const phases = (protocol.phases || []).filter((phase) => phase.title);
  const injuryAr = translateInjury(
    {slugOrId: protocol.slug, nameEn: protocol.title, category: '', regionEn: protocol.region || '', overviewEn: ''},
    'ar',
  );
  const titleAr = fixArabicLatin(injuryAr.name);
  const regionAr = injuryAr.bodyRegion;
  const surgical = Boolean(protocol.metadata?.surgical);
  const last = phases[phases.length - 1];
  const lastGate = last
    ? criteriaOf(last).map((item) => fixArabicGrammar(fixArabicLatin(translateClinicalText(item, 'markers', 'ar'))))
    : [];
  const ref = citation((protocol.references || [])[0]?.raw);

  const intro = clean(
    `${titleAr} بروتوكول ${surgical ? 'بعد الجراحة' : 'تحفظي'} لمنطقة ${regionAr} في ${phases.length} مراحل، من ${translatePhaseLabel(phases[0]?.title || '', 'ar')} إلى ${translatePhaseLabel(last?.title || '', 'ar')}.` +
      (lastGate.length ? ` ونهايته مشروطة بـ${lastGate.join('، ')}.` : ''),
  );

  const description = clean(
    `بروتوكول من ${phases.length} مراحل لمنطقة ${regionAr} ${surgical ? 'بعد الجراحة ' : ''}${/^[A-Za-z]/.test(titleAr) ? 'لـ' : 'ل'}${titleAr}` +
      (lastGate.length ? `، ينتهي بـ${lastGate[0]}.` : '.'),
  );

  const faq: Array<{q: string; a: string}> = [];
  if (phases.some((phase) => phase.exercises?.length)) {
    const ordinals = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة'];
    const counts = phases
      .map((phase, index) => `${ordinals[index] || phase.phase_number}: ${phase.exercises?.length || 0} تمارين`)
      .join('، ');
    const total = phases.reduce((sum, phase) => sum + (phase.exercises?.length || 0), 0);
    faq.push({q: `كم عدد التمارين في كل مرحلة من بروتوكول ${titleAr}؟`, a: `${counts} (${total} تمرينًا في المجموع).`});
  }
  const jogPhase = phases.find((phase) => (phase.goals || []).some((goal) => /jog/i.test(goal)));
  if (jogPhase) {
    const gate = criteriaOf(jogPhase).find((item) => /jog/i.test(item));
    faq.push({
      q: `في أي مرحلة من بروتوكول ${titleAr} تبدأ الهرولة؟`,
      a: `المرحلة ${jogPhase.phase_number}، ${translatePhaseLabel(jogPhase.title || '', 'ar')}${gate ? `، وتنتهي بـ${fixArabicLatin(translateClinicalText(gate, 'markers', 'ar'))}` : ''}.`,
    });
  }
  if (last && lastGate.length) {
    faq.push({q: `ما الذي يُختبر قبل العودة للرياضة في بروتوكول ${titleAr}؟`, a: `${lastGate.join('، ')}.`});
  }
  if (ref) faq.push({q: `على أي مرجع يعتمد بروتوكول ${titleAr}؟`, a: ref});

  return {intro, description, faq};
}

const entries: string[] = [];
for (const slug of ENABLED_SLUGS) {
  const protocol = protocols.find((item) => item.slug === slug);
  if (!protocol) throw new Error(`protocol not found: ${slug}`);
  const en = buildEnglish(protocol);
  const ar = buildArabic(protocol);
  entries.push(`  ${JSON.stringify(slug)}: ${JSON.stringify({en, ar}, null, 2).split('\n').join('\n  ')},`);
}

const file = `// Generated by scripts/build-protocol-unique-copy.ts. Do not edit by hand.
// Per-protocol intro, meta description and FAQ, built only from each protocol's own record.
export type ProtocolUniqueCopy = {
  intro: string;
  description: string;
  faq: Array<{q: string; a: string}>;
};

export const PROTOCOL_UNIQUE_COPY: Record<string, {en: ProtocolUniqueCopy; ar: ProtocolUniqueCopy}> = {
${entries.join('\n')}
};
`;

writeFileSync('src/services/injuryI18n/protocolUniqueCopy.generated.ts', file);
console.log(`wrote ${ENABLED_SLUGS.length} protocol(s)`);
