import {describe, expect, it} from 'vitest';
import {translateNutritionText} from './translateNutrition';

describe('translateNutritionText', () => {
  it('returns reviewed Arabic for catalogue strings', () => {
    expect(translateNutritionText('Greek yogurt', 'ar')).toBe('زبادي يوناني');
    expect(translateNutritionText('Recovery calories', 'ar')).toBe('سعرات التعافي');
    expect(translateNutritionText('Anti-inflammatory support', 'ar')).toBe('دعم مضاد للالتهاب');
    expect(translateNutritionText('Supports collagen building and tissue healing', 'ar')).toBe('يدعم بناء الكولاجين والتئام الأنسجة');
  });
  it('turns doses into Arabic units', () => {
    expect(translateNutritionText('500 mg/day', 'ar')).toBe('500 ملجم يوميًا');
    expect(translateNutritionText('10-15 g', 'ar')).toBe('10–15 جم');
    expect(translateNutritionText('1000-2000 IU/day', 'ar')).toBe('1000–2000 وحدة دولية يوميًا');
  });
  it('keeps English for unreviewed text and for the English locale', () => {
    expect(translateNutritionText('Dragon fruit smoothie', 'ar')).toBe('Dragon fruit smoothie');
    expect(translateNutritionText('Greek yogurt', 'en')).toBe('Greek yogurt');
  });
});
