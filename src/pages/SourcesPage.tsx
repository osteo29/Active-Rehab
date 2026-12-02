import {ExternalLink} from 'lucide-react';
import {Link} from 'react-router-dom';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';
import {biomechanicsConceptReference, biomechanicsReferences} from '../services/biomechanics/references';
import {biomechanicsTopics} from '../services/biomechanics/topics';

const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

/** ISO date to something a reader can parse in either language. */
const ANATOMY_PLATES: {file: string; use: {en: string; ar: string}}[] = [
  {file: 'Gray188', use: {en: 'lateral skull, in the cervical spine figure', ar: 'الجمجمة من الجانب، في رسم العمود الفقري العنقي'}},
  {file: 'Gray219', use: {en: 'bones of the hand, proportions for the hand figure', ar: 'عظام اليد، أبعاد رسم اليد'}},
  {file: 'Gray220', use: {en: 'bones of the hand, proportions for the hand figure', ar: 'عظام اليد، أبعاد رسم اليد'}},
  {file: 'Gray236', use: {en: 'right hip bone, lateral view', ar: 'عظمة الحوض اليمنى من الجانب'}},
  {file: 'Gray241', use: {en: 'pelvis, anterior view, in the hip abductor figure', ar: 'الحوض من الأمام، في رسم مبعِدات الورك'}},
  {file: 'Gray245', use: {en: 'right femur, in the hip abductor figure', ar: 'عظم الفخذ الأيمن، في رسم مبعِدات الورك'}},
  {file: 'Gray291', use: {en: 'bones of the foot, lateral view, in the foot rockers figure', ar: 'عظام القدم من الجانب، في رسم تدحرج القدم'}},
];

function formatCheckedDate(iso: string, isAr: boolean) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const [, year, month, day] = match;
  const monthName = AR_MONTHS[Number(month) - 1] ?? month;
  return isAr ? `${Number(day)} ${monthName} ${year}` : `${monthName.slice(0, 3)} ${Number(day)}, ${year}`;
}

export default function SourcesPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';

  const relatedLinks = [
    {
      label: isAr ? 'الميكانيكا الحيوية' : 'Biomechanics',
      href: navigationPaths.biomechanics ? navigationPaths.biomechanics(lang) : `/${lang}/biomechanics`,
      description: isAr
        ? 'الدروس التي تستخدم هذه المصادر، مع حدود كل رقم.'
        : 'The lessons that use these sources, with the limit of each number.',
    },
    {
      label: isAr ? 'قاموس المصطلحات' : 'Glossary',
      href: navigationPaths.glossary(lang),
      description: isAr ? 'معاني المصطلحات المستخدمة في الدروس.' : 'What the terms used in the lessons mean.',
    },
    {
      label: isAr ? 'العلاج الكهربائي' : 'Electrotherapy',
      href: navigationPaths.electrotherapy(lang),
      description: isAr ? 'معاملات الأجهزة وموانع استعمالها، مع مصادرها.' : 'Device parameters and contraindications, with their sources.',
    },
    {
      label: isAr ? 'إخلاء المسؤولية الطبي' : 'Medical disclaimer',
      href: navigationPaths.disclaimer(lang),
      description: isAr ? 'نطاق المحتوى التعليمي في الموقع.' : 'The educational scope of the site.',
    },
  ];

  const lessonsFor = (referenceId: string) =>
    biomechanicsTopics.filter((topic) => (topic.referenceIds ?? []).includes(referenceId));

  return (
    <>
      <Seo
        title={isAr ? 'المصادر والمراجع' : 'Sources and references'}
        description={
          isAr
            ? 'كل مصدر يُستخدم في أقسام الميكانيكا الحيوية، مع الرقم الذي يدعمه وحدود ما يقيسه، وتاريخ التحقق من الرابط.'
            : 'Every source used in the biomechanics section, the number it supports, the limit of what it measures, and the date its link was checked.'
        }
        canonicalPath="/sources"
        hreflangs={buildHreflangs('/sources')}
      />
      <PageLayout title={isAr ? 'المصادر والمراجع' : 'Sources and references'} relatedLinks={relatedLinks}>
        <div className="space-y-10 text-ink-soft">
          <section>
            <p className="text-sm leading-7">
              {isAr
                ? 'لا يُذكر هنا مصدر لم يُفتح ويُقرأ. كل مدخل يوضح الرقم أو الفكرة التي يدعمها المصدر، وحدود ما يقيسه، والرابط الذي يفتح الدراسة نفسها، وتاريخ التحقق. وإذا لم نجد مصدرًا يغطي فكرة، تُكتب الفكرة كمفهوم تعليمي عام دون رقم، أو تُترك خارج الصفحة.'
                : 'Nothing is listed here unless it was opened and read. Each entry states the number or idea the source supports, the limit of what it measures, a link that opens the study itself, and the date it was checked. When no source covers an idea, the idea is either written as general teaching without a number or left off the page.'}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-ink">{isAr ? 'الدراسات' : 'Studies'}</h2>
            <ul className="space-y-4">
              {biomechanicsReferences.map((reference) => {
                const lessons = lessonsFor(reference.id);
                return (
                  <li key={reference.id} className="rounded-2xl border border-line bg-white/70 p-5">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-base font-black text-ink">{reference.short}</span>
                      <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                        {reference.kind === 'systematic-review'
                          ? isAr
                            ? 'مراجعة منهجية'
                            : 'Systematic review'
                          : isAr
                            ? 'دراسة'
                            : 'Study'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-ink-soft">{reference.citation}</p>
                    <p className="mt-2 text-sm leading-7 text-ink/85">{reference.claim[isAr ? 'ar' : 'en']}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold">
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                      >
                        {isAr ? 'افتح المصدر' : 'Open the source'}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <span className="text-ink-soft">
                        {isAr
                          ? `تم التحقق في ${formatCheckedDate(reference.verifiedOn, true)}`
                          : `Checked ${formatCheckedDate(reference.verifiedOn, false)}`}
                      </span>
                    </div>
                    {lessons.length ? (
                      <p className="mt-3 text-xs leading-6 text-ink-soft">
                        {isAr ? 'يُستخدم في: ' : 'Used in: '}
                        {lessons.map((lesson, index) => (
                          <span key={lesson.slug}>
                            {index ? ' · ' : ''}
                            <Link to={`/${lang}/biomechanics/${lesson.slug}`} className="underline decoration-line underline-offset-4">
                              {lesson.title[lang]}
                            </Link>
                          </span>
                        ))}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-ink">{isAr ? 'لوحات التشريح' : 'Anatomy plates'}</h2>
            <p className="text-sm leading-7">
              {isAr
                ? 'الهياكل العظمية في رسوم الميكانيكا الحيوية مرسومة من لوحات كتاب غراي للتشريح (Gray\u2019s Anatomy)، وهي في الملك العام. الأسهم والقوى وأقواس اليد والبكرات والعضلات المرسومة فوق العظام من عملنا نحن، وليست من اللوحات.'
                : 'The bones in the biomechanics figures are traced from plates of Gray\u2019s Anatomy, which are in the public domain. The force arrows, the hand arches and pulleys, and the muscles drawn over the bones are our own teaching overlays, not part of the plates.'}
            </p>
            <ul className="space-y-1 text-sm leading-7">
              {ANATOMY_PLATES.map((plate) => (
                <li key={plate.file}>
                  <a href={`https://commons.wikimedia.org/wiki/File:${plate.file}.png`} target="_blank" rel="noreferrer noopener" className="font-bold text-ink underline decoration-line underline-offset-4">
                    {plate.file}
                  </a>
                  {' \u2013 '}
                  {plate.use[isAr ? 'ar' : 'en']}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">{isAr ? 'مرجع مفاهيمي' : 'Concept reference'}</h2>
            <p className="mt-2 text-sm leading-7">{biomechanicsConceptReference.citation}</p>
            <p className="mt-1 text-sm leading-7">
              {biomechanicsConceptReference.note[isAr ? 'ar' : 'en']}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-ink">{isAr ? 'لوحات التشريح' : 'Anatomy plates'}</h2>
            <p className="text-sm leading-7">
              {isAr
                ? 'حدود العظام في رسومات الميكانيكا الحيوية منقولة أو معاد رسمها من لوحات كتاب تشريح جراي (هنري جراي، رسوم هنري فاندايك كارتر، طبعة 1918). هذه اللوحات في الملك العام، ولا يُنقل أي شكل من كتاب مدرسي محمي بحقوق النشر.'
                : 'The bone outlines in the biomechanics figures are traced or redrawn from plates in Gray\u2019s Anatomy (Henry Gray; drawings by Henry Vandyke Carter, 1918 edition). Those plates are in the public domain. No figure is traced from a copyrighted textbook.'}
            </p>
            <ul className="space-y-3">
              {[
                {
                  plate: 'Gray207',
                  url: 'https://commons.wikimedia.org/wiki/File:Gray207.png',
                  en: 'Left humerus, anterior view',
                  ar: 'العضد الأيسر، منظر أمامي',
                },
                {
                  plate: 'Gray213',
                  url: 'https://commons.wikimedia.org/wiki/File:Gray213.png',
                  en: 'Radius and ulna, anterior view',
                  ar: 'الكعبرة والزند، منظر أمامي',
                },
                {
                  plate: 'Gray350',
                  url: 'https://commons.wikimedia.org/wiki/File:Gray350.png',
                  en: 'Sagittal section of the right knee joint',
                  ar: 'مقطع سهمي في مفصل الركبة الأيمن',
                },
              ].map((entry) => (
                <li key={entry.plate} className="rounded-2xl border border-line bg-white/70 p-4">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-black text-ink">{entry.plate}</span>
                    <span className="rounded-full bg-paper-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                      {isAr ? 'الملك العام' : 'Public domain'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-7 text-ink/85">{isAr ? entry.ar : entry.en}</p>
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                  >
                    {isAr ? 'افتح اللوحة' : 'Open the plate'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              {isAr ? 'ما لم يُوثَّق بعد' : 'What is not yet sourced'}
            </h2>
            <p className="mt-2 text-sm leading-7">
              {isAr
                ? 'بروتوكولات التأهيل مكتوبة كمحتوى تعليمي، ولم تُضف بعد مراجع لكل توصية. وإضافة مرجع لكل بروتوكول تحتاج قراءة الإرشاد الأصلي نفسه ونظام تصنيفه، لا مجرد ذكر الدليل. حتى ذلك الحين لا يُعرض أي مستوى دليل على صفحات البروتوكولات.'
                : 'The rehab protocols are written as educational content and do not yet carry a reference for each recommendation. Adding one per protocol means reading the guideline itself and using its own grading system, not merely naming the guideline. Until then no evidence level is shown on protocol pages.'}
            </p>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
