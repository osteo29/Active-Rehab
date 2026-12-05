/**
 * English renderings of the reference's Arabic entries.
 *
 * Rules these follow, and must keep following:
 * - A faithful rendering of the Arabic only: nothing added, nothing dropped,
 *   no extra clinical advice.
 * - Numbers, percentages, LR values and the "not reliably available" marker are
 *   carried over exactly as written in data.ts. Nothing is recomputed or rounded.
 * - Standard English test names and anatomical terms are kept as a physio would
 *   use them.
 * - Where the Arabic note names a study or a sample size, the English keeps it.
 *
 * A code with no entry here has not been rendered yet; the detail page says so
 * instead of showing anything invented.
 */

export type SpecialTestEnglishBody = {
  goal: string;
  method: string;
  pos: string;
  note: string;
};

export const SPECIAL_TEST_EN_BODY: Record<string, SpecialTestEnglishBody> = {
  'C-01': {
    goal: 'Suspicion of cervical radiculopathy (nerve root compression in the intervertebral foramen).',
    method:
      'The patient is seated. The neck moves into extension and lateral flexion towards the affected side (sometimes with rotation, depending on the version), then the examiner applies light axial pressure on the head.',
    pos: "Appearance or increase of pain or tingling that radiates into the arm, matching the patient's complaint (not neck pain alone).",
    note: 'The figures are a range across several studies (Wainner, Viikari-Juntura and Tong). The Shah study reported Sn 90%, but the reviewers recalculated it and it came out at about Sn 53% and Sp 94%. So: weak sensitivity, which means a negative does not rule it out, and a positive supports the diagnosis.',
  },
};

export function englishBodyFor(code: string): SpecialTestEnglishBody | undefined {
  return SPECIAL_TEST_EN_BODY[code];
}
