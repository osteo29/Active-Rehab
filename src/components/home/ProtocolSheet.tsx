import {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, Printer, X} from 'lucide-react';
import {Link} from 'react-router-dom';
import type {Language} from '../../services/translations';
import type {ProtocolPreview, RegionProtocol} from '../../services/homeBodyMap';
import {navigationPaths} from '../../utils/langUrlHelper';

type Props = {
  lang: Language;
  regionLabel: string;
  preview: ProtocolPreview | null;
  alternatives: RegionProtocol[];
  loading: boolean;
  onSelectProtocol: (slug: string) => void;
  onClose: () => void;
};

/**
 * The protocol that opens over the body map when a region is tapped. It reads the
 * same record the protocol page reads, so nothing here can drift from the library.
 */
export default function ProtocolSheet({
  lang,
  regionLabel,
  preview,
  alternatives,
  loading,
  onSelectProtocol,
  onClose,
}: Props) {
  const isAr = lang === 'ar';
  const [phaseIndex, setPhaseIndex] = useState(0);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPhaseIndex(0);
  }, [preview?.slug]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const phase = preview?.phases[Math.min(phaseIndex, (preview?.phases.length ?? 1) - 1)] ?? null;
  const others = useMemo(
    () => alternatives.filter((item) => item.slug !== preview?.slug).slice(0, 4),
    [alternatives, preview?.slug],
  );

  return (
    <div
      ref={sheetRef}
      className="protocol-sheet"
      role="dialog"
      aria-label={isAr ? `بروتوكول ${regionLabel}` : `${regionLabel} protocol`}
    >
      <div className="sheet-scroll">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="sheet-eyebrow">
            {regionLabel}
            {preview ? (
              <>
                <span className="sheet-dot" aria-hidden="true" />
                {isAr
                  ? `${preview.phaseCount} مراحل`
                  : `${preview.phaseCount} phase${preview.phaseCount === 1 ? '' : 's'}`}
              </>
            ) : null}
          </p>
          <h2 className="mt-2 text-xl font-black leading-tight text-[color:var(--hero-ink)] sm:text-2xl">
            {loading ? (isAr ? 'جاري تحميل البروتوكول…' : 'Loading protocol…') : preview?.name ?? (isAr ? 'لا يوجد بروتوكول لهذه المنطقة بعد' : 'No protocol for this region yet')}
          </h2>
        </div>
        <button type="button" onClick={onClose} className="sheet-close" aria-label={isAr ? 'إغلاق' : 'Close'}>
          <X className="h-4 w-4" />
        </button>
      </div>

      {preview && preview.phases.length > 0 ? (
        <>
          <div className="sheet-tabs" role="tablist" aria-label={isAr ? 'المراحل' : 'Phases'}>
            {preview.phases.map((item, index) => (
              <button
                key={`${item.label}-${index}`}
                type="button"
                role="tab"
                aria-selected={index === phaseIndex}
                onClick={() => setPhaseIndex(index)}
                className={`sheet-tab ${index === phaseIndex ? 'is-active' : ''}`}
              >
                <span className="sheet-tab-index num">{index + 1}</span>
                <span className="sheet-tab-text">
                  <span className="sheet-tab-label">{item.label}</span>
                  <span className="sheet-tab-duration num">{item.duration}</span>
                </span>
              </button>
            ))}
          </div>

          {phase ? (
            <div className="sheet-body">
              <div>
                <p className="sheet-label">{isAr ? 'أهداف المرحلة' : 'Goals this phase'}</p>
                <ul className="sheet-goals">
                  {phase.goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>

              {phase.cautions.length ? (
                <div className="sheet-flag">
                  <p className="sheet-label sheet-label-flag">{isAr ? 'محاذير' : 'Precautions'}</p>
                  <ul>
                    {phase.cautions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {phase.doses.length ? (
                <div>
                  <p className="sheet-label">{isAr ? 'التمارين · الجرعة' : 'Exercises · dose'}</p>
                  <ul className="sheet-doses">
                    {phase.doses.map((dose) => (
                      <li key={dose.label}>
                        <span className="sheet-dose-label">{dose.label}</span>
                        <span className="sheet-dose-value num">{dose.dose}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </>
      ) : null}

      {others.length ? (
        <div className="sheet-others">
          <p className="sheet-label">{isAr ? 'أيضًا في نفس المنطقة' : 'Also in this region'}</p>
          <div className="flex flex-wrap gap-2">
            {others.map((item) => (
              <button
                key={item.slug}
                type="button"
                className="hero-chip"
                onClick={() => onSelectProtocol(item.slug)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      </div>

      {preview ? (
        <div className="sheet-actions">
          <Link to={navigationPaths.injuryDetail(lang, preview.slug)} className="hero-cta">
            {isAr ? 'افتح البروتوكول كامل' : 'Open full protocol'}
            <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
          <Link to={`${navigationPaths.injuryDetail(lang, preview.slug)}?print=1`} className="sheet-secondary">
            <Printer className="h-3.5 w-3.5" />
            {isAr ? 'خطة المريض للطباعة' : 'Print patient plan'}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
