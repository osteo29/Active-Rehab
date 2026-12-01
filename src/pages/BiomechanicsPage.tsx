import {ArrowRight, Compass} from 'lucide-react';
import {Link} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {biomechanicsTopics} from '../services/biomechanics/topics';
import {buildAbsoluteUrl} from '../services/site';
import {buildHreflangs} from '../utils/langUrlHelper';

export default function BiomechanicsPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const foundations = biomechanicsTopics.filter((topic) => topic.track === 'foundations');

  return (
    <>
      <Seo
        title={isAr ? 'الميكانيكا الحيوية للجهاز الحركي' : 'Musculoskeletal biomechanics'}
        description={isAr
          ? 'شرح مبسط للميكانيكا الحيوية: تركيب المفصل، الحركة العظمية، الروافع والعزم، وكيف ترتبط بالتمارين والتأهيل.'
          : 'Plain-language biomechanics: joint structure, osteokinematics, levers and torque, and how they connect to rehab exercises.'}
        canonicalPath="/biomechanics"
        hreflangs={buildHreflangs('/biomechanics')}
        structuredData={[{id: 'biomechanics-collection', json: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: isAr ? 'الميكانيكا الحيوية للجهاز الحركي' : 'Musculoskeletal biomechanics',
          url: buildAbsoluteUrl('/biomechanics'),
          hasPart: foundations.map((topic) => ({'@type': 'Article', name: topic.title[lang], url: buildAbsoluteUrl(`/biomechanics/${topic.slug}`)})),
        }}]}
      />
      <PageLayout title={isAr ? 'الميكانيكا الحيوية' : 'Biomechanics'} hideTitle wide flat>
        <div className="not-prose space-y-12">
          <section className="relative overflow-hidden rounded-[2.2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-20">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-health-green/20 blur-3xl" aria-hidden />
            <div className="relative max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-paper/70">
                <Compass className="h-3.5 w-3.5" />
                {isAr ? 'أساسيات الحركة' : 'Movement foundations'}
              </div>
              <h1 className="display text-4xl font-black leading-[1.05] sm:text-6xl">
                {isAr ? 'كيف يتحرك الجسم فعليًا' : 'How the body actually moves'}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-paper/75 sm:text-lg">
                {isAr
                  ? 'لا تشريح للحفظ، بل مبادئ تُستخدم: كيف ينتقل المفصل، ومن أين تأتي القوة، ولماذا يغيّر وضع الجسم الحمل على الوتر.'
                  : 'Not anatomy to memorise, but principles you can use: how a joint travels, where force comes from, and why body position changes the load on a tendon.'}
              </p>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="display text-2xl font-black text-ink sm:text-3xl">{isAr ? 'المسار التأسيسي' : 'Foundations track'}</h2>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">{foundations.length} {isAr ? 'دروس' : 'lessons'}</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {foundations.map((topic, index) => (
                <Link
                  key={topic.slug}
                  to={`/${lang}/biomechanics/${topic.slug}`}
                  className="group flex flex-col justify-between gap-6 rounded-[1.8rem] border border-line bg-white/70 p-7 transition hover:border-ink/30 hover:bg-white"
                >
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-ink">{String(index + 1).padStart(2, '0')}</div>
                    <h3 className="text-xl font-black leading-snug text-ink">{topic.title[lang]}</h3>
                    <p className="text-sm leading-7 text-ink-soft">{topic.summary[lang]}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
                    {isAr ? 'افتح الدرس' : 'Open the lesson'}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:rotate-180" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-[1.8rem] border border-dashed border-line bg-paper-deep/40 p-8">
            <h2 className="text-lg font-black text-ink">{isAr ? 'المسار الإقليمي' : 'Regional track'}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft">
              {isAr
                ? 'صفحات مفصلة للكتف والكوع والرسغ والورك والركبة والكاحل والعمود الفقري والحوض، تُكتب وتُراجع واحدة واحدة مع مصادرها. لم تُنشر بعد.'
                : 'Detailed pages for the shoulder, elbow and wrist, hip, knee, ankle and foot, spine and pelvis. They are being written and sourced one at a time and are not published yet.'}
            </p>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
