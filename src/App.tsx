import {lazy, Suspense, useEffect, useState} from 'react';
import {setPreferredLanguage} from './services/languagePreference';
import {translations, type Language} from './services/translations';
import {usePublishedArticles} from './services/articleStudio';
import {DeferredHomeSection, IconComponent} from './components/home/AppShellHelpers';
import Hero from './components/home/Hero';
import InjuryProtocolsHighlight from './components/home/InjuryProtocolsHighlight';
import ToolsIndexSection from './components/home/ToolsIndexSection';
import Footer from './components/layout/Footer';
import Navigation from './components/layout/Navigation';
import ConsentBanner from './components/monetization/ConsentBanner';

const MyRecoveryJourney = lazy(() => import('./components/dashboard/MyRecoveryJourney'));
const AboutSection = lazy(() => import('./components/home/AboutSection'));
const BlogSection = lazy(() => import('./components/home/BlogSection'));

export default function App({
  theme,
  onToggleTheme,
  lang: routeLang,
}: {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  lang: Language;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Language follows the URL (routeLang). Local state only gives instant
  // feedback while the language-switch navigation is in flight; the route
  // always wins on the next render.
  const [lang, setLang] = useState<Language>(routeLang);

  useEffect(() => {
    if (routeLang !== lang) {
      setLang(routeLang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeLang]);

  const t = translations[lang];
  const {articles} = usePublishedArticles(lang);

  // font-param (temporary comparison harness)
  useEffect(() => {
    const variant = new URLSearchParams(window.location.search).get('font');
    document.documentElement.classList.remove('font-2', 'font-3', 'font-4');
    if (variant && variant !== '1') document.documentElement.classList.add(`font-${variant}`);
  }, []);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    setPreferredLanguage(lang);
  }, [lang]);

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans dark:bg-[#0e0c09]">
      <Navigation
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        onToggleTheme={onToggleTheme}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />

        {/* Browse the protocol library by body region */}
        <InjuryProtocolsHighlight lang={lang} />

        {/* Interactive My Recovery Journey Card */}
        <section id="my-recovery" className="border-b border-line py-12 sm:py-16">
          <div className="shell-wide">
            <Suspense fallback={<div className="h-44 animate-pulse rounded-xl bg-white/60 dark:bg-white/5" />}>
              <MyRecoveryJourney lang={lang} />
            </Suspense>
          </div>
        </section>

        {/* Index of every tool; each one has its own page */}
        <ToolsIndexSection lang={lang} />

        {/* Insights & articles */}
        <DeferredHomeSection id="blog" className="border-b border-line bg-paper-deep/40 py-12 dark:bg-[#0b0906] sm:py-16">
          <div className="shell-wide">
            <BlogSection t={t} lang={lang} articles={articles} IconComponent={IconComponent} />
          </div>
        </DeferredHomeSection>

        {/* About */}
        <DeferredHomeSection id="about" className="py-12 sm:py-16">
          <div className="shell-wide">
            <AboutSection lang={lang} />
          </div>
        </DeferredHomeSection>
      </main>

      <Footer t={t} lang={lang} />
      <ConsentBanner lang={lang} />
    </div>
  );
}
