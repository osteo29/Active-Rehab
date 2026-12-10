import {Link, useLocation} from 'react-router-dom';
import {BookOpen, ClipboardList, Dumbbell, Layers3, Stethoscope} from 'lucide-react';
import type {Language} from '../../services/translations';
import {navigationPaths} from '../../utils/langUrlHelper';

/**
 * One strip that ties the library areas together. The user kept landing
 * on anatomy, exercises or protocols and feeling they were separate sites.
 */
export default function LibraryNav({lang}: {lang: Language}) {
  const isAr = lang === 'ar';
  const {pathname} = useLocation();

  const items = [
    {
      href: navigationPaths.injuries(lang),
      label: isAr ? 'البروتوكولات' : 'Protocols',
      icon: ClipboardList,
      match: (path: string) => path.includes('/injuries') || path.includes('/injury-protocols'),
    },
    {
      href: navigationPaths.tests(lang),
      label: isAr ? 'الاختبارات الخاصة' : 'Special tests',
      icon: Stethoscope,
      match: (path: string) => /\/tests(\/|$)/.test(path),
    },
    {
      href: navigationPaths.exercises(lang),
      label: isAr ? 'التمارين' : 'Exercises',
      icon: Dumbbell,
      match: (path: string) => path.includes('/exercises'),
    },
    {
      href: navigationPaths.anatomy(lang),
      label: isAr ? 'التشريح' : 'Anatomy',
      icon: BookOpen,
      match: (path: string) => path.includes('/anatomy') || path.includes('/muscles'),
    },
    {
      href: navigationPaths.exerciseSystems(lang),
      label: isAr ? 'أنظمة التمارين' : 'Systems',
      icon: Layers3,
      match: (path: string) => path.includes('/systems'),
    },
  ];

  return (
    <nav
      aria-label={isAr ? 'أقسام المكتبة' : 'Library sections'}
      className="library-nav mb-6 flex gap-1 overflow-x-auto rounded-full border border-line bg-paper-deep/50 p-1"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.match(pathname);
        return (
          <Link
            key={item.href}
            to={item.href}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
              active ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
