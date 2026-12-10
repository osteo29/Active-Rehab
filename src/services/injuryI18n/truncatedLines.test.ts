import {describe, expect, it} from 'vitest';
import {isTruncatedClinicalLine, joinWrappedClinicalLines, translateClinicalList} from './translateClinicalText';

describe('wrapped clinical lines', () => {
  it('rejoins a lowercase tail into the bullet above it', () => {
    expect(
      joinWrappedClinicalLines([
        'Reduce pain and inflammation along medial',
        'ankle',
        'Support arch via orthotic or CAM boot (Stage II)',
      ]),
    ).toEqual(['Reduce pain and inflammation along medial ankle', 'Support arch via orthotic or CAM boot (Stage II)']);
  });

  it('rejoins a fragment that closes an open bracket', () => {
    expect(
      joinWrappedClinicalLines(['Monitor for worsening arch collapse (too far', 'lateral heel)']),
    ).toEqual(['Monitor for worsening arch collapse (too far lateral heel)']);
  });

  it('rejoins after a dangling connective', () => {
    expect(joinWrappedClinicalLines(['Refer if progressive motor weakness or', 'intrinsic wasting'])).toEqual([
      'Refer if progressive motor weakness or intrinsic wasting',
    ]);
  });

  it('uses the tail recorded in another data source', () => {
    expect(joinWrappedClinicalLines(['Reduce intrinsic hand muscle weakness and sensory'])).toEqual([
      'Reduce intrinsic hand muscle weakness and sensory symptoms',
    ]);
  });

  it('keeps separate bullets separate', () => {
    const items = ['Avoid deep squatting', 'No flexion beyond 90°', 'Crutches mandatory'];
    expect(joinWrappedClinicalLines(items)).toEqual(items);
  });

  it('still hides what cannot be rejoined', () => {
    const dropped: string[] = [];
    const out = translateClinicalList(['Full range of motion', 'Spine J.'], 'goals', 'en', (line) => dropped.push(line));
    expect(out).toEqual(['Full range of motion']);
    expect(dropped).toEqual(['Spine J.']);
  });

  it('treats a rejoined sentence as complete', () => {
    expect(isTruncatedClinicalLine('Reduce pain and inflammation along medial ankle')).toBe(false);
    expect(isTruncatedClinicalLine('Refer if progressive motor weakness or')).toBe(true);
  });

  it('keeps a truncated line when reviewed Arabic exists', () => {
    expect(translateClinicalList(['Avoid aggravating movements'], 'cautions', 'ar')).toEqual(['تجنب الحركات المهيّجة']);
  });
});
