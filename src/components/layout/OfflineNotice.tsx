import {useEffect, useState} from 'react';
import usePreferredLang from '../../pages/usePreferredLang';

/**
 * Thin bar shown while the browser is offline. Pages already visited stay readable
 * from the service-worker cache, so the notice says that instead of just warning.
 */
export default function OfflineNotice() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && !navigator.onLine);

  useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-50 border-b border-line bg-paper-deep px-4 py-2 text-center text-xs font-bold text-ink"
    >
      {isAr
        ? 'لا يوجد اتصال. الصفحات التي زرتها من قبل تعمل، وباقي الصفحات تحتاج الإنترنت.'
        : 'You are offline. Pages you already visited still work; the rest need a connection.'}
    </div>
  );
}
