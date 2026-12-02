import {ArrowLeft, ArrowRight} from 'lucide-react';
import {Link, Navigate, useParams} from 'react-router-dom';
import Seo from '../components/seo/Seo';
import PageLayout from './PageLayout';
import ZoomFrame from '../components/biomechanics/ZoomFrame';
import usePreferredLang from './usePreferredLang';
import {
  ElbowCarryDiagram,
  KneeExtensorDiagram,
  LeverDiagram,
  PlanesDiagram,
  RollGlideDiagram,
  ShoulderAbductionDiagram,
} from '../components/biomechanics/Diagrams';
import {
  BalanceDiagram,
  FootRockerDiagram,
  HandArchesDiagram,
  HipAbductorDiagram,
  LoadToleranceDiagram,
  LumbarMomentDiagram,
  SijForceDiagram,
  SpineCurveDiagram,
} from '../components/biomechanics/Diagrams2';
import JointModel from '../components/biomechanics/JointModel';
import RelatedContent from '../components/biomechanics/RelatedContent';
import SourceReferences from '../components/biomechanics/SourceReferences';
import LeverLab from '../components/biomechanics/LeverLab';
import {getBiomechanicsTopic, lessonsInTrack} from '../services/biomechanics/topics';
import {buildAbsoluteUrl} from '../services/site';
import {buildHreflangs} from '../utils/langUrlHelper';

const DIAGRAMS = {
  planes: PlanesDiagram,
  lever: LeverDiagram,
  rollGlide: RollGlideDiagram,
  shoulderAbduction: ShoulderAbductionDiagram,
  kneeExtensor: KneeExtensorDiagram,
  elbowCarry: ElbowCarryDiagram,
  loadTolerance: LoadToleranceDiagram,
  balance: BalanceDiagram,
  handArches: HandArchesDiagram,
  hipAbductor: HipAbductorDiagram,
  footRocker: FootRockerDiagram,
  spineCurve: SpineCurveDiagram,
  lumbarMoment: LumbarMomentDiagram,
  sijForce: SijForceDiagram,
};

const sectionId = (en: string) => en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function BiomechanicsTopicPage() {
  const {slug = ''} = useParams();
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const topic = getBiomechanicsTopic(slug);

  if (!topic) return <Navigate to={`/${lang}/biomechanics`} replace />;

  const track = lessonsInTrack(topic.track);
  const index = track.findIndex((item) => item.slug === topic.slug);
  const previous = index > 0 ? track[index - 1] : null;
  const next = index >= 0 && index < track.length - 1 ? track[index + 1] : null;
  const trackName = topic.track === 'foundations'
    ? (isAr ? 'المسار التأسيسي' : 'Foundations track')
    : (isAr ? 'المسار الإقليمي' : 'Regional track');

  return (
    <>
      <Seo
        title={topic.title[lang]}
        description={topic.summary[lang]}
        canonicalPath={`/biomechanics/${topic.slug}`}
        hreflangs={buildHreflangs(`/biomechanics/${topic.slug}`)}
        structuredData={[{id: 'biomechanics-topic', json: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: topic.title[lang],
          description: topic.summary[lang],
          url: buildAbsoluteUrl(`/biomechanics/${topic.slug}`),
          isPartOf: {'@type': 'CollectionPage', url: buildAbsoluteUrl('/biomechanics')},
          citation: 'Neumann DA. Kinesiology of the Musculoskeletal System. Elsevier.',
        }}]}
      />
      <PageLayout title={topic.title[lang]} hideTitle wide flat>
        <article className="mx-auto max-w-3xl not-prose">
          <Link to={`/${lang}/biomechanics`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            {isAr ? 'كل الدروس' : 'All lessons'}
          </Link>

          <header className="mt-6 space-y-4 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">
              <span>{trackName}</span>
              <span aria-hidden>&middot;</span>
              <span className="text-gold-ink">
                {isAr ? `الدرس ${index + 1} من ${track.length}` : `Lesson ${index + 1} of ${track.length}`}
              </span>
            </div>
            <h1 className="display text-3xl font-black leading-tight text-ink sm:text-5xl">{topic.title[lang]}</h1>
            <p className="text-lg leading-9 text-ink-soft">{topic.summary[lang]}</p>
          </header>

          <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
            <nav aria-label={isAr ? 'محتويات الدرس' : 'In this lesson'} className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">{isAr ? 'في هذا الدرس' : 'In this lesson'}</div>
              <ol className="mt-2 list-decimal space-y-1 ps-5 text-sm text-ink">
                {topic.sections.map((section) => (
                  <li key={section.heading.en}><a href={`#${sectionId(section.heading.en)}`} className="underline decoration-line underline-offset-4 hover:text-gold-ink">{section.heading[lang]}</a></li>
                ))}
              </ol>
            </nav>
            <button
              type="button"
              onClick={async () => {
                const url = window.location.href;
                try {
                  if (navigator.share) await navigator.share({title: topic.title[lang], url});
                  else await navigator.clipboard.writeText(url);
                } catch {
                  /* the user closed the share sheet */
                }
              }}
              className="no-print rounded-xl border border-line bg-white/70 px-3.5 py-2 text-xs font-bold text-ink-soft transition hover:text-ink"
            >
              {isAr ? 'شارك الدرس' : 'Share lesson'}
            </button>
            <button type="button" onClick={() => window.print()} className="no-print rounded-xl border border-line bg-white/70 px-3.5 py-2 text-xs font-bold text-ink-soft transition hover:text-ink">
              {isAr ? 'اطبع أو احفظ PDF' : 'Print or save as PDF'}
            </button>
          </div>

          <div className="mt-10 space-y-10">
            {topic.sections.map((section) => {
              const Diagram = section.diagram ? DIAGRAMS[section.diagram] : null;
              return (
                <section key={section.heading.en} id={sectionId(section.heading.en)} className="scroll-mt-24 space-y-4">
                  <h2 className="display text-xl font-black text-ink sm:text-2xl">{section.heading[lang]}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.en} className="text-base leading-9 text-ink/85">{paragraph[lang]}</p>
                  ))}
                  {Diagram ? <ZoomFrame isAr={isAr}>{() => <Diagram isAr={isAr} />}</ZoomFrame> : null}
                  {section.interactive === 'joint' ? <JointModel isAr={isAr} /> : null}
                  {section.interactive === 'leverLab' ? <LeverLab isAr={isAr} /> : null}
                </section>
              );
            })}
          </div>

          <SourceReferences isAr={isAr} ids={topic.referenceIds} />

          <RelatedContent regions={topic.relatedRegions ?? []} lang={lang} />

          <footer className="mt-14 space-y-6 border-t border-line pt-8">
            <p className="text-xs leading-6 text-ink-soft">
              {isAr
                ? 'المفاهيم مبنية على مبادئ الكينيزيولوجيا المعتمدة (Neumann, Kinesiology of the Musculoskeletal System) وأُعيدت صياغتها هنا بكلماتنا. الرسوم من إعداد الموقع، وليست منقولة من أي كتاب.'
                : 'The concepts follow standard kinesiology teaching (Neumann, Kinesiology of the Musculoskeletal System) and are rewritten here in our own words. Every diagram is drawn by us, not reproduced from any book.'}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {previous ? (
                <Link to={`/${lang}/biomechanics/${previous.slug}`} className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-white/70 px-5 py-4 transition hover:border-ink/30">
                  <ArrowLeft className="h-4 w-4 text-ink-soft transition group-hover:-translate-x-1 rtl:rotate-180" />
                  <span className="space-y-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">{isAr ? 'الدرس السابق' : 'Previous lesson'}</span>
                    <span className="block text-sm font-black text-ink">{previous.title[lang]}</span>
                  </span>
                </Link>
              ) : null}
              {next ? (
                <Link to={`/${lang}/biomechanics/${next.slug}`} className="group inline-flex items-center justify-between gap-3 rounded-2xl border border-line bg-white/70 px-5 py-4 transition hover:border-ink/30 sm:col-start-2">
                  <span className="space-y-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">{isAr ? 'الدرس التالي' : 'Next lesson'}</span>
                    <span className="block text-sm font-black text-ink">{next.title[lang]}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-ink transition group-hover:translate-x-1 rtl:rotate-180" />
                </Link>
              ) : null}
            </div>
          </footer>
        </article>
      </PageLayout>
    </>
  );
}
