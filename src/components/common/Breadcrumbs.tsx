import {ChevronLeft, ChevronRight} from 'lucide-react';
import {Link} from 'react-router-dom';

export type Crumb = {
  label: string;
  href?: string;
};

type Props = {
  crumbs: Crumb[];
  isAr: boolean;
};

/**
 * Visible trail that matches the BreadcrumbList schema on the page. The last
 * crumb is the current page, so it is text, not a link.
 */
export default function Breadcrumbs({crumbs, isAr}: Props) {
  if (crumbs.length < 2) return null;
  const Separator = isAr ? ChevronLeft : ChevronRight;
  return (
    <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink-soft">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;
        return (
          <span key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
            {index ? <Separator className="h-3 w-3 opacity-60" aria-hidden="true" /> : null}
            {crumb.href && !isLast ? (
              <Link to={crumb.href} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined} className={isLast ? 'text-ink' : undefined}>
                {crumb.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
