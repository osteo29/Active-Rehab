import {ExternalLink} from 'lucide-react';
import {Link} from 'react-router-dom';
import {
  biomechanicsConceptReference,
  resolveBiomechanicsReferences,
  type BiomechanicsReference,
} from '../../services/biomechanics/references';

type Props = {
  isAr: boolean;
  ids?: string[];
};

function ReferenceCard({reference, isAr}: {reference: BiomechanicsReference; isAr: boolean}) {
  return (
    <li className="rounded-2xl border border-line bg-white/70 p-4">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-sm font-black text-ink">{reference.short}</span>
        <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          {reference.kind === 'systematic-review'
            ? isAr
              ? 'مراجعة منهجية'
              : 'Systematic review'
            : isAr
              ? 'دراسة'
              : 'Study'}
        </span>
      </div>
      <p className="mt-2 text-sm leading-7 text-ink-soft">{reference.citation}</p>
      <p className="mt-2 text-sm leading-7 text-ink/85">{reference.claim[isAr ? 'ar' : 'en']}</p>
      <a
        href={reference.url}
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
      >
        {isAr ? 'افتح المصدر' : 'Open the source'}
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </li>
  );
}

export default function SourceReferences({isAr, ids}: Props) {
  const references = resolveBiomechanicsReferences(ids);
  if (!references.length) return null;

  return (
    <section className="mt-12 rounded-3xl border border-line bg-paper-deep/40 p-6">
      <h2 className="display text-lg font-black text-ink">{isAr ? 'المصادر' : 'Sources'}</h2>
      <p className="mt-2 text-sm leading-7 text-ink-soft">
        {isAr
          ? 'كل رقم مقاس على هذه الصفحة مذكور كما ورد في مصدره، مع حدود ما يقيسه. الروابط مفتوحة ومتحقَّق منها، وكل رابط يفتح الدراسة نفسها.'
          : 'Every measured number on this page is quoted as its source reports it, with the limit of what it measures. Each link was opened and checked, and opens the study itself.'}
      </p>
      <ul className="mt-4 space-y-3">
        {references.map((reference) => (
          <ReferenceCard key={reference.id} reference={reference} isAr={isAr} />
        ))}
      </ul>
      <p className="mt-4 text-xs leading-6 text-ink-soft">
        {biomechanicsConceptReference.short}: {biomechanicsConceptReference.note[isAr ? 'ar' : 'en']}
      </p>
      <Link
        to={`/${isAr ? 'ar' : 'en'}/sources`}
        className="mt-3 inline-flex text-xs font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
      >
        {isAr ? 'كل المصادر وتاريخ التحقق' : 'All sources and when each was checked'}
      </Link>
    </section>
  );
}
