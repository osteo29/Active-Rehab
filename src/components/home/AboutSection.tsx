import {memo} from 'react';
import {BadgeCheck, Calculator, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import type {Language} from '../../services/translations';
import {navigationPaths} from '../../utils/langUrlHelper';

const AboutSection = memo(({lang}: {lang: Language}) => {
  const isAr = lang === 'ar';

  const facts = [
    {
      icon: Calculator,
      value: '11',
      label: isAr ? 'حاسبة سريرية' : 'clinical calculators',
    },
    {
      icon: BadgeCheck,
      value: isAr ? 'مصادر' : 'Sources',
      label: isAr ? 'مراجع مذكورة مع المحتوى' : 'cited alongside the content',
    },
    {
      icon: ShieldCheck,
      value: isAr ? 'تحفظي' : 'Conservative',
      label: isAr ? 'صياغة تعليمية لا تشخيص' : 'educational framing, not diagnosis',
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div>
        <p className="eyebrow">{isAr ? 'عن Active Rehab' : 'About Active Rehab'}</p>
        <h2 className="mt-2 text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">
          {isAr ? 'مبني للتعافي، مش للوعي العام' : 'Built for recovery, not general wellness'}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft sm:text-base">
          <p>
            {isAr
              ? 'الموقع موجّه للإصابات والتأهيل والتغذية المرتبطة بالتعافي، مش موقع تغذية عام. الهدف إن الحسابات والمعلومات تتحول لقرارات أوضح داخل رحلة التعافي.'
              : 'The site is aimed at injuries, rehab, and the nutrition that goes with recovery rather than generic wellness. The goal is to turn calculations and reference material into clearer decisions during recovery.'}
          </p>
          <p>
            {isAr
              ? 'اتبنى من منظور علاج طبيعي، بمعادلات معروفة ومراجع مذكورة، وصياغة تعليمية متحفظة. مفيش تشخيص ولا بديل عن زيارة مختص.'
              : 'It is built from a physical therapy perspective, with established formulas, cited references, and conservative educational framing. It is not a diagnosis and not a substitute for seeing a clinician.'}
          </p>
        </div>

        <Link to={navigationPaths.about(lang)} className="link-arrow mt-5">
          {isAr ? 'اقرأ المزيد' : 'Read more'}
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
        {facts.map((fact) => {
          const Icon = fact.icon;
          return (
            <div key={fact.label} className="card-flat flex items-center gap-3 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-paper-deep/70 dark:bg-white/5">
                <Icon className="h-4 w-4 text-gold-ink" />
              </span>
              <div>
                <div className="text-sm font-black text-ink">{fact.value}</div>
                <div className="text-xs font-semibold text-ink-soft">{fact.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;
