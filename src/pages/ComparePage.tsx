import {useMemo} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import PageLayout from './PageLayout';
import usePreferredLang from './usePreferredLang';
import Seo from '../components/seo/Seo';
import {getGeneratedRehabPhaseRows, getGeneratedRehabProtocolRows} from '../services/generatedRehabProtocolSource';
import {getRehabProtocolSlug} from '../services/rehabProtocolSupabaseService';
import {translatePhaseLabel, translatePhaseDuration} from '../services/injuryI18n/translateLabels';
import {translateClinicalText} from '../services/injuryI18n/translateClinicalText';
import {buildHreflangs} from '../utils/langUrlHelper';

/**
 * Side-by-side view of two protocols: phase titles, timing, goals, precautions and criteria to progress,
 * exactly as they appear on each protocol page. Nothing is added or summarised here.
 */
export default function ComparePage() {
  const lang = usePreferredLang();
  const isAr = lang === 'ar';
  const l = isAr ? 'ar' : 'en';
  const [params, setParams] = useSearchParams();
  const rows = useMemo(() => getGeneratedRehabProtocolRows().slice().sort((a, b) => a.name.localeCompare(b.name)), []);
  const bySlug = useMemo(() => new Map(rows.map((r) => [getRehabProtocolSlug(r.name), r])), [rows]);

  const picks = [params.get('a'), params.get('b')].map((slug) => (slug ? bySlug.get(slug) ?? null : null));
  const setPick = (key: 'a' | 'b', value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, {replace: true});
  };

  return (
    <>
      <Seo
        title={isAr ? 'مقارنة البروتوكولات | Active Rehab' : 'Compare protocols | Active Rehab'}
        description={isAr ? 'قارن مراحل بروتوكولين جنبا إلى جنب: التوقيت والأهداف والاحتياطات ومعايير التقدم.' : 'Compare two rehab protocols side by side: phase timing, goals, precautions and criteria to progress.'}
        canonicalPath="/compare"
        hreflangs={buildHreflangs('/compare')}
      />
      <PageLayout title={isAr ? 'مقارنة البروتوكولات' : 'Compare protocols'}>
        <div className="no-print grid gap-3 sm:grid-cols-2">
          {(['a', 'b'] as const).map((key, i) => (
            <label key={key} className="block text-sm font-bold text-ink">
              {isAr ? (i === 0 ? 'البروتوكول الأول' : 'البروتوكول الثاني') : i === 0 ? 'First protocol' : 'Second protocol'}
              <select
                value={params.get(key) ?? ''}
                onChange={(e) => setPick(key, e.target.value)}
                className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2 text-sm font-normal"
              >
                <option value="">{isAr ? 'اختر' : 'Choose'}</option>
                {rows.map((r) => (
                  <option key={r.id} value={getRehabProtocolSlug(r.name)}>{r.name}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        {!picks[0] && !picks[1] ? (
          <p className="mt-6 text-sm leading-7 text-ink-soft">
            {isAr ? 'اختر بروتوكولين لعرض مراحلهما جنبا إلى جنب.' : 'Choose two protocols to see their phases side by side.'}
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {picks.map((row, idx) => {
              if (!row) return <div key={idx} className="rounded-2xl border border-dashed border-line p-6 text-sm text-ink-soft">{isAr ? 'لم يُختر بعد' : 'Not chosen yet'}</div>;
              const phases = getGeneratedRehabPhaseRows(row.id);
              return (
                <section key={row.id} className="rounded-2xl border border-line bg-white/70 p-5">
                  <h2 className="text-lg font-black text-ink">
                    <Link to={`/${lang}/injuries/${getRehabProtocolSlug(row.name)}`} className="underline decoration-line underline-offset-4">{row.name}</Link>
                  </h2>
                  <p className="mt-1 text-xs text-ink-soft">{row.category}</p>
                  <ol className="mt-4 space-y-5">
                    {phases.map((ph) => (
                      <li key={ph.id}>
                        <div className="text-sm font-black text-ink">
                          {ph.phase_number}. {translatePhaseLabel(ph.title, l)}
                          <span className="ms-2 text-xs font-bold text-ink-soft">{translatePhaseDuration(ph.timeline ?? '', l)}</span>
                        </div>
                        <Block title={isAr ? 'الأهداف' : 'Goals'} items={(ph.goals ?? []).map((t) => translateClinicalText(t, 'goals', l))} />
                        <Block title={isAr ? 'احتياطات' : 'Precautions'} items={(ph.precautions ?? []).map((t) => translateClinicalText(t, 'cautions', l))} />
                        <Block title={isAr ? 'معايير التقدم' : 'Criteria to progress'} items={(ph.criteria_to_progress ?? []).map((t) => translateClinicalText(t, 'markers', l))} />
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>
        )}
        <p className="mt-8 text-xs leading-6 text-ink-soft">
          {isAr ? 'تعليمي فقط. يقرر المعالج الخطة لكل مريض.' : 'Educational only. Your clinician decides the plan for you.'}
        </p>
      </PageLayout>
    </>
  );
}

function Block({title, items}: {title: string; items: string[]}) {
  if (!items.length) return null;
  return (
    <div className="mt-2">
      <div className="text-[11px] font-black uppercase tracking-[0.14em] text-ink-soft">{title}</div>
      <ul className="mt-1 list-disc space-y-0.5 ps-5 text-sm leading-6 text-ink/85">
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </div>
  );
}
