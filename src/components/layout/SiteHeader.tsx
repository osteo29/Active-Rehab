import {type FormEvent, type ReactNode, memo, useEffect, useRef, useState} from 'react';
import {
  BookOpen,
  Calculator,
  ChevronDown,
  ClipboardList,
  Dumbbell,
  Home,
  Info,
  LayoutDashboard,
  Mail,
  Menu,
  Moon,
  Compass,
  Search,
  Stethoscope,
  Sun,
  UserRound,
  Utensils,
  X,
} from 'lucide-react';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {
  getCurrentUser,
  isSupabaseConfigured,
  onSupabaseAuthChange,
  signOutCurrentUser,
  type User,
} from '../../lib/supabase';
import type {Language} from '../../services/translations';
import {navigationPaths, removeLangPrefix} from '../../utils/langUrlHelper';

type NavItem = {label: string; href: string; icon: ReactNode};

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

/**
 * The single site header used by every page (home, libraries, tools, admin).
 * Light-first, one accent, no nested menus on mobile.
 */
const SiteHeader = memo(function SiteHeader({
  lang,
  theme = 'light',
  onToggleTheme,
  menuLabel = 'Open main menu',
  showTabBar = true,
}: {
  lang: Language;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  menuLabel?: string;
  showTabBar?: boolean;
}) {
  const isAr = lang === 'ar';
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!isSupabaseConfigured) return;
      try {
        const current = await getCurrentUser();
        if (mounted) setUser(current);
      } catch {
        if (mounted) setUser(null);
      }
    };
    void load();
    const subscription = isSupabaseConfigured
      ? onSupabaseAuthChange((_, session) => {
          if (mounted) setUser(session?.user || null);
        }).data.subscription
      : null;
    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  // Close everything when the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Drawer focus trap, Escape handling and body scroll lock.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const drawer = document.getElementById('site-navigation-drawer');
    const focusable = () =>
      Array.from(drawer?.querySelectorAll<HTMLElement>(focusableSelector) || []).filter(
        (element) => element.getClientRects().length > 0,
      );
    focusable()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first) {
        event.preventDefault();
        return;
      }
      if (event.shiftKey && (document.activeElement === first || !drawer?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !drawer?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const restoreTarget = menuButtonRef.current?.isConnected ? menuButtonRef.current : previousFocus;
      restoreTarget?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (event: MouseEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) setMoreOpen(false);
    };
    window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, [moreOpen]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const isActive = (href: string) => {
    const path = location.pathname.replace(/\/$/, '');
    const target = href.replace(/\/$/, '');
    return path === target || path.startsWith(`${target}/`);
  };

  const switchLanguage = (target: Language) => {
    if (target === lang) return;
    const clean = removeLangPrefix(location.pathname);
    const next = clean === '/' ? navigationPaths.home(target) : `/${target}${clean}`;
    navigate(`${next}${location.search}${location.hash}`);
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    setSearchOpen(false);
    navigate(`/${lang}/search${term ? `?q=${encodeURIComponent(term)}` : ''}`);
  };

  const primary: NavItem[] = [
    {label: isAr ? 'الرئيسية' : 'Home', href: navigationPaths.home(lang), icon: <Home className="h-4 w-4" />},
    {
      label: isAr ? 'البروتوكولات' : 'Protocols',
      href: navigationPaths.injuries(lang),
      icon: <ClipboardList className="h-4 w-4" />,
    },
    {
      label: isAr ? 'التمارين' : 'Exercises',
      href: navigationPaths.exercises(lang),
      icon: <Dumbbell className="h-4 w-4" />,
    },
    {
      label: isAr ? 'التشريح' : 'Anatomy',
      href: navigationPaths.anatomy(lang),
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      label: isAr ? 'الميكانيكا الحيوية' : 'Biomechanics',
      href: `/${lang}/biomechanics`,
      icon: <Compass className="h-4 w-4" />,
    },
    {
      label: isAr ? 'المقالات' : 'Articles',
      href: navigationPaths.insights(lang),
      icon: <BookOpen className="h-4 w-4" />,
    },
    {label: isAr ? 'حول' : 'About', href: navigationPaths.about(lang), icon: <Info className="h-4 w-4" />},
  ];

  const more: NavItem[] = [
    {
      label: isAr ? 'المساعد السريري' : 'AI assistant',
      href: navigationPaths.assistant(lang),
      icon: <Stethoscope className="h-4 w-4" />,
    },
    {
      label: isAr ? 'لوحة المتابعة' : 'Recovery dashboard',
      href: navigationPaths.dashboard(lang),
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      label: isAr ? 'الأنظمة الغذائية' : 'Diets & regimens',
      href: navigationPaths.diets(lang),
      icon: <Utensils className="h-4 w-4" />,
    },
    {
      label: isAr ? 'الحاسبات' : 'Calculators',
      href: navigationPaths.calculators(lang),
      icon: <Calculator className="h-4 w-4" />,
    },
    {
      label: isAr ? 'أدوات التغذية' : 'Nutrition tools',
      href: navigationPaths.nutritionTools(lang),
      icon: <Utensils className="h-4 w-4" />,
    },
    {
      label: isAr ? 'تواصل معنا' : 'Contact',
      href: navigationPaths.contact(lang),
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  const allItems = [...primary, ...more];
  const accountLabel = user?.email?.split('@')[0] || (isAr ? 'حسابي' : 'Account');
  const showTabs = showTabBar && !/\/(admin|auth|callback)/.test(location.pathname);

  const tabItems = [
    {label: isAr ? 'الرئيسية' : 'Home', href: navigationPaths.home(lang), icon: Home},
    {label: isAr ? 'البروتوكولات' : 'Protocols', href: navigationPaths.injuries(lang), icon: ClipboardList},
    {label: isAr ? 'التمارين' : 'Exercises', href: navigationPaths.exercises(lang), icon: Dumbbell},
    {label: isAr ? 'المساعد' : 'Assistant', href: navigationPaths.assistant(lang), icon: Stethoscope},
    {
      label: isAr ? 'حسابي' : 'Account',
      href: user ? navigationPaths.dashboard(lang) : navigationPaths.auth(lang),
      icon: UserRound,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl dark:border-line dark:bg-[#0e0c09]/85">
        <div className="shell-wide flex h-16 items-center justify-between gap-4">
          <Link
            to={navigationPaths.home(lang)}
            onClick={() => {
              setMenuOpen(false);
              if (location.pathname === navigationPaths.home(lang)) window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Active Rehab"
          >
            <img
              src="/brand-logo.png"
              alt=""
              className="h-9 w-9 rounded-lg border border-line object-cover"
              width={36}
              height={36}
            />
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-black tracking-tight text-ink dark:text-ink">ACTIVE REHAB</span>
              <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.16em] text-gold-ink dark:text-[#e3b65f] sm:block">
                {isAr ? 'تعافَ بذكاء' : 'Move better, feel better'}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
            {primary.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? 'bg-ink/5 text-ink dark:bg-white/10 dark:text-ink'
                    : 'text-ink-soft hover:bg-ink/5 hover:text-ink dark:text-ink-soft dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((open) => !open)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-ink/5 hover:text-ink dark:text-ink-soft dark:hover:text-white"
              >
                {isAr ? 'المزيد' : 'More'}
                <ChevronDown className={`h-3.5 w-3.5 transition ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreOpen ? (
                <div
                  role="menu"
                  className="absolute end-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-line bg-white p-1.5 shadow-xl dark:border-line dark:bg-[#17140f]"
                >
                  {more.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-ink/5 hover:text-ink dark:text-ink-soft dark:hover:bg-white/5 dark:hover:text-white"
                    >
                      <span className="text-gold-ink dark:text-[#e3b65f]">{item.icon}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-expanded={searchOpen}
              aria-label={isAr ? 'بحث' : 'Search'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-ink/5 hover:text-ink dark:text-ink-soft dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            <div className="hidden items-center rounded-lg border border-line p-0.5 md:flex dark:border-line">
              <button
                type="button"
                onClick={() => switchLanguage('ar')}
                className={`rounded-md px-2 py-1 text-[11px] font-black transition ${
                  isAr ? 'bg-ink text-paper dark:bg-[#e3b65f] dark:text-[#16130e]' : 'text-ink-soft'
                }`}
                aria-label={isAr ? 'العربية' : 'Switch to Arabic'}
              >
                ع
              </button>
              <button
                type="button"
                onClick={() => switchLanguage('en')}
                className={`rounded-md px-2 py-1 text-[11px] font-black transition ${
                  !isAr ? 'bg-ink text-paper dark:bg-[#e3b65f] dark:text-[#16130e]' : 'text-ink-soft'
                }`}
                aria-label={isAr ? 'Switch to English' : 'English'}
              >
                EN
              </button>
            </div>

            {onToggleTheme ? (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? (isAr ? 'الوضع الفاتح' : 'Light mode') : isAr ? 'الوضع الداكن' : 'Dark mode'}
                className="hidden h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-ink/5 hover:text-ink sm:inline-flex dark:text-ink-soft dark:hover:bg-white/10 dark:hover:text-white"
              >
                {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>
            ) : null}

            {user ? (
              <Link
                to={navigationPaths.dashboard(lang)}
                className="hidden items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-bold text-ink transition hover:border-ink sm:inline-flex dark:border-line dark:text-ink"
              >
                <UserRound className="h-3.5 w-3.5" />
                <span className="max-w-[90px] truncate">{accountLabel}</span>
              </Link>
            ) : (
              <Link
                to={navigationPaths.auth(lang)}
                className="hidden items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-bold text-paper transition hover:bg-ink/90 sm:inline-flex dark:bg-[#e3b65f] dark:text-[#16130e]"
              >
                {isAr ? 'دخول' : 'Sign in'}
              </Link>
            )}

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
              aria-label={menuLabel}
              aria-controls="site-navigation-drawer"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-ink/5 hover:text-ink lg:hidden dark:text-ink-soft dark:hover:bg-white/10 dark:hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div className="border-t border-line bg-paper px-4 py-3 dark:border-line dark:bg-[#0e0c09]">
            <form onSubmit={submitSearch} className="shell-wide flex items-center gap-2" role="search">
              <Search className="h-4 w-4 shrink-0 text-ink-soft" />
              <input
                ref={searchInputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder={isAr ? 'ابحث عن إصابة أو بروتوكول…' : 'Search an injury or protocol…'}
                aria-label={isAr ? 'بحث في البروتوكولات' : 'Search protocols'}
                className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-ink dark:border-line dark:bg-[#17140f] dark:text-ink"
              />
              <button type="submit" className="btn btn-primary h-11 shrink-0">
                {isAr ? 'بحث' : 'Search'}
              </button>
            </form>
          </div>
        ) : null}
      </header>

      {menuOpen ? (
        <>
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm"
            aria-hidden="true"
          />
          <aside
            id="site-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'القائمة الرئيسية' : 'Main menu'}
            className={`fixed top-0 z-[70] flex h-full w-[86vw] max-w-sm flex-col border-line bg-paper shadow-2xl dark:bg-[#0e0c09] ${
              isAr ? 'right-0 border-s' : 'left-0 border-e'
            }`}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="text-sm font-black uppercase tracking-wider text-ink dark:text-ink">
                {isAr ? 'القائمة' : 'Menu'}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-ink/5 dark:text-ink-soft dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              <div className="space-y-0.5">
                {allItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                      isActive(item.href)
                        ? 'bg-ink text-paper dark:bg-[#e3b65f] dark:text-[#16130e]'
                        : 'text-ink-soft hover:bg-ink/5 hover:text-ink dark:text-ink-soft dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                  >
                    <span className={isActive(item.href) ? '' : 'text-gold-ink dark:text-[#e3b65f]'}>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="my-4 h-px bg-line dark:bg-[#2b261d]" />

              <div className="space-y-0.5">
                {user ? (
                  <>
                    <Link
                      to={navigationPaths.dashboard(lang)}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-ink-soft hover:bg-ink/5 dark:text-ink-soft dark:hover:bg-white/5"
                    >
                      <UserRound className="h-4 w-4 text-gold-ink dark:text-[#e3b65f]" />
                      {accountLabel}
                    </Link>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await signOutCurrentUser();
                        } catch {
                          // ignore
                        }
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-start text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    >
                      {isAr ? 'تسجيل الخروج' : 'Sign out'}
                    </button>
                  </>
                ) : (
                  <Link
                    to={navigationPaths.auth(lang)}
                    onClick={() => setMenuOpen(false)}
                    className="btn btn-primary w-full"
                  >
                    <UserRound className="h-4 w-4" />
                    {isAr ? 'تسجيل الدخول' : 'Sign in / create account'}
                  </Link>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3">
              <div className="flex items-center rounded-lg border border-line p-0.5 dark:border-line">
                <button
                  type="button"
                  onClick={() => switchLanguage('ar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-black transition ${
                    isAr ? 'bg-ink text-paper dark:bg-[#e3b65f] dark:text-[#16130e]' : 'text-ink-soft'
                  }`}
                >
                  العربية
                </button>
                <button
                  type="button"
                  onClick={() => switchLanguage('en')}
                  className={`rounded-md px-3 py-1.5 text-xs font-black transition ${
                    !isAr ? 'bg-ink text-paper dark:bg-[#e3b65f] dark:text-[#16130e]' : 'text-ink-soft'
                  }`}
                >
                  English
                </button>
              </div>
              {onToggleTheme ? (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-bold text-ink-soft dark:border-line dark:text-ink-soft"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {theme === 'dark' ? (isAr ? 'فاتح' : 'Light') : isAr ? 'داكن' : 'Dark'}
                </button>
              ) : null}
            </div>
          </aside>
        </>
      ) : null}

      {showTabs ? (
        <nav
          aria-label={isAr ? 'تنقل سريع' : 'Quick navigation'}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden dark:border-line dark:bg-[#0e0c09]/95"
        >
          <div className="grid grid-cols-5">
            {tabItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold transition ${
                    active ? 'text-ink dark:text-[#e3b65f]' : 'text-ink-soft/80 dark:text-ink-soft/80'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? 'stroke-[2.4]' : ''}`} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </>
  );
});

SiteHeader.displayName = 'SiteHeader';

export default SiteHeader;
