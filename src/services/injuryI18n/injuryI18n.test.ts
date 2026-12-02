import {describe, expect, it} from 'vitest';
import {
  PROTOCOL_TRANSLATION_COUNT,
  PROTOCOL_TRANSLATIONS,
  arabicPhaseCount,
  buildOverviewEn,
  translateInjury,
} from './index';

describe('injuryI18n', () => {
  it('covers all bundled rehab protocol slugs', () => {
    expect(PROTOCOL_TRANSLATION_COUNT).toBe(100);
    expect(Object.keys(PROTOCOL_TRANSLATIONS)).toHaveLength(100);
  });

  it('returns proper Arabic for ACL reconstruction slug', () => {
    const result = translateInjury(
      {
        slugOrId: 'acl-reconstruction-hamstring-graft',
        nameEn: 'ACL Reconstruction (Hamstring Graft)',
        regionEn: 'Knee',
      },
      'ar',
    );

    expect(result.name).toBe('إعادة بناء الرباط الصليبي الأمامي (ترقيع وتر الفخذ الخلفي)');
    expect(result.bodyRegion).toBe('الركبة');
    expect(/[\u0600-\u06FF]/.test(result.name)).toBe(true);
    expect(result.name).not.toMatch(/Ø|Ù|Ã/);
  });

  it('returns English professional naming when requested', () => {
    const result = translateInjury(
      {
        slugOrId: 'hamstring-strain-grade-ii',
        nameEn: 'Hamstring strain',
        regionEn: 'Hip',
      },
      'en',
    );

    expect(result.name).toContain('Hamstring');
    expect(result.bodyRegion).toBe('Hip');
  });

  it('resolves legacy underscore injury ids', () => {
    const result = translateInjury(
      {slugOrId: 'acl_injury', nameEn: 'ACL injury', regionEn: 'Knee'},
      'ar',
    );

    expect(result.name).toBe('إصابة الرباط الصليبي الأمامي');
  });
});

describe('generated overview sentence', () => {
  it('uses the shared template with region, category and phase count', () => {
    const result = translateInjury(
      {
        slugOrId: 'acl-reconstruction-hamstring-graft',
        nameEn: 'ACL Reconstruction (Hamstring Graft)',
        category: 'Post-surgery',
        regionEn: 'Knee',
        phaseCount: 4,
      },
      'ar',
    );

    expect(result.overview).toContain('في منطقة الركبة');
    expect(result.overview).toContain('تأهيل ما بعد الجراحة');
    expect(result.overview).toContain('4 مراحل علاجية متدرجة');
    expect(result.overview).not.toMatch(/[A-Za-z]{4,}/);
  });

  it('agrees the Arabic phase count for one, two and eleven phases', () => {
    expect(arabicPhaseCount(1)).toBe('مرحلة علاجية واحدة');
    expect(arabicPhaseCount(2)).toBe('مرحلتين علاجيتين');
    expect(arabicPhaseCount(5)).toBe('5 مراحل علاجية');
    expect(arabicPhaseCount(12)).toBe('12 مرحلة علاجية');
    expect(arabicPhaseCount(0)).toBe('');
  });

  it('builds an English overview from the same template', () => {
    const text = buildOverviewEn('ACL Reconstruction', 'Post-surgical Rehabilitation', 'Knee', 4);
    expect(text).toContain('knee');
    expect(text).toContain('4 progressive phases');
    expect(text).toContain('clear goals and progression criteria');
  });
});
