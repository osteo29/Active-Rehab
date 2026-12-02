import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {electroModalities, electroSources, electroPending, electroByCondition} from '../services/electrotherapy';
import {buildHreflangs, navigationPaths} from '../utils/langUrlHelper';

export default function ElectrotherapyPage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const k = isAr ? 'ar' : 'en';
  const srcById = new Map(electroSources.map((s, i) => [s.id, {s, n: i + 1}]));

  return (
    <>
      <Seo
        title={isAr ? 'العلاج الكهربائي | Active Rehab' : 'Electrotherapy | Active Rehab'}
        description={isAr ? 'معاملات TENS و NMES وموانع استعمالهما من مصادر منشورة.' : 'TENS and NMES parameters and contraindications, taken from published sources.'}
        canonicalPath="/electrotherapy"
        hreflangs={buildHreflangs('/electrotherapy')}
      />
      <PageLayout
        title={isAr ? 'العلاج الكهربائي' : 'Electrotherapy'}
        relatedLinks={[
          {label: isAr ? 'قاموس المصطلحات' : 'Glossary', href: navigationPaths.glossary(lang), description: isAr ? 'معاني المصطلحات.' : 'What the terms mean.'},
          {label: isAr ? 'المصادر والمراجع' : 'Sources and references', href: navigationPaths.sources(lang), description: isAr ? 'من أين جاءت الأرقام.' : 'Where the numbers come from.'},
        ]}
      >
        <p className="text-sm leading-7 text-ink-soft">
          {isAr
            ? 'تعليمي فقط. كل رقم هنا مذكور في مصدر تمت قراءته، ولا يوجد رقم مخمَّن. يضبط المعالج المرخّص المعاملات لكل مريض.'
            : 'Educational only. Every number here is stated in a source that was read; none is guessed. A licensed clinician sets the parameters for each patient.'}
        </p>
        <div className="mt-8 space-y-12">
          {electroModalities.map((m) => (
            <section key={m.id} id={m.id}>
              <h2 className="text-2xl font-black text-ink">
                {m.name[k]} <span className="ms-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">{m.abbr}</span>
              </h2>
              <p className="mt-2 text-sm leading-7 text-ink-soft">{m.summary[k]}</p>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {m.parameters.map((p) => (
                  <div key={p.label.en} className="grid gap-1 py-2 sm:grid-cols-[12rem_1fr]">
                    <dt className="text-sm font-bold text-ink">{p.label[k]}</dt>
                    <dd className="text-sm text-ink-soft">{p.value[k]}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-5 text-sm font-black uppercase tracking-[0.14em] text-ink">{isAr ? 'التطبيق' : 'How it is applied'}</h3>
              <ul className="mt-2 list-disc space-y-1 ps-5 text-sm leading-7 text-ink-soft">
                {m.application.map((a) => <li key={a.en}>{a[k]}</li>)}
              </ul>
              <h3 className="mt-5 text-sm font-black uppercase tracking-[0.14em] text-ink">{isAr ? 'الاحتياطات وموانع الاستعمال' : 'Cautions and contraindications'}</h3>
              <ul className="mt-2 list-disc space-y-1 ps-5 text-sm leading-7 text-ink-soft">
                {m.cautions.map((a) => <li key={a.en}>{a[k]}</li>)}
              </ul>
              <p className="mt-3 text-xs text-ink-soft">
                {isAr ? 'المصادر: ' : 'Sources: '}
                {m.sourceIds.map((id) => `[${srcById.get(id)?.n}]`).join(' ')}
              </p>
            </section>
          ))}
        </div>
        <section className="mt-12" id="by-condition">
          <h2 className="text-2xl font-black text-ink">{isAr ? 'ما تقوله إرشادات الحالات' : 'What condition guidelines say'}</h2>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            {isAr ? 'الإرشادات الخاصة بكل حالة تتقدم على الأرقام العامة أعلاه. بعض الحالات لا يُوصى فيها بهذه الوسائل أصلاً.' : 'A condition-specific guideline outranks the general numbers above. For some conditions these agents are not recommended at all.'}
          </p>
          <div className="mt-4 space-y-5">
            {electroByCondition.map((c) => (
              <div key={c.condition.en}>
                <h3 className="text-sm font-black text-ink">{c.condition[k]} <span className="text-xs font-normal text-ink-soft">[{srcById.get(c.sourceId)?.n}]</span></h3>
                <ul className="mt-1 list-disc space-y-1 ps-5 text-sm leading-7 text-ink-soft">
                  {c.lines.map((l) => <li key={l.en}>{l[k]}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
        {electroPending.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-black text-ink">{isAr ? 'لم تُضف بعد' : 'Not covered yet'}</h2>
          <p className="mt-2 text-sm leading-7 text-ink-soft">
            {isAr
              ? 'لن تُضاف وسيلة إلا بعد قراءة مصدر يذكر معاملاتها: ' + electroPending.join('، ')
              : 'A modality is added only once a source stating its parameters has been read: ' + electroPending.join(', ') + '.'}
          </p>
        </section>
        )}
        <section className="mt-10">
          <h2 className="text-lg font-black text-ink">{isAr ? 'المصادر' : 'Sources'}</h2>
          <ol className="mt-2 list-decimal space-y-2 ps-5 text-xs leading-6 text-ink-soft">
            {electroSources.map((s) => (
              <li key={s.id}>
                <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline">{s.label}</a>
                {isAr ? ' (تم التحقق ' : ' (checked '}{s.verifiedOn})
                <div>{s.claim[k]}</div>
              </li>
            ))}
          </ol>
        </section>
      </PageLayout>
    </>
  );
}
