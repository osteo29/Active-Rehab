import {describe, expect, it} from 'vitest';
import {isTruncatedClinicalLine, translateClinicalList} from './translateClinicalText';

describe('truncated clinical lines', () => {
  it('flags lines that stop mid-sentence', () => {
    for (const line of [
      'Refer if progressive motor weakness, intrinsic wasting, or',
      'Differentiate from lateral epicondylalgia (tenderness 4–5',
      'joints',
      'Spine J.',
      'DIP joint must NOT be allowed to flex — even',
      'Reduce intrinsic hand muscle weakness and sensory',
    ]) {
      expect(isTruncatedClinicalLine(line)).toBe(true);
    }
  });

  it('keeps complete lines and Arabic', () => {
    for (const line of ['Avoid deep squatting', 'Pain ≤3/10 with walking', 'Zone I–II (mallet): DIP splint 0° extension × 8 weeks (see Mallet Finger protocol)', 'تجنب الحركات']) {
      expect(isTruncatedClinicalLine(line)).toBe(false);
    }
  });

  it('drops a cut line and its fragment tail, and reports them', () => {
    const dropped: string[] = [];
    const out = translateClinicalList(['Full range of motion', 'Reduce arm pain and neurovascular', 'symptoms'], 'goals', 'en', (l) => dropped.push(l));
    expect(out).toEqual(['Full range of motion']);
    expect(dropped.length).toBe(2);
  });

  it('keeps a truncated line when reviewed Arabic exists', () => {
    expect(translateClinicalList(['Avoid aggravating movements'], 'cautions', 'ar')).toEqual(['تجنب الحركات المهيّجة']);
  });
});
