/**
 * Builds the per-protocol intro, FAQ and meta description from each protocol's own record.
 * Every sentence is a slot filled from json/protocols_v3.json: region, surgical flag, phase
 * titles, goals, exit criteria, exercise counts and references. Nothing is added that the record
 * does not hold, and a sentence is skipped when its field is missing.
 *
 * Regenerate with: npm run generate:protocol-copy
 */
import {readFileSync, writeFileSync} from 'node:fs';
import {translateClinicalText} from '../src/services/injuryI18n/translateClinicalText';
import {translatePhaseLabel} from '../src/services/injuryI18n/translateLabels';
import {translateInjury} from '../src/services/injuryI18n';

/** Only these protocols get the generated copy until the user has reviewed the wording. */
const ENABLED_SLUGS = ['acl-reconstruction-hamstring-graft'];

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
  references?: Array<{raw?: string; title?: string; authors?: string}>;
  phases?: Phase[];
};

const protocols = JSON.parse(readFileSync('json/protocols_v3.json', 'utf8')) as Protocol[];

const lower = (value: string) => (/^[A-Z][a-z]/.test(value) ? value.charAt(0).toLowerCase() + value.slice(1) : value);
const clean = (value: string) => value.replace(/\s+/g, ' ').trim();

function criteriaOf(phase: Phase): string[] {
  return (phase.criteria_to_progress || phase.progression_markers || []).map(clean).filter(Boolean);
}

function buildEnglish(protocol: Protocol) {
  const phases = (protocol.phases || []).filter((phase) => phase.title);
  const region = protocol.region || '';
  const surgical = Boolean(protocol.metadata?.surgical);
  const exerciseCount = phases.reduce((sum, phase) => sum + (phase.exercises?.length || 0), 0);

  const opening =
    `${protocol.title} is a ${surgical ? 'post-surgical' : 'conservative'} ${region.toLowerCase()} protocol in ${phases.length} phases` +
    (exerciseCount ? ` with ${exerciseCount} exercises across them. ` : '. ');

  const phaseSentences = phases
    .map((phase) => {
      const goals = (phase.goals || []).map(clean).filter(Boolean);
      const criteria = criteriaOf(phase);
      const targets = goals.length ? ` targets ${goals.map(lower).join(', ')}` : '';
      const gate = criteria.length ? `, and moves on once ${criteria.map(lower).join(', ')}` : '';
      if (!targets && !gate) return '';
      return `Phase ${phase.phase_number || ''} (${phase.title})${targets}${gate}. `.replace(' )', ')');
    })
    .join('');

  const faq: Array<{q: string; a: string}> = [];
  if (phases.length) {
    faq.push({
      q: `What are the ${phases.length} phases?`,
      a: `${phases.map((phase) => phase.title).join(', ')}.`,
    });
  }
  phases.forEach((phase) => {
    const criteria = criteriaOf(phase);
    if (criteria.length) {
      faq.push({
        q: `What has to be true before leaving phase ${phase.phase_number || ''}?`.replace('  ', ' '),
        a: `${criteria.join(', ')}.`,
      });
    }
  });
  const reference = (protocol.references || [])[0]?.raw;
  if (reference) {
    faq.push({q: 'What is this protocol based on?', a: `Its listed reference: ${reference}`});
  }

  const firstGate = criteriaOf(phases[0] || {})[0];
  const description =
    `${phases.length}-phase ${region.toLowerCase()} protocol for ${lower(protocol.title)}` +
    (firstGate ? `, gated on ${lower(firstGate)}` : '') +
    (reference ? `.` : '.');

  return {intro: clean(opening + phaseSentences), description: clean(description), faq};
}

function buildArabic(protocol: Protocol) {
  const ar = (value: string, kind: 'goals' | 'markers') => translateClinicalText(value, kind, 'ar');
  const phases = (protocol.phases || []).filter((phase) => phase.title);
  const regionAr = translateInjury(
    {slugOrId: protocol.slug, nameEn: protocol.title, category: '', regionEn: protocol.region || '', overviewEn: ''},
    'ar',
  ).bodyRegion;
  const titleAr = translateInjury(
    {slugOrId: protocol.slug, nameEn: protocol.title, category: '', regionEn: protocol.region || '', overviewEn: ''},
    'ar',
  ).name;
  const surgical = Boolean(protocol.metadata?.surgical);
  const exerciseCount = phases.reduce((sum, phase) => sum + (phase.exercises?.length || 0), 0);

  const opening =
    `${titleAr} بروتوكول ${surgical ? 'بعد الجراحة' : 'تحفظي'} لمنطقة ${regionAr || protocol.region} في ${phases.length} مراحل` +
    (exerciseCount ? ` تشمل ${exerciseCount} تمرينًا. ` : '. ');

  const phaseSentences = phases
    .map((phase) => {
      const goals = (phase.goals || []).map((goal) => ar(goal, 'goals'));
      const criteria = criteriaOf(phase).map((item) => ar(item, 'markers'));
      const targets = goals.length ? ` تستهدف ${goals.join('، ')}` : '';
      const gate = criteria.length ? `، ولا تنتقل إلا عند ${criteria.join('، ')}` : '';
      if (!targets && !gate) return '';
      return `المرحلة ${phase.phase_number || ''} (${translatePhaseLabel(phase.title || '', 'ar')})${targets}${gate}. `;
    })
    .join('');

  const faq: Array<{q: string; a: string}> = [];
  if (phases.length) {
    faq.push({
      q: `ما المراحل ${phases.length}؟`,
      a: `${phases.map((phase) => translatePhaseLabel(phase.title || '', 'ar')).join('، ')}.`,
    });
  }
  phases.forEach((phase) => {
    const criteria = criteriaOf(phase).map((item) => ar(item, 'markers'));
    if (criteria.length) {
      faq.push({q: `ما المطلوب قبل الانتقال من المرحلة ${phase.phase_number || ''}؟`, a: `${criteria.join('، ')}.`});
    }
  });
  const reference = (protocol.references || [])[0]?.raw;
  if (reference) faq.push({q: 'على أي مرجع يعتمد هذا البروتوكول؟', a: `المرجع المذكور: ${reference}`});

  const firstGate = criteriaOf(phases[0] || {})[0];
  const description =
    `بروتوكول من ${phases.length} مراحل لمنطقة ${regionAr || protocol.region} بعد ${titleAr}` +
    (firstGate ? `، بشرط ${ar(firstGate, 'markers')}` : '') +
    '.';

  return {intro: clean(opening + phaseSentences), description: clean(description), faq};
}

const entries: string[] = [];
for (const slug of ENABLED_SLUGS) {
  const protocol = protocols.find((item) => item.slug === slug);
  if (!protocol) throw new Error(`protocol not found: ${slug}`);
  const en = buildEnglish(protocol);
  const ar = buildArabic(protocol);
  entries.push(
    `  ${JSON.stringify(slug)}: ${JSON.stringify({en, ar}, null, 2).split('\n').join('\n  ')},`,
  );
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
