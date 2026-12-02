/**
 * One-repetition-maximum estimate from reps to fatigue.
 * Formula as printed in Brzycki M, "Strength testing: predicting a one-rep max from reps-to-fatigue",
 * JOPERD 1993 (opened and read 2026-12-02): predicted 1RM = weight / (1.0278 - 0.0278 x reps).
 * The paper says the formula is only valid for fewer than about 10 reps-to-fatigue.
 */
export const ONE_RM_SOURCE = {
  label: 'Brzycki M. Strength testing: predicting a one-rep max from reps-to-fatigue. JOPERD 1993;64(1).',
  url: 'https://brzycki.scholar.princeton.edu/sites/g/files/toruqf4561/files/brzycki/files/mb-1993-01.pdf',
  verifiedOn: '2026-12-02',
};
export const ONE_RM_MAX_REPS = 10;

export function estimateOneRepMax(weight: number, reps: number): number | null {
  if (!Number.isFinite(weight) || !Number.isFinite(reps)) return null;
  if (weight <= 0 || !Number.isInteger(reps) || reps < 1 || reps > ONE_RM_MAX_REPS) return null;
  return weight / (1.0278 - 0.0278 * reps);
}

/** Plain arithmetic: a percentage of a known 1RM. */
export function loadAtPercent(oneRm: number, percent: number): number | null {
  if (!Number.isFinite(oneRm) || !Number.isFinite(percent) || oneRm <= 0 || percent <= 0 || percent > 100) return null;
  return (oneRm * percent) / 100;
}
