import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import type {Language} from '../../services/translations';

export type ConnectedGroup = {
  key: string;
  title: string;
  links: {label: string; href: string}[];
  emptyLabel?: string;
};

/**
 * Cross-links shown right under the page title, so the connection between a
 * protocol, its exercises and their muscles is visible before the long body
 * of the page instead of only at the bottom.
 */
export default function ConnectedRail({
  lang,
  groups,
}: {
  lang: Language;
  groups: ConnectedGroup[];
}) {
  const isAr = lang === 'ar';
  const visible = groups.filter((group) => group.links.length > 0);
  if (visible.length === 0) return null;

  return (
    <section
      aria-label={isAr ? 'متصلة بهذه الصفحة' : 'Connected to this page'}
      className="mb-8 grid gap-3 rounded-2xl border border-line bg-white p-4 dark:bg-[#17140f] sm:grid-cols-2 lg:grid-cols-3"
    >
      {visible.map((group) => (
        <div key={group.key} className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
            {group.title}
          </div>
          <ul className="mt-2 space-y-1.5">
            {group.links.slice(0, 4).map((link) => (
              <li key={`${group.key}-${link.href}-${link.label}`}>
                <Link
                  to={link.href}
                  className="group inline-flex items-start gap-1 text-sm font-semibold text-ink transition hover:text-gold-ink"
                >
                  <span className="truncate">{link.label}</span>
                  <ArrowUpRight
                    className={`mt-0.5 h-3 w-3 shrink-0 text-gold-ink opacity-0 transition group-hover:opacity-100 ${
                      isAr ? '-scale-x-100' : ''
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
