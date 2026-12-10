import {useDeferredValue, useMemo, useState} from 'react';
import {ArrowRight, BookMarked, Search, ShieldCheck, Sigma, X} from 'lucide-react';
import {Link, useSearchParams} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import {buildAbsoluteUrl} from '../services/site';
import {
  chipDirection,
  getGroupedTests,
  getRegionOptions,
  specialTestSlug,
  testName,
  totalTests,
  type SpecialTestLang,
  type SpecialTestRegionKey,
} from '../services/specialTests';
import {specialTestsCopy} from '../services/specialTests/uiStrings';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';

/**
 * Figure chips are isolated from the surrounding text and take their direction
 * from their own content: figures read left-to-right, a chip with Arabic
 * wording around the figures reads right-to-left. Without both, the percent
 * sign jumps to the wrong end.
 */
function FigureChip({label}: {label: string}) {
  return (
    <span
      dir={chipDirection(label)}
      style={{unicodeBidi: 'isolate'}}
      className="inline-flex shrink-0 items-center rounded-full border border-line bg-paper-deep/60 px-2.5 py-1 text-[11px] font-bold tabular-nums text-ink"
    >
      {label}
    </span>
  );
}

export default function SpecialTestsPage() {
  const lang = usePreferredLang() as SpecialTestLang;
  const isAr = lang === 'ar';
  const copy = specialTestsCopy(lang);
  const [searchParams, setSearchParams] = useSearchParams();
  const region = (searchParams.get('region') ?? '') as SpecialTestRegionKey | '';
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const regionOptions = useMemo(() => getRegionOptions(lang), [lang]);
  const grouped = useMemo(() => getGroupedTests(), []);
  const total = totalTests();

  const setRegion = (key: SpecialTestRegionKey | '') => {
    const next = new URLSearchParams(searchParams);
    if (key) next.set('region', key);
    else next.delete('region');
    setSearchParams(next, {replace: true});
  };

  const q = deferredQuery.trim().toLowerCase();
  const filteredGroups = useMemo(
    () =>
      grouped
        .filter((group) => !region || group.region.key === region)
        .map((group) => ({
          ...group,
          tests: group.tests.filter(
            (test) =>
              !q ||
              [test.code, test.en, test.ar].join(' ').toLowerCase().includes(q),
          ),
        }))
        .filter((group) => group.tests.length > 0),
    [grouped, region, q],
  );

  const resultCount = filteredGroups.reduce((sum, group) => sum + group.tests.length, 0);
  const hasFilters = Boolean(region || q);

  const structuredData = [
    {
      id: 'special-tests-page',
      json: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: copy.metaTitle,
        description: copy.description,
        url: buildAbsoluteUrl(navigationPaths.tests(lang)),
      },
    },
    {
      id: 'special-tests-item-list',
      json: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: filteredGroups
          .flatMap((group) => group.tests)
          .slice(0, 20)
          .map((test, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: testName(test, lang),
            url: buildAbsoluteUrl(navigationPaths.testDetail(lang, specialTestSlug(test.code))),
          })),
      },
    },
  ];

  return (
    <>
      <Seo
        title={copy.metaTitle}
        description={copy.description}
        canonicalPath="/tests"
        hreflangs={buildHreflangs('/tests')}
        structuredData={structuredData}
      />
      <PageLayout title={copy.title} hideTitle wide flat libraryNav>
        <div className="space-y-8">
          <section>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="mt-2 max-w-3xl text-[30px] font-black leading-tight tracking-tight text-ink sm:text-[42px]">
              {copy.heroTitle}
            </h1>
            <p className="lede mt-3 max-w-2xl">{copy.description}</p>
            {!isAr ? (
              <p className="mt-2 text-xs font-semibold text-ink-soft">{copy.translatedNote}</p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <div className="text-lg font-black text-ink">{copy.countTests(total)}</div>
              <div className="text-lg font-black text-ink">{copy.countRegions(regionOptions.length)}</div>
              <Link
                to={navigationPaths.testSources(lang)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink hover:underline"
              >
                <BookMarked className="h-3.5 w-3.5" />
                {copy.sourcesLink}
              </Link>
            </div>
          </section>

          <section className="grid gap-3 md:grid-cols-3">
            <div className="card-flat p-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-gold-ink">
                <BookMarked className="h-3.5 w-3.5" />
                {copy.howToReadHeading}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{copy.howToReadBody}</p>
            </div>
            <div className="card-flat p-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-gold-ink">
                <Sigma className="h-3.5 w-3.5" />
                {copy.lrHeading}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{copy.lrBody}</p>
            </div>
            <div className="card-flat p-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-gold-ink">
                <ShieldCheck className="h-3.5 w-3.5" />
                {copy.honestyHeading}
              </div>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                {copy.honestyPoints.map((point) => (
                  <li key={point} className="flex gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-ink" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sticky top-16 z-30 -mx-4 border-y border-line bg-paper/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 dark:bg-[#0e0c09]/95">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative lg:w-72">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input
                  aria-label={copy.searchLabel}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-sm text-ink outline-none transition focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-ink"
                />
              </div>

              <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                <button
                  type="button"
                  onClick={() => setRegion('')}
                  className={`chip shrink-0 ${!region ? 'chip-active' : ''}`}
                >
                  {copy.allRegions}
                </button>
                {regionOptions.map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setRegion(region === option.key ? '' : option.key)}
                    className={`chip shrink-0 ${region === option.key ? 'chip-active' : ''}`}
                  >
                    {option.label}
                    <span className="ms-1 tabular-nums opacity-70">{option.count}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label={copy.regionFilterLabel}
                  value={region}
                  onChange={(event) => setRegion(event.target.value as SpecialTestRegionKey | '')}
                  className="h-11 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-ink"
                >
                  <option value="">{copy.allRegions}</option>
                  {regionOptions.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label} ({option.count})
                    </option>
                  ))}
                </select>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setRegion('');
                    }}
                    className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line px-3 text-xs font-bold text-ink-soft transition hover:border-ink hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                    {copy.clear}
                  </button>
                ) : null}
              </div>
            </div>
          </section>

          <section>
            <p className="mb-4 text-sm font-semibold text-ink-soft">{copy.resultsLabel(resultCount)}</p>

            {filteredGroups.length === 0 ? (
              <div className="card-flat p-10 text-center">
                <div className="text-lg font-black text-ink">{copy.noResults}</div>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">{copy.noResultsHint}</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setRegion('');
                  }}
                  className="btn btn-outline mt-4"
                >
                  {copy.clear}
                </button>
              </div>
            ) : (
              <div className="space-y-10">
                {filteredGroups.map((group) => (
                  <div key={group.region.key} id={`region-${group.region.key}`}>
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
                      <h2 className="text-xl font-black text-ink">
                        {isAr ? group.region.ar : group.region.en}
                        {isAr ? (
                          <span className="ms-2 text-sm font-semibold text-ink-soft">{group.region.en}</span>
                        ) : (
                          <span className="ms-2 text-sm font-semibold text-ink-soft" dir="rtl">
                            {group.region.ar}
                          </span>
                        )}
                      </h2>
                      <span className="text-xs font-bold text-ink-soft tabular-nums">
                        {copy.countTests(group.tests.length)}
                      </span>
                    </div>
                    <p className="mb-4 max-w-3xl text-sm leading-relaxed text-ink-soft">{group.region.introAr}</p>

                    <div className="grid gap-3 md:grid-cols-2">
                      {group.tests.map((test) => (
                        <Link
                          key={test.code}
                          to={navigationPaths.testDetail(lang, specialTestSlug(test.code))}
                          className="card-surface group flex flex-col p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-ink tabular-nums">
                                {test.code}
                              </div>
                              <div className="mt-1 text-base font-bold leading-snug text-ink">
                                {isAr ? test.ar : test.en}
                              </div>
                              <div
                                className="mt-0.5 text-xs font-semibold text-ink-soft"
                                dir={isAr ? 'ltr' : 'rtl'}
                              >
                                {isAr ? test.en : test.ar}
                              </div>
                            </div>
                          </div>
                          {test.chips.length > 0 ? (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {test.chips.slice(0, 3).map((chip) => (
                                <FigureChip key={chip} label={chip} />
                              ))}
                            </div>
                          ) : (
                            <p className="mt-3 text-xs font-semibold text-ink-soft">{copy.noFigures}</p>
                          )}
                          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-ink-soft transition group-hover:text-ink">
                            {copy.open}
                            <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </PageLayout>
    </>
  );
}
