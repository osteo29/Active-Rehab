import type {ComponentType} from 'react';
import {Link} from 'react-router-dom';
import {Activity, ArrowRight, BookOpen, ClipboardList, Dumbbell, HeartPulse, LayoutDashboard, Stethoscope, Utensils} from 'lucide-react';
import type {Language} from '../../services/translations';
import useReveal from '../../hooks/useReveal';
import {navigationPaths} from '../../utils/langUrlHelper';

type ToolCard = {
  key: string;
  href: string;
  icon: ComponentType<{className?: string}>;
  title: string;
  description: string;
};

export default function ToolsIndexSection({lang}: {lang: Language}) {
  const isAr = lang === 'ar';
  const {ref, isIn} = useReveal<HTMLDivElement>();

  const tools: ToolCard[] = [
    {
      key: 'calculators',
      href: navigationPaths.calculators(lang),
      icon: HeartPulse,
      title: isAr ? 'الحاسبات والملف الصحي' : 'Calculators & health profile',
      description: isAr
        ? 'BMI، السعرات، البروتين، الماء، ونسبة الدهون في مكان واحد.'
        : 'BMI, calories, protein, water and body fat in one workspace.',
    },
    {
      key: 'nutrition',
      href: navigationPaths.nutritionTools(lang),
      icon: Utensils,
      title: isAr ? 'أدوات التغذية' : 'Nutrition tools',
      description: isAr
        ? 'قاعدة أغذية قابلة للبحث وفحص التداخلات بين الأدوية والعناصر.'
        : 'Searchable food database and a drug-nutrient interaction check.',
    },
    {
      key: 'dashboard',
      href: navigationPaths.dashboard(lang),
      icon: Activity,
      title: isAr ? 'لوحة المتابعة' : 'Recovery dashboard',
      description: isAr ? 'سجّل الألم والتمارين وشوف تقدمك أسبوع بأسبوع.' : 'Log pain and sessions, then watch progress week by week.',
    },
    {
      key: 'assistant',
      href: navigationPaths.assistant(lang),
      icon: Stethoscope,
      title: isAr ? 'المساعد السريري' : 'Clinical assistant',
      description: isAr ? 'اسأل عن حالتك وخطوات التعافي بشكل منظم.' : 'Ask about a case and get structured next steps.',
    },
    {
      key: 'injuries',
      href: navigationPaths.injuries(lang),
      icon: ClipboardList,
      title: isAr ? 'مكتبة البروتوكولات' : 'Protocol library',
      description: isAr ? 'بروتوكولات مرحلة بمرحلة لكل منطقة جسم.' : 'Staged protocols for every body region.',
    },
    {
      key: 'exercises',
      href: navigationPaths.exercises(lang),
      icon: Dumbbell,
      title: isAr ? 'دليل التمارين' : 'Exercise finder',
      description: isAr ? 'اختار عضلة أو نظام تدريبي وابدأ من التمارين.' : 'Pick a muscle or training system and start from the exercises.',
    },
    {
      key: 'anatomy',
      href: navigationPaths.anatomy(lang),
      icon: LayoutDashboard,
      title: isAr ? 'التشريح والعضلات' : 'Anatomy & muscles',
      description: isAr ? 'مرجع سريع للعضلات ووظائفها وربطها بالتمارين.' : 'A quick reference for muscles, actions and related exercises.',
    },
    {
      key: 'insights',
      href: navigationPaths.insights(lang),
      icon: BookOpen,
      title: isAr ? 'المقالات' : 'Articles',
      description: isAr ? 'مقالات تعليمية عن التعافي والتغذية والأداء.' : 'Educational articles on recovery, nutrition and performance.',
    },
  ];

  return (
    <section id="tools" className="border-b border-line py-12 sm:py-16">
      <div className="shell-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{isAr ? 'الأدوات' : 'Tools'}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {isAr ? 'كل حاجة على الموقع من مكان واحد' : 'Everything on the site, one entry point'}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              {isAr
                ? 'اختار الأداة اللي محتاجها. كل أداة في صفحتها الخاصة عشان تشتغل عليها براحتك.'
                : 'Pick what you need. Each tool has its own page so it has room to work.'}
            </p>
          </div>
        </div>

        <div ref={ref} className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.key}
                to={tool.href}
                className={`card-surface group flex flex-col gap-3 p-5 reveal ${isIn ? 'is-in' : ''}`}
                style={{transitionDelay: isIn ? `${index * 55}ms` : undefined}}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-ink/10 text-gold-ink dark:bg-gold-ink/15">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold text-ink">{tool.title}</span>
                <span className="text-xs leading-relaxed text-ink-soft">{tool.description}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-bold text-gold-ink">
                  {isAr ? 'افتح' : 'Open'}
                  <ArrowRight className={`h-3.5 w-3.5 transition group-hover:translate-x-0.5 ${isAr ? 'rotate-180 group-hover:-translate-x-0.5' : ''}`} />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Legacy deep links (/#calculators, /#architect) land here instead of an empty page. */}
        <span id="calculators" className="sr-only" aria-hidden="true" />
        <span id="architect" className="sr-only" aria-hidden="true" />
      </div>
    </section>
  );
}
