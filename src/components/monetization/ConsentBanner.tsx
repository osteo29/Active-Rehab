import {useEffect, useState} from 'react';
import {Cookie} from 'lucide-react';

type ConsentState = 'accepted' | 'rejected' | null;

export function getStoredConsent(): ConsentState {
  if (typeof window === 'undefined') return null;

  try {
    const saved = window.localStorage.getItem('activerehab_cookie_consent');
    // If they previously accepted, return accepted. If rejected or null, return null to show again.
    return saved === 'accepted' ? 'accepted' : null;
  } catch {
    return null;
  }
}

export default function ConsentBanner({lang}: {lang: 'en' | 'ar'}) {
  const [consent, setConsent] = useState<ConsentState>(() => getStoredConsent());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const storedConsent = getStoredConsent();
    setConsent(storedConsent);

    if (storedConsent) {
      setIsVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setIsVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (consent) return null;

  const accept = () => {
    try {
      window.localStorage.setItem('activerehab_cookie_consent', 'accepted');
    } catch {
      // Ignore storage errors
    }
    setConsent('accepted');
    setIsVisible(false);
    window.dispatchEvent(new Event('physiohub-consent-change'));
  };

  const reject = () => {
    // Rejecting only lasts for this session, so the choice is asked again next visit.
    try {
      window.localStorage.removeItem('activerehab_cookie_consent');
    } catch {}
    setConsent('rejected');
    setIsVisible(false);
    window.dispatchEvent(new Event('physiohub-consent-change'));
  };

  return (
    <div
      role="region"
      aria-label={lang === 'en' ? 'Cookie preferences' : 'تفضيلات الكوكيز'}
      className={`fixed inset-x-0 bottom-[64px] z-[90] border-t border-line bg-paper/98 backdrop-blur-md transition-all duration-300 md:bottom-0 dark:border-line dark:bg-[#0e0c09]/98 ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <div className="shell-wide flex items-center justify-between gap-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Cookie className="h-4 w-4 shrink-0 text-gold-ink" />
          <p className="line-clamp-2 text-xs leading-snug text-ink-soft">
            {lang === 'en'
              ? 'Essential cookies only unless you approve analytics and ads.'
              : 'كوكيز أساسية فقط، والتحليلات والإعلانات تشتغل بموافقتك.'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={reject}
            className="shrink-0 rounded-lg border border-line px-2.5 py-1.5 text-xs font-bold text-ink-soft transition hover:border-ink hover:text-ink"
          >
            {lang === 'en' ? 'Reject optional' : 'رفض الاختياري'}
          </button>
          <button
            onClick={accept}
            className="shrink-0 rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-paper transition hover:bg-ink/90 dark:bg-[#e3b65f] dark:text-[#16130e]"
          >
            {lang === 'en' ? 'Accept' : 'موافقة'}
          </button>
        </div>
      </div>
    </div>
  );
}
