import {memo, type ComponentType} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import type {Language} from '../../services/translations';
import type {Article} from '../../services/articles';
import {navigationPaths} from '../../utils/langUrlHelper';

type IconComponentType = ComponentType<{name: string; className?: string}>;

const BlogSection = memo(
  ({
    lang,
    articles,
    IconComponent,
  }: {
    t?: any;
    lang: Language;
    articles: Article[];
    IconComponent: IconComponentType;
  }) => {
    const isAr = lang === 'ar';
    const shown = articles.slice(0, 3);

    return (
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{isAr ? 'مقالات' : 'Articles'}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {isAr ? 'اقرأ قبل ما تبدأ' : 'Read before you start'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              {isAr
                ? 'مقالات قصيرة عن التأهيل والتغذية، مكتوبة بلغة واضحة ومبنية على مصادر.'
                : 'Short, sourced pieces on rehab and nutrition, written in plain language.'}
            </p>
          </div>
          <Link to={navigationPaths.insights(lang)} className="link-arrow shrink-0">
            {isAr ? 'كل المقالات' : 'All articles'}
            <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {shown.map((article) => (
            <Link
              key={article.slug}
              to={navigationPaths.insightsDetail(lang, article.slug)}
              className="card-surface group flex flex-col p-5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper-deep/70 dark:bg-white/5">
                  <IconComponent name={article.icon} className="h-4 w-4 text-gold-ink" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {article.category}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold leading-snug text-ink transition group-hover:text-gold-ink">
                {article.title}
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>

              <div className="mt-4 flex items-center justify-between gap-2 text-xs font-semibold text-ink-soft">
                <span>{article.date}</span>
                <span className="inline-flex items-center gap-1 font-bold text-gold-ink">
                  {isAr ? 'اقرأ' : 'Read'}
                  <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  },
);

BlogSection.displayName = 'BlogSection';

export default BlogSection;
