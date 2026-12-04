import {startTransition, useDeferredValue, useEffect, useMemo, useState} from 'react';
import {ArrowRight, ClipboardList, Search, X} from 'lucide-react';
import {Link, useSearchParams} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import {getCatalogInjuries, type InjuryCatalogEntry} from '../services/injuryService';
import {matchesProtocolRegion, toCanonicalBodyRegion, translateBodyRegion} from '../services/injuryI18n';
import {injuryUiStrings} from '../services/injuryI18n/uiStrings';
import {buildAbsoluteUrl} from '../services/site';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import SkeletonCards from '../components/common/SkeletonCards';

/** Anatomical regions only: some catalogue rows carry a category-like string in bodyRegion. */
const BODY_REGION_KEYS = [
  'Knee',
  'Shoulder',
  'Hip',
  'Wrist',
  'Jaw',
  'Elbow',
  'Hand',
  'Ankle',
  'Foot',
  'Neck',
  'Spine',
  'Back',
  'Chest',
  'Pelvis',
  'Thigh',
  'Arm',
  'Whole body',
  'Ankle & Foot',
  'Elbow & Wrist',
  'Upper Limb',
  'Lower Limb',
];

export default function InjuryProtocolsPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const lib = injuryUiStrings[lang].library;
  const [searchParams, setSearchParams] = useSearchParams();

  const [injuries, setInjuries] = useState<InjuryCatalogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(() => searchParams.get('category') ?? '');
  const [bodyRegion, setBodyRegion] = useState(() => {
    const raw = searchParams.get('region');
    return raw ? translateBodyRegion(raw, lang) : '';
  });
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      const {injuries: nextInjuries} = await getCatalogInjuries(lang);
      if (!active) return;
      setInjuries(nextInjuries);
      setLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
  }, [lang]);

  // A region link carries the canonical English key, so re-resolve it when the language changes.
  useEffect(() => {
    const raw = searchParams.get('region');
    if (raw) setBodyRegion(translateBodyRegion(raw, lang));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Keep the URL shareable: filters mirror into the query string.
  useEffect(() => {
    const next = new URLSearchParams();
    if (deferredQuery.trim()) next.set('q', deferredQuery.trim());
    if (category) next.set('category', category);
    if (bodyRegion) {
      const raw = searchParams.get('region');
      const canonical = raw && translateBodyRegion(raw, lang) === bodyRegion ? raw : bodyRegion;
      next.set('region', canonical);
    }
    const nextString = next.toString();
    if (nextString !== searchParams.toString()) {
      setSearchParams(next, {replace: true});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deferredQuery, category, bodyRegion]);

  const categories = useMemo(() => [...new Set(injuries.map((injury) => injury.category))], [injuries]);
  const bodyRegions = useMemo(() => {
    const present = new Set(injuries.map((injury) => injury.bodyRegion));
    return BODY_REGION_KEYS.map((key) => translateBodyRegion(key, lang)).filter((label) => present.has(label));
  }, [injuries, lang]);
  const hasActiveFilters = Boolean(category || bodyRegion || deferredQuery.trim());

  // Regions that actually have protocols, so an empty region can point somewhere useful.
  const regionOptions = useMemo(() => {
    const counts = new Map<string, number>();
    injuries.forEach((injury) => {
      if (!injury.bodyRegion) return;
      counts.set(injury.bodyRegion, (counts.get(injury.bodyRegion) ?? 0) + 1);
    });
    const rank = (value: string) => {
      const index = BODY_REGION_KEYS.indexOf(toCanonicalBodyRegion(value, lang));
      return index === -1 ? BODY_REGION_KEYS.length : index;
    };
    return [...counts.entries()]
      .map(([label, count]) => ({label, key: toCanonicalBodyRegion(label, lang), count}))
      // Keep the offered regions in step with the filter chips, which skip non-anatomical buckets.
      .filter((option) => BODY_REGION_KEYS.includes(option.key))
      .sort((a, b) => rank(a.key) - rank(b.key));
  }, [injuries, lang]);

  // A region link can point at a region the catalogue has no protocols for yet.
  const regionHasProtocols = useMemo(
    () => !bodyRegion || injuries.some((injury) => matchesProtocolRegion(injury.bodyRegion, bodyRegion, lang)),
    [injuries, bodyRegion, lang],
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return injuries.filter((injury) => {
      const byCategory = !category || injury.category === category;
      const byRegion = matchesProtocolRegion(injury.bodyRegion, bodyRegion, lang);
      const byQuery =
        !q ||
        injury.name.toLowerCase().includes(q) ||
        injury.category.toLowerCase().includes(q) ||
        injury.bodyRegion.toLowerCase().includes(q) ||
        injury.overview.toLowerCase().includes(q) ||
        injury.commonIn.some((item) => item.toLowerCase().includes(q));

      return byCategory && byRegion && byQuery;
    });
  }, [bodyRegion, category, deferredQuery, injuries]);

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setBodyRegion('');
  };

  const title = isAr ? lib.title : 'Injury Protocol Library';
  const description = isAr
    ? lib.description
    : 'The curated 100 injury protocols, browsable by body region and category, each with phased exercises and progression criteria.';

  const structuredData = [
    {
      id: 'injury-library-page',
      json: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: buildAbsoluteUrl(navigationPaths.injuries(lang)),
      },
    },
    {
      id: 'injury-library-item-list',
      json: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: filtered.slice(0, 18).map((injury, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: injury.name,
          url: buildAbsoluteUrl(`/${lang}/injuries/${injury.slug}`),
        })),
      },
    },
  ];

  return (
    <>
      <Seo
        title={title}
        description={description}
        canonicalPath="/injuries"
        hreflangs={buildHreflangs('/injuries')}
        structuredData={structuredData}
      />
      <PageLayout title={title} hideTitle wide flat libraryNav>
        <div className="space-y-8">
          <section>
            <p className="eyebrow">{isAr ? 'مكتبة سريرية' : 'Clinical library'}</p>
            <h1 className="mt-2 max-w-3xl text-[30px] font-black leading-tight tracking-tight text-ink sm:text-[42px]">
              {isAr ? lib.heroTitle : 'One hundred rehab protocols, ordered by phase'}
            </h1>
            <p className="lede mt-3 max-w-2xl">{description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <div>
                <span className="text-lg font-black text-ink">{injuries.length || 100}</span>{' '}
                <span className="font-semibold text-ink-soft">{isAr ? 'بروتوكول' : 'protocols'}</span>
              </div>
              <div>
                <span className="text-lg font-black text-ink">{bodyRegions.length || 11}</span>{' '}
                <span className="font-semibold text-ink-soft">{isAr ? 'منطقة جسم' : 'body regions'}</span>
              </div>
              <div>
                <span className="text-lg font-black text-ink">{categories.length || 11}</span>{' '}
                <span className="font-semibold text-ink-soft">{isAr ? 'فئة إصابة' : 'injury categories'}</span>
              </div>
            </div>
          </section>

          <section className="sticky top-16 z-30 -mx-4 border-y border-line bg-paper/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 dark:bg-[#0e0c09]/95">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative lg:w-80">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
                <input
                  aria-label={isAr ? lib.searchPlaceholder : 'Search by injury or protocol name'}
                  value={query}
                  onChange={(event) =>
                    startTransition(() => {
                      setQuery(event.target.value);
                    })
                  }
                  placeholder={isAr ? lib.searchPlaceholder : 'Search an injury…'}
                  className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-sm text-ink outline-none transition focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-ink"
                />
              </div>

              <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                <button
                  type="button"
                  onClick={() => setBodyRegion('')}
                  className={`chip shrink-0 ${!bodyRegion ? 'chip-active' : ''}`}
                >
                  {isAr ? 'كل المناطق' : 'All regions'}
                </button>
                {bodyRegions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBodyRegion((prev) => (prev === item ? '' : item))}
                    className={`chip shrink-0 ${matchesProtocolRegion(item, bodyRegion, lang) ? 'chip-active' : ''}`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label={isAr ? 'تصفية بالفئة' : 'Filter by category'}
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-11 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-ink"
                >
                  <option value="">{isAr ? 'كل الفئات' : 'All categories'}</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line px-3 text-xs font-bold text-ink-soft transition hover:border-ink hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                    {isAr ? 'مسح' : 'Clear'}
                  </button>
                ) : null}
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-soft">
                {loading
                  ? isAr
                    ? 'جاري التحميل…'
                    : 'Loading…'
                  : isAr
                    ? `${filtered.length} نتيجة`
                    : `${filtered.length} results`}
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
                <ClipboardList className="h-3.5 w-3.5 text-gold-ink" />
                {isAr ? lib.curatedSource : 'Curated protocol set'}
              </div>
            </div>

            {loading ? (
              <SkeletonCards
                count={6}
                label={isAr ? 'جارٍ تحميل البروتوكولات' : 'Loading protocols'}
              />
            ) : filtered.length === 0 ? (
              regionHasProtocols ? (
                <div className="card-flat p-10 text-center">
                  <div className="text-lg font-black text-ink">{isAr ? lib.noResults : 'No matching protocols'}</div>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                    {isAr ? lib.tryFilters : 'Try clearing one of the filters or using a shorter search phrase.'}
                  </p>
                  <button type="button" onClick={clearFilters} className="btn btn-outline mt-4">
                    {isAr ? lib.clearFilters : 'Clear filters'}
                  </button>
                </div>
              ) : (
                <div className="card-flat p-10 text-center">
                  <div className="text-lg font-black text-ink">
                    {isAr ? `لا توجد بروتوكولات لمنطقة ${bodyRegion} بعد` : `No protocols for ${bodyRegion} yet`}
                  </div>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                    {isAr
                      ? 'المكتبة متاحة في المناطق دي، وكل بروتوكول فيها مقسّم لمراحل بمعايير انتقال.'
                      : 'The library covers these regions instead, each with phased exercises and progression criteria.'}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {regionOptions.map((option) => (
                      <Link
                        key={option.key}
                        to={`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(option.key)}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink"
                      >
                        {translateBodyRegion(option.label, lang)}
                        <span className="text-ink-soft">{option.count}</span>
                      </Link>
                    ))}
                  </div>
                  <button type="button" onClick={clearFilters} className="btn btn-outline mt-5">
                    {isAr ? 'كل البروتوكولات' : 'Show all protocols'}
                  </button>
                </div>
              )
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {filtered.map((injury) => (
                  <Link
                    key={injury.id}
                    to={`/${lang}/injuries/${injury.slug}`}
                    className="card-surface group flex flex-col p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {injury.category && injury.category !== injury.bodyRegion ? (
                          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-ink">
                            {injury.category}
                          </div>
                        ) : null}
                        <div className="mt-1 text-base font-bold leading-snug text-ink">{injury.name}</div>
                      </div>
                      <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-ink-soft">
                        {injury.bodyRegion}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{injury.overview}</p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-ink-soft transition group-hover:text-ink">
                      {isAr ? lib.open : 'Open protocol'}
                      <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </PageLayout>
    </>
  );
}
