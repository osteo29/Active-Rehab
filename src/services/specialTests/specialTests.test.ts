import {describe, expect, it} from 'vitest';
import {
  arabicRegionCount,
  arabicTestCount,
  chipDirection,
  chipForLang,
  chipHasArabic,
  chipIsNotAvailable,
  getGroupedTests,
  getRegionOptions,
  getSpecialTest,
  parseSourceRefs,
  resolveSources,
  SPECIAL_TEST_RECORDS,
  specialTestSlug,
  slugifyTestName,
  testsForRegion,
  totalTests,
} from './index';
import {SPECIAL_TEST_EN_BODY} from './en';
import {compareEntry} from './parity';
import {isolateFigures} from './index';

describe('special test slugs', () => {
  it('builds one unique, code-first slug for every test', () => {
    const slugs = SPECIAL_TEST_RECORDS.map((record) => specialTestSlug(record));
    expect(slugs).toHaveLength(94);
    expect(new Set(slugs).size).toBe(94);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z]-\d{2}-[a-z0-9-]+$/);
    }
  });

  it('drops the possessive and keeps the searchable name', () => {
    expect(slugifyTestName("Spurling's Test")).toBe('spurling-test');
    expect(slugifyTestName('Painful Arc Sign')).toBe('painful-arc-sign');
    expect(specialTestSlug('C-01')).toBe('c-01-spurling-test');
  });

  it('resolves a full slug, a bare code, and nothing else', () => {
    expect(getSpecialTest('c-01-spurling-test')?.code).toBe('C-01');
    expect(getSpecialTest('C-01')?.code).toBe('C-01');
    expect(getSpecialTest('not-a-test')).toBeUndefined();
  });
});

describe('special test regions', () => {
  it('keeps the reference order and counts', () => {
    const options = getRegionOptions('en');
    expect(options.map((option) => option.key)).toEqual(['C', 'S', 'E', 'W', 'L', 'H', 'K', 'A']);
    expect(options.map((option) => option.count)).toEqual([11, 15, 8, 11, 11, 11, 14, 13]);
    expect(options.reduce((sum, option) => sum + option.count, 0)).toBe(totalTests());
  });

  it('labels regions in both languages without falling back', () => {
    for (const option of getRegionOptions('ar')) {
      expect(option.label).toMatch(/[\u0600-\u06FF]/);
    }
    expect(getRegionOptions('en').map((option) => option.label)).toContain('Ankle and Foot');
  });

  it('filters by region and keeps every test in exactly one group', () => {
    expect(testsForRegion('K')).toHaveLength(14);
    const grouped = getGroupedTests();
    expect(grouped).toHaveLength(8);
    expect(grouped.reduce((sum, group) => sum + group.tests.length, 0)).toBe(94);
  });
});

describe('figures and the not-available marker', () => {
  it('reads Arabic range wording as English', () => {
    expect(chipForLang('Sn 30 إلى 50%', 'en')).toBe('Sn 30 to 50%');
  });

  it('renders an Arabic range as one token so bidi cannot reorder it', () => {
    expect(chipForLang('Sn 30 إلى 50%', 'ar')).toBe('Sn 30–50%');
    expect(chipForLang('Sp 74 إلى 93%', 'ar')).toBe('Sp 74–93%');
    expect(chipForLang('Sn 95% (92 إلى 97%)', 'ar')).toBe('Sn 95% (92–97%)');
    expect(chipForLang('Sn 30 إلى 50%', 'ar')).not.toMatch(/[\u0600-\u06FF]/);
  });

  it('gives each chip its own direction', () => {
    expect(chipDirection('Sn 30–50%')).toBe('ltr');
    expect(chipDirection('LR+ 6.07 (1.46–26.32)')).toBe('ltr');
    expect(chipDirection('مزمن: Sn 92% / Sp 91%')).toBe('rtl');
    expect(chipDirection('3 من 6 إيجابية: Sn 94%')).toBe('rtl');
  });

  it('counts in Arabic agreement', () => {
    expect(arabicTestCount(1)).toBe('اختبار واحد');
    expect(arabicTestCount(8)).toBe('8 اختبارات');
    expect(arabicTestCount(94)).toBe('94 اختبارًا');
    expect(arabicRegionCount(8)).toBe('8 مناطق جسم');
    expect(arabicRegionCount(1)).toBe('منطقة جسم واحدة');
  });

  it('renders the marker in the page language, never as a dash', () => {
    expect(chipForLang('حاد: مش متوفرة بشكل موثوق', 'en')).toBe('acute: Not reliably available');
    expect(chipIsNotAvailable('حاد: مش متوفرة بشكل موثوق')).toBe(true);
    expect(chipIsNotAvailable('Sn 44%')).toBe(false);
  });

  it('leaves no Arabic wording in any English chip', () => {
    for (const record of SPECIAL_TEST_RECORDS) {
      for (const chip of record.chips) {
        expect(chipHasArabic(chipForLang(chip, 'en')), `${record.code}: ${chip}`).toBe(false);
      }
    }
  });

  it('knows which tests have no figures at all', () => {
    const withoutFigures = SPECIAL_TEST_RECORDS.filter((record) => record.chips.length === 0);
    expect(withoutFigures).toHaveLength(30);
  });
});

describe('source references', () => {
  it('reads single, combined and teaching-text references', () => {
    expect(parseSourceRefs('S4').keys).toEqual(['S4']);
    expect(parseSourceRefs('S21، S22، S23').keys).toEqual(['S21', 'S22', 'S23']);
    expect(parseSourceRefs('S1 (نقل عن مراجعة سابقة)').keys).toEqual(['S1']);
    expect(parseSourceRefs('S1 (نقل عن مراجعة سابقة)').parenthetical).toBeDefined();
    expect(parseSourceRefs('وصف تعليمي قياسي (من غير مصدر محدد للأرقام)').teaching).toBe(true);
  });

  it('resolves every referenced key to a titled source with a link', () => {
    for (const record of SPECIAL_TEST_RECORDS) {
      for (const source of resolveSources(parseSourceRefs(record.src))) {
        expect(source.title.length).toBeGreaterThan(10);
        expect(source.url).toMatch(/^https:\/\//);
      }
    }
  });
});

describe('Arabic and English parity', () => {
  const c01 = SPECIAL_TEST_RECORDS.find((record) => record.code === 'C-01')!;
  const c01English = SPECIAL_TEST_EN_BODY['C-01'];
  const arFields = {goal: c01.goalAr, method: c01.methodAr, pos: c01.posAr, note: c01.noteAr};

  it('passes on a faithful entry', () => {
    expect(compareEntry({ar: arFields, en: c01English})).toEqual([]);
  });

  it('catches a figure that changed on the way across', () => {
    const drifted = {...c01English, note: c01English.note.replace('Sn 53%', 'Sn 35%')};
    const issues = compareEntry({ar: arFields, en: drifted});
    expect(issues.some((issue) => issue.kind === 'numbers')).toBe(true);
  });

  it('catches a dropped study attribution', () => {
    const dropped = {...c01English, note: 'Weak sensitivity, so a negative does not rule it out.'};
    const issues = compareEntry({ar: arFields, en: dropped});
    expect(issues.some((issue) => issue.kind === 'study')).toBe(true);
  });

  it('catches a lost not-available marker', () => {
    const s07 = SPECIAL_TEST_RECORDS.find((record) => record.code === 'S-07')!;
    const english = SPECIAL_TEST_EN_BODY['S-07'];
    const stripped = {...english, note: 'No figures for this test.'};
    const issues = compareEntry({
      ar: {goal: s07.goalAr, method: s07.methodAr, pos: s07.posAr, note: s07.noteAr},
      en: stripped,
    });
    expect(issues.some((issue) => issue.kind === 'not-available')).toBe(true);
  });

  it('has an English body for every one of the 94 tests', () => {
    const missing = SPECIAL_TEST_RECORDS.filter((record) => !SPECIAL_TEST_EN_BODY[record.code]);
    expect(missing.map((record) => record.code)).toEqual([]);
    expect(Object.keys(SPECIAL_TEST_EN_BODY)).toHaveLength(94);
  });
});

describe('isolateFigures', () => {
  it('wraps figure-plus-sign tokens in an LTR isolate without changing them', () => {
    const input = 'الركبة 90° flexion والكوع 60° و120° مع 5%';
    const out = isolateFigures(input);
    expect(out).toContain('\u206690°\u2069');
    expect(out).toContain('\u206660°\u2069');
    expect(out).toContain('\u2066120°\u2069');
    expect(out).toContain('\u20665%\u2069');
    expect(out.replace(/[\u2066\u2069]/g, '')).toBe(input);
  });
});
