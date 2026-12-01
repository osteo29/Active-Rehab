import {describe, expect, it} from 'vitest';
import {translateExerciseLabel, translatePhaseLabel} from './translateLabels';

describe('protocol label translation', () => {
  it('composes an Arabic exercise label from the term base', () => {
    expect(translateExerciseLabel('Single-leg Calf Raises', 'ar')).toBe('رفع السمانة على ساق واحدة');
    expect(translateExerciseLabel('Stationary Bike', 'ar')).toBe('الدراجة الثابتة');
  });

  it('leaves English untouched', () => {
    expect(translateExerciseLabel('Single-leg Calf Raises', 'en')).toBe('Single-leg Calf Raises');
    expect(translatePhaseLabel('Return to Sport', 'en')).toBe('Return to Sport');
  });

  it('translates phase titles and falls back to English when unreviewed', () => {
    expect(translatePhaseLabel('Immediate Post-op', 'ar')).toBe('ما بعد الجراحة مباشرة');
    expect(translatePhaseLabel('Some Unreviewed Phase', 'ar')).toBe('Some Unreviewed Phase');
  });
});
