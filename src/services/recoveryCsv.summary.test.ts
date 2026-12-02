import {describe, expect, it} from 'vitest';
import {buildClinicianSummary} from './recoveryCsv';
import type {RecoveryJourney} from '../hooks/useMyRecovery';

const journey = {
  id: 'j', injurySlug: 'x', injuryName: 'Knee', currentPhase: 2, totalPhases: 4,
  startedAt: '2026-11-01T10:00:00.000Z', updatedAt: '2026-11-05T10:00:00.000Z', painLevel: 3,
  painHistory: [{date: '2026-11-01T10:00:00.000Z', level: 6}, {date: '2026-11-05T10:00:00.000Z', level: 3}],
  notes: [{id: 'n', date: '2026-11-05T10:00:00.000Z', text: 'Stairs easier'}], phases: [], status: 'active',
} as unknown as RecoveryJourney;

describe('buildClinicianSummary', () => {
  it('lists condition, pain readings and notes without inventing anything', () => {
    const text = buildClinicianSummary(journey, 'en');
    expect(text).toContain('Condition: Knee');
    expect(text).toContain('- 2026-11-01: 6');
    expect(text).toContain('- 2026-11-05: 3');
    expect(text).toContain('Stairs easier');
    expect(text).toContain('not a clinical assessment');
  });
  it('writes Arabic labels', () => {
    expect(buildClinicianSummary(journey, 'ar')).toContain('الإصابة');
  });
});
