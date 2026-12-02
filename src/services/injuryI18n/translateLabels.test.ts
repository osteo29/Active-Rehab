import {describe, expect, it} from 'vitest';
import {translateExerciseLabel, translatePhaseDuration, translatePhaseLabel} from './translateLabels';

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

describe('translatePhaseDuration', () => {
  it('turns week, month and day ranges into Arabic with the range kept LTR', () => {
    expect(translatePhaseDuration('Week 0–2', 'ar')).toBe('الأسبوع \u20660–2\u2069');
    expect(translatePhaseDuration('Month 4-9', 'ar')).toBe('الشهر \u20664–9\u2069');
    expect(translatePhaseDuration('Week 6', 'ar')).toBe('الأسبوع \u20666\u2069');
    expect(translatePhaseDuration('Days 1–3', 'ar')).toBe('اليوم \u20661–3\u2069');
  });

  it('leaves English alone and returns unknown text unchanged', () => {
    expect(translatePhaseDuration('Week 0–2', 'en')).toBe('Week 0–2');
    expect(translatePhaseDuration('حسب الحالة', 'ar')).toBe('حسب الحالة');
  });
});
