import type {InjuryCatalogEntry} from './injuryService';
import {getCatalogInjuries, getInjuryProtocolBySlugWithFallback} from './injuryService';
import {toCanonicalBodyRegion} from './injuryI18n';
import {translateClinicalText} from './injuryI18n/translateClinicalText';
import {translateExerciseLabel, translatePhaseDuration, translatePhaseLabel} from './injuryI18n/translateLabels';
import type {ExercisePlan, InjuryPhase} from './injuryDatabase';
import type {Language} from './translations';

/** Joints the home page map exposes; kept in sync with `components/home/bodyRegions`. */
export type HomeRegionKey = 'Knee' | 'Shoulder' | 'Back' | 'Neck' | 'Ankle' | 'Hip' | 'Wrist' | 'Elbow';

export type RegionProtocol = {slug: string; name: string};

export type PhaseDose = {label: string; dose: string};

export type PhasePreview = {
  label: string;
  duration: string;
  goals: string[];
  cautions: string[];
  doses: PhaseDose[];
};

export type ProtocolPreview = {
  slug: string;
  name: string;
  region: string;
  phaseCount: number;
  phases: PhasePreview[];
};

export type RegionProtocolMap = Record<string, RegionProtocol[]>;

/**
 * A catalogue region is broader than a joint ("Ankle & Foot" covers the ankle), so a
 * joint claims every region whose name contains it. Order matters only for display.
 */
const REGION_ALIASES: Record<HomeRegionKey, string[]> = {
  Knee: ['Knee'],
  Shoulder: ['Shoulder'],
  Back: ['Back', 'Spine'],
  Neck: ['Neck'],
  Ankle: ['Ankle', 'Foot', 'Ankle & Foot'],
  Hip: ['Hip', 'Pelvis'],
  Wrist: ['Wrist', 'Hand', 'Elbow & Wrist'],
  Elbow: ['Elbow', 'Elbow & Wrist'],
};

export function regionMatchesKey(canonicalRegion: string, key: HomeRegionKey): boolean {
  const aliases = REGION_ALIASES[key];
  return aliases.some((alias) => alias.toLowerCase() === canonicalRegion.toLowerCase());
}

/** Groups the protocol catalogue by the joints the map shows, keeping the catalogue order. */
export function groupCatalogByRegion(injuries: InjuryCatalogEntry[], lang: Language): RegionProtocolMap {
  const map: RegionProtocolMap = {};
  const seen = new Set<string>();
  injuries.forEach((injury) => {
    if (!injury.bodyRegion || !injury.slug) return;
    const canonical = toCanonicalBodyRegion(injury.bodyRegion, lang);
    (Object.keys(REGION_ALIASES) as HomeRegionKey[]).forEach((key) => {
      if (!regionMatchesKey(canonical, key)) return;
      const id = `${key}:${injury.slug}`;
      if (seen.has(id)) return;
      seen.add(id);
      map[key] = map[key] ?? [];
      map[key].push({slug: injury.slug, name: injury.name});
    });
  });
  return map;
}

export async function loadRegionProtocols(lang: Language): Promise<RegionProtocolMap> {
  const {injuries} = await getCatalogInjuries(lang);
  return groupCatalogByRegion(injuries, lang);
}

const ARABIC_REPS = /^([0-9]+)\s*reps?$/i;
const ARABIC_SECONDS = /^([0-9]+)\s*(s|sec|secs|seconds)$/i;
const ARABIC_MINUTES = /^([0-9]+)\s*(min|mins|minutes)$/i;

/** Keeps a dose readable in Arabic: numbers stay Latin, the unit is translated. */
export function localizeDoseValue(value: string, lang: Language): string {
  const cleaned = value.trim();
  if (lang !== 'ar') return cleaned;
  const reps = ARABIC_REPS.exec(cleaned);
  if (reps) return `${reps[1]} تكرار`;
  const seconds = ARABIC_SECONDS.exec(cleaned);
  if (seconds) return `${seconds[1]} ثانية`;
  const minutes = ARABIC_MINUTES.exec(cleaned);
  if (minutes) return `${minutes[1]} دقيقة`;
  return cleaned.replace(/reps?/gi, 'تكرار').replace(/sets?/gi, 'مجموعة');
}

/** "3 × 20 reps" for a plan, or whichever part of the prescription the record holds. */
export function formatDose(plan: ExercisePlan, lang: Language): string {
  const sets = plan.sets?.trim();
  const reps = plan.reps?.trim();
  const rest = plan.rest?.trim();
  const parts: string[] = [];
  if (sets && reps) parts.push(`${sets} × ${localizeDoseValue(reps, lang)}`);
  else if (reps) parts.push(localizeDoseValue(reps, lang));
  else if (sets) parts.push(localizeDoseValue(sets, lang));
  if (rest && lang !== 'ar') parts.push(`rest ${rest}`);
  if (rest && lang === 'ar') parts.push(`راحة ${rest}`);
  return parts.join(' · ') || (lang === 'ar' ? 'حسب تقييم الأخصائي' : 'Per clinician');
}

function phaseToPreview(phase: InjuryPhase, lang: Language, isAr: boolean): PhasePreview {
  const doses: PhaseDose[] = (phase.exercisePlans ?? [])
    .filter((plan) => Boolean(plan.label))
    .slice(0, 5)
    .map((plan) => ({
      label: translateExerciseLabel(plan.label, isAr ? 'ar' : 'en'),
      dose: formatDose(plan, lang),
    }));

  return {
    label: translatePhaseLabel(phase.label, isAr ? 'ar' : 'en'),
    duration: translatePhaseDuration(phase.duration, isAr ? 'ar' : 'en'),
    goals: (phase.goals ?? []).slice(0, 4).map((goal) => translateClinicalText(goal, 'goals', isAr ? 'ar' : 'en')),
    cautions: (phase.cautions ?? []).slice(0, 3).map((item) => translateClinicalText(item, 'cautions', isAr ? 'ar' : 'en')),
    doses,
  };
}

/** The protocol the sheet shows when a region is tapped: summary plus every phase, so tabs are instant. */
export async function loadProtocolPreview(slug: string, lang: Language): Promise<ProtocolPreview | null> {
  const isAr = lang === 'ar';
  const {injury} = await getInjuryProtocolBySlugWithFallback(slug, lang);
  if (!injury) return null;

  const {translateInjury} = await import('./injuryI18n');
  const translated = translateInjury(
    {
      slugOrId: slug,
      nameEn: injury.name,
      category: injury.category,
      regionEn: injury.bodyRegion,
      phaseCount: injury.phases?.length,
    },
    lang,
  );

  return {
    slug,
    name: translated.name,
    region: translated.bodyRegion,
    phaseCount: injury.phases?.length ?? 0,
    phases: (injury.phases ?? []).map((phase) => phaseToPreview(phase, lang, isAr)),
  };
}
