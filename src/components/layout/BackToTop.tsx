import {ArrowUp} from 'lucide-react';
import {useEffect, useState} from 'react';
import usePreferredLang from '../../pages/usePreferredLang';

/** Appears once the reader is well down a long page and returns them to the top. */
export default function BackToTop() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
      aria-label={isAr ? 'العودة إلى أعلى الصفحة' : 'Back to top'}
      className={`fixed bottom-24 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-lg transition hover:border-ink/30 md:bottom-8 ${isAr ? 'left-4 md:left-8' : 'right-4 md:right-8'}`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
