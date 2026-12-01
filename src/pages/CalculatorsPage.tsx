import {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import Seo from '../components/seo/Seo';
import ToolsWorkspace from '../components/tools/ToolsWorkspace';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import type {CalculatorType} from '../features/tools/app/types';
import {CALCULATOR_PAGE_CONFIGS} from '../services/calculatorPages';

export default function CalculatorsPage({initialCalculatorId = null}: {initialCalculatorId?: CalculatorType | null}) {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';

  const pages = CALCULATOR_PAGE_CONFIGS;

  const title = isAr ? 'الحاسبات والأدوات السريرية' : 'Clinical calculators & tools';
  const description = isAr
    ? 'حاسبات سريرية للعلاج الطبيعي والتغذية: مؤشر كتلة الجسم، السعرات، البروتين، الماء، ونسبة الدهون، مع ملف صحي يربطها ببعضها.'
    : 'Clinical calculators for physiotherapy and nutrition: BMI, calories, protein, water and body fat, linked through one health profile.';

  return (
    <>
      <Seo
        title={title}
        description={description}
        canonicalPath="/calculators"
        hreflangs={buildHreflangs('/calculators')}
      />
      <PageLayout title={title} wide flat>
        <div className="space-y-10">
          <section>
            <p className="eyebrow">{isAr ? 'أدوات' : 'Tools'}</p>
            <p className="lede mt-2 max-w-2xl">{description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {pages.map((page) => (
                <Link key={page.slug} to={`/${lang}/calculators/${page.slug}`} className="chip">
                  {isAr ? page.titleAr : page.titleEn}
                </Link>
              ))}
            </div>
          </section>

          <ToolsWorkspace lang={lang} view="calculators" initialCalculatorId={initialCalculatorId} />

          <section className="border-t border-line pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-soft">
                {isAr ? 'محتاج قاعدة الأغذية وفحص التداخلات؟' : 'Need the food database and interaction check?'}
              </p>
              <Link to={navigationPaths.nutritionTools(lang)} className="link-arrow">
                {isAr ? 'أدوات التغذية' : 'Nutrition tools'}
                <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
