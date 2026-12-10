import {describe, expect, it} from 'vitest';
import {CATEGORY_OVERRIDES} from './injuryCategoryOverrides';
import {PROTOCOL_TRANSLATIONS} from './injuryI18n/protocolDictionary.generated';

describe('protocol category overrides', () => {
  it('only covers protocols that still exist in the catalogue', () => {
    Object.keys(CATEGORY_OVERRIDES).forEach((slug) => {
      expect(Object.prototype.hasOwnProperty.call(PROTOCOL_TRANSLATIONS, slug)).toBe(true);
    });
  });

  it('never sends a condition back to the ligament category', () => {
    Object.values(CATEGORY_OVERRIDES).forEach((category) => {
      expect(['Joint', 'Overuse', 'Muscle', 'Tendon', 'Bone']).toContain(category);
    });
  });
});
