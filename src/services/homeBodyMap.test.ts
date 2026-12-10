import {describe, expect, it} from 'vitest';
import type {InjuryCatalogEntry} from './injuryService';
import {formatDose, groupCatalogByRegion, localizeDoseValue, regionMatchesKey} from './homeBodyMap';

const entry = (slug: string, name: string, bodyRegion: string): InjuryCatalogEntry => ({
  id: slug.replace(/-/g, '_'),
  slug,
  name,
  category: 'Ligament',
  bodyRegion,
  overview: '',
  commonIn: [],
  source: 'generated',
});

describe('groupCatalogByRegion', () => {
  const catalog = [
    entry('acl-tear', 'ACL tear', 'Knee'),
    entry('ankle-sprain', 'Ankle sprain', 'Ankle & Foot'),
    entry('tennis-elbow', 'Tennis elbow', 'Elbow & Wrist'),
    entry('low-back-pain', 'Low back pain', 'Spine'),
  ];

  it('files a joint under every catalogue region that contains it', () => {
    const grouped = groupCatalogByRegion(catalog, 'en');
    expect(grouped.Knee.map((item) => item.slug)).toEqual(['acl-tear']);
    expect(grouped.Ankle.map((item) => item.slug)).toEqual(['ankle-sprain']);
    expect(grouped.Elbow.map((item) => item.slug)).toEqual(['tennis-elbow']);
    expect(grouped.Wrist.map((item) => item.slug)).toEqual(['tennis-elbow']);
    expect(grouped.Back.map((item) => item.slug)).toEqual(['low-back-pain']);
  });

  it('leaves a joint with no protocol out rather than inventing one', () => {
    const grouped = groupCatalogByRegion(catalog, 'en');
    expect(grouped.Neck).toBeUndefined();
    expect(grouped.Hip).toBeUndefined();
  });
});

describe('regionMatchesKey', () => {
  it('matches a joint against the broader catalogue region', () => {
    expect(regionMatchesKey('Ankle & Foot', 'Ankle')).toBe(true);
    expect(regionMatchesKey('Knee', 'Ankle')).toBe(false);
  });
});

describe('dose formatting', () => {
  it('keeps the prescription the record holds, in the reader language', () => {
    expect(formatDose({label: 'Quad sets', sets: '3', reps: '20 reps'}, 'en')).toBe('3 × 20 reps');
    expect(formatDose({label: 'Quad sets', sets: '3', reps: '20 reps'}, 'ar')).toBe('3 × 20 تكرار');
    expect(formatDose({label: 'Cryotherapy', rest: '2 h'}, 'en')).toBe('rest 2 h');
  });

  it('never invents a dose when the record has none', () => {
    expect(formatDose({label: 'Gait training'}, 'en')).toBe('Per clinician');
    expect(formatDose({label: 'Gait training'}, 'ar')).toBe('حسب تقييم الأخصائي');
  });

  it('translates units but leaves the numbers Latin', () => {
    expect(localizeDoseValue('15-20 min', 'ar')).toBe('15-20 min');
    expect(localizeDoseValue('30 seconds', 'ar')).toBe('30 ثانية');
  });
});
