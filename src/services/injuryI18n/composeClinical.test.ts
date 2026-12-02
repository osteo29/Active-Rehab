import {describe, expect, it} from 'vitest';
import {composeClinical} from './composeClinical';
import {translateClinicalText} from './translateClinicalText';

describe('composeClinical', () => {
  it('attaches an Arabic noun to a verbal frame', () => {
    expect(composeClinical('Avoid aggressive stretching')).toBe('تجنّب التمدد العنيف');
    expect(composeClinical('Monitor for joint catching')).toBe('راقب انحباس المفصل');
    expect(composeClinical('No heavy overhead lifting')).toBe('لا رفع الأثقال فوق الرأس');
  });

  it('puts the adjective after the noun and agrees in gender', () => {
    expect(composeClinical('Full active ROM')).toBe('مدى حركة نشط كامل');
    expect(composeClinical('Full mobility')).toBe('حركية كاملة');
    expect(composeClinical('Symmetric power')).toBe('قدرة متماثلة');
  });

  it('keeps the English when the phrase is not covered', () => {
    expect(composeClinical('Avoid something we have never reviewed')).toBeNull();
    expect(composeClinical('Avoid')).toBeNull();
    expect(composeClinical('')).toBeNull();
  });

  it('drops a leading preposition before looking the term up', () => {
    expect(composeClinical('Avoid for joint catching')).toBe('تجنّب انحباس المفصل');
  });

  it('is used by translateClinicalText but never overrides a reviewed phrase', () => {
    expect(translateClinicalText('Avoid aggressive stretching', 'cautions', 'ar')).toBe('تجنّب التمدد العنيف');
    expect(translateClinicalText('No heavy lifting', 'cautions', 'ar')).toBe('لا رفع للأثقال');
    expect(translateClinicalText('Avoid aggressive stretching', 'cautions', 'en')).toBe('Avoid aggressive stretching');
  });
});
