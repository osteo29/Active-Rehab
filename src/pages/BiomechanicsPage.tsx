import {ArrowRight, Compass} from 'lucide-react';
import {Link} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import {lessonsInTrack} from '../services/biomechanics/topics';
import {buildAbsoluteUrl} from '../services/site';
import {buildHreflangs} from '../utils/langUrlHelper';

export default function BiomechanicsPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const foundations = lessonsInTrack('foundations');
  const regional = lessonsInTrack('regional');
  const all = [...foundations, ...regional];

  const card = (topic: (typeof all)[number], index: number) => (
    <Link
      key={topic.slug}
      to={`/${lang}/biomechanics/${topic.slug}`}
      className="group flex flex-col justify-between gap-6 rounded-[1.8rem] border border-line bg-white/70 p-7 transition hover:border-ink/30 hover:bg-white"
    >
      <div className="space-y-3">
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-ink">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
            {topic.track === 'foundations' ? (isAr ? 'تأسيسي' : 'Foundations') : isAr ? 'إقليمي' : 'Regional'}
          </span>
        </div>
        <h3 className="text-xl font-black leading-snug text-ink">{topic.title[lang]}</h3>
        <p className="text-sm leading-7 text-ink-soft">{topic.summary[lang]}</p>
      </div>
      <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
        {isAr ? 'افتح الدرس' : 'Open the lesson'}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 rtl:rotate-180" />
      </span>
    </Link>
  );

  return (
    <>
      <Seo
        title={isAr ? 'الميكانيكا الحيوية للجهاز الحركي' : 'Musculoskeletal biomechanics'}
        description={isAr
          ? 'دورة ميكانيكا حيوية كاملة: مسار تأسيسي في عشرة دروس ومسار إقليمي في عشرة دروس، مع رسوم أصلية ومصادر وربط بالبروتوكولات والتمارين.'
          : 'A full biomechanics course: a ten-lesson foundations track and a ten-lesson regional track, with original diagrams, sources, and links into the protocol and exercise libraries.'}
        canonicalPath="/biomechanics"
        hreflangs={buildHreflangs('/biomechanics')}
        structuredData={[{id: 'biomechanics-collection', json: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: isAr ? 'الميكانيكا الحيوية للجهاز الحركي' : 'Musculoskeletal biomechanics',
          url: buildAbsoluteUrl('/biomechanics'),
          hasPart: all.map((topic) => ({'@type': 'Article', name: topic.title[lang], url: buildAbsoluteUrl(`/biomechanics/${topic.slug}`)})),
        }}]}
      />
      <PageLayout title={isAr ? 'الميكانيكا الحيوية' : 'Biomechanics'} hideTitle wide flat>
        <div className="not-prose space-y-12">
          <section className="relative overflow-hidden rounded-[2.2rem] bg-ink px-6 py-14 text-paper sm:px-12 sm:py-20">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-health-green/20 blur-3xl" aria-hidden />
            <div className="relative max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-paper/70">
                <Compass className="h-3.5 w-3.5" />
                {isAr ? 'دورة من عشرين درسًا' : 'A course in twenty lessons'}
              </div>
              <h1 className="display text-4xl font-black leading-[1.05] sm:text-6xl">
                {isAr ? 'كيف يتحرك الجسم فعليًا' : 'How the body actually moves'}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-paper/75 sm:text-lg">
                {isAr
                  ? 'لا تشريح للحفظ، بل مبادئ تُستخدم: كيف ينتقل المفصل، ومن أين تأتي القوة، ولماذا يغيّر وضع الجسم الحمل على الوتر. ابدأ من المسار التأسيسي بالترتيب، ثم انتقل إلى المسار الإقليمي.'
                  : 'Not anatomy to memorise, but principles you can use: how a joint travels, where force comes from, and why body position changes the load on a tendon. Work through the foundations in order, then move to the regions.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold uppercase tracking-[0.16em] text-paper/70">
                <span className="rounded-full border border-paper/20 px-3 py-1">{isAr ? `${foundations.length} دروس تأسيسية` : `${foundations.length} foundations lessons`}</span>
                <span className="rounded-full border border-paper/20 px-3 py-1">{isAr ? `${regional.length} دروس إقليمية` : `${regional.length} regional lessons`}</span>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="display text-2xl font-black text-ink sm:text-3xl">{isAr ? 'المسار الأول: التأسيس' : 'Track one: foundations'}</h2>
                <p className="max-w-2xl text-sm leading-7 text-ink-soft">
                  {isAr
                    ? 'المفاهيم التي تحتاجها قبل أي منطقة: شكل المفصل، الحركة، القوة، الرافعة، تحمّل الأنسجة، التوازن، وأنماط الحركة.'
                    : 'The concepts you need before any region: joint shape, motion, force, leverage, tissue tolerance, balance and movement patterns.'}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">{foundations.length} {isAr ? 'دروس' : 'lessons'}</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {foundations.map((topic, index) => card(topic, index))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="display text-2xl font-black text-ink sm:text-3xl">{isAr ? 'المسار الثاني: المناطق' : 'Track two: regions'}</h2>
                <p className="max-w-2xl text-sm leading-7 text-ink-soft">
                  {isAr
                    ? 'كل درس يأخذ منطقة واحدة ويطبّق عليها مبادئ المسار الأول: الكتف، الكوع، الرسغ واليد، الورك، الركبة، الكاحل والقدم، ثم العمود الفقري والحوض.'
                    : 'Each lesson takes one region and applies the foundations to it: shoulder, elbow, wrist and hand, hip, knee, ankle and foot, then the spine and pelvis.'}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">{regional.length} {isAr ? 'دروس' : 'lessons'}</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {regional.map((topic, index) => card(topic, index))}
            </div>
          </section>

          <section className="rounded-[1.8rem] border border-line bg-paper-deep/40 p-8">
            <h2 className="text-lg font-black text-ink">{isAr ? 'كيف تقرأ الدورة' : 'How to work through it'}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft">
              {isAr
                ? 'كل درس يبني على الذي قبله داخل مساره، وفي نهاية كل درس رابط للدرس التالي. المفاهيم مذكورة بكلماتنا، وكل رسم أصلي، والمصادر مذكورة بأرقامها لا كأهداف علاجية. كل درس مرتبط ببروتوكولات منطقته وتمارينها وصفحات التشريح.'
                : 'Each lesson builds on the one before it inside its track, and every lesson ends with a link to the next. The concepts are written in our own words, every diagram is drawn by us, and sources are quoted with their numbers rather than as treatment targets. Each lesson links out to the protocols, exercises and anatomy for its region.'}
            </p>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
