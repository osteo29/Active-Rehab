import {resolveArticleLink} from '../services/articleLinks';
import {articleCategoryLabel} from '../services/articleCategoryLabels';
import {ArrowRight, Compass, Sparkles, Stethoscope} from 'lucide-react';
import {Fragment, type ReactNode} from 'react';
import {Link, useParams} from 'react-router-dom';
import ManagedSeo from '../components/seo/ManagedSeo';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {usePublishedArticles} from '../services/articleStudio';
import type {Article} from '../services/articles';
import {buildAbsoluteUrl} from '../services/site';
import {navigationPaths} from '../utils/langUrlHelper';
import type {Language} from '../services/translations';
import ReadingProgress from '../components/common/ReadingProgress';

type ArticleBlock =
  | {type: 'paragraph'; text: string}
  | {type: 'list'; items: string[]}
  | {type: 'heading'; level: 2; text: string; anchor: string};

type ArticleFaqItem = {
  question: string;
  answer: string;
};

type GrowthLink = {
  title: string;
  description: string;
  to: string;
  icon: typeof Compass;
};

function slugifyHeading(text: string, fallbackIndex: number) {
  const normalized = text
    .toLowerCase()
    .trim()
    .replace(/[؟?]/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalized || `section-${fallbackIndex + 1}`;
}

function renderInline(text: string, lang: Language): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g).filter(Boolean);

  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return <Fragment key={`${part}-${index}`}>{part}</Fragment>;

    const [, label, href] = match;
    const resolved = resolveArticleLink(href, lang);
    if (!resolved) return <Fragment key={`${part}-${index}`}>{label}</Fragment>;
    const {internal: isInternal, href: resolvedHref} = resolved;

    return isInternal ? (
      <Link key={`${resolvedHref}-${index}`} to={resolvedHref} className="font-semibold text-gold-ink underline decoration-gold-ink/30 underline-offset-2 hover:decoration-gold-ink">
        {label}
      </Link>
    ) : (
      <a
        key={`${resolvedHref}-${index}`}
        href={resolvedHref}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-gold-ink underline decoration-gold-ink/30 underline-offset-2 hover:decoration-gold-ink"
      >
        {label}
      </a>
    );
  });
}

function parseArticleContent(content: string) {
  const lines = content.split('\n');
  const blocks: ArticleBlock[] = [];
  const headings: Array<{text: string; anchor: string}> = [];
  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];
  let headingIndex = 0;

  const flushParagraph = () => {
    if (!paragraphBuffer.length) return;
    const text = paragraphBuffer.join(' ').trim();
    if (text) blocks.push({type: 'paragraph', text});
    paragraphBuffer = [];
  };

  const flushList = () => {
    if (!listBuffer.length) return;
    blocks.push({type: 'list', items: listBuffer});
    listBuffer = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      const text = line.slice(3).trim();
      const anchor = slugifyHeading(text, headingIndex);
      headingIndex += 1;
      headings.push({text, anchor});
      blocks.push({type: 'heading', level: 2, text, anchor});
      continue;
    }

    if (line.startsWith('* ')) {
      flushParagraph();
      listBuffer.push(line.slice(2));
      continue;
    }

    flushList();
    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();

  const faqItems: ArticleFaqItem[] = [];

  blocks.forEach((block, index) => {
    if (block.type !== 'heading') return;
    if (!/[؟?]$/.test(block.text)) return;

    const answerParts: string[] = [];

    for (let i = index + 1; i < blocks.length; i += 1) {
      const nextBlock = blocks[i];
      if (nextBlock.type === 'heading') break;
      if (nextBlock.type === 'paragraph') answerParts.push(nextBlock.text);
      if (nextBlock.type === 'list') answerParts.push(nextBlock.items.join(' '));
    }

    const answer = answerParts.join(' ').trim();
    if (answer) {
      faqItems.push({question: block.text, answer});
    }
  });

  return {blocks, headings, faqItems};
}

function renderBlocks(blocks: ArticleBlock[], lang: Language): ReactNode[] {
  return blocks.map((block, index) => {
    if (block.type === 'paragraph') {
      return <p key={`p-${index}`}>{renderInline(block.text, lang)}</p>;
    }

    if (block.type === 'list') {
      return (
        <ul key={`ul-${index}`} className="list-disc space-y-2 pl-6">
          {block.items.map((item, itemIndex) => (
            <li key={`li-${index}-${itemIndex}`}>{renderInline(item, lang)}</li>
          ))}
        </ul>
      );
    }

    return (
      <h2 id={block.anchor} key={`h2-${index}`} className="scroll-mt-24 pt-4 text-xl font-black tracking-tight text-ink sm:text-2xl">
        <a href={`#${block.anchor}`} className="transition hover:text-gold-ink">
          {block.text}
        </a>
      </h2>
    );
  });
}

function getRelatedArticles(
  articles: Article[],
  currentArticle: Pick<Article, 'slug' | 'category'>,
) {
  const others = articles.filter((entry) => entry.slug !== currentArticle.slug);

  const sameCategory = others.filter((entry) => entry.category === currentArticle.category);

  const recentOthers = others
    .filter((entry) => entry.category !== currentArticle.category)
    .sort((a, b) => b.date.localeCompare(a.date));

  const result = [...sameCategory, ...recentOthers].slice(0, 3);
  return result;
}

function hasKeyword(article: Pick<Article, 'title' | 'excerpt' | 'content' | 'category'>, pattern: RegExp) {
  return pattern.test(`${article.title} ${article.excerpt} ${article.category} ${article.content}`);
}

function getGrowthLinks(article: Article, lang: Language): GrowthLink[] {
  const links: GrowthLink[] = [];

  if (hasKeyword(article, /(injury|pain|rehab|recovery|knee|shoulder|acl|hamstring|tendon)/i)) {
    links.push({
      title: lang === 'en' ? 'Explore rehab pathways' : 'استكشف مسارات التأهيل',
      description:
        lang === 'en'
          ? 'Move from reading into guided injury and rehab journeys.'
          : 'انتقل من القراءة إلى مسارات إصابات وتأهيل عملية.',
      to: `/${lang}/injuries`,
      icon: Stethoscope,
    });
  }

  if (hasKeyword(article, /(nutrition|protein|calorie|diet|supplement|meal|creatine|hydration)/i)) {
    links.push({
      title: lang === 'en' ? 'Use smart calculators' : 'استخدم الحاسبات الذكية',
      description:
        lang === 'en'
          ? 'Turn the advice into calorie, protein, and intake targets.'
          : 'حوّل النصائح إلى أهداف عملية للسعرات والبروتين والاحتياج اليومي.',
      to: `/${lang}/calculators`,
      icon: Sparkles,
    });
  }

  if (hasKeyword(article, /(assessment|tracking|progress|measure|dashboard|baseline|monitor)/i)) {
    links.push({
      title: lang === 'en' ? 'Track recovery progress' : 'تابع تقدم التعافي',
      description:
        lang === 'en'
          ? 'Log assessments and keep the article connected to measurable change.'
          : 'سجل التقييمات واجعل المقال مرتبطًا بتغير يمكن قياسه.',
      to: `/${lang}/dashboard`,
      icon: Compass,
    });
  }

  links.push({
    title: lang === 'en' ? 'Browse more guides' : 'تصفح المزيد من الأدلة',
    description:
      lang === 'en'
        ? 'Discover related content built around rehab, nutrition, and performance.'
        : 'اكتشف محتوى مرتبطًا بالتأهيل والتغذية والأداء.',
    to: `/${lang}/insights`,
    icon: Compass,
  });

  return links.slice(0, 3);
}

function getReadingTime(content: string, lang: Language): string {
  const wordsPerMinute = lang === 'ar' ? 180 : 200;
  const wordCount = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(wordCount / wordsPerMinute));

  if (lang === 'ar') {
    return minutes === 1 ? 'دقيقة واحدة' : `${minutes} دقائق`;
  }
  return minutes === 1 ? '1 min read' : `${minutes} min read`;
}

export default function ArticlePage() {
  const lang = usePreferredLang();
  const {slug = ''} = useParams();
  const {articles, loading} = usePublishedArticles(lang);
  const article = articles.find((entry) => entry.slug === slug);

  if (loading) {
    return (
      <>
        <Seo
          title={lang === 'en' ? 'Loading article' : 'جار تحميل المقال'}
          description={lang === 'en' ? 'Loading article content.' : 'جار تحميل محتوى المقال.'}
          canonicalPath={`/insights/${slug}`}
        />
        <PageLayout title={lang === 'en' ? 'Loading article' : 'جار تحميل المقال'}>
          <p>{lang === 'en' ? 'Please wait a moment.' : 'انتظر لحظة من فضلك.'}</p>
        </PageLayout>
      </>
    );
  }

  if (!article) {
    return (
      <>
        <Seo
          title={lang === 'en' ? 'Article Not Found' : 'المقال غير موجود'}
          description={
            lang === 'en'
              ? 'The requested Active Rehab article could not be found.'
              : 'تعذر العثور على المقال المطلوب.'
          }
          canonicalPath={`/insights/${slug}`}
          noIndex
        />
        <PageLayout title={lang === 'en' ? 'Article not found' : 'المقال غير موجود'}>
          <p>{lang === 'en' ? 'This article is not available.' : 'هذا المقال غير متاح.'}</p>
          <p>
            <Link to={`/${lang}/insights`} className="font-semibold text-gold-ink underline decoration-gold-ink/30 underline-offset-2 hover:decoration-gold-ink">
              {lang === 'en' ? 'Back to insights' : 'العودة إلى المقالات'}
            </Link>
          </p>
        </PageLayout>
      </>
    );
  }

  const {blocks, headings, faqItems} = parseArticleContent(article.content);
  const relatedArticles = getRelatedArticles(articles, article);
  const growthLinks = getGrowthLinks(article, lang);
  const canonicalPath = `/${lang}/insights/${article.slug}`;
  const canonicalUrl = buildAbsoluteUrl(canonicalPath);
  const hreflangs = [
    {lang: 'en', href: buildAbsoluteUrl(`/en/insights/${article.slug}`)},
    {lang: 'ar', href: buildAbsoluteUrl(`/ar/insights/${article.slug}`)},
  ];

  const structuredData: Array<{id: string; json: unknown}> = [
    {
      id: `article-${article.slug}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        datePublished: article.date,
        dateModified: article.date,
        timeRequired: `PT${Math.max(1, Math.round(article.content.split(/\s+/).length / (lang === 'ar' ? 180 : 200)))}M`,
        inLanguage: lang,
        mainEntityOfPage: canonicalUrl,
        url: canonicalUrl,
        author: {
          '@type': 'Organization',
          name: 'Active Rehab',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Active Rehab',
        },
        hasPart: headings.map((heading) => ({
          '@type': 'WebPageElement',
          '@id': `${canonicalUrl}#${heading.anchor}`,
          name: heading.text,
        })),
      },
    },
    {
      id: `article-breadcrumb-${article.slug}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: lang === 'en' ? 'Home' : 'الرئيسية',
            item: buildAbsoluteUrl(`/${lang}/`),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: lang === 'en' ? 'Insights' : 'المقالات',
            item: buildAbsoluteUrl(`/${lang}/insights`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
    },
  ];

  if (faqItems.length) {
    structuredData.push({
      id: `article-faq-${article.slug}`,
      json: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    });
  }

  return (
    <>
      <ReadingProgress label={lang === 'en' ? 'Article reading progress' : 'نسبة قراءة المقال'} />
      <ManagedSeo
        pageKey="article_detail"
        lang={lang}
        canonicalPath={canonicalPath}
        structuredData={structuredData}
        hreflangs={hreflangs}
        publishedTime={article.date && !Number.isNaN(Date.parse(article.date)) ? article.date : undefined}
        templateValues={{
          articleTitle: article.title,
          articleExcerpt: article.excerpt,
        }}
      />
      <PageLayout title={article.title} hideTitle wide flat>
        <article className="not-prose">
          <nav aria-label={lang === 'en' ? 'Breadcrumb' : 'مسار التنقل'} className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-soft">
            <Link to={navigationPaths.home(lang)} className="transition hover:text-ink">
              {lang === 'en' ? 'Home' : 'الرئيسية'}
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={navigationPaths.insights(lang)} className="transition hover:text-ink">
              {lang === 'en' ? 'Articles' : 'المقالات'}
            </Link>
          </nav>

          <header className="border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold-ink">
              <span>{articleCategoryLabel(article.category, lang)}</span>
              <span aria-hidden="true">•</span>
              <span className="text-ink-soft">{article.date}</span>
              <span aria-hidden="true">•</span>
              <span className="text-ink-soft">{getReadingTime(article.content, lang)}</span>
            </div>
            <h1 className="mt-3 max-w-3xl text-[30px] font-black leading-tight tracking-tight text-ink sm:text-[40px]">
              {article.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">{article.excerpt}</p>
          </header>

          <div className="mt-8 flex flex-col gap-10 lg:flex-row">
            <div className="min-w-0 flex-1">
              <div className="max-w-3xl space-y-5 text-[16px] leading-[1.85] text-ink-soft sm:text-[17px]">
                {renderBlocks(blocks, lang)}
              </div>

              {growthLinks.length > 0 ? (
                <section className="mt-12 border-t border-line pt-8">
                  <h2 className="text-xl font-black tracking-tight text-ink">
                    {lang === 'en' ? 'What to do next' : 'ما الخطوة التالية؟'}
                  </h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    {lang === 'en'
                      ? 'Turn the article into an action, a tool, or a deeper rehab path.'
                      : 'حوّل المقال لخطوة عملية أو أداة أو مسار تأهيل أعمق.'}
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {growthLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link key={link.to} to={link.to} className="card-surface group p-4">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper-deep/70 dark:bg-white/5">
                            <Icon className="h-4 w-4 text-gold-ink" />
                          </span>
                          <h3 className="mt-3 text-sm font-bold text-ink">{link.title}</h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft">{link.description}</p>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold-ink">
                            {lang === 'en' ? 'Open' : 'افتح'}
                            <ArrowRight className={`h-3 w-3 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {relatedArticles.length > 0 ? (
                <section className="mt-12 border-t border-line pt-8">
                  <h2 className="text-xl font-black tracking-tight text-ink">
                    {lang === 'en' ? 'Keep reading' : 'استمر في القراءة'}
                  </h2>
                  <div className="mt-4 divide-y divide-line">
                    {relatedArticles.map((entry) => (
                      <Link
                        key={entry.slug}
                        to={navigationPaths.insightsDetail(lang, entry.slug)}
                        className="group flex items-start justify-between gap-4 py-4"
                      >
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                            {articleCategoryLabel(entry.category, lang)} • {entry.date}
                          </div>
                          <h3 className="mt-1 text-base font-bold text-ink transition group-hover:text-gold-ink">
                            {entry.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{entry.excerpt}</p>
                        </div>
                        <ArrowRight className={`mt-1 h-4 w-4 shrink-0 text-ink-soft ${lang === 'ar' ? 'rotate-180' : ''}`} />
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            {headings.length >= 3 ? (
              <aside className="lg:sticky lg:top-24 lg:w-60 lg:shrink-0 lg:self-start">
                <nav aria-label={lang === 'en' ? 'Article sections' : 'أقسام المقال'} className="border-s border-line ps-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                    {lang === 'en' ? 'On this page' : 'في هذا المقال'}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {headings.map((heading) => (
                      <li key={heading.anchor}>
                        <a
                          href={`#${heading.anchor}`}
                          className="block text-sm font-semibold leading-snug text-ink-soft transition hover:text-ink"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            ) : null}
          </div>
        </article>
      </PageLayout>
    </>
  );
}
