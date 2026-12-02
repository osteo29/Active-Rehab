import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {glossaryTerms} from '../services/glossary';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';

export default function GlossaryPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const sorted = isAr ? glossaryTerms : [...glossaryTerms].sort((a, b) => a.term.en.localeCompare(b.term.en));

  return (
    <>
      <Seo
        title={isAr ? 'قاموس المصطلحات | Active Rehab' : 'Glossary | Active Rehab'}
        description={isAr ? 'تعريفات مبسطة للمصطلحات المستخدمة في الدروس وبروتوكولات التأهيل.' : 'Plain definitions of the terms used in the lessons and rehab protocols.'}
        canonicalPath="/glossary"
        hreflangs={buildHreflangs('/glossary')}
      />
      <PageLayout
        title={isAr ? 'قاموس المصطلحات' : 'Glossary'}
        relatedLinks={[
          {
            label: isAr ? 'الميكانيكا الحيوية' : 'Biomechanics',
            href: navigationPaths.biomechanics(lang),
            description: isAr ? 'الدروس التي تستخدم هذه المصطلحات.' : 'The lessons that use these terms.',
          },
          {
            label: isAr ? 'المصادر والمراجع' : 'Sources and references',
            href: navigationPaths.sources(lang),
            description: isAr ? 'من أين جاءت الأرقام والرسوم.' : 'Where the numbers and drawings come from.',
          },
        ]}
      >
        <dl className="space-y-6">
          {sorted.map((entry) => (
            <div key={entry.id} id={entry.id} className="border-b border-line pb-5">
              <dt className="text-lg font-black text-ink">
                {entry.term[isAr ? 'ar' : 'en']}
                {entry.abbr ? <span className="ms-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">{entry.abbr}</span> : null}
              </dt>
              <dd className="mt-2 text-sm leading-7 text-ink-soft">{entry.definition[isAr ? 'ar' : 'en']}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-xs leading-6 text-ink-soft">
          {isAr
            ? 'تعريفات تعليمية عامة، وليست نصيحة طبية. الأرقام والحدود في كل بروتوكول يحددها المعالج.'
            : 'General educational definitions, not medical advice. The numbers and limits in any protocol are set by your clinician.'}
        </p>
      </PageLayout>
    </>
  );
}
