import {describe, expect, it} from 'vitest';
import {matchesProtocolRegion, protocolRegionValues, toCanonicalBodyRegion} from './taxonomy';

/** Region values the live protocol catalogue stores today. */
const CATALOGUE_REGIONS = ['Knee', 'Shoulder', 'Hip', 'Spine', 'Ankle & Foot', 'Elbow & Wrist', 'Upper Limb'];

/** Every clickable joint on the home page body map. */
const BODY_MAP_JOINTS = ['Neck', 'Shoulder', 'Elbow', 'Wrist', 'Back', 'Hip', 'Knee', 'Ankle'];

describe('protocol region links', () => {
  it('resolves every body-map joint to a region the catalogue actually stores', () => {
    for (const joint of BODY_MAP_JOINTS) {
      const values = protocolRegionValues(joint);
      const hits = CATALOGUE_REGIONS.filter((region) => values.includes(region));
      expect(hits.length, `${joint} resolves to no catalogue region`).toBeGreaterThan(0);
    }
  });

  it('matches the grouped regions the catalogue uses', () => {
    expect(matchesProtocolRegion('Spine', 'Back')).toBe(true);
    expect(matchesProtocolRegion('Spine', 'Neck')).toBe(true);
    expect(matchesProtocolRegion('Ankle & Foot', 'Ankle')).toBe(true);
    expect(matchesProtocolRegion('Elbow & Wrist', 'Wrist')).toBe(true);
    expect(matchesProtocolRegion('Elbow & Wrist', 'Elbow')).toBe(true);
    expect(matchesProtocolRegion('Knee', 'Shoulder')).toBe(false);
  });

  it('works when the catalogue rows are translated', () => {
    expect(toCanonicalBodyRegion('الكاحل والقدم', 'ar')).toBe('Ankle & Foot');
    expect(matchesProtocolRegion('الكاحل والقدم', 'Ankle', 'ar')).toBe(true);
    expect(matchesProtocolRegion('العمود الفقري', 'Back', 'ar')).toBe(true);
    expect(matchesProtocolRegion('الركبة', 'Ankle', 'ar')).toBe(false);
  });

  it('keeps an unknown region from matching everything', () => {
    expect(matchesProtocolRegion('Knee', 'Not a region')).toBe(false);
  });

  it('treats an empty selection as no filter', () => {
    expect(matchesProtocolRegion('Knee', '')).toBe(true);
  });
});
