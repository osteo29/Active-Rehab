import {type FormEvent, memo, useCallback, useEffect, useRef, useState} from 'react';
import {Link, useNavigate, useSearchParams} from 'react-router-dom';
import {ArrowRight, Search} from 'lucide-react';
import type {Language} from '../../services/translations';
import type {ProtocolPreview, RegionProtocolMap} from '../../services/homeBodyMap';
import {loadProtocolPreview, loadRegionProtocols} from '../../services/homeBodyMap';
import {navigationPaths} from '../../utils/langUrlHelper';
import BodyMap from './BodyMap';
import ProtocolSheet from './ProtocolSheet';
import {BODY_REGIONS, regionLabel, type BodyRegionKey} from './bodyRegions';
import {PLAN_PHASE_COUNT} from '../../services/homeStats';

const Hero = memo(function Hero({lang}: {lang: Language}) {
  const isAr = lang === 'ar';
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [regions, setRegions] = useState<RegionProtocolMap>({});
  const [region, setRegion] = useState<BodyRegionKey | null>(null);
  const [preview, setPreview] = useState<ProtocolPreview | null>(null);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    navigate(`${navigationPaths.injuries(lang)}${term ? `?q=${encodeURIComponent(term)}` : ''}`);
  };

  // The catalogue is loaded once per language; a region only offers protocols that exist in it.
  useEffect(() => {
    let active = true;
    void loadRegionProtocols(lang)
      .then((next) => {
        if (active) setRegions(next);
      })
      .catch(() => {
        if (active) setRegions({});
      });
    return () => {
      active = false;
    };
  }, [lang]);

  const openProtocol = useCallback(
    (slug: string) => {
      const id = requestId.current + 1;
      requestId.current = id;
      setLoading(true);
      void loadProtocolPreview(slug, lang)
        .then((next) => {
          if (requestId.current !== id) return;
          setPreview(next);
          setLoading(false);
        })
        .catch(() => {
          if (requestId.current !== id) return;
          setPreview(null);
          setLoading(false);
        });
    },
    [lang],
  );

  const selectRegion = (key: BodyRegionKey) => {
    setRegion(key);
    const list = regions[key] ?? [];
    if (list.length) openProtocol(list[0].slug);
    else setPreview(null);
    const next = new URLSearchParams(searchParams);
    next.set('region', key);
    setSearchParams(next, {replace: true});
  };

  // A region tapped before the catalogue arrived still opens its first protocol.
  useEffect(() => {
    if (!region) return;
    const list = regions[region] ?? [];
    if (!list.length) {
      setPreview(null);
      return;
    }
    if (preview && list.some((item) => item.slug === preview.slug)) return;
    openProtocol(list[0].slug);
  }, [region, regions, preview, openProtocol]);

  // `?region=Knee` opens the sheet straight away, so a slide or a shared link can point at one protocol.
  const linkedRegion = searchParams.get('region');
  useEffect(() => {
    if (!linkedRegion) return;
    const match = BODY_REGIONS.find((entry) => entry.en.value === linkedRegion);
    if (match) setRegion((current) => current ?? match.en.value);
  }, [linkedRegion]);

  const closeSheet = () => {
    requestId.current += 1;
    setRegion(null);
    setPreview(null);
    setLoading(false);
    if (searchParams.has('region')) {
      const next = new URLSearchParams(searchParams);
      next.delete('region');
      setSearchParams(next, {replace: true});
    }
  };

  const stats = [
    {value: '100', label: isAr ? 'بروتوكول' : 'protocols'},
    {value: '107', label: isAr ? 'عضلة' : 'muscles'},
    {value: '11', label: isAr ? 'حاسبة' : 'calculators'},
    {value: String(PLAN_PHASE_COUNT), label: isAr ? 'مراحل تأهيل لكل خطة' : 'rehab phases per plan'},
  ];

  return (
    <section className="hero-ink relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="hero-glow" />
      <div aria-hidden="true" className="hero-grid" />

      <div className="shell-wide relative grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10 lg:py-16">
        <div className="rise">
          <p className="hero-eyebrow">
            <span className="hero-dot" aria-hidden="true" />
            {isAr ? 'منصة تأهيل تعليمية · بروتوكولات مرحلة بمرحلة' : 'Educational rehab · staged protocols'}
          </p>

          <h1 className="display mt-4 text-[clamp(2.1rem,5.6vw,4rem)] text-[color:var(--hero-ink)]">
            {isAr ? (
              <>
                ارجع للحركة
                <span className="hero-accent"> مرحلة بمرحلة</span>
              </>
            ) : (
              <>
                Get back to movement,
                <span className="hero-accent"> phase by phase</span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-8 text-[color:var(--hero-soft)]">
            {isAr
              ? 'اختار إصابتك أو اضغط على منطقة الجسم، واعرف تمرين كل مرحلة، وتابع تقدمك في لوحة واحدة.'
              : 'Pick an injury or tap a body region, see what each phase asks of you, and track progress in one place.'}
          </p>

          <form onSubmit={submit} role="search" className="mt-7 flex max-w-xl gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--hero-soft)]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                aria-label={isAr ? 'ابحث عن إصابة' : 'Search an injury'}
                placeholder={isAr ? 'ابحث عن إصابة… مثال: تمزق أربطة الكاحل' : 'Search an injury… e.g. ankle sprain'}
                className="hero-input h-12 w-full ps-9 pe-3"
              />
            </div>
            <button type="submit" className="hero-cta h-12 shrink-0 px-5">
              {isAr ? 'ابحث' : 'Search'}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[color:var(--hero-soft)]">{isAr ? 'المناطق:' : 'Regions:'}</span>
            {BODY_REGIONS.map((entry) => {
              const chip = isAr ? entry.ar : entry.en;
              const isCurrent = region === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => selectRegion(chip.value)}
                  aria-pressed={isCurrent}
                  className={`hero-chip ${isCurrent ? 'is-active' : ''}`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            <Link to={navigationPaths.dashboard(lang)} className="hero-link">
              {isAr ? 'لوحة متابعة رحلتي' : 'Open my recovery dashboard'}
              <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
            <span className="hidden h-4 w-px bg-[color:var(--hero-line)] sm:block" />
            <Link to={navigationPaths.assistant(lang)} className="hero-link">
              {isAr ? 'اسأل المساعد' : 'Ask the assistant'}
              <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>

        <div className="rise rise-2 flex min-w-0 justify-center lg:justify-end">
          <div className={`map-stage w-full max-w-[420px] ${region ? 'is-open' : ''}`}>
            <div aria-hidden="true" className="map-frame" />
            <div className="map-corner map-corner-tl" aria-hidden="true" />
            <div className="map-corner map-corner-br" aria-hidden="true" />
            <BodyMap lang={lang} onSelect={selectRegion} selected={region} />
            {region ? (
              <ProtocolSheet
                lang={lang}
                regionLabel={regionLabel(region, isAr)}
                preview={preview}
                alternatives={regions[region] ?? []}
                loading={loading}
                onSelectProtocol={openProtocol}
                onClose={closeSheet}
              />
            ) : null}
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="shell-wide flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="display num text-xl text-[color:var(--hero-ink)]">{stat.value}</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[color:var(--hero-soft)]">
                {stat.label}
              </span>
            </div>
          ))}
          <Link to={navigationPaths.injuries(lang)} className="hero-link text-xs">
            {isAr ? 'كل البروتوكولات' : 'All protocols'}
            <ArrowRight className={`h-3.5 w-3.5 ${isAr ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
