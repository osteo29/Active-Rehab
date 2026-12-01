import {type ReactNode, memo} from 'react';
import type {Language} from '../../services/translations';
import SiteHeader from './SiteHeader';

type CalculatorNavItem = {
  id: string;
  title: string;
  icon: ReactNode;
};

/**
 * Backwards-compatible wrapper. The site now has one shared header
 * (`SiteHeader`); this keeps the original call site in App.tsx working.
 */
const Navigation = memo(function Navigation({
  lang,
  theme,
  onToggleTheme,
}: {
  t?: any;
  lang: Language;
  setLang?: (lang: Language) => void;
  calculators?: CalculatorNavItem[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  setActiveCalculator?: (id: string) => void;
  isSidebarOpen?: boolean;
  setIsSidebarOpen?: (open: boolean) => void;
}) {
  return <SiteHeader lang={lang} theme={theme} onToggleTheme={onToggleTheme} />;
});

Navigation.displayName = 'Navigation';

export default Navigation;
