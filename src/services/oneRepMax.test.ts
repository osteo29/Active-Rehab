import {describe, expect, it} from 'vitest';
import {estimateOneRepMax, loadAtPercent} from './oneRepMax';

describe('oneRepMax', () => {
  it('returns the weight itself for 1 rep', () => {
    expect(estimateOneRepMax(100, 1)).toBeCloseTo(100, 6);
  });
  it('matches the paper example: 10 reps with 225 lb is about 300 lb', () => {
    expect(estimateOneRepMax(225, 10)).toBeCloseTo(300, 0);
  });
  it('refuses more than 10 reps or invalid input', () => {
    expect(estimateOneRepMax(100, 11)).toBeNull();
    expect(estimateOneRepMax(0, 5)).toBeNull();
    expect(estimateOneRepMax(100, 2.5)).toBeNull();
  });
  it('computes a percentage of 1RM', () => {
    expect(loadAtPercent(200, 50)).toBe(100);
    expect(loadAtPercent(200, 120)).toBeNull();
  });
});
