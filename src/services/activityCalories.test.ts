import {describe, expect, it} from 'vitest';
import {estimateActivityKcal, metActivities} from './activityCalories';

describe('activityCalories', () => {
  it('1 MET for 1 kg for 1 hour is 1 kcal', () => {
    expect(estimateActivityKcal(1, 1, 60)).toBeCloseTo(1, 9);
  });
  it('walking 3.5 MET, 70 kg, 30 min is 122.5 kcal', () => {
    expect(estimateActivityKcal(3.5, 70, 30)).toBeCloseTo(122.5, 6);
  });
  it('rejects non-positive input', () => {
    expect(estimateActivityKcal(3.5, 0, 30)).toBeNull();
    expect(estimateActivityKcal(3.5, 70, -5)).toBeNull();
  });
  it('has unique codes', () => {
    expect(new Set(metActivities.map((a) => a.code)).size).toBe(metActivities.length);
  });
});
