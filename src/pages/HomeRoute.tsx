import {scrollToAnchorWhenReady} from '../utils/scrollToAnchor';
import {useEffect} from 'react';

import {useLocation} from 'react-router-dom';
import App from '../App';
import ManagedSeo from '../components/seo/ManagedSeo';
import {buildHreflangs} from '../utils/langUrlHelper';
import usePreferredLang from './usePreferredLang';

export default function HomeRoute({
  scrollToId,
  theme,
  onToggleTheme,
}: {
  scrollToId?: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}) {
  const lang = usePreferredLang();
  const location = useLocation();

  useEffect(() => {
    let hashId = '';
    try { hashId = decodeURIComponent(location.hash.slice(1)); } catch { hashId = location.hash.slice(1); }
    const target = hashId || scrollToId;
    if (!target) return;
    return scrollToAnchorWhenReady(target);
  }, [scrollToId, location.hash]);

  return (
    <>
      <ManagedSeo pageKey="home" lang={lang} canonicalPath="/" hreflangs={buildHreflangs('/')} />
      <App theme={theme} onToggleTheme={onToggleTheme} lang={lang} />
    </>
  );
}
