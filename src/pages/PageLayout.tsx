import {type ReactNode} from 'react';
import {ArrowRight} from 'lucide-react';
import {Link, useLocation} from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import OfflineNotice from '../components/layout/OfflineNotice';
import BackToTop from '../components/layout/BackToTop';
import LibraryNav from '../components/library/LibraryNav';
import {useStoredTheme} from '../hooks/useStoredTheme';
import {navigationPaths} from '../utils/langUrlHelper';
import usePreferredLang from './usePreferredLang';

export type PageLayoutRelatedLink = {
  label: string;
  href: string;
  description?: string;
};

export default function PageLayout({
  title,
  children,
  relatedLinks = [],
  relatedTitle,
  hideTitle = false,
  wide = false,
  flat = false,
  libraryNav = false,
}: {
  title: string;
  children: ReactNode;
  relatedLinks?: PageLayoutRelatedLink[];
  relatedTitle?: string;
  hideTitle?: boolean;
  wide?: boolean;
  flat?: boolean;
  /** Show the shared Protocols / Exercises / Anatomy / Systems strip. */
  libraryNav?: boolean;
}) {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const {theme, toggleTheme} = useStoredTheme();
  const {pathname} = useLocation();
  const maxWidth = wide ? 'max-w-7xl' : 'max-w-5xl';

  return (
    <div className="flex min-h-screen flex-col bg-paper dark:bg-[#0e0c09]" dir={isAr ? 'rtl' : 'ltr'}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-ink focus:shadow-xl"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        {isAr ? 'انتقل إلى المحتوى' : 'Skip to content'}
      </a>

      <OfflineNotice />
      <BackToTop />
      <SiteHeader lang={lang} theme={theme} onToggleTheme={toggleTheme} menuLabel={isAr ? 'فتح القائمة' : 'Open menu'} />

      <main
        id="main-content"
        tabIndex={-1}
        className={`mx-auto w-full ${maxWidth} flex-1 px-4 pb-28 pt-8 sm:px-6 md:pb-16 lg:px-8`}
      >
        <div key={pathname} className="page-enter">
        {libraryNav ? <LibraryNav lang={lang} /> : null}
        {!hideTitle ? (
          <div className="mb-8 border-b border-line pb-6">
            <h1 className="text-[28px] font-black leading-tight tracking-tight text-ink sm:text-4xl">{title}</h1>
          </div>
        ) : null}

        <div className="space-y-8">
          {flat ? (
            children
          ) : (
            <div className="card-flat p-5 sm:p-8">{children}</div>
          )}

          {relatedLinks.length > 0 ? (
            <section>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-black text-ink">{relatedTitle ?? (isAr ? 'صفحات ذات صلة' : 'Related pages')}</h2>
                <Link to={navigationPaths.home(lang)} className="link-arrow">
                  {isAr ? 'الرئيسية' : 'Home'}
                  <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {relatedLinks.map((item) => (
                  <Link
                    key={`${item.href}-${item.label}`}
                    to={item.href}
                    className="card-surface px-4 py-4"
                  >
                    <div className="text-sm font-bold text-ink">{item.label}</div>
                    {item.description ? (
                      <div className="mt-1 text-sm leading-relaxed text-ink-soft">{item.description}</div>
                    ) : null}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
        </div>
      </main>
    </div>
  );
}
