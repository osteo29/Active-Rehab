import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {getArticles as getLocalArticles} from './src/services/articles';
import {dietRegimensCatalog} from './src/services/dietRegimensCatalog';
import {getInjuryPath, type InjuryProtocol} from './src/services/injuryDatabase';
import {
  translateActivityContext,
  translateInjury,
} from './src/services/injuryI18n';
import {decodeMojibake} from './src/services/textEncoding';
import {
  chipDirection,
  chipForLang,
  chipIsNotAvailable,
  getGroupedTests,
  getSources,
  parseSourceRefs,
  resolveSources,
  specialTestSlug,
  type SpecialTestRecord,
} from './src/services/specialTests';
import {englishBodyFor} from './src/services/specialTests/en';
import {specialTestsCopy} from './src/services/specialTests/uiStrings';
import {EXERCISE_FINDER_STATIC_ARABIC_LABELS, EXERCISE_FINDER_STATIC_LABELS, EXERCISE_FINDER_STATIC_SLUGS} from './src/components/common/exercise-finder/constants';
import {CALCULATOR_PAGE_CONFIGS} from './src/services/calculatorPages';
import {INJURY_CANONICAL_PARENT_MAP, normalizeExerciseUrlSlug} from './src/services/seoAliases';
import {buildAbsoluteUrl, getSiteUrl} from './src/services/site';
import {TRAINING_SYSTEMS} from './src/components/common/exercise-finder/data/training-systems';
import {biomechanicsTopics} from './src/services/biomechanics/topics';
import {biomechanicsReferences} from './src/services/biomechanics/references';
import musclesLibraryData from './json/muscles_library.json';
import muscleExercisesIndex from './json/muscle_exercises_index.json';
import videoPublishDates from './json/video-publish-dates.json';
import {getBuildArticles, getBuildInjuries} from './scripts/buildContentSource';
import {glossaryTerms} from './src/services/glossary';
import {electroModalities, electroSources} from './src/services/electrotherapy';
import {translateClinicalList} from './src/services/injuryI18n/translateClinicalText';


type Lang = 'en' | 'ar';

type RouteDefinition = {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  body: string;
  structuredData?: unknown[];
  noIndex?: boolean;
};

const SITE_URL = getSiteUrl();
const DIST_DIR = resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = resolve(DIST_DIR, 'index.html');
const template = readFileSync(TEMPLATE_PATH, 'utf8');
const buildArticlesByLang = Object.fromEntries(
  await Promise.all((['en', 'ar'] as Lang[]).map(async (lang) => [lang, await getBuildArticles(lang)])),
) as Record<Lang, Awaited<ReturnType<typeof getBuildArticles>>>;
const buildInjuries = await getBuildInjuries();
const getArticles = (lang: Lang) => buildArticlesByLang[lang] || getLocalArticles(lang);
const getAllInjuries = () => buildInjuries;
const canonicalInjuryIds = new Set(buildInjuries.map((injury) => injury.id));
const getCanonicalInjuries = () =>
  buildInjuries.filter((injury) => {
    const canonicalParent = INJURY_CANONICAL_PARENT_MAP[injury.id];
    return !canonicalParent || !canonicalInjuryIds.has(canonicalParent);
  });

const SEO_SHELL_CSS = `
<style data-prerender-seo="true">
  .seo-shell{max-width:960px;margin:0 auto;padding:48px 20px 64px;color:#16382c;font-family:Segoe UI,Tahoma,Geneva,Verdana,sans-serif;line-height:1.7}
  .seo-shell a{color:#1f6f53;text-decoration:none}
  .seo-shell a:hover{text-decoration:underline}
  .seo-shell .eyebrow{display:inline-block;margin-bottom:14px;padding:6px 12px;border-radius:999px;background:#e6f4ec;color:#1f6f53;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
  .seo-shell .card{margin-top:22px;padding:22px;border:1px solid #dbe7e1;border-radius:24px;background:#fff;box-shadow:0 14px 30px rgba(31,77,59,.06)}
  .seo-shell .grid{display:grid;gap:18px}
  .seo-shell .grid.two{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
  .seo-shell .meta{color:#628474;font-size:14px}
  .seo-shell h1{margin:0 0 16px;font-size:42px;line-height:1.15}
  .seo-shell h2{margin:0 0 12px;font-size:26px;line-height:1.25}
  .seo-shell h3{margin:0 0 10px;font-size:18px}
  .seo-shell p,.seo-shell li{font-size:16px}
  .seo-shell ul{margin:0;padding-left:22px}
  .seo-shell .link-list{list-style:none;padding:0}
  .seo-shell .link-list li{margin:8px 0}
  .seo-shell .muted{color:#4f6f62}
</style>`;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function text(value: string) {
  return escapeHtml(decodeMojibake(value));
}

function formatList(items: string[] | undefined, separator: string) {
  return (items ?? []).map(text).join(separator);
}

function getLocalizedOverview(injury: InjuryProtocol, lang: Lang) {
  const withLocalizedFields = injury as InjuryProtocol & {overview_ar?: string; overview_en?: string};

  if (lang === 'ar') {
    return (
      withLocalizedFields.overview_ar ||
      translateInjury(
        {
          slugOrId: injury.id.replace(/_/g, '-'),
          nameEn: injury.name,
          category: injury.category,
          regionEn: injury.bodyRegion,
          overviewEn: withLocalizedFields.overview_en || injury.overview,
        },
        'ar',
      ).overview
    );
  }

  return withLocalizedFields.overview_en || injury.overview;
}

function getLocalizedCommonIn(lang: Lang, commonIn: string[]) {
  return commonIn.map((item) => translateActivityContext(item, lang));
}

function getPhaseLabel(phase: InjuryProtocol['phases'][number], lang: Lang) {
  const withLocalizedFields = phase as typeof phase & {label_ar?: string; label_en?: string};
  return lang === 'ar'
    ? withLocalizedFields.label_ar || withLocalizedFields.label_en || phase.label
    : withLocalizedFields.label_en || phase.label;
}

function getPhaseGoals(phase: InjuryProtocol['phases'][number], lang: Lang) {
  const withLocalizedFields = phase as typeof phase & {goals_ar?: string[]; goals_en?: string[]};
  const goals =
    lang === 'ar'
      ? withLocalizedFields.goals_ar?.length
        ? withLocalizedFields.goals_ar
        : withLocalizedFields.goals_en || phase.goals
      : withLocalizedFields.goals_en || phase.goals;
  return translateClinicalList(goals || [], 'goals', lang);
}

function getPhaseNutritionFocus(phase: InjuryProtocol['phases'][number], lang: Lang) {
  const withLocalizedFields = phase as typeof phase & {
    nutrition_focus_ar?: string[];
    nutrition_focus_en?: string[];
  };
  return lang === 'ar'
    ? withLocalizedFields.nutrition_focus_ar?.length
      ? withLocalizedFields.nutrition_focus_ar
      : withLocalizedFields.nutrition_focus_en || phase.nutritionFocus
    : withLocalizedFields.nutrition_focus_en || phase.nutritionFocus;
}

function getPhaseBreakfast(phase: InjuryProtocol['phases'][number], lang: Lang) {
  const meals = phase.meals as typeof phase.meals & {breakfast_ar?: string; breakfast_en?: string};
  return lang === 'ar'
    ? meals.breakfast_ar || meals.breakfast_en || phase.meals.breakfast
    : meals.breakfast_en || phase.meals.breakfast;
}

function absoluteUrl(path: string) {
  return buildAbsoluteUrl(path);
}

function buildHreflangs(path: string) {
  const suffix = path.replace(/^\/(en|ar)/, '');
  const normalizedSuffix = suffix || '/';
  return [
    {lang: 'en', href: absoluteUrl(`/en${normalizedSuffix === '/' ? '/' : normalizedSuffix}`)},
    {lang: 'ar', href: absoluteUrl(`/ar${normalizedSuffix === '/' ? '/' : normalizedSuffix}`)},
  ];
}

function section(title: string, content: string) {
  return `<section class="card"><h2>${escapeHtml(title)}</h2>${content}</section>`;
}

function layout(lang: Lang, eyebrow: string, title: string, intro: string, sections: string[]) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  return `
    <main class="seo-shell" dir="${dir}">
      <span class="eyebrow">${escapeHtml(eyebrow)}</span>
      <h1>${escapeHtml(title)}</h1>
      <p class="muted">${intro}</p>
      ${sections.join('\n')}
    </main>
  `;
}

function replaceMeta(html: string, title: string, description: string, canonical: string, lang: Lang, noIndex?: boolean) {
  const headTags = `
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="${noIndex ? 'noindex, nofollow' : 'index, follow'}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:locale" content="${lang === 'ar' ? 'ar_EG' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${lang === 'ar' ? 'en_US' : 'ar_EG'}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${canonical}" />
  `;

  return html
    .replace(/<html lang="[^"]+"/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="robots" content="[^"]*"\s*\/?>/g, '')
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, '')
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, '')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, '')
    .replace('</head>', `${SEO_SHELL_CSS}${headTags}</head>`);
}

function injectRoot(html: string, body: string, structuredData: unknown[] = [], hreflangs: Array<{lang: string; href: string}> = []) {
  const hreflangTags = hreflangs
    .map((item) => `<link rel="alternate" hreflang="${item.lang}" href="${item.href}" />`)
    .join('');
  const xDefault = hreflangs[0] ? `<link rel="alternate" hreflang="x-default" href="${hreflangs[0].href}" />` : '';
  const schemaTags = structuredData
    .map((item, index) => `<script type="application/ld+json" data-prerender-schema="${index}">${JSON.stringify(item)}</script>`)
    .join('');

  return html
    .replace('</head>', `${hreflangTags}${xDefault}${schemaTags}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

function writeRoute(route: RouteDefinition) {
  const canonical = absoluteUrl(route.path);
  const otherLang: Lang = route.lang === 'ar' ? 'en' : 'ar';
  const otherPath = route.path.replace(/^\/(en|ar)(?=\/|$)/, `/${otherLang}`);
  const languageAnchor = `<nav class="lang-switch" dir="ltr"><a href="${otherPath}" hreflang="${otherLang}" rel="alternate" lang="${otherLang}">${
    route.lang === 'ar' ? 'English version' : 'النسخة العربية'
  }</a></nav>`;
  const html = injectRoot(
    replaceMeta(template, route.title, route.description, canonical, route.lang, route.noIndex),
    `${languageAnchor}${route.body}`,
    route.structuredData,
    buildHreflangs(route.path),
  );

  const outputPath = join(DIST_DIR, route.path.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(outputPath), {recursive: true});
  writeFileSync(outputPath, html, 'utf8');
}

function writeRootShell() {
  const canonical = absoluteUrl('/en/');
  const rootBody = `
    <main class="seo-shell" dir="ltr">
      <span class="eyebrow">Active Rehab</span>
      <h1>Active Rehab</h1>
      <p class="muted">An educational physical therapy and clinical nutrition platform: staged injury rehab protocols, health calculators, and bilingual articles.</p>
      <p class="muted" dir="rtl" lang="ar">منصة تعليمية للعلاج الطبيعي والتغذية العلاجية: بروتوكولات تأهيل للإصابات، وحاسبات صحية، ومقالات باللغتين.</p>
      <section class="card">
        <h2>Choose a language / اختر اللغة</h2>
        <ul class="link-list">
          <li><a href="/en/">English</a></li>
          <li><a href="/ar/">العربية</a></li>
        </ul>
      </section>
    </main>
  `;

  const html = injectRoot(
    replaceMeta(
      template,
      'Active Rehab',
      'Educational physical therapy and clinical nutrition platform: injury rehab protocols, health calculators, and bilingual articles. منصة تعليمية للعلاج الطبيعي والتغذية.',
      canonical,
      'en',
      false,
    ),
    rootBody,
    [],
    [
      {lang: 'en', href: absoluteUrl('/en/')},
      {lang: 'ar', href: absoluteUrl('/ar/')},
    ],
  );

  writeFileSync(join(DIST_DIR, 'index.html'), html, 'utf8');
}

function buildArticleSections(content: string) {
  const lines = decodeMojibake(content).split('\n');
  const blocks: string[] = [];
  let listBuffer: string[] = [];

  const flushList = () => {
    if (!listBuffer.length) return;
    blocks.push(`<ul>${listBuffer.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`);
    listBuffer = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith('## ')) {
      flushList();
      blocks.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
      continue;
    }

    if (line.startsWith('* ')) {
      listBuffer.push(line.slice(2));
      continue;
    }

    flushList();
    blocks.push(`<p>${escapeHtml(line)}</p>`);
  }

  flushList();
  return blocks.join('');
}


const MUSCLE_REGION_TO_INJURY_REGION: Record<string, string> = {
  neck: 'Spine',
  shoulder: 'Shoulder',
  arm: 'Upper Limb',
  spine_core: 'Spine',
  hip_pelvis: 'Hip',
  knee_thigh: 'Knee',
  ankle_foot: 'Ankle & Foot',
};

/** Real server-side links to protocol pages, so crawlers reach them without running the app. */
function protocolLinks(lang: Lang, injuries: InjuryProtocol[], limit?: number) {
  const isAr = lang === 'ar';
  const picked = typeof limit === 'number' ? injuries.slice(0, limit) : injuries;
  return `<ul class="link-list">${picked
    .map((injury) => {
      const injuryTrans = translateInjury(
        {
          slugOrId: injury.id.replace(/_/g, '-'),
          nameEn: injury.name,
          category: injury.category,
          regionEn: injury.bodyRegion,
          overviewEn: injury.overview,
        },
        lang,
      );
      const displayName = isAr ? decodeMojibake(injuryTrans.name) : injury.name;
      return `<li><a href="${getInjuryPath(injury, lang)}">${escapeHtml(displayName)}</a></li>`;
    })
    .join('')}</ul>`;
}

function homeRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const articles = getArticles(lang).slice(0, 4);
  const sections = [
    section(
      isAr ? 'أقسام أساسية قابلة للفهرسة' : 'Core indexable sections',
      `<ul class="link-list">
        <li><a href="/${lang}/calculators">${isAr ? 'حاسبات التغذية والعلاج الطبيعي' : 'Nutrition and rehab calculators'}</a></li>
        <li><a href="/${lang}/injuries">${isAr ? 'مكتبة الإصابات وخطط التعافي' : 'Injury recovery protocol library'}</a></li>
        <li><a href="/${lang}/insights">${isAr ? 'مقالات تعليمية مبنية على الأدلة' : 'Evidence-based educational articles'}</a></li>
        <li><a href="/${lang}/diets">${isAr ? 'أنواع الدايت والأنظمة الغذائية' : 'Diet and regimen guides'}</a></li>
      </ul>`,
    ),
    section(
      isAr ? 'أحدث المقالات' : 'Recent articles',
      `<div class="grid two">${articles
        .map(
          (article) => `<article class="card">
            <h3><a href="/${lang}/insights/${article.slug}">${text(article.title)}</a></h3>
            <p class="meta">${text(article.category)} · ${escapeHtml(article.date)}</p>
            <p>${text(article.excerpt)}</p>
          </article>`,
        )
        .join('')}</div>`,
    ),
    section(
      isAr ? 'بروتوكولات التعافي حسب المنطقة' : 'Recovery protocols by body region',
      Array.from(new Set(getCanonicalInjuries().map((injury) => injury.bodyRegion)))
        .sort()
        .map((region) => {
          const regionInjuries = getCanonicalInjuries().filter((injury) => injury.bodyRegion === region);
          return `<h3>${text(region)}</h3>${protocolLinks(lang, regionInjuries)}`;
        })
        .join(''),
    ),
  ];

  return {
    path: `/${lang}/`,
    lang,
    title: isAr ? 'Active Rehab | حاسبات ومكتبة علاج طبيعي وتغذية' : 'Active Rehab | Rehab, nutrition, and calculator hub',
    description: isAr
      ? 'منصة تعليمية تضم حاسبات صحية ومقالات علاج طبيعي وتغذية وصفحات إصابات قابلة للفهرسة.'
      : 'Educational rehab and nutrition platform with calculator tools, injury recovery pages, and evidence-based articles.',
    body: layout(
      lang,
      isAr ? 'منصة تعليمية' : 'Educational platform',
      isAr ? 'Active Rehab: أدوات ومحتوى واضح للتغذية العلاجية والعلاج الطبيعي' : 'Active Rehab: practical rehab and nutrition tools with readable content',
      isAr
        ? 'هذه الصفحة تجمع بين الحاسبات الصحية، مكتبة بروتوكولات الإصابات، ومقالات تعليمية تساعد الزائر على فهم التعافي، التغذية، وتتبع التقدم.'
        : 'This page connects practical calculators, injury recovery protocols, and educational articles so visitors can understand rehab, nutrition, and measurable progress in one place.',
      sections,
    ),
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Active Rehab',
        url: absoluteUrl(`/${lang}/`),
        inLanguage: lang,
      },
    ],
  };
}

function calculatorsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/calculators`,
    lang,
    title: isAr ? 'حاسبات التغذية والعلاج الطبيعي' : 'Clinical calculators for nutrition and rehab',
    description: isAr
      ? 'حاسبات BMI والسعرات والبروتين والماء والماكروز لدعم المتابعة اليومية والتعافي.'
      : 'BMI, calorie, protein, macro, and hydration calculators designed for rehab and nutrition follow-up.',
    body: layout(
      lang,
      isAr ? 'حاسبات' : 'Calculators',
      isAr ? 'حاسبات سريرية تساعدك على فهم الأرقام قبل اتخاذ قرار عملي' : 'Clinical calculators that help you understand the numbers before acting on them',
      isAr
        ? 'صفحة الحاسبات في Active Rehab تقدم أدوات لحساب BMI، احتياج البروتين، السعرات، الماكروز، واحتياج الماء، مع ربط النتائج بالمقالات ولوحة المتابعة.'
        : 'The calculators page includes BMI, protein, calorie, macro, and hydration tools, with links to related article guidance and follow-up pages.',
      [
        section(
          isAr ? 'أشهر الحاسبات' : 'Most-used calculators',
          `<ul>
            <li>${isAr ? 'مؤشر كتلة الجسم BMI' : 'BMI calculator'}</li>
            <li>${isAr ? 'السعرات اليومية وBMR وTDEE' : 'BMR and total daily calories'}</li>
            <li>${isAr ? 'احتياج البروتين والماء' : 'Protein and water intake'}</li>
            <li>${isAr ? 'الماكروز وعجز السعرات' : 'Macro split and calorie deficit'}</li>
          </ul>`,
        ),
        section(
          isAr ? 'روابط مفيدة' : 'Helpful next steps',
          `<ul class="link-list">
            <li><a href="/${lang}/insights">${isAr ? 'اقرأ المقالات المرتبطة' : 'Read the related articles'}</a></li>
            <li><a href="/${lang}/dashboard">${isAr ? 'افتح لوحة المتابعة' : 'Open the tracking dashboard'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'تصفح مكتبة الإصابات' : 'Browse the injury library'}</a></li>
          </ul>`,
        ),
      ],
    ),
  };
}

function calculatorDetailRoute(
  lang: Lang,
  calculator: (typeof CALCULATOR_PAGE_CONFIGS)[number],
): RouteDefinition {
  const isAr = lang === 'ar';
  const title = isAr ? calculator.titleAr : calculator.titleEn;
  const description = isAr ? calculator.descriptionAr : calculator.descriptionEn;

  return {
    path: `/${lang}/calculators/${calculator.slug}`,
    lang,
    title,
    description,
    body: layout(
      lang,
      isAr ? 'حاسبة سريرية' : 'Focused calculator',
      title,
      description,
      [
        section(
          isAr ? 'عن هذه الحاسبة' : 'About this calculator',
          `<ul>
            <li>${isAr ? 'وصول مباشر وفوري لحساب المؤشرات الدقيقة دون الحاجة لتصفح باقي الأقسام.' : 'Direct access to the matching calculator without browsing the full tool hub.'}</li>
            <li>${isAr ? 'معادلات معتمدة علمياً ومبنية على الأدلة لتقدير الاحتياجات بدقة.' : 'Evidence-based formulas and concise purpose statements for easier clinical reference.'}</li>
            <li>${isAr ? 'خطوات عملية وتوصيات لربط النتائج ببرامج التأهيل والأنظمة الغذائية المناسبة.' : 'Helpful next steps into diets, injuries, and personalized recovery guidance.'}</li>
          </ul>`,
        ),
        section(
          isAr ? 'أقسام وروابط ذات صلة' : 'Helpful next steps',
          `<ul class="link-list">
            <li><a href="/${lang}/calculators">${isAr ? 'العودة لجميع الحاسبات السريرية' : 'Back to the calculators hub'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'مكتبة بروتوكولات الإصابات' : 'Open the injury library'}</a></li>
            <li><a href="/${lang}/diets">${isAr ? 'دليل الأنظمة الغذائية العلاجية' : 'Review diet guides'}</a></li>
            <li><a href="/${lang}/insights">${isAr ? 'مقالات التغذية والتعافي الرياضي' : 'Read recovery and nutrition insights'}</a></li>
          </ul>`,
        ),
      ],
    ),
  };
}

function nutritionToolsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/tools/nutrition`,
    lang,
    title: isAr ? 'أدوات التغذية: قاعدة الأغذية وفحص التداخلات' : 'Nutrition tools: food database and interaction check',
    description: isAr
      ? 'ابحث في قاعدة الأغذية، احسب سعرات الوجبة، وافحص التداخلات بين الأدوية والعناصر الغذائية.'
      : 'Search the food database, total a meal calories, and check drug-nutrient interactions.',
    body: layout(
      lang,
      isAr ? 'أدوات التغذية' : 'Nutrition tools',
      isAr ? 'قاعدة أغذية وفحص تداخلات في صفحة واحدة' : 'A food database and an interaction check on one page',
      isAr
        ? 'صفحة أدوات التغذية تجمع قاعدة الأغذية القابلة للبحث وحساب سعرات الوجبة وفحص التداخلات بين الأدوية والعناصر الغذائية، والقيم فيها تقديرية للاستخدام التعليمي.'
        : 'The nutrition tools page brings together a searchable food database, meal calorie totals, and a drug-nutrient interaction check. Values are estimates for educational use.',
      [
        section(
          isAr ? 'إيه اللي هتلاقيه هنا' : 'What you will find',
          `<ul>
            <li>${isAr ? 'بحث في قاعدة الأغذية حسب الفئة' : 'Search the food database by category'}</li>
            <li>${isAr ? 'إضافة أصناف لوجبة وحساب إجمالي السعرات' : 'Add foods to a meal and total the calories'}</li>
            <li>${isAr ? 'فحص سريع للتداخلات بين الأدوية والعناصر' : 'A quick drug-nutrient interaction check'}</li>
          </ul>`,
        ),
        section(
          isAr ? 'روابط مفيدة' : 'Helpful next steps',
          `<ul class="link-list">
            <li><a href="/${lang}/calculators">${isAr ? 'الحاسبات والملف الصحي' : 'Calculators and health profile'}</a></li>
            <li><a href="/${lang}/diets">${isAr ? 'الأنظمة الغذائية' : 'Diets and regimens'}</a></li>
            <li><a href="/${lang}/insights">${isAr ? 'مقالات التغذية' : 'Nutrition articles'}</a></li>
          </ul>`,
        ),
      ],
    ),
  };
}

function insightsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const articles = getArticles(lang);
  return {
    path: `/${lang}/insights`,
    lang,
    title: isAr ? 'مقالات Active Rehab' : 'Active Rehab insights and articles',
    description: isAr
      ? 'مقالات عن التغذية العلاجية، التعافي، الألم، الحاسبات، وإدارة الوزن.'
      : 'Evidence-based articles about rehab nutrition, injury recovery, pain, calculators, and weight management.',
    body: layout(
      lang,
      isAr ? 'مقالات' : 'Insights',
      isAr ? 'مقالات تعليمية تغطي التعافي، التغذية، الألم، وإدارة الحمل التدريبي' : 'Educational articles on recovery, nutrition, pain, and training load',
      isAr
        ? `يوجد حاليًا ${articles.length} مقالًا منشورًا مع صفحات مستقلة لكل موضوع لسهولة الفهرسة والوصول من محركات البحث.`
        : `There are currently ${articles.length} published articles, each with its own standalone page for better discovery and indexing.`,
      [
        section(
          isAr ? 'كل المقالات' : 'All articles',
          `<div class="grid two">${articles
            .map(
              (article) => `<article class="card">
                <h2><a href="/${lang}/insights/${article.slug}">${text(article.title)}</a></h2>
                <p class="meta">${text(article.category)} · ${escapeHtml(article.date)}</p>
                <p>${text(article.excerpt)}</p>
              </article>`,
            )
            .join('')}</div>`,
        ),
      ],
    ),
  };
}

function articleRoute(lang: Lang, article: ReturnType<typeof getArticles>[number]): RouteDefinition {
  const isAr = lang === 'ar';
  const articlePath = `/${lang}/insights/${article.slug}`;
  const articleUrl = absoluteUrl(articlePath);
  return {
    path: articlePath,
    lang,
    title: decodeMojibake(article.title),
    description: decodeMojibake(article.excerpt),
    body: layout(
      lang,
      isAr ? 'مقالة تعليمية' : 'Educational article',
      decodeMojibake(article.title),
      `<span class="meta">${text(article.category)} · ${escapeHtml(article.date)}</span><br />${text(article.excerpt)}`,
      [
        section(isAr ? 'محتوى المقال' : 'Article content', buildArticleSections(article.content)),
        section(
          isAr ? 'روابط داخلية مرتبطة' : 'Related internal links',
          `<ul class="link-list">
            <li><a href="/${lang}/insights">${isAr ? 'كل المقالات' : 'All articles'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'مكتبة الإصابات' : 'Injury protocol library'}</a></li>
            <li><a href="/${lang}/diets">${isAr ? 'أنواع الدايت والأنظمة الغذائية' : 'Diet and regimen guides'}</a></li>
            <li><a href="/${lang}/calculators">${isAr ? 'حاسبات التغذية والعلاج الطبيعي' : 'Clinical calculators'}</a></li>
          </ul>`,
        ),
      ],
    ),
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: decodeMojibake(article.title),
        description: decodeMojibake(article.excerpt),
        datePublished: article.date,
        dateModified: article.date,
        inLanguage: lang,
        url: articleUrl,
        author: {'@type': 'Organization', name: 'Active Rehab'},
        publisher: {'@type': 'Organization', name: 'Active Rehab'},
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isAr ? 'الرئيسية' : 'Home',
            item: absoluteUrl(`/${lang}/`),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isAr ? 'المقالات' : 'Insights',
            item: absoluteUrl(`/${lang}/insights`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: decodeMojibake(article.title),
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

function injuriesRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const injuries = getCanonicalInjuries();
  const regions = Array.from(new Set(injuries.map((injury) => injury.bodyRegion))).sort();

  return {
    path: `/${lang}/injuries`,
    lang,
    title: isAr ? 'مكتبة بروتوكولات الإصابات والتعافي' : 'Injury protocol library',
    description: isAr
      ? `صفحات مستقلة لـ ${injuries.length} بروتوكول إصابة مع مراحل التعافي السريري والتمارين والتغذية.`
      : `Standalone injury pages with rehab stages, exercises, nutrition guidance, and recovery timelines for ${injuries.length} conditions.`,
    body: layout(
      lang,
      isAr ? 'إصابات وتعافي' : 'Injury recovery',
      isAr ? 'مكتبة الإصابات وبروتوكولات التأهيل الشاملة' : 'Comprehensive Injury Protocol Library',
      isAr
        ? `تضم المكتبة ${injuries.length} صفحة إصابة تغطي الأعراض الشائعة، مراحل التعافي، التمارين، والتركيز الغذائي لمختلف مناطق الجسم.`
        : `The library includes ${injuries.length} dedicated injury protocols covering symptoms, staged exercises, nutrition focus, and recovery progression.`,
      regions.map((region) => {
        const regionInjuries = injuries.filter((item) => item.bodyRegion === region);
        const localizedRegion = isAr
          ? translateInjury(
              {
                slugOrId: '',
                nameEn: '',
                category: 'Joint',
                regionEn: region,
                overviewEn: '',
              },
              'ar',
            ).bodyRegion
          : region;

        return section(
          isAr ? `إصابات ${localizedRegion} (${regionInjuries.length})` : `${region} Injuries (${regionInjuries.length})`,
          `<div class="grid two">${regionInjuries
            .map((injury) => {
              const injuryTrans = translateInjury(
                {
                  slugOrId: injury.id.replace(/_/g, '-'),
                  nameEn: injury.name,
                  category: injury.category,
                  regionEn: injury.bodyRegion,
                  overviewEn: injury.overview,
                },
                lang,
              );
              const displayName = isAr ? decodeMojibake(injuryTrans.name) : injury.name;
              const displayCategory = isAr ? injuryTrans.category : injury.category;
              return `<article class="card">
                <h3><a href="${getInjuryPath(injury, lang)}">${escapeHtml(displayName)}</a></h3>
                <p class="meta">${escapeHtml(displayCategory)} · ${escapeHtml(localizedRegion)}</p>
                <p>${escapeHtml(text(getLocalizedOverview(injury, lang)))}</p>
              </article>`;
            })
            .join('')}</div>`,
        );
      }),
    ),
  };
}

function injuryRoute(lang: Lang, injury: InjuryProtocol): RouteDefinition {
  const isAr = lang === 'ar';
  const injuryTranslation = translateInjury(
    {
      slugOrId: injury.id.replace(/_/g, '-'),
      nameEn: injury.name,
      category: injury.category,
      regionEn: injury.bodyRegion,
      overviewEn: injury.overview,
    },
    lang,
  );
  const localizedName = injuryTranslation.name;
  const localizedBodyRegion = injuryTranslation.bodyRegion;
  const localizedCategory = injuryTranslation.category;
  const relatedArticles = getArticles(lang).slice(0, 3);
  const localizedDescription = isAr
    ? `دليل عملي لإصابة ${localizedName} يشمل الأعراض الشائعة، مراحل التعافي، التمارين المناسبة، والتركيز الغذائي المرتبط بـ ${localizedBodyRegion}.`
    : `${injury.name} recovery guide covering common symptoms, staged rehab, exercise focus, and nutrition considerations for the ${injury.bodyRegion.toLowerCase()}.`;

  const injuryPath = getInjuryPath(injury, lang);
  const injuryUrl = absoluteUrl(injuryPath);
  const fallbackFaqItems = [
    {
      q: isAr ? 'ما هو الهدف الأساسي من هذا البروتوكول؟' : 'What is the main goal of this protocol?',
      a: isAr
        ? 'التدرج الآمن في التحميل وإعادة الأنسجة لطبيعتها لتجنب الإصابة مرة أخرى.'
        : 'Gradual safe loading and restoring tissue capacity to prevent re-injury.',
    },
    {
      q: isAr ? 'متى أراجع طبيبًا؟' : 'When should I see a doctor?',
      a: isAr
        ? 'إذا زاد الألم بشكل حاد، أو ظهر تورم مفاجئ، أو عدم استقرار ملحوظ في المفصل.'
        : 'If you experience sharp pain, sudden swelling, or noticeable joint instability.',
    },
  ];
  const faqItems = injury.pageContent?.faq?.length ? injury.pageContent.faq : fallbackFaqItems;

  const allCanonical = getCanonicalInjuries();
  const relatedInjuries = allCanonical
    .filter(
      (other) =>
        other.id !== injury.id &&
        (other.bodyRegion === injury.bodyRegion || other.category === injury.category),
    )
    .slice(0, 4);

  const sections = [
    section(
      isAr ? 'ملخص الحالة والتعافي' : 'Condition Summary & Rehab',
      `<p><strong>${isAr ? 'التصنيف:' : 'Category:'}</strong> ${text(localizedCategory)}</p>
       <p><strong>${isAr ? 'المنطقة:' : 'Body region:'}</strong> ${text(localizedBodyRegion)}</p>
       <p><strong>${isAr ? 'شائع في:' : 'Common in:'}</strong> ${formatList(getLocalizedCommonIn(lang, injury.commonIn), isAr ? '، ' : ', ')}</p>
       ${injury.rehabSummary ? `<p><strong>${isAr ? 'ملخص خطة التأهيل:' : 'Rehab summary:'}</strong> ${text(injury.rehabSummary)}</p>` : ''}`,
    ),
  ];

  if (injury.redFlags?.length) {
    sections.push(
      section(
        isAr ? 'علامات التحذير والمحاذير (Red Flags)' : 'Safety Notes & Red Flags',
        `<ul>${translateClinicalList(injury.redFlags, 'redFlags', lang).map((flag) => `<li>${text(flag)}</li>`).join('')}</ul>`,
      ),
    );
  }

  sections.push(
    section(
      isAr ? 'مراحل التعافي والتمارين' : 'Recovery Phases & Exercises',
      injury.phases
        .map((phase) => {
          const exerciseList = phase.exercisePlans?.length
            ? `<div class="grid two" style="margin-top:12px">${phase.exercisePlans
                .map(
                  (plan) => `<div class="card" style="margin-top:8px;padding:12px">
                    <strong>${escapeHtml(plan.label)}</strong>
                    <p class="meta" style="margin:4px 0">${plan.sets ? `${isAr ? 'المجموعات:' : 'Sets:'} ${escapeHtml(plan.sets)} · ` : ''}${plan.reps ? `${isAr ? 'التكرار:' : 'Reps:'} ${escapeHtml(plan.reps)}` : ''}</p>
                  </div>`,
                )
                .join('')}</div>`
            : phase.exercises?.length
              ? `<ul>${phase.exercises.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
              : '';

          const avoidSection = phase.prohibitedMovements?.length
            ? `<p><strong>${isAr ? 'حركات ومحاذير يُنصح بتجنبها:' : 'Movements to avoid:'}</strong> ${formatList(phase.prohibitedMovements, isAr ? '، ' : ', ')}</p>`
            : '';

          const supplementSection = phase.supplements?.length
            ? `<p><strong>${isAr ? 'المكملات الداعمة:' : 'Supplements:'}</strong> ${phase.supplements
                .map((s) => `${escapeHtml(s.name)} (${escapeHtml(s.dose)})`)
                .join(isAr ? '، ' : ', ')}</p>`
            : '';

          return `<div class="card">
            <h3>${text(getPhaseLabel(phase, lang))} <span class="meta">(${text(phase.duration)})</span></h3>
            <p><strong>${isAr ? 'الأهداف:' : 'Goals:'}</strong> ${formatList(getPhaseGoals(phase, lang), isAr ? '، ' : ', ')}</p>
            ${exerciseList ? `<p><strong>${isAr ? 'التمارين المقترحة لهذه المرحلة:' : 'Prescribed phase exercises:'}</strong></p>${exerciseList}` : ''}
            ${avoidSection}
            <p><strong>${isAr ? 'التركيز الغذائي:' : 'Nutrition focus:'}</strong> ${formatList(getPhaseNutritionFocus(phase, lang), isAr ? '، ' : ', ')}</p>
            ${supplementSection}
            <p><strong>${isAr ? 'أمثلة الوجبات:' : 'Meal examples:'}</strong> ${text(getPhaseBreakfast(phase, lang))} / ${text(phase.meals.lunch)} / ${text(phase.meals.dinner)}</p>
          </div>`;
        })
        .join(''),
    ),
  );

  if (faqItems.length) {
    sections.push(
      section(
        isAr ? 'الأسئلة الشائعة حول الإصابة والتعافي' : 'Frequently Asked Questions',
        `<div class="grid">${faqItems
          .map(
            (item) => `<div class="card" style="margin-top:12px">
              <h3>${text(item.q)}</h3>
              <p>${text(item.a)}</p>
            </div>`,
          )
          .join('')}</div>`,
      ),
    );
  }

  if (relatedInjuries.length) {
    sections.push(
      section(
        isAr ? 'بروتوكولات وإصابات مرتبطة' : 'Related Injury Protocols',
        `<div class="grid two">${relatedInjuries
          .map((rel) => {
            const relTrans = translateInjury(
              {
                slugOrId: rel.id.replace(/_/g, '-'),
                nameEn: rel.name,
                category: rel.category,
                regionEn: rel.bodyRegion,
                overviewEn: rel.overview,
              },
              lang,
            );
            const relName = isAr ? decodeMojibake(relTrans.name) : rel.name;
            return `<article class="card">
              <h3><a href="${getInjuryPath(rel, lang)}">${escapeHtml(relName)}</a></h3>
              <p class="meta">${escapeHtml(isAr ? relTrans.category : rel.category)} · ${escapeHtml(isAr ? relTrans.bodyRegion : rel.bodyRegion)}</p>
              <p>${escapeHtml(text(getLocalizedOverview(rel, lang)))}</p>
            </article>`;
          })
          .join('')}</div>`,
      ),
    );
  }

  sections.push(
    section(
      isAr ? 'روابط مفيدة مرتبطة بالتعافي' : 'Helpful recovery links',
      `<ul class="link-list">
        <li><a href="/${lang}/calculators">${isAr ? 'حاسبات البروتين والسعرات والماء' : 'Protein, calorie, and hydration calculators'}</a></li>
        <li><a href="/${lang}/diets">${isAr ? 'أنواع الدايت المناسبة للتعافي' : 'Diet styles that support recovery'}</a></li>
        <li><a href="/${lang}/insights">${isAr ? 'مقالات تعليمية عن الألم والتعافي' : 'Articles about pain, nutrition, and recovery'}</a></li>
      </ul>
      <div class="grid two">${relatedArticles
        .map(
          (article) => `<article class="card">
            <h3><a href="/${lang}/insights/${article.slug}">${text(article.title)}</a></h3>
            <p>${text(article.excerpt)}</p>
          </article>`,
        )
        .join('')}</div>`,
    ),
  );

  return {
    path: injuryPath,
    lang,
    title: isAr ? `${decodeMojibake(localizedName)} | بروتوكول التعافي` : `${injury.name} recovery protocol`,
    description: localizedDescription,
    body: layout(
      lang,
      isAr ? 'بروتوكول إصابة' : 'Injury protocol',
      decodeMojibake(localizedName),
      text(getLocalizedOverview(injury, lang)),
      sections,
    ),
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: decodeMojibake(localizedName),
        description: localizedDescription,
        url: injuryUrl,
        inLanguage: lang,
        about: {
          '@type': 'MedicalCondition',
          name: decodeMojibake(localizedName),
          bodyLocation: decodeMojibake(localizedBodyRegion),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isAr ? 'الرئيسية' : 'Home',
            item: absoluteUrl(`/${lang}/`),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isAr ? 'الإصابات' : 'Injuries',
            item: absoluteUrl(`/${lang}/injuries`),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: decodeMojibake(localizedName),
            item: injuryUrl,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: decodeMojibake(item.q),
          acceptedAnswer: {
            '@type': 'Answer',
            text: decodeMojibake(item.a),
          },
        })),
      },
    ],
  };
}

function dietsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/diets`,
    lang,
    title: isAr ? 'أنواع الدايت والأنظمة الغذائية' : 'Diet and regimen types',
    description: isAr
      ? 'شرح لأنواع الدايت الأكثر شيوعًا مع الأهداف والمبادئ والملاحظات العملية.'
      : 'Detailed explanations of common diet styles with goals, principles, practical notes, and example meals.',
    body: layout(
      lang,
      isAr ? 'أنظمة غذائية' : 'Diet guides',
      isAr ? 'أنواع الدايت والريجيم مع شرح واضح وملاحظات عملية' : 'Diet and regimen types explained with practical context',
      isAr
        ? 'تشرح هذه الصفحة الأنظمة الغذائية الشائعة مثل الدايت المضاد للالتهاب، البروتين العالي، العجز الحراري، المتوسط، النباتي، وغيرها مع ملاحظات تتعلق بالتعافي.'
        : 'This page explains common diet approaches such as anti-inflammatory eating, high-protein rehab nutrition, calorie deficit, Mediterranean, and plant-based plans.',
      [
        section(
          isAr ? 'أنواع موجودة في الصفحة' : 'Included diet types',
          `<div class="grid two">${dietRegimensCatalog
            .map(
              (item) => `<article class="card">
                <h3>${text(isAr ? item.title.ar : item.title.en)}</h3>
                <p>${text(isAr ? item.summary.ar : item.summary.en)}</p>
                <p><strong>${isAr ? 'الأهداف:' : 'Goals:'}</strong> ${(isAr ? item.goals.ar : item.goals.en).map(text).join(', ')}</p>
              </article>`,
            )
            .join('')}</div>`,
        ),
        section(
          isAr ? 'تنقل داخلي مفيد' : 'Helpful internal navigation',
          `<ul class="link-list">
            <li><a href="/${lang}/calculators">${isAr ? 'ارجع للحاسبات' : 'Go back to calculators'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'تصفح مكتبة الإصابات' : 'Browse injury pages'}</a></li>
            <li><a href="/${lang}/insights">${isAr ? 'اقرأ المقالات التعليمية' : 'Read educational articles'}</a></li>
          </ul>`,
        ),
      ],
    ),
  };
}

function dietDetailRoute(lang: Lang, diet: (typeof dietRegimensCatalog)[number]): RouteDefinition {
  const isAr = lang === 'ar';
  const title = isAr ? diet.title.ar : diet.title.en;
  const summary = isAr ? diet.summary.ar : diet.summary.en;
  const goals = isAr ? diet.goals.ar : diet.goals.en;
  const principles = isAr ? diet.keyPrinciples.ar : diet.keyPrinciples.en;
  const practicalGuide = isAr ? diet.practicalGuide.ar : diet.practicalGuide.en;
  const cautions = isAr ? diet.cautions.ar : diet.cautions.en;
  const exampleDay = diet.exampleDay;

  return {
    path: `/${lang}/diets/${diet.id}`,
    lang,
    title: `${decodeMojibake(title)} | Active Rehab`,
    description: decodeMojibake(summary),
    body: layout(
      lang,
      isAr ? 'دليل غذائي' : 'Diet guide',
      title,
      summary,
      [
        section(
          isAr ? 'الأهداف' : 'Goals',
          `<ul>${goals.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`,
        ),
        section(
          isAr ? 'المبادئ الأساسية' : 'Key principles',
          `<ul>${principles.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`,
        ),
        section(
          isAr ? 'تطبيق عملي' : 'Practical guide',
          `<ul>${practicalGuide.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`,
        ),
        section(
          isAr ? 'مثال يوم غذائي' : 'Example day',
          `<ul>
            <li><strong>${isAr ? 'الإفطار' : 'Breakfast'}:</strong> ${text(isAr ? exampleDay.breakfast.ar : exampleDay.breakfast.en)}</li>
            <li><strong>${isAr ? 'الغداء' : 'Lunch'}:</strong> ${text(isAr ? exampleDay.lunch.ar : exampleDay.lunch.en)}</li>
            <li><strong>${isAr ? 'العشاء' : 'Dinner'}:</strong> ${text(isAr ? exampleDay.dinner.ar : exampleDay.dinner.en)}</li>
            ${
              exampleDay.snack
                ? `<li><strong>${isAr ? 'وجبة خفيفة' : 'Snack'}:</strong> ${text(isAr ? exampleDay.snack.ar : exampleDay.snack.en)}</li>`
                : ''
            }
          </ul>`,
        ),
        section(
          isAr ? 'تنبيهات ومحاذير' : 'Cautions',
          `<ul>${cautions.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`,
        ),
      ],
    ),
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: decodeMojibake(title),
        description: decodeMojibake(summary),
        url: absoluteUrl(`/${lang}/diets/${diet.id}`),
      },
    ],
  };
}

function exercisesRoute(lang: Lang, slug?: (typeof EXERCISE_FINDER_STATIC_SLUGS)[number]): RouteDefinition {
  const isAr = lang === 'ar';
  const pageTitle = slug
    ? isAr
      ? `تمارين ${EXERCISE_FINDER_STATIC_ARABIC_LABELS[slug] || slug}`
      : `${EXERCISE_FINDER_STATIC_LABELS[slug] || slug} exercises`
    : isAr
      ? 'دليل ومكتبة التمارين'
      : 'Exercise Finder & Library';
  const pageDescription = slug
    ? isAr
      ? `دليل شامل لتمارين ${EXERCISE_FINDER_STATIC_ARABIC_LABELS[slug] || slug} يشمل التشريح، التمارين المركبة والعزل، وبرامج التأهيل والتقوية.`
      : `Comprehensive guide for ${EXERCISE_FINDER_STATIC_LABELS[slug]?.toLowerCase() || slug} exercises covering anatomy, compound and isolation moves, and weekly training volume.`
    : isAr
      ? 'دليل التمارين الشامل، يربط بين مكتبة التمارين ومختلف المجموعات العضلية والأنظمة التدريبية والتأهيل.'
      : 'Comprehensive exercise hub connecting muscle regions, movement patterns, workout systems, and rehab pathways.';

  const allMuscleLinks = EXERCISE_FINDER_STATIC_SLUGS.map((item) => ({
    href: `/${lang}/exercises/${normalizeExerciseUrlSlug(item)}`,
    label: isAr
      ? `تمارين ${EXERCISE_FINDER_STATIC_ARABIC_LABELS[item] || item}`
      : `${EXERCISE_FINDER_STATIC_LABELS[item] || item} exercises`,
  }));

  const sections = slug
    ? [
        section(
          isAr ? 'إرشادات التدريب والتأهيل' : 'Training & Rehab Guidelines',
          `<ul>
            <li>${isAr ? 'يُنصح باختيار 2 إلى 4 تمارين متنوعة تشمل الزوايا المختلفة للحركة للحصول على أفضل تحفيز عضلي وتأهيلي.' : 'Select 2 to 4 exercises targeting different angles of the movement for balanced strength and joint stability.'}</li>
            <li>${isAr ? 'الحجم التدريبي الأسبوعي: من 8 إلى 16 مجموعة أسبوعياً مقسمة على 2 إلى 3 جلسات لتحقيق التعافي الأمثل.' : 'Recommended weekly volume: 8 to 16 sets split across 2 to 3 sessions for optimal recovery and hypertrophy.'}</li>
            <li>${isAr ? 'في حالات التأهيل بعد الإصابة، ابدأ دائمًا بالتمارين متساوية القياس (Isometric) قبل الانتقال للتحميل الديناميكي.' : 'For post-injury rehab, begin with isometric holds before progressing to isotonic dynamic loading.'}</li>
          </ul>`,
        ),
        section(
          isAr ? 'جميع المجموعات العضلية' : 'All Muscle Groups',
          `<div class="grid two">${allMuscleLinks
            .map((item) => `<article class="card"><h3><a href="${item.href}">${item.label}</a></h3></article>`)
            .join('')}</div>`,
        ),
        section(
          isAr ? 'روابط الأنظمة والخطط' : 'Related Systems & Plans',
          `<ul class="link-list">
            <li><a href="/${lang}/exercises/systems">${isAr ? 'أنظمة وتقسيمات التمارين' : 'Workout splits & systems'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'بروتوكولات إصابات المفاصل والعضلات' : 'Injury recovery protocols'}</a></li>
            <li><a href="/${lang}/exercises">${isAr ? 'العودة لدليل التمارين الرئيسي' : 'Back to main exercise finder'}</a></li>
          </ul>`,
        ),
      ]
    : [
        section(
          isAr ? 'تصفح حسب المجموعة العضلية' : 'Browse by Muscle Region',
          `<div class="grid two">${allMuscleLinks
            .map((item) => `<article class="card"><h3><a href="${item.href}">${item.label}</a></h3></article>`)
            .join('')}</div>`,
        ),
        section(
          isAr ? 'أنظمة التمرين والتقسيمات' : 'Workout Systems',
          `<ul class="link-list">
            <li><a href="/${lang}/exercises/systems">${isAr ? 'عرض جميع أنظمة التمرين (Push-Pull-Legs, Upper-Lower, Full Body)' : 'View all training systems (Push-Pull-Legs, Upper-Lower, Full Body)'}</a></li>
            <li><a href="/${lang}/calculators">${isAr ? 'حاسبات التغذية والبروتين وحساب السعرات' : 'Nutrition, protein, and calorie calculators'}</a></li>
            <li><a href="/${lang}/injuries">${isAr ? 'مكتبة بروتوكولات الإصابات الرياضية' : 'Sports injury recovery library'}</a></li>
          </ul>`,
        ),
      ];

  return {
    path: slug ? `/${lang}/exercises/${normalizeExerciseUrlSlug(slug)}` : `/${lang}/exercises`,
    lang,
    title: pageTitle,
    description: pageDescription,
    body: layout(lang, isAr ? 'دليل التمارين' : 'Exercise finder', pageTitle, pageDescription, sections),
  };
}

function exerciseSystemsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/exercises/systems`,
    lang,
    title: isAr ? 'أنظمة التمارين' : 'Training systems',
    description: isAr ? 'فهرس لأنظمة التمارين المختلفة مع مقارنات وروابط إلى الخطط الأسبوعية وصفحات التمارين.' : 'Index of training systems with comparisons, weekly plans, and links to related exercise pages.',
    body: layout(
      lang,
      isAr ? 'أنظمة التمارين' : 'Training systems',
      isAr ? 'صفحات أنظمة التمرين' : 'Workout system pages',
      isAr ? 'افتح كل نظام في صفحة مستقلة لفهم الفكرة العامة والفروق بين التقسيمات والخطة الأسبوعية المرتبطة.' : 'Open each system in its own page to understand the split, comparisons, and linked weekly plan.',
      [
        section(
          isAr ? 'الأنظمة المتاحة' : 'Available systems',
          `<ul class="link-list">${TRAINING_SYSTEMS.map((system) => `<li><a href="/${lang}/exercises/systems/${system.id}">${text(isAr ? system.titleAr : system.title)}</a></li>`).join('')}</ul>`,
        ),
      ],
    ),
  };
}

function exerciseSystemDetailRoute(lang: Lang, system: (typeof TRAINING_SYSTEMS)[number]): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/exercises/systems/${system.id}`,
    lang,
    title: text(isAr ? system.titleAr : system.title),
    description: text(isAr ? system.summaryAr : system.summary),
    body: layout(
      lang,
      isAr ? 'نظام تدريبي' : 'Training system',
      text(isAr ? system.titleAr : system.title),
      text(isAr ? system.summaryAr : system.summary),
      [
        section(
          isAr ? 'ملامح النظام' : 'System highlights',
          `<ul>
            <li>${text(isAr ? system.frequencyAr : system.frequency)}</li>
            <li>${text(isAr ? system.splitAr : system.split)}</li>
            <li>${text(isAr ? system.idealForAr : system.idealFor)}</li>
          </ul>`,
        ),
        section(
          isAr ? 'روابط المناطق العضلية' : 'Linked muscle regions',
          `<ul class="link-list">${system.muscleGroups.map((group) => `<li><a href="/${lang}/exercises/${group}">${isAr ? text(EXERCISE_FINDER_STATIC_ARABIC_LABELS[group]) : text(EXERCISE_FINDER_STATIC_LABELS[group])}</a></li>`).join('')}</ul>`,
        ),
      ],
    ),
  };
}
function infoPageRoute(lang: Lang, page: 'about' | 'contact' | 'privacy' | 'terms' | 'cookies' | 'disclaimer' | 'attribution'): RouteDefinition {
  const isAr = lang === 'ar';

  const config = {
    about: {
      title: isAr ? 'من نحن' : 'About Active Rehab',
      description: isAr
        ? 'تعرّف على Active Rehab ورسالة الموقع التعليمية وكيف تم بناء أدواته في التغذية والعلاج الطبيعي.'
        : 'Learn about Active Rehab, its educational purpose, and how its clinical calculators and nutrition tools are built.',
      eyebrow: isAr ? 'About the platform' : 'About the platform',
      heading: isAr ? 'معلومات عن Active Rehab' : 'About Active Rehab',
      intro: isAr
        ? 'Active Rehab منصة تعليمية تجمع بين العلاج الطبيعي والتغذية العلاجية والحاسبات العملية.'
        : 'Active Rehab is an educational platform combining rehab, clinical nutrition, and practical health calculators.',
      sections: [
        section(
          isAr ? 'ماذا يقدم الموقع؟' : 'What the site offers',
          isAr
            ? '<p>يوفر الموقع حاسبات صحية، مكتبة إصابات، مقالات تعليمية، وأدلة تساعد الزائر على فهم التعافي والتغذية وتتبع التقدم.</p>'
            : '<p>The site offers health calculators, an injury library, educational articles, and practical guidance for recovery and nutrition.</p>',
        ),
      ],
    },
    contact: {
      title: isAr ? 'اتصل بنا' : 'Contact',
      description: isAr
        ? 'طرق التواصل مع Active Rehab للاستفسارات العامة والتعاون والملاحظات.'
        : 'Ways to contact Active Rehab for general questions, collaboration, or feedback.',
      eyebrow: isAr ? 'التواصل' : 'Contact',
      heading: isAr ? 'تواصل مع Active Rehab' : 'Contact Active Rehab',
      intro: isAr
        ? 'للاستفسارات العامة أو الملاحظات أو التعاون، يمكنك التواصل عبر البريد الإلكتروني.'
        : 'For general questions, feedback, or collaboration requests, you can reach out by email.',
      sections: [
        section(
          isAr ? 'البريد الإلكتروني' : 'Email',
          isAr ? '<p><a href="mailto:physionutritionofficial@gmail.com">راسلنا عبر البريد</a></p>' : '<p><a href="mailto:physionutritionofficial@gmail.com">Email us</a></p>',
        ),
      ],
    },
    privacy: {
      title: isAr ? 'سياسة الخصوصية' : 'Privacy Policy',
      description: isAr
        ? 'سياسة خصوصية Active Rehab الخاصة بالحاسبات والمحتوى التعليمي والكوكيز والموافقة الإعلانية.'
        : 'Active Rehab privacy policy for calculators, educational content, cookies, and advertising consent.',
      eyebrow: isAr ? 'الخصوصية' : 'Privacy',
      heading: isAr ? 'سياسة الخصوصية' : 'Privacy Policy',
      intro: isAr
        ? 'توضح هذه الصفحة كيف يتم التعامل مع البيانات المحدودة والتفضيلات وخيارات الموافقة.'
        : 'This page explains how limited site data, preferences, and consent choices are handled on the platform.',
      sections: [
        section(
          isAr ? 'أبرز النقاط' : 'Key points',
          isAr
            ? '<ul><li>معظم مدخلات الحاسبات تتم معالجتها محليًا.</li><li>يتم حفظ تفضيلات مثل اللغة والمظهر والموافقة.</li><li>التقنيات الاختيارية لا تفعل إلا بعد القبول.</li></ul>'
            : '<ul><li>Most calculator inputs are processed locally.</li><li>Preferences such as language, theme, and consent are stored in the browser.</li><li>Optional technologies are enabled only after consent.</li></ul>',
        ),
      ],
    },
    terms: {
      title: isAr ? 'الشروط والأحكام' : 'Terms of Service',
      description: isAr
        ? 'شروط استخدام Active Rehab لحاسبات العلاج الطبيعي وأدوات التغذية العلاجية.'
        : 'Active Rehab terms for using physical therapy calculators and clinical nutrition tools.',
      eyebrow: isAr ? 'الشروط' : 'Terms',
      heading: isAr ? 'الشروط والأحكام' : 'Terms of Service',
      intro: isAr
        ? 'باستخدامك للمنصة، فأنت تستخدم أدوات تعليمية وليست بديلاً عن الرعاية الطبية.'
        : 'By using the platform, you agree that the tools are educational and do not replace professional care.',
      sections: [
        section(
          isAr ? 'أهم الشروط' : 'Main terms',
          isAr
            ? '<ul><li>النتائج استرشادية وتقديرية.</li><li>المنصة لا تقدم تشخيصًا أو علاجًا.</li><li>يُمنع إساءة استخدام الخدمة.</li></ul>'
            : '<ul><li>Outputs are estimates for educational use.</li><li>The platform does not provide diagnosis or treatment.</li><li>Misuse or disruption of the service is not allowed.</li></ul>',
        ),
      ],
    },
    cookies: {
      title: isAr ? 'سياسة الكوكيز' : 'Cookie Policy',
      description: isAr
        ? 'سياسة الكوكيز في Active Rehab الخاصة بالتفضيلات والموافقة والتحليلات والإعلانات.'
        : 'Active Rehab cookie policy covering essential preferences, consent choices, analytics, and advertising cookies.',
      eyebrow: isAr ? 'الكوكيز' : 'Cookies',
      heading: isAr ? 'سياسة الكوكيز' : 'Cookie Policy',
      intro: isAr
        ? 'توضح هذه الصفحة كيف يستخدم الموقع الكوكيز والتخزين المحلي.'
        : 'This page describes how the site uses cookies and local storage for preferences, consent, and optional technologies.',
      sections: [
        section(
          isAr ? 'أهم الاستخدامات' : 'Main uses',
          isAr
            ? '<ul><li>حفظ تفضيلات اللغة والمظهر.</li><li>تذكر اختيارات الموافقة.</li><li>التقنيات الاختيارية تعمل فقط بعد القبول.</li></ul>'
            : '<ul><li>Remember language and theme preferences.</li><li>Store consent choices.</li><li>Enable optional analytics or ads only after consent.</li></ul>',
        ),
      ],
    },
    attribution: {
      title: isAr ? 'الحقوق والنسب' : 'Attribution & Media Credits',
      description: isAr
        ? 'مصادر وتراخيص الصور التشريحية والوسائط المستخدمة في Active Rehab.'
        : 'Sources and licenses for the anatomical images and media used in Active Rehab.',
      eyebrow: isAr ? 'الحقوق' : 'Credits',
      heading: isAr ? 'الحقوق والنسب' : 'Attribution & Media Credits',
      intro: isAr
        ? 'الرسوم التشريحية من ويكيميديا كومنز برخص حرة مع ذكر المؤلف والرخصة والمصدر.'
        : 'Anatomical illustrations come from Wikimedia Commons under free licenses with author, license, and source listed.',
      sections: [
        section(
          isAr ? 'ما الذي تجده هنا؟' : 'What you will find',
          isAr
            ? '<p>قائمة كاملة بالصور التشريحية مع المؤلف والرخصة ورابط المصدر، إضافة إلى ملاحظات عن مصغرات التمارين وفيديوهات يوتيوب المضمنة.</p>'
            : '<p>A full list of anatomical images with author, license, and source link, plus notes on exercise thumbnails and embedded YouTube videos.</p>',
        ),
      ],
    },
    disclaimer: {
      title: isAr ? 'إخلاء المسؤولية الطبي' : 'Medical Disclaimer',
      description: isAr
        ? 'إخلاء المسؤولية الطبي لمنصة Active Rehab وحاسبات العلاج الطبيعي والتغذية العلاجية.'
        : 'Medical disclaimer for Active Rehab physical therapy calculators and clinical nutrition tools.',
      eyebrow: isAr ? 'إخلاء المسؤولية' : 'Disclaimer',
      heading: isAr ? 'إخلاء المسؤولية الطبي' : 'Medical Disclaimer',
      intro: isAr
        ? 'المحتوى والحاسبات لأغراض تعليمية فقط ولا تُعد بديلاً عن التقييم الطبي.'
        : 'All content and calculator outputs are educational only and do not replace medical assessment.',
      sections: [
        section(
          isAr ? 'تنبيه مهم' : 'Important notice',
          isAr
            ? '<ul><li>النتائج تقديرية وليست تشخيصًا.</li><li>يجب استشارة مختص في الحالات الطبية أو الإصابات.</li></ul>'
            : '<ul><li>Results are estimates and not a diagnosis.</li><li>Consult a licensed professional for injuries, symptoms, or special medical circumstances.</li></ul>',
        ),
      ],
    },
  }[page];

  const thin = ['privacy', 'terms', 'cookies', 'disclaimer'].includes(page);
  return {
    path: `/${lang}/${page}`,
    lang,
    title: config.title,
    description: config.description,
    noIndex: thin,
    body: layout(lang, config.eyebrow, config.heading, config.intro, config.sections),
  };
}
function anatomyRoute(lang: Lang): RouteDefinition {
  const ar = lang === 'ar';
  const muscles = Object.values((musclesLibraryData as unknown as {muscles: Record<string, MuscleRecord>}).muscles);
  const byRegion = Object.keys(MUSCLE_REGION_LABEL).map((region) => ({
    region,
    label: ar ? MUSCLE_REGION_LABEL[region].ar : MUSCLE_REGION_LABEL[region].en,
    items: muscles.filter((muscle) => muscle.region === region),
  }));
  const muscleLists = byRegion
    .filter((group) => group.items.length)
    .map(
      (group) =>
        `<h3>${escapeHtml(group.label)}</h3><ul class="link-list">${group.items
          .map(
            (muscle) =>
              `<li><a href="/${lang}/anatomy/${muscle.slug}">${escapeHtml(
                ar && muscle.name_ar ? muscle.name_ar : muscle.name,
              )}</a></li>`,
          )
          .join('')}</ul>`,
    )
    .join('');
  return {
    path: `/${lang}/anatomy`,
    lang,
    title: ar ? 'مكتبة التشريح والتمارين | Active Rehab' : 'Anatomy and exercise library | Active Rehab',
    description: ar
      ? 'مكتبة تعليمية للعضلات والتشريح الوظيفي والبحث عن التمارين حسب المنطقة.'
      : 'Educational anatomy library: muscles by region with origin, insertion, action and rehab exercises.',
    body: layout(
      lang,
      ar ? 'مكتبة تعليمية' : 'Educational library',
      ar ? 'التشريح والتمارين' : 'Anatomy and exercises',
      ar
        ? 'كل عضلة في صفحة مستقلة: المنشأ والارتكاز والوظيفة والتعصيب، مع تمارين تأهيل مستهدفة.'
        : 'Every muscle has its own page: origin, insertion, action and innervation, with targeted rehab exercises.',
      [
        section(
          ar ? 'تصفح المكتبة' : 'Browse the library',
          `<ul class="link-list"><li><a href="/${lang}/exercises">${ar ? 'دليل التمارين' : 'Exercise finder'}</a></li><li><a href="/${lang}/injuries">${ar ? 'بروتوكولات الإصابات' : 'Injury protocols'}</a></li><li><a href="/${lang}/calculators">${ar ? 'الحاسبات' : 'Calculators'}</a></li><li><a href="/${lang}/disclaimer">${ar ? 'إخلاء المسؤولية الطبية' : 'Medical disclaimer'}</a></li></ul>`,
        ),
        section(ar ? 'كل العضلات حسب المنطقة' : 'All muscles by region', muscleLists),
        section(
          ar ? 'بروتوكولات التعافي' : 'Recovery protocols',
          protocolLinks(lang, getCanonicalInjuries(), 24),
        ),
      ],
    ),
  };
}

type MuscleRecord = {
  id: string;
  slug: string;
  name: string;
  name_ar?: string;
  region: string;
  origin?: string;
  insertion?: string;
  action?: string;
  innervation?: string;
  blood_supply?: string;
  image_url?: string;
  image_source?: string;
  image_license?: string;
};

type MuscleExerciseEntry = {
  id: string;
  name: string;
  name_ar?: string | null;
  youtube_id?: string | null;
  embed_video_url?: string | null;
  coaching_cue_ar?: string | null;
};

const MUSCLE_LIBRARY = (musclesLibraryData as unknown as {muscles: Record<string, MuscleRecord>}).muscles;
const MUSCLE_EXERCISE_INDEX = muscleExercisesIndex as unknown as Record<string, {primary?: MuscleExerciseEntry[]; stabilizer?: MuscleExerciseEntry[]}>;
const VIDEO_PUBLISH_DATES = videoPublishDates as unknown as Record<string, string>;

const MUSCLE_REGION_TO_EXERCISE_SLUG: Record<string, string> = {
  neck: 'neck',
  shoulder: 'shoulders',
  arm: 'arms',
  spine_core: 'back',
  hip_pelvis: 'hip',
  knee_thigh: 'legs',
  ankle_foot: 'calves',
};

const MUSCLE_REGION_LABEL: Record<string, {en: string; ar: string}> = {
  neck: {en: 'Neck & Head', ar: 'العنق والرأس'},
  shoulder: {en: 'Shoulder', ar: 'الكتف'},
  arm: {en: 'Arm & Hand', ar: 'الذراع واليد'},
  spine_core: {en: 'Spine & Core', ar: 'الظهر والجذع'},
  hip_pelvis: {en: 'Hip & Pelvis', ar: 'الورك والحوض'},
  knee_thigh: {en: 'Thigh & Knee', ar: 'الفخذ والركبة'},
  ankle_foot: {en: 'Leg, Ankle & Foot', ar: 'الساق والكاحل والقدم'},
};

function musclePageRoute(lang: Lang, muscle: MuscleRecord): RouteDefinition {
  const isAr = lang === 'ar';
  const slug = muscle.slug;
  const name = text(isAr && muscle.name_ar ? muscle.name_ar : muscle.name);
  const latinName = text(muscle.name);
  const regionLabel = MUSCLE_REGION_LABEL[muscle.region];
  const path = `/${lang}/anatomy/${slug}`;
  const title = isAr ? `تشريح وتمارين ${name}` : `${latinName} anatomy and exercises`;
  const description = isAr
    ? `${name}: المنشأ والارتكاز والوظيفة والتعصيب، مع تمارين تأهيل مستهدفة بالفيديو.`
    : `${latinName}: origin, insertion, action, innervation, and targeted rehab exercises with video guidance.`;

  const factRows: Array<[string, string | undefined]> = isAr
    ? [
        ['المنشأ', muscle.origin],
        ['الارتكاز', muscle.insertion],
        ['الوظيفة', muscle.action],
        ['التعصيب', muscle.innervation],
        ['التروية الدموية', muscle.blood_supply],
      ]
    : [
        ['Origin', muscle.origin],
        ['Insertion', muscle.insertion],
        ['Action', muscle.action],
        ['Innervation', muscle.innervation],
        ['Blood supply', muscle.blood_supply],
      ];
  const relatedRegion = MUSCLE_REGION_TO_INJURY_REGION[muscle.region] || '';
  const relatedInjuries = getCanonicalInjuries().filter((injury) => injury.bodyRegion === relatedRegion);

  const factList = factRows
    .filter(([, value]) => value)
    .map(([label, value]) => `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(text(value as string))}</li>`)
    .join('');

  const indexEntry = MUSCLE_EXERCISE_INDEX[slug] || {};
  const primary = indexEntry.primary || [];
  const stabilizer = indexEntry.stabilizer || [];
  const exerciseItem = (ex: MuscleExerciseEntry) => {
    const exName = text(isAr && ex.name_ar ? ex.name_ar : ex.name);
    const cue = isAr && ex.coaching_cue_ar ? `<p class="meta">${escapeHtml(text(ex.coaching_cue_ar))}</p>` : '';
    const video = ex.youtube_id
      ? ` <a href="https://www.youtube.com/watch?v=${ex.youtube_id}" rel="noopener noreferrer">${isAr ? 'شاهد الفيديو' : 'Watch video'}</a>`
      : '';
    return `<article class="card"><h3>${escapeHtml(exName)}${video}</h3>${cue}</article>`;
  };
  const exerciseSections: string[] = [];
  if (primary.length) {
    exerciseSections.push(
      section(isAr ? 'تمارين أساسية تستهدف العضلة' : 'Primary exercises', `<div class="grid two">${primary.map(exerciseItem).join('')}</div>`),
    );
  }
  if (stabilizer.length) {
    exerciseSections.push(
      section(
        isAr ? 'تمارين تشارك فيها كعضلة مساعدة' : 'Stabilizer and synergist exercises',
        `<ul class="link-list">${stabilizer.map((ex) => `<li>${escapeHtml(text(isAr && ex.name_ar ? ex.name_ar : ex.name))}</li>`).join('')}</ul>`,
      ),
    );
  }

  const imageSection = muscle.image_url
    ? section(
        isAr ? 'رسم تشريحي' : 'Anatomical illustration',
        `<figure><img src="${muscle.image_url}" alt="${escapeHtml(isAr ? `رسم توضيحي لعضلة ${name}` : `${latinName} anatomical illustration`)}" loading="lazy" style="max-width:100%;height:auto;border-radius:12px" />${
          muscle.image_source
            ? `<figcaption class="meta">${isAr ? 'المصدر:' : 'Source:'} <a href="${muscle.image_source}" rel="noopener noreferrer">Wikimedia Commons</a>${muscle.image_license ? ` · ${escapeHtml(muscle.image_license)}` : ''}</figcaption>`
            : ''
        }</figure>`,
      )
    : '';

  const exerciseSlug = MUSCLE_REGION_TO_EXERCISE_SLUG[muscle.region];
  const regionLinks = [
    `<li><a href="/${lang}/anatomy">${isAr ? 'العودة إلى مكتبة التشريح' : 'Back to the anatomy library'}</a></li>`,
    exerciseSlug
      ? `<li><a href="/${lang}/exercises/${normalizeExerciseUrlSlug(exerciseSlug)}">${isAr ? `تمارين منطقة ${regionLabel?.ar || ''}` : `${regionLabel?.en || ''} exercise guide`}</a></li>`
      : '',
    `<li><a href="/${lang}/injuries">${isAr ? 'بروتوكولات التأهيل من الإصابات' : 'Injury recovery protocols'}</a></li>`,
  ]
    .filter(Boolean)
    .join('');

  const body = layout(
    lang,
    isAr ? 'مكتبة التشريح' : 'Anatomy library',
    isAr ? `${name} (${latinName})` : latinName,
    description,
    [
      section(isAr ? 'نظرة تشريحية سريعة' : 'Anatomy at a glance', `<ul>${factList}</ul>`),
      imageSection,
      ...exerciseSections,
      relatedInjuries.length
        ? section(
            isAr
              ? `بروتوكولات تأهيل لمنطقة ${regionLabel?.ar || ''}`
              : `Recovery protocols for ${regionLabel?.en || 'this region'}`,
            protocolLinks(lang, relatedInjuries, 6),
          )
        : '',
      section(isAr ? 'روابط مرتبطة' : 'Related links', `<ul class="link-list">${regionLinks}</ul>`),
    ].filter(Boolean),
  );

  const videoSchemas = primary
    .filter((ex) => ex.youtube_id && VIDEO_PUBLISH_DATES[ex.youtube_id])
    .map((ex) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: text(ex.name),
      description: `${text(ex.name)} rehabilitation exercise video targeting the ${latinName}.`,
      thumbnailUrl: [`https://img.youtube.com/vi/${ex.youtube_id}/hqdefault.jpg`],
      uploadDate: VIDEO_PUBLISH_DATES[ex.youtube_id as string],
      embedUrl: ex.embed_video_url || `https://www.youtube.com/embed/${ex.youtube_id}`,
      contentUrl: `https://www.youtube.com/watch?v=${ex.youtube_id}`,
    }));

  return {
    path,
    lang,
    title,
    description,
    body,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: absoluteUrl(path),
        inLanguage: lang,
        about: {'@type': 'AnatomicalStructure', name: latinName},
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: absoluteUrl(`/${lang}/`)},
          {'@type': 'ListItem', position: 2, name: isAr ? 'مكتبة التشريح' : 'Anatomy library', item: absoluteUrl(`/${lang}/anatomy`)},
          {'@type': 'ListItem', position: 3, name: isAr ? name : latinName, item: absoluteUrl(path)},
        ],
      },
      ...videoSchemas,
    ],
  };
}


function biomechanicsIndexRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const foundations = biomechanicsTopics.filter((topic) => topic.track === 'foundations');
  const regional = biomechanicsTopics.filter((topic) => topic.track === 'regional');
  const list = (topics: typeof biomechanicsTopics) =>
    `<ul class="link-list">${topics
      .map((topic) => `<li><a href="/${lang}/biomechanics/${topic.slug}">${text(topic.title[lang])}</a> — ${text(topic.summary[lang])}</li>`)
      .join('')}</ul>`;
  return {
    path: `/${lang}/biomechanics`,
    lang,
    title: isAr ? 'الميكانيكا الحيوية للتأهيل' : 'Rehabilitation biomechanics',
    description: isAr
      ? 'دروس في ميكانيكا المفاصل والقوى وأذرع العزم ودورة المشي، بأمثلة محسوبة ورسوم من إعداد الموقع.'
      : 'Lessons on joint mechanics, force, moment arms and the gait cycle, with worked examples and diagrams drawn by the site.',
    body: layout(
      lang,
      isAr ? 'الميكانيكا الحيوية' : 'Biomechanics',
      isAr ? 'كيف يتحرك الجسم ولماذا تختلف الأحمال بين المفاصل' : 'How the body moves and why load differs between joints',
      isAr
        ? 'مسار تأسيسي ثم مسارات لكل منطقة. كل درس يشرح المفهوم بلغتنا، وأي رقم مقاس مذكور كما ورد في مصدره.'
        : 'A foundations track, then a track per region. Each lesson explains the concept in our own words, and any measured number is quoted as its source reports it.',
      [
        section(isAr ? 'الأساسيات' : 'Foundations', list(foundations)),
        ...(regional.length ? [section(isAr ? 'حسب المنطقة' : 'By region', list(regional))] : []),
        section(
          isAr ? 'بروتوكولات التعافي' : 'Recovery protocols',
          protocolLinks(lang, getCanonicalInjuries(), 24),
        ),
        section(
          isAr ? 'أدوات وحاسبات' : 'Tools and calculators',
          `<ul class="link-list">${CALCULATOR_PAGE_CONFIGS.map(
            (calculator) => `<li><a href="/${lang}/calculators/${calculator.slug}">${escapeHtml(
              isAr ? calculator.titleAr : calculator.titleEn,
            )}</a></li>`,
          ).join('')}</ul>`,
        ),
      ],
    ),
  };
}

function biomechanicsTopicRoute(lang: Lang, topic: (typeof biomechanicsTopics)[number]): RouteDefinition {
  const isAr = lang === 'ar';
  const path = `/${lang}/biomechanics/${topic.slug}`;
  const url = absoluteUrl(path);
  return {
    path,
    lang,
    title: topic.title[lang],
    description: topic.summary[lang],
    body: layout(
      lang,
      isAr ? 'الميكانيكا الحيوية' : 'Biomechanics',
      topic.title[lang],
      topic.summary[lang],
      topic.sections.map((topicSection) =>
        section(
          topicSection.heading[lang],
          topicSection.body.map((paragraph) => `<p>${text(paragraph[lang])}</p>`).join(''),
        ),
      ),
    ),
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: topic.title[lang],
        description: topic.summary[lang],
        url,
        inLanguage: lang,
        isPartOf: {'@type': 'CollectionPage', url: absoluteUrl(`/${lang}/biomechanics`)},
      },
    ],
  };
}


function sourcesRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/sources`,
    lang,
    title: isAr ? 'المصادر والمراجع' : 'Sources and references',
    description: isAr
      ? 'كل مصدر يُستخدم في الميكانيكا الحيوية، مع الرقم الذي يدعمه وحدود ما يقيسه وتاريخ التحقق من الرابط.'
      : 'Every source used in the biomechanics section, the number it supports, the limit of what it measures, and the date its link was checked.',
    body: layout(
      lang,
      isAr ? 'المصادر' : 'Sources',
      isAr ? 'المصادر والمراجع' : 'Sources and references',
      isAr
        ? 'لا يُذكر هنا مصدر لم يُفتح ويُقرأ. كل مدخل يوضح الرقم أو الفكرة التي يدعمها المصدر وحدود ما يقيسه.'
        : 'Nothing is listed here unless it was opened and read. Each entry states the number or idea the source supports and the limit of what it measures.',
      [
        section(
          isAr ? 'الدراسات' : 'Studies',
          `<ul class="link-list">${biomechanicsReferences
            .map(
              (reference) =>
                `<li><a href="${escapeHtml(reference.url)}">${text(reference.citation)}</a><br/>${text(reference.claim[lang])}<br/><em>${text(reference.verifiedOn)}</em></li>`,
            )
            .join('')}</ul>`,
        ),
      ],
    ),
  };
}

function specialTestFigures(test: SpecialTestRecord, lang: Lang): string {
  const copy = specialTestsCopy(lang);
  const figures = test.chips.map((chip) => chipForLang(chip, lang));
  const shown = figures.filter((chip) => !chipIsNotAvailable(chip));
  const parts: string[] = [];
  if (shown.length > 0) {
    parts.push(
      `<p>${shown
        .map(
          (chip) =>
            `<span dir="${chipDirection(chip)}" class="chip" style="unicode-bidi:isolate">${escapeHtml(chip)}</span>`,
        )
        .join(' ')}</p>`,
    );
  }
  if (figures.some((chip) => chipIsNotAvailable(chip))) {
    parts.push(`<p>${escapeHtml(copy.notAvailable)}</p>`);
  }
  if (test.chips.length === 0) {
    parts.push(`<p>${escapeHtml(copy.noFigures)}</p>`);
  }
  return parts.join('');
}

function specialTestSourcesBlock(test: SpecialTestRecord, lang: Lang): string {
  const copy = specialTestsCopy(lang);
  const refs = parseSourceRefs(test.src);
  const sources = resolveSources(refs);
  const items = sources
    .map(
      (source) =>
        `<li>${escapeHtml(source.key)} - ${escapeHtml(source.title)} <a href="${source.url}" rel="noopener noreferrer">${lang === 'ar' ? 'الرابط' : 'Link'}</a></li>`,
    )
    .join('');
  const teaching = refs.teaching ? `<p>${escapeHtml(copy.teachingSource)}</p>` : '';
  return `<ul>${items}</ul>${teaching}`;
}

function specialTestsRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const copy = specialTestsCopy(lang);

  return {
    path: `/${lang}/tests`,
    lang,
    title: copy.metaTitle,
    description: copy.description,
    body: layout(lang, copy.eyebrow, copy.heroTitle, escapeHtml(copy.description), [
      section(copy.howToReadHeading, `<p>${escapeHtml(copy.howToReadBody)}</p>`),
      section(copy.lrHeading, `<p>${escapeHtml(copy.lrBody)}</p>`),
      section(
        copy.honestyHeading,
        `<ul>${copy.honestyPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>`,
      ),
      ...getGroupedTests().map((group) =>
        section(
          `${isAr ? group.region.ar : group.region.en} (${group.tests.length})`,
          `<p class="muted">${escapeHtml(group.region.introAr)}</p><div class="grid two">${group.tests
            .map((test) => {
              const goal = isAr ? test.goalAr : englishBodyFor(test.code)?.goal;
              return `<article class="card"><h3><a href="/${lang}/tests/${specialTestSlug(test.code)}">${escapeHtml(
                isAr ? test.ar : test.en,
              )}</a></h3><p class="meta">${escapeHtml(test.code)}</p>${
                goal ? `<p>${escapeHtml(goal)}</p>` : ''
              }</article>`;
            })
            .join('')}</div>`,
        ),
      ),
      section(
        copy.sourcesHeading,
        `<p><a href="/${lang}/tests/sources">${escapeHtml(copy.sourcesLink)}</a></p>`,
      ),
    ]),
  };
}

function specialTestRoute(lang: Lang, test: SpecialTestRecord): RouteDefinition {
  const isAr = lang === 'ar';
  const copy = specialTestsCopy(lang);
  const english = englishBodyFor(test.code);
  const displayName = isAr ? test.ar : test.en;
  const goal = isAr ? test.goalAr : english?.goal;
  const method = isAr ? test.methodAr : english?.method;
  const positive = isAr ? test.posAr : english?.pos;
  const note = isAr ? test.noteAr : english?.note;

  return {
    path: `/${lang}/tests/${specialTestSlug(test.code)}`,
    lang,
    title: `${displayName} (${test.code}) - ${copy.title}`,
    description: (goal ?? copy.description).slice(0, 155),
    body: layout(lang, copy.eyebrow, displayName, escapeHtml(isAr ? test.en : test.ar), [
      goal ? section(copy.goalLabel, `<p>${escapeHtml(goal)}</p>`) : '',
      method ? section(copy.methodLabel, `<p>${escapeHtml(method)}</p>`) : '',
      positive ? section(copy.positiveLabel, `<p>${escapeHtml(positive)}</p>`) : '',
      section(copy.figuresLabel, specialTestFigures(test, lang)),
      note ? section(copy.statNoteLabel, `<p>${escapeHtml(note)}</p>`) : '',
      section(copy.sourceLabel, specialTestSourcesBlock(test, lang)),
    ].filter(Boolean)),
  };
}

function specialTestSourcesRoute(lang: Lang): RouteDefinition {
  const copy = specialTestsCopy(lang);
  return {
    path: `/${lang}/tests/sources`,
    lang,
    title: `${copy.sourcesHeading} - ${copy.title}`,
    description: copy.sourcesIntro,
    body: layout(lang, copy.eyebrow, copy.sourcesHeading, escapeHtml(copy.sourcesIntro), [
      section(
        copy.sourcesHeading,
        `<ol>${getSources()
          .map(
            (source) =>
              `<li>${escapeHtml(source.key)} - ${escapeHtml(source.title)} <a href="${source.url}" rel="noopener noreferrer">${source.url}</a></li>`,
          )
          .join('')}</ol>`,
      ),
    ]),
  };
}


function glossaryRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/glossary`,
    lang,
    title: isAr ? 'قاموس المصطلحات' : 'Glossary',
    description: isAr
      ? 'تعريفات مبسطة للمصطلحات المستخدمة في الدروس والبروتوكولات، بمعاني الكتب الدراسية دون أرقام أو ادعاءات عن النتائج.'
      : 'Plain-language definitions of the terms the lessons and protocols use, at textbook level: no numbers and no claims about outcomes.',
    body: layout(
      lang,
      isAr ? 'المصطلحات' : 'Glossary',
      isAr ? 'قاموس المصطلحات' : 'Glossary',
      isAr
        ? 'كل مصطلح هنا بمعناه الدراسي المباشر. لا أرقام ولا عتبات ولا وعود نتائج.'
        : 'Every term here carries its straightforward textbook meaning. No numbers, no thresholds, no promises about outcomes.',
      [
        section(
          isAr ? 'المصطلحات' : 'Terms',
          `<ul>${glossaryTerms
            .map((entry) => {
              const abbr = entry.abbr ? ` (${escapeHtml(entry.abbr)})` : '';
              return `<li><strong>${text(entry.term[lang])}</strong>${abbr}: ${text(entry.definition[lang])}</li>`;
            })
            .join('')}</ul>`,
        ),
      ],
    ),
  };
}

function electrotherapyRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  return {
    path: `/${lang}/electrotherapy`,
    lang,
    title: isAr ? 'العلاج الكهربائي' : 'Electrotherapy',
    description: isAr
      ? 'مرجع للعلاج الكهربائي: كل معامل مذكور في مصدر تم فتحه وقراءته، وما لا يذكره المصدر لا يُكتب.'
      : 'Electrotherapy reference: every parameter is stated in a source that was opened and read, and anything a source does not state is left out.',
    body: layout(
      lang,
      isAr ? 'العلاج الكهربائي' : 'Electrotherapy',
      isAr ? 'العلاج الكهربائي' : 'Electrotherapy',
      isAr
        ? 'تعليمي فقط: المعاملات يضبطها مختص مرخص لمريض بعينه.'
        : 'Educational only: parameters are set by a licensed clinician for a specific patient.',
      [
        section(
          isAr ? 'الطرق' : 'Modalities',
          `<ul>${electroModalities
            .map(
              (modality) =>
                `<li><strong>${text(modality.name[lang])}</strong> (${escapeHtml(modality.abbr)}): ${text(modality.summary[lang])}` +
                (modality.parameters.length
                  ? `<br/>${modality.parameters
                      .map((parameter) => `${text(parameter.label[lang])}: ${text(parameter.value[lang])}`)
                      .join(' · ')}`
                  : '') +
                `</li>`,
            )
            .join('')}</ul>`,
        ),
        section(
          isAr ? 'المصادر' : 'Sources',
          `<ul class="link-list">${electroSources
            .map(
              (source) =>
                `<li><a href="${escapeHtml(source.url)}">${text(source.label)}</a><br/>${text(source.claim[lang])}</li>`,
            )
            .join('')}</ul>`,
        ),
      ],
    ),
  };
}

function compareRoute(lang: Lang): RouteDefinition {
  const isAr = lang === 'ar';
  const protocols = getCanonicalInjuries().slice(0, 24);
  return {
    path: `/${lang}/compare`,
    lang,
    title: isAr ? 'قارن بروتوكولين' : 'Compare two protocols',
    description: isAr
      ? 'قارن بروتوكولين جنبًا إلى جنب: المراحل والمدة والأهداف ومعايير التقدم، مع رابط لكل مقارنة.'
      : 'Compare two rehab protocols side by side: phases, timing, goals and progression criteria, with a link for each comparison.',
    body: layout(
      lang,
      isAr ? 'المقارنة' : 'Compare',
      isAr ? 'قارن بروتوكولين' : 'Compare two protocols',
      isAr
        ? 'اختار بروتوكولين من القائمة، أو افتح رابط مقارنة جاهز. كل مقارنة لها رابط خاص يمكن مشاركته.'
        : 'Pick two protocols from the list, or open a ready comparison link. Every comparison has its own shareable URL.',
      [
        section(
          isAr ? 'بروتوكولات للمقارنة' : 'Protocols you can compare',
          `<ul class="link-list">${protocols
            .map(
              (protocol) =>
                `<li><a href="/${lang}/injuries/${escapeHtml(protocol.id.replace(/_/g, '-'))}">${text(protocol.name)}</a></li>`,
            )
            .join('')}</ul>`,
        ),
      ],
    ),
  };
}

const staticRoutes: RouteDefinition[] = [
  ...(['en', 'ar'] as Lang[]).flatMap((lang) => [
    specialTestsRoute(lang),
    specialTestSourcesRoute(lang),
    ...getGroupedTests().flatMap((group) =>
      group.tests.map((test) => specialTestRoute(lang, test)),
    ),
  ]),
  ...(['en', 'ar'] as Lang[]).flatMap((lang) => [
    homeRoute(lang),
    anatomyRoute(lang),
    ...Object.values(MUSCLE_LIBRARY).map((muscle) => musclePageRoute(lang, muscle)),
    calculatorsRoute(lang),
    nutritionToolsRoute(lang),
    ...CALCULATOR_PAGE_CONFIGS.map((calculator) => calculatorDetailRoute(lang, calculator)),
    insightsRoute(lang),
    injuriesRoute(lang),
    dietsRoute(lang),
    ...dietRegimensCatalog.map((diet) => dietDetailRoute(lang, diet)),
    ...(['about', 'contact', 'privacy', 'terms', 'cookies', 'disclaimer', 'attribution'] as const).map((page) => infoPageRoute(lang, page)),
    biomechanicsIndexRoute(lang),
    sourcesRoute(lang),
    ...biomechanicsTopics.map((topic) => biomechanicsTopicRoute(lang, topic)),
    exercisesRoute(lang),
    glossaryRoute(lang),
    electrotherapyRoute(lang),
    compareRoute(lang),
    ...EXERCISE_FINDER_STATIC_SLUGS.map((slug) => exercisesRoute(lang, slug)),
    exerciseSystemsRoute(lang),
    ...TRAINING_SYSTEMS.map((system) => exerciseSystemDetailRoute(lang, system)),
  ]),
  ...(['en', 'ar'] as Lang[]).flatMap((lang) => getArticles(lang).map((article) => articleRoute(lang, article))),
  ...(['en', 'ar'] as Lang[]).flatMap((lang) => getCanonicalInjuries().map((injury) => injuryRoute(lang, injury))),
];

staticRoutes.forEach(writeRoute);
writeRootShell();
console.log(`Generated prerendered HTML for ${staticRoutes.length} routes.`);

// A real 404 document for URLs outside the known SPA route namespaces.
// Content detail URLs remain client-resolved to preserve CMS-only content.
writeFileSync(join(DIST_DIR, '404.html'), injectRoot(
  replaceMeta(template, 'Page not found | Active Rehab', 'This page does not exist.', absoluteUrl('/404'), 'en', true),
  `<main class="seo-shell"><h1>Page not found / الصفحة غير موجودة</h1><p>The address may be incorrect or the page may have moved.</p><p>قد يكون العنوان غير صحيح أو تم نقل الصفحة.</p><ul><li><a href="/en/">English home</a></li><li><a href="/ar/">الرئيسية بالعربية</a></li></ul></main>`,
), 'utf8');
