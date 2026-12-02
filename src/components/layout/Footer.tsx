import {memo} from 'react';
import {Link} from 'react-router-dom';
import {Facebook, Instagram, Mail, MapPin, ShieldAlert} from 'lucide-react';
import type {Language} from '../../services/translations';
import {navigationPaths} from '../../utils/langUrlHelper';

const Footer = memo(({t, lang}: {t: any; lang: Language}) => {
  const currentYear = new Date().getFullYear();
  const isAr = lang === 'ar';

  const columns: {title: string; links: {label: string; href: string; anchor?: boolean}[]}[] = [
    {
      title: t.footer.categories.product,
      links: [
        {label: t.footer.links.calculators, href: navigationPaths.calculators(lang)},
        {label: t.footer.links.insights, href: navigationPaths.insights(lang)},
        {label: t.footer.links.architect, href: navigationPaths.calculators(lang)},
      ],
    },
    {
      title: t.footer.categories.company,
      links: [
        {label: t.footer.links.about, href: navigationPaths.about(lang)},
        {label: t.footer.links.contact, href: navigationPaths.contact(lang)},
        {label: t.footer.links.privacy, href: navigationPaths.privacy(lang)},
        {label: t.footer.links.terms, href: navigationPaths.terms(lang)},
        {label: t.footer.links.disclaimer, href: navigationPaths.disclaimer(lang)},
      ],
    },
    {
      title: isAr ? 'المكتبة' : 'Library',
      links: [
        {label: isAr ? 'بروتوكولات الإصابات' : 'Injury protocols', href: navigationPaths.injuries(lang)},
        {label: isAr ? 'دليل التمارين' : 'Exercise finder', href: navigationPaths.exercises(lang)},
        {label: isAr ? 'التشريح والعضلات' : 'Anatomy & muscles', href: navigationPaths.anatomy(lang)},
        {label: isAr ? 'الأنظمة الغذائية' : 'Diets & regimens', href: navigationPaths.diets(lang)},
        {label: isAr ? 'العلاج الكهربائي' : 'Electrotherapy', href: navigationPaths.electrotherapy(lang)},
        {label: isAr ? 'حاسبة 1RM' : 'One-rep max', href: navigationPaths.oneRepMax(lang)},
        {label: isAr ? 'سعرات النشاط' : 'Activity calories', href: navigationPaths.activityCalories(lang)},
        {label: isAr ? 'قاموس المصطلحات' : 'Glossary', href: navigationPaths.glossary(lang)},
        {label: isAr ? 'الحقوق والنسب' : 'Attribution & credits', href: navigationPaths.attribution(lang)},
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t border-line bg-paper-deep/60 pb-24 pt-14 md:pb-10 dark:border-line dark:bg-[#0b0906]">
      <div className="shell-wide">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Link to={navigationPaths.home(lang)} className="inline-flex items-center gap-2.5">
              <img
                src="/brand-logo.png"
                alt=""
                className="h-9 w-9 rounded-lg border border-line object-cover"
                width={36}
                height={36}
              />
              <span className="text-[15px] font-black tracking-tight text-ink">ACTIVE REHAB</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {isAr
                ? 'منصة تعليمية للتأهيل والتغذية: بروتوكولات مرتبة بمراحل، مكتبة تمارين، وتشريح مربوط بكل تمرين.'
                : 'An educational rehab and nutrition platform: phased injury protocols, an exercise library, and anatomy linked to every exercise.'}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="https://www.facebook.com/share/1E1dS4G8Kn/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink-soft transition hover:border-ink hover:text-ink"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
              <a
                href="https://www.instagram.com/physionutrition.official/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink-soft transition hover:border-ink hover:text-ink"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-ink" />
                <a href="mailto:physionutritionofficial@gmail.com" className="transition hover:text-ink">
                  {isAr ? 'راسلنا بالبريد' : 'Email us'}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-ink" />
                <span>{isAr ? 'عن بعد / أونلاين' : 'Remote / online'}</span>
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    {link.anchor ? (
                      <a href={link.href} className="text-sm text-ink-soft transition hover:text-ink">
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.href} className="text-sm text-ink-soft transition hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 rounded-xl border border-line bg-white/60 p-4 dark:bg-white/5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" />
          <div>
            <h4 className="text-sm font-bold text-ink">{t.footer.disclaimerTitle}</h4>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{t.footer.disclaimerText}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} Active Rehab. {t.footer.rights}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to={navigationPaths.privacy(lang)} className="transition hover:text-ink">
              {t.footer.links.privacy}
            </Link>
            <Link to={navigationPaths.terms(lang)} className="transition hover:text-ink">
              {t.footer.links.terms}
            </Link>
            <Link to={navigationPaths.cookies(lang)} className="transition hover:text-ink">
              {t.footer.links.cookies}
            </Link>
            <Link to={navigationPaths.disclaimer(lang)} className="transition hover:text-ink">
              {t.footer.links.disclaimer}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
