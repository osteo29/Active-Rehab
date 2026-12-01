import {describe, expect, it} from 'vitest';
import {searchSite} from './unifiedSearch';

describe('searchSite', () => {
  it('ignores queries shorter than two characters', () => {
    expect(searchSite('k', 'en')).toEqual([]);
    expect(searchSite('  ', 'en')).toEqual([]);
  });

  it('finds injury protocols by English name', () => {
    const hits = searchSite('knee', 'en');
    const protocols = hits.filter((hit) => hit.type === 'protocol');
    expect(protocols.length).toBeGreaterThan(0);
    expect(protocols[0].href.startsWith('/en/injuries/')).toBe(true);
  });

  it('finds calculators by their localized title', () => {
    const hits = searchSite('bmi', 'en');
    expect(hits.some((hit) => hit.type === 'calculator' && hit.href.includes('/calculators/'))).toBe(true);
  });

  it('keeps each type to the requested limit', () => {
    const hits = searchSite('a', 'en', 2);
    const counts = hits.reduce<Record<string, number>>((acc, hit) => {
      acc[hit.type] = (acc[hit.type] ?? 0) + 1;
      return acc;
    }, {});
    Object.values(counts).forEach((count) => expect(count).toBeLessThanOrEqual(2));
  });
});
