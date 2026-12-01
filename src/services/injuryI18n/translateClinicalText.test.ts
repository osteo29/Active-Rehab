import {describe, expect, it} from 'vitest';
import {translateClinicalText} from './translateClinicalText';

describe('clinical phrase translation', () => {
  it('uses reviewed wording for exact phrases', () => {
    expect(translateClinicalText('Prevention', 'goals', 'ar')).toBe('الوقاية');
    expect(translateClinicalText('Avoid aggravating movements', 'cautions', 'ar')).toBe('تجنب الحركات المهيّجة');
  });

  it('composes numeric criteria', () => {
    expect(translateClinicalText('Pain ≤3/10 at rest', 'markers', 'ar')).toBe('ألم ≤3/10 وقت الراحة');
    expect(translateClinicalText('Strength ≥75% limb symmetry', 'markers', 'ar')).toBe('قوة ≥75% من تماثل الطرف');
    expect(translateClinicalText('Running 30 min pain-free', 'markers', 'ar')).toBe('جري 30 دقيقة بدون ألم');
  });

  it('falls back to English rather than inventing wording', () => {
    expect(translateClinicalText('Some unreviewed sentence', 'goals', 'ar')).toBe('Some unreviewed sentence');
    expect(translateClinicalText('Prevention', 'goals', 'en')).toBe('Prevention');
  });
});

describe('red flag phrases', () => {
  it('translates every red flag in the protocol data', async () => {
    const {getAllInjuries} = await import('../injuryDatabase');
    const {translateClinicalText} = await import('./translateClinicalText');
    const missing = new Set<string>();
    for (const injury of getAllInjuries() as Array<{redFlags?: string[]}>) {
      for (const flag of injury.redFlags || []) {
        if (translateClinicalText(flag, 'redFlags', 'ar') === flag) missing.add(flag);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it('leaves English unchanged and keeps unknown phrases as written', async () => {
    const {translateClinicalText} = await import('./translateClinicalText');
    expect(translateClinicalText('Night pain', 'redFlags', 'en')).toBe('Night pain');
    expect(translateClinicalText('Unmapped phrase', 'redFlags', 'ar')).toBe('Unmapped phrase');
  });
});
