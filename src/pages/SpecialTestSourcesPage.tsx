import {ArrowLeft, ExternalLink} from 'lucide-react';
import {Link} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import {getSources, type SpecialTestLang} from '../services/specialTests';
import {specialTestsCopy} from '../services/specialTests/uiStrings';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';

export default function SpecialTestSourcesPage() {
  const lang = usePreferredLang() as SpecialTestLang;
  const isAr = lang === 'ar';
  const copy = specialTestsCopy(lang);
  const sources = getSources();

  return (
    <>
      <Seo
        title={`${copy.sourcesHeading} — ${copy.title}`}
        description={copy.sourcesIntro}
        canonicalPath="/tests/sources"
        hreflangs={buildHreflangs('/tests/sources')}
      />
      <PageLayout title={copy.sourcesHeading} hideTitle wide flat libraryNav>
        <div className="space-y-6">
          <nav className="text-xs font-bold text-ink-soft">
            <Link to={navigationPaths.tests(lang)} className="inline-flex items-center gap-1 hover:text-ink">
              <ArrowLeft className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              {copy.backToLibrary}
            </Link>
          </nav>

          <header>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="mt-2 text-[26px] font-black leading-tight tracking-tight text-ink sm:text-[34px]">
              {copy.sourcesHeading}
            </h1>
            <p className="lede mt-3 max-w-2xl">{copy.sourcesIntro}</p>
          </header>

          <ol className="space-y-3">
            {sources.map((source) => (
              <li key={source.key} className="card-flat p-4">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] font-bold text-ink-soft">
                    {source.key}
                  </span>
                  <div className="min-w-0">
                    <p dir="ltr" style={{unicodeBidi: 'isolate'}} className="text-start text-sm leading-relaxed text-ink">
                      {source.title}
                    </p>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 break-all text-xs font-bold text-gold-ink hover:underline"
                    >
                      <ExternalLink className="h-3 w-3 shrink-0" />
                      {source.url}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageLayout>
    </>
  );
}
