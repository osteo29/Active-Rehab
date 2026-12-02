import {Search as SearchIcon} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {prepareSearchIndex, searchSite, searchTypeLabel} from '../services/unifiedSearch';

export default function SearchPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [query, setQuery] = useState(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    prepareSearchIndex().finally(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setQuery(params.get('q') ?? '');
  }, [params]);

  const hits = useMemo(() => (ready ? searchSite(query, lang, 6) : []), [ready, query, lang]);
  const grouped = useMemo(() => {
    const order: Array<'protocol' | 'exercise' | 'biomechanics' | 'article' | 'calculator'> = ['protocol', 'exercise', 'biomechanics', 'article', 'calculator'];
    return order
      .map((type) => ({type, items: hits.filter((hit) => hit.type === type)}))
      .filter((group) => group.items.length > 0);
  }, [hits]);

  return (
    <PageLayout
      title={isAr ? 'بحث في الموقع' : 'Search the site'}
      hideTitle
      wide
      flat
    >
      <div className="mx-auto max-w-4xl space-y-8 not-prose">
        <header className="space-y-3">
          <h1 className="display text-3xl font-black text-ink sm:text-4xl">
            {isAr ? 'ابحث في البروتوكولات والتمارين والمقالات والحاسبات' : 'Search protocols, exercises, articles and calculators'}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-ink-soft">
            {isAr
              ? 'اكتب اسم إصابة أو تمرين أو أداة، والنتائج تجمع كل أقسام الموقع في مكان واحد.'
              : 'Type an injury, an exercise or a tool. Results pull every section of the site into one list.'}
          </p>
        </header>

        <form
          className="flex items-center gap-3 rounded-2xl border border-line bg-paper-deep px-4 py-3"
          onSubmit={(event) => {
            event.preventDefault();
            const term = query.trim();
            setParams(term ? {q: term} : {});
          }}
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-ink-soft" />
          <input
            value={query}
            onChange={(event) => {
              const next = event.target.value;
              setQuery(next);
              setParams(next.trim() ? {q: next.trim()} : {}, {replace: true});
            }}
            placeholder={isAr ? 'مثال: تمزق الرباط الصليبي، قرفصاء، حاسبة البروتين' : 'e.g. ACL tear, squat, protein calculator'}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-soft/70"
            type="search"
            enterKeyHint="search"
            aria-label={isAr ? 'بحث' : 'Search'}
            aria-describedby="search-result-count"
          />
        </form>

        <p id="search-result-count" role="status" aria-live="polite" className="text-xs font-bold text-ink-soft">
          {query.trim().length >= 2 && ready
            ? isAr
              ? hits.length === 0
                ? 'لا نتائج'
                : `${hits.length} نتيجة`
              : hits.length === 0
                ? 'No results'
                : `${hits.length} result${hits.length === 1 ? '' : 's'}`
            : ''}
        </p>

        {query.trim().length < 2 ? (
          <p className="text-sm text-ink-soft">
            {isAr ? 'اكتب حرفين على الأقل لبدء البحث.' : 'Type at least two characters to start searching.'}
          </p>
        ) : null}

        {query.trim().length >= 2 && ready && hits.length === 0 ? (
          <p className="text-sm text-ink-soft">
            {isAr ? 'لا نتائج مطابقة. جرّب كلمة أقصر أو اسم المنطقة.' : 'No matches. Try a shorter word or the body region.'}
          </p>
        ) : null}

        <div className="space-y-8">
          {grouped.map((group) => (
            <section key={group.type} className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
                {searchTypeLabel(group.type, lang)}
              </div>
              <ul className="space-y-2">
                {group.items.map((hit) => (
                  <li key={`${hit.type}-${hit.href}`}>
                    <Link
                      to={hit.href}
                      className="block rounded-2xl border border-line bg-white/70 px-4 py-3 transition hover:border-ink/30 hover:bg-white"
                    >
                      <div className="text-base font-bold text-ink">{hit.title}</div>
                      <div className="mt-1 line-clamp-2 text-xs leading-6 text-ink-soft">{hit.subtitle}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
