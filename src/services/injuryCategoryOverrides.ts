/**
 * Temporary category corrections for protocol records whose backend category is wrong.
 *
 * The four records below are tagged "Ligament" in the protocols table, which is a knee/ankle
 * ligament category: it brings "Cutting sports" and "Uncleared cutting or pivoting" into a low
 * back pain, knee osteoarthritis, ITB or lumbar stenosis page. The categories here are the ones
 * the code's own seeds use for the same conditions (src/services/injuryProtocolCatalog.ts).
 *
 * This map is a display fix, not a data fix. Delete an entry once the record in the CMS carries
 * the right category; injuryCategoryOverrides.test.ts fails if a slug stops existing so the map
 * cannot rot silently.
 */
export const CATEGORY_OVERRIDES: Record<string, string> = {
  'non-specific-low-back-pain-acute': 'Overuse',
  'knee-osteoarthritis-conservative': 'Joint',
  'iliotibial-band-syndrome': 'Overuse',
  'spinal-stenosis-lumbar-conservative': 'Overuse',
};

export function categoryOverrideFor(slug: string): string | undefined {
  return CATEGORY_OVERRIDES[slug];
}
