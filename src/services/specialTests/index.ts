/**
 * Helpers over the verbatim special-tests dataset: slugs, region filtering,
 * source reference parsing and the language handling of the Sn/Sp chips.
 * Nothing here changes clinical content; it only indexes what data.ts holds.
 */
import {
  SPECIAL_TEST_NA_AR,
  SPECIAL_TEST_NA_EN,
  SPECIAL_TEST_RECORDS,
  SPECIAL_TEST_REGIONS,
  SPECIAL_TEST_SOURCES,
  SPECIAL_TEST_TEACHING_AR,
  type SpecialTestRecord,
  type SpecialTestRegion,
  type SpecialTestRegionKey,
} from './data';

export type SpecialTestLang = 'en' | 'ar';

export {SPECIAL_TEST_NA_AR, SPECIAL_TEST_NA_EN, SPECIAL_TEST_RECORDS, SPECIAL_TEST_TEACHING_AR};
export type {SpecialTestRecord, SpecialTestRegion, SpecialTestRegionKey};

/**
 * URL slug for a test: the reference code first, then the English name, e.g.
 * "C-01" + "Spurling's Test" -> "c-01-spurling-test". The code keeps the page
 * tied to the reference and the name is what people actually search for.
 * The bare code ("c-01") stays a valid lookup so a shorter link still resolves.
 */
export function slugifyTestName(name: string): string {
  return name
    .toLowerCase()
    .replace(/['\u2019]s\b/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const BY_CODE = new Map<string, SpecialTestRecord>(
  SPECIAL_TEST_RECORDS.map((record) => [record.code.trim().toUpperCase(), record]),
);

export function specialTestSlug(recordOrCode: SpecialTestRecord | string): string {
  const record =
    typeof recordOrCode === 'string' ? BY_CODE.get(recordOrCode.trim().toUpperCase()) : recordOrCode;
  if (!record) {
    return typeof recordOrCode === 'string' ? recordOrCode.trim().toLowerCase() : '';
  }
  const name = slugifyTestName(record.en);
  return name ? `${record.code.toLowerCase()}-${name}` : record.code.toLowerCase();
}

const BY_SLUG = new Map<string, SpecialTestRecord>(
  SPECIAL_TEST_RECORDS.map((record) => [specialTestSlug(record), record]),
);

export const SPECIAL_TESTS = SPECIAL_TEST_RECORDS;

export function getSpecialTest(slug: string): SpecialTestRecord | undefined {
  const key = slug.trim().toLowerCase();
  return BY_SLUG.get(key) ?? BY_CODE.get(key.toUpperCase());
}

export function getRegion(key: SpecialTestRegionKey): SpecialTestRegion {
  const region = SPECIAL_TEST_REGIONS.find((item) => item.key === key);
  if (!region) {
    throw new Error(`Unknown special-test region: ${key}`);
  }
  return region;
}

export function regionLabel(key: SpecialTestRegionKey, lang: SpecialTestLang): string {
  const region = getRegion(key);
  return lang === 'ar' ? region.ar : region.en;
}

export type RegionOption = {key: SpecialTestRegionKey; label: string; count: number};

/** Regions in the reference's own order, with the number of tests in each. */
export function getRegionOptions(lang: SpecialTestLang): RegionOption[] {
  return SPECIAL_TEST_REGIONS.map((region) => ({
    key: region.key,
    label: lang === 'ar' ? region.ar : region.en,
    count: SPECIAL_TEST_RECORDS.filter((record) => record.regionKey === region.key).length,
  }));
}

export function testsForRegion(key: SpecialTestRegionKey): SpecialTestRecord[] {
  return SPECIAL_TEST_RECORDS.filter((record) => record.regionKey === key);
}

/** Tests grouped by region, in the reference's order. */
export function getGroupedTests(): Array<{region: SpecialTestRegion; tests: SpecialTestRecord[]}> {
  return SPECIAL_TEST_REGIONS.map((region) => ({region, tests: testsForRegion(region.key)}));
}

const SOURCE_KEY_PATTERN = /S(\d+)/g;
const SOURCE_PARENTHETICAL_AR = 'نقل عن مراجعة سابقة';
const SOURCE_PARENTHETICAL_EN = 'cited from an earlier review';

export type SourceRefs = {
  keys: string[];
  /** True when the entry carries the reference's "standard teaching text" note. */
  teaching: boolean;
  /** Extra parenthetical the reference puts after the key, translated for display. */
  parenthetical?: string;
};

/**
 * The reference stores sources as free text: "S4", "S1، S2", "S21، S22، S23",
 * "S1 (نقل عن مراجعة سابقة)", or the teaching-text note. This reads the keys
 * out of it without altering what the entry says.
 */
export function parseSourceRefs(src: string): SourceRefs {
  const keys = Array.from(new Set((src.match(SOURCE_KEY_PATTERN) ?? []).map((token) => token.toUpperCase())))
    .filter((key) => Boolean(SPECIAL_TEST_SOURCES[key]));
  const teaching = src.includes(SPECIAL_TEST_TEACHING_AR) || (keys.length === 0 && !src.includes('S'));
  const parenthetical = src.includes(SOURCE_PARENTHETICAL_AR) ? SOURCE_PARENTHETICAL_AR : undefined;
  return {keys, teaching, parenthetical};
}

export function sourceParenthetical(refs: SourceRefs, lang: SpecialTestLang): string | undefined {
  if (!refs.parenthetical) return undefined;
  return lang === 'ar' ? refs.parenthetical : SOURCE_PARENTHETICAL_EN;
}

export function resolveSources(refs: SourceRefs): Array<{key: string; title: string; url: string}> {
  return refs.keys.map((key) => ({key, ...SPECIAL_TEST_SOURCES[key]}));
}

export function getSources(): Array<{key: string; title: string; url: string}> {
  return Object.entries(SPECIAL_TEST_SOURCES).map(([key, value]) => ({key, ...value}));
}

/**
 * Wording the reference puts inside the Sn/Sp chips. Only the words around the
 * figures are translated; the figures themselves are never touched.
 * Longest phrases come first so a shorter one cannot eat part of a longer one.
 */
const CHIP_PHRASES: Array<[string, string]> = [
  ['في أشخاص أصحاء فقط', 'in healthy people only'],
  ['في أشخاص أصحاء', 'in healthy people'],
  ['المرضى المشكوك فيهم فقط', 'suspected patients only'],
  ['لما العناصر الأربعة كلها إيجابية', 'when all 4 items are positive'],
  ['أقل من 1 من 5 إيجابي', 'fewer than 1 of 5 positive'],
  ['3 من 5 إيجابي', '3 of 5 positive'],
  ['3 من 6 إيجابية', '3 of 6 positive'],
  ['أي full-thickness tear', 'any full-thickness tear'],
  ['أي RCT', 'any RCT'],
  ['full-thickness فقط', 'full-thickness only'],
  ['تقريبًا', 'approximately'],
  ['في دراسة واحدة', 'in one study'],
  ['لـlabral tear', 'for labral tear'],
  ['رعاية أولية', 'primary care'],
  ['أخصائي MSK', 'MSK specialist'],
  ['دراسة Beumer', 'Beumer study'],
  ['مزمن', 'chronic'],
  ['حاد', 'acute'],
  [' إلى ', ' to '],
  ['أقل من', 'under'],
  [' فقط', ' only'],
];

/**
 * Chips carry Arabic range wording ("Sn 30 إلى 50%"). Arabic renders the range
 * as one token with an en dash so the bidi algorithm cannot reorder the figures
 * and the percent sign around the Arabic word; English reads "to".
 */
export function chipForLang(chip: string, lang: SpecialTestLang): string {
  if (lang === 'ar') {
    return chip.replaceAll(' إلى ', '–');
  }
  let result = chip.replaceAll(SPECIAL_TEST_NA_AR, SPECIAL_TEST_NA_EN);
  for (const [ar, en] of CHIP_PHRASES) {
    result = result.replaceAll(ar, en);
  }
  return result;
}

/**
 * A chip that is only figures reads left-to-right; a chip carrying Arabic
 * wording reads right-to-left. Rendering it in the wrong direction is what
 * scrambles the percent sign.
 */
export function chipDirection(chip: string): 'ltr' | 'rtl' {
  return /[\u0600-\u06FF]/.test(chip) ? 'rtl' : 'ltr';
}

/** Arabic counts: 1 اختبار واحد, 2 اختبارين, 3-10 اختبارات, 11+ اختبارًا. */
export function arabicTestCount(count: number): string {
  if (count === 1) return 'اختبار واحد';
  if (count === 2) return 'اختبارين';
  if (count >= 3 && count <= 10) return `${count} اختبارات`;
  return `${count} اختبارًا`;
}

/** Arabic region counts: 1 منطقة جسم واحدة, 2 منطقتين, 3-10 مناطق جسم, 11+ منطقة جسم. */
export function arabicRegionCount(count: number): string {
  if (count === 1) return 'منطقة جسم واحدة';
  if (count === 2) return 'منطقتين';
  if (count >= 3 && count <= 10) return `${count} مناطق جسم`;
  return `${count} منطقة جسم`;
}

/** True when any Arabic letter survives a chip's English rendering. */
export function chipHasArabic(chip: string): boolean {
  return /[\u0600-\u06FF]/.test(chip);
}

export function chipIsNotAvailable(chip: string): boolean {
  return chip.includes(SPECIAL_TEST_NA_AR);
}

export function testName(record: SpecialTestRecord, lang: SpecialTestLang): string {
  return lang === 'ar' ? record.ar : record.en;
}

export function totalTests(): number {
  return SPECIAL_TEST_RECORDS.length;
}

export function searchTests(query: string, lang: SpecialTestLang): SpecialTestRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return SPECIAL_TEST_RECORDS;
  return SPECIAL_TEST_RECORDS.filter((record) =>
    [record.code, record.en, record.ar, regionLabel(record.regionKey, lang)]
      .join(' ')
      .toLowerCase()
      .includes(q),
  );
}

// Arabic prose interleaves Arabic words with Latin figures. A figure followed by a
// degree or percent sign can be reordered by the bidi algorithm (90° drawing as °90),
// so each figure-plus-sign token is wrapped in an LTR isolate. Direction only: the
// characters and the numbers themselves are untouched.
export function isolateFigures(text: string): string {
  return text.replace(/(\d+(?:[.,]\d+)?\s?[°%])/g, (match) => `\u2066${match}\u2069`);
}
