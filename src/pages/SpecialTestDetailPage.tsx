import {ArrowLeft, ArrowRight, BookMarked, ExternalLink} from 'lucide-react';
import {Link, useParams} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import {buildAbsoluteUrl} from '../services/site';
import {
  chipDirection,
  chipForLang,
  chipIsNotAvailable,
  getSpecialTest,
  isolateFigures,
  parseSourceRefs,
  regionLabel,
  resolveSources,
  sourceParenthetical,
  specialTestSlug,
  testsForRegion,
  type SpecialTestLang,
} from '../services/specialTests';
import {englishBodyFor} from '../services/specialTests/en';
import {specialTestsCopy} from '../services/specialTests/uiStrings';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';

function FigureChip({label}: {label: string}) {
  return (
    <span
      dir={chipDirection(label)}
      style={{unicodeBidi: 'isolate'}}
      className="inline-flex items-center rounded-full border border-line bg-paper-deep/60 px-3 py-1.5 text-sm font-bold tabular-nums text-ink"
    >
      {label}
    </span>
  );
}

function Field({label, children}: {label: string; children: React.ReactNode}) {
  return (
    <div className="border-t border-line pt-4">
      <h2 className="text-[11px] font-black uppercase tracking-[0.14em] text-gold-ink">{label}</h2>
      <div className="mt-2 text-[15px] leading-relaxed text-ink">{children}</div>
    </div>
  );
}

export default function SpecialTestDetailPage() {
  const {slug = ''} = useParams();
  const lang = usePreferredLang() as SpecialTestLang;
  const isAr = lang === 'ar';
  const copy = specialTestsCopy(lang);
  const test = getSpecialTest(slug);

  if (!test) {
    return (
      <PageLayout title={copy.title} hideTitle wide flat libraryNav>
        <div className="card-flat p-10 text-center">
          <div className="text-lg font-black text-ink">
            {isAr ? 'الاختبار ده مش موجود' : 'That test is not in the reference'}
          </div>
          <Link to={navigationPaths.tests(lang)} className="btn btn-outline mt-4">
            {copy.backToLibrary}
          </Link>
        </div>
      </PageLayout>
    );
  }

  const english = englishBodyFor(test.code);
  const refs = parseSourceRefs(test.src);
  const sources = resolveSources(refs);
  const parenthetical = sourceParenthetical(refs, lang);
  const figures = test.chips.map((chip) => chipForLang(chip, lang));
  const regionTests = testsForRegion(test.regionKey);
  const index = regionTests.findIndex((item) => item.code === test.code);
  const previous = index > 0 ? regionTests[index - 1] : undefined;
  const next = index >= 0 && index < regionTests.length - 1 ? regionTests[index + 1] : undefined;

  const displayName = isAr ? test.ar : test.en;
  const secondaryName = isAr ? test.en : test.ar;
  const region = regionLabel(test.regionKey, lang);

  const goal = isAr ? isolateFigures(test.goalAr) : english?.goal;
  const method = isAr ? isolateFigures(test.methodAr) : english?.method;
  const positive = isAr ? isolateFigures(test.posAr) : english?.pos;
  const note = isAr ? isolateFigures(test.noteAr) : english?.note;

  const seoDescription = (goal ?? copy.description).slice(0, 155);

  return (
    <>
      <Seo
        title={`${displayName} (${test.code}) — ${copy.title}`}
        description={seoDescription}
        canonicalPath={`/tests/${specialTestSlug(test.code)}`}
        hreflangs={buildHreflangs(`/tests/${specialTestSlug(test.code)}`)}
        structuredData={[
          {
            id: 'special-test-page',
            json: {
              '@context': 'https://schema.org',
              '@type': 'MedicalWebPage',
              name: `${displayName} (${test.code})`,
              description: seoDescription,
              url: buildAbsoluteUrl(navigationPaths.testDetail(lang, specialTestSlug(test.code))),
              about: {'@type': 'MedicalTest', name: test.en},
              inLanguage: lang,
            },
          },
        ]}
      />
      <PageLayout title={displayName} hideTitle wide flat libraryNav>
        <div className="space-y-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-soft">
            <Link to={navigationPaths.tests(lang)} className="inline-flex items-center gap-1 hover:text-ink">
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              {copy.backToLibrary}
            </Link>
            <span aria-hidden>·</span>
            <Link
              to={`${navigationPaths.tests(lang)}?region=${test.regionKey}`}
              className="hover:text-ink"
            >
              {region}
            </Link>
          </nav>

          <header>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-bold tabular-nums text-ink-soft">
                {test.code}
              </span>
              <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-ink-soft">
                {region}
              </span>
            </div>
            <h1 className="mt-3 text-[26px] font-black leading-tight tracking-tight text-ink sm:text-[36px]">
              {displayName}
            </h1>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              <span dir={isAr ? 'ltr' : 'rtl'} className="inline-block">
                {secondaryName}
              </span>
            </p>
            {!isAr ? <p className="mt-2 text-xs font-semibold text-ink-soft">{copy.translatedNote}</p> : null}
          </header>

          <div className="card-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              {figures.filter((chip) => !chipIsNotAvailable(chip)).map((chip) => (
                <FigureChip key={chip} label={chip} />
              ))}
              {figures.some((chip) => chipIsNotAvailable(chip)) ? (
                <span className="inline-flex items-center rounded-full border border-dashed border-line px-3 py-1.5 text-sm font-semibold text-ink-soft">
                  {copy.notAvailable}
                </span>
              ) : null}
              {test.chips.length === 0 ? (
                <p className="text-sm font-semibold text-ink-soft">{copy.noFigures}</p>
              ) : null}
            </div>

            <div className="mt-5 space-y-4">
              {goal ? (
                <Field label={copy.goalLabel}>
                  <p>{goal}</p>
                </Field>
              ) : null}
              {method ? (
                <Field label={copy.methodLabel}>
                  <p>{method}</p>
                </Field>
              ) : null}
              {positive ? (
                <Field label={copy.positiveLabel}>
                  <p>{positive}</p>
                </Field>
              ) : null}
              {!goal && !method && !positive && !isAr ? (
                <Field label={copy.methodLabel}>
                  <p className="text-ink-soft">{copy.pendingEnglish}</p>
                </Field>
              ) : null}
              {note ? (
                <Field label={copy.statNoteLabel}>
                  <p className="text-ink-soft">{note}</p>
                </Field>
              ) : null}

              <div className="border-t border-line pt-4">
                <h2 className="text-[11px] font-black uppercase tracking-[0.14em] text-gold-ink">
                  {copy.sourceLabel}
                </h2>
                <div className="mt-2 space-y-2 text-sm leading-relaxed">
                  {sources.map((source) => (
                    <div key={source.key}>
                      <span dir="ltr" style={{unicodeBidi: 'isolate'}}>
                        <span className="font-bold text-ink">{source.key}</span>{' '}
                        <span className="text-ink-soft">{source.title}</span>
                      </span>{' '}
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-gold-ink hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {isAr ? 'الرابط' : 'Link'}
                      </a>
                    </div>
                  ))}
                  {refs.teaching ? (
                    <p className="text-ink-soft">
                      <BookMarked className="me-1 inline h-3.5 w-3.5" />
                      {copy.teachingSource}
                    </p>
                  ) : null}
                  {parenthetical ? <p className="text-xs font-semibold text-ink-soft">{parenthetical}</p> : null}
                </div>
              </div>
            </div>
          </div>

          <nav className="flex items-center justify-between gap-3 text-xs font-bold">
            {previous ? (
              <Link
                to={navigationPaths.testDetail(lang, specialTestSlug(previous.code))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-ink-soft transition hover:border-ink hover:text-ink"
              >
                <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                {isAr ? previous.ar : previous.en}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={navigationPaths.testDetail(lang, specialTestSlug(next.code))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-ink-soft transition hover:border-ink hover:text-ink"
              >
                {isAr ? next.ar : next.en}
                <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </PageLayout>
    </>
  );
}
