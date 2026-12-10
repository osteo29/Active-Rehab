import {formatConditionName} from '../medicalTerminology';
import type {Language} from '../translations';
import {LEGACY_INJURY_NAMES_AR} from './legacyCatalog';
import {PROTOCOL_TRANSLATIONS} from './protocolDictionary.generated';
import {
  inferBodyRegionFromProtocolRegion,
  translateActivityContext,
  translateBodyRegion,
  toCanonicalBodyRegion,
  isKnownBodyRegion,
  protocolRegionValues,
  matchesProtocolRegion,
  translateCategory,
} from './taxonomy';

export {translateCategory, translateBodyRegion, translateActivityContext, inferBodyRegionFromProtocolRegion, toCanonicalBodyRegion, isKnownBodyRegion, protocolRegionValues, matchesProtocolRegion};
export {PROTOCOL_TRANSLATIONS, PROTOCOL_TRANSLATION_COUNT} from './protocolDictionary.generated';
export * from './uiStrings';

export type InjuryTranslationInput = {
  /** Protocol slug (kebab-case) or legacy id (underscore) */
  slugOrId: string;
  /** English display name from data source */
  nameEn: string;
  /** Category string from protocol row or catalog */
  category?: string;
  /** Body region from protocol JSON region field */
  regionEn?: string;
  /** English overview / description */
  overviewEn?: string;
  /** Number of phases in the protocol, used by the generated overview sentence */
  phaseCount?: number;
};

export type InjuryTranslationResult = {
  name: string;
  category: string;
  bodyRegion: string;
  overview: string;
};

function normalizeSlugKey(slugOrId: string) {
  return slugOrId.trim().toLowerCase().replace(/_/g, '-');
}

function normalizeLegacyId(slugOrId: string) {
  return slugOrId.trim().toLowerCase().replace(/-/g, '_');
}

function hasArabicText(value: string) {
  return /[\u0600-\u06FF]/.test(value);
}

/** Arabic phase count with correct agreement: 1 مرحلة, 2 مرحلتان, 3-10 مراحل, 11+ مرحلة. */
export function arabicPhaseCount(count: number): string {
  if (!Number.isFinite(count) || count < 1) return '';
  if (count === 1) return 'مرحلة علاجية واحدة';
  if (count === 2) return 'مرحلتين علاجيتين';
  if (count <= 10) return `${count} مراحل علاجية`;
  return `${count} مرحلة علاجية`;
}

/** Generated overview sentence — one template for every protocol, both languages. */
export function buildOverviewAr(
  nameAr: string,
  categoryAr: string,
  bodyRegionAr: string,
  phaseCount?: number,
) {
  const phases = phaseCount ? arabicPhaseCount(phaseCount) : '';
  const phaseClause = phases ? `، يتضمن ${phases} متدرجة` : '';
  return `${nameAr}: بروتوكول تأهيل منظم في منطقة ${bodyRegionAr} من فئة ${categoryAr}${phaseClause} وأهدافًا واضحة للتعافي.`;
}

export function buildOverviewEn(
  name: string,
  category: string,
  bodyRegion: string,
  phaseCount?: number,
) {
  const phaseClause = phaseCount ? ` with ${phaseCount} progressive phase${phaseCount === 1 ? '' : 's'}` : ' with progressive phases';
  return `${name} is a structured rehab protocol for the ${bodyRegion.toLowerCase()} (${category.toLowerCase()})${phaseClause}, clear goals and progression criteria.`;
}

/**
 * Primary injury translation API — replaces injuryLocalization.ts
 */
export function translateInjury(
  input: InjuryTranslationInput,
  lang: Language,
): InjuryTranslationResult {
  const slugKey = normalizeSlugKey(input.slugOrId);
  const legacyId = normalizeLegacyId(input.slugOrId);
  const protocolEntry = PROTOCOL_TRANSLATIONS[slugKey];

  const regionEn = input.regionEn || protocolEntry?.regionEn || 'General';
  const bodyRegionKey = inferBodyRegionFromProtocolRegion(regionEn);
  const categoryRaw = input.category || 'General';

  if (lang === 'en') {
    const name = formatConditionName(input.nameEn, 'en');
    return {
      name: protocolEntry?.titleEn || name,
      category: translateCategory(categoryRaw, 'en'),
      bodyRegion: translateBodyRegion(bodyRegionKey, 'en'),
      overview:
        input.overviewEn ||
        buildOverviewEn(
          protocolEntry?.titleEn || name,
          translateCategory(categoryRaw, 'en'),
          translateBodyRegion(bodyRegionKey, 'en'),
          input.phaseCount,
        ),
    };
  }

  const nameAr =
    protocolEntry?.nameAr ||
    LEGACY_INJURY_NAMES_AR[legacyId] ||
    (hasArabicText(input.nameEn) ? input.nameEn : formatConditionName(input.nameEn, 'ar'));

  const categoryAr = translateCategory(categoryRaw, 'ar');
  // A dictionary entry can carry a non-region string (a category name, for example) in regionAr.
  // Fall back to the inferred region so an Arabic page never shows an untranslated region value.
  const bodyRegionAr = isKnownBodyRegion(protocolEntry?.regionAr)
    ? (protocolEntry?.regionAr as string)
    : translateBodyRegion(bodyRegionKey, 'ar');

  const overview =
    (input.overviewEn && hasArabicText(input.overviewEn) ? input.overviewEn : null) ||
    buildOverviewAr(nameAr, categoryAr, bodyRegionAr, input.phaseCount);

  return {
    name: nameAr,
    category: categoryAr,
    bodyRegion: bodyRegionAr,
    overview,
  };
}

/** @deprecated Use translateInjury — kept for gradual migration */
export function getLocalizedInjuryName(id: string, fallback: string, lang: Language) {
  return translateInjury({slugOrId: id, nameEn: fallback}, lang).name;
}

/** @deprecated Use translateInjury */
export function getLocalizedCategory(category: string, lang: Language) {
  return translateCategory(category, lang);
}

/** @deprecated Use translateInjury */
export function getLocalizedBodyRegion(bodyRegion: string, lang: Language) {
  return translateBodyRegion(bodyRegion, lang);
}

/** @deprecated Use translateActivityContext */
export function getLocalizedCommonInjuryContext(item: string, lang: Language) {
  return translateActivityContext(item, lang);
}

/** @deprecated Use translateInjury */
export function getLocalizedInjuryOverview(
  injuryName: string,
  category: string,
  bodyRegion: string,
  fallback: string,
  lang: Language,
) {
  if (lang !== 'ar') return fallback;
  return translateInjury(
    {slugOrId: '', nameEn: injuryName, category, regionEn: bodyRegion, overviewEn: fallback},
    'ar',
  ).overview;
}

export function textLooksArabic(value: string) {
  return hasArabicText(value);
}
