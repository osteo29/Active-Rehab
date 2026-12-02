import {Search as SearchIcon} from 'lucide-react';
import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import PageLayout from './PageLayout';
import {navigationPaths} from '../utils/langUrlHelper';
import usePreferredLang from './usePreferredLang';

export default function NotFound() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const relatedLinks = [
    {
      label: isAr ? 'الرئيسية' : 'Home',
      href: navigationPaths.home(lang),
      description: isAr ? 'ارجع للصفحة الرئيسية وابدأ من الأدوات الأساسية.' : 'Return to the main page and jump into the core tools.',
    },
    {
      label: isAr ? 'بروتوكولات الإصابات' : 'Injury protocols',
      href: navigationPaths.injuries(lang),
      description: isAr ? 'افتح مكتبة الإصابات بدل التوقف عند صفحة غير موجودة.' : 'Open the recovery library instead of staying on a dead end.',
    },
    {
      label: isAr ? 'التمارين' : 'Exercises',
      href: navigationPaths.exercises(lang),
      description: isAr ? 'تصفّح مناطق التمارين وأنظمتها من هنا.' : 'Browse exercise regions and systems from here.',
    },
  ];

  return (
    <>
      <Seo
        title={isAr ? 'الصفحة غير موجودة' : 'Page not found'}
        description={isAr ? 'الصفحة المطلوبة غير موجودة.' : 'The requested page could not be found.'}
        canonicalPath="/404"
        noIndex
      />
      <PageLayout title={isAr ? 'الصفحة غير موجودة' : 'Page not found'} relatedLinks={relatedLinks}>
        <p>{isAr ? 'الصفحة التي تبحث عنها غير موجودة.' : "The page you're looking for doesn't exist."}</p>
        <form
          className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-paper-deep px-4 py-3"
          onSubmit={(event) => {
            event.preventDefault();
            const term = query.trim();
            navigate(`/${lang}/search${term ? `?q=${encodeURIComponent(term)}` : ''}`);
          }}
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-ink-soft" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={isAr ? 'ابحث عن إصابة أو تمرين أو أداة' : 'Search for an injury, exercise or tool'}
            aria-label={isAr ? 'بحث' : 'Search'}
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-soft/70"
          />
          <button type="submit" className="shrink-0 rounded-xl bg-ink px-4 py-2 text-sm font-bold text-paper">
            {isAr ? 'بحث' : 'Search'}
          </button>
        </form>
        <p>
          <Link className="font-bold text-gold-ink" to={navigationPaths.home(lang)}>
            {isAr ? 'العودة إلى الرئيسية' : 'Go back home'}
          </Link>
          .
        </p>
      </PageLayout>
    </>
  );
}
