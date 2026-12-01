import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import Seo from '../components/seo/Seo';
import ToolsWorkspace from '../components/tools/ToolsWorkspace';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';

export default function NutritionToolsPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';

  const title = isAr ? 'أدوات التغذية والفحص السريع' : 'Nutrition tools & quick checks';
  const description = isAr
    ? 'قاعدة أغذية قابلة للبحث، حساب السعرات للوجبات، وفحص التداخلات بين الأدوية والعناصر الغذائية.'
    : 'A searchable food database, meal calorie totals, and a quick drug-nutrient interaction check.';

  return (
    <>
      <Seo
        title={title}
        description={description}
        canonicalPath="/tools/nutrition"
        hreflangs={buildHreflangs('/tools/nutrition')}
      />
      <PageLayout title={title} wide flat>
        <div className="space-y-10">
          <section>
            <p className="eyebrow">{isAr ? 'أدوات' : 'Tools'}</p>
            <p className="lede mt-2 max-w-2xl">{description}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              {isAr
                ? 'القيم تقديرية للاستخدام التعليمي، وليست بديلًا عن تقييم أخصائي تغذية أو طبيب.'
                : 'Values are estimates for educational use and do not replace an assessment by a dietitian or doctor.'}
            </p>
          </section>

          <ToolsWorkspace lang={lang} view="nutrition" />

          <section className="border-t border-line pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-ink-soft">
                {isAr ? 'محتاج تحسب احتياجك اليومي أولًا؟' : 'Need your daily targets first?'}
              </p>
              <Link to={navigationPaths.calculators(lang)} className="link-arrow">
                {isAr ? 'الحاسبات والملف الصحي' : 'Calculators & health profile'}
                <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
