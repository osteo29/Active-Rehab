/**
 * Headline stats for the home hero.
 *
 * The phase count comes from the protocol source data
 * (physiorehab-protocols-database/full_protocols.json): 95 of the 100 curated protocols carry
 * four rehab phases and five carry one, so four is the plan structure the library actually uses.
 * It is a constant rather than a runtime count because the hero renders before any protocol
 * fetch, and homeStats.test.ts fails if the source data stops matching it.
 */
export const PLAN_PHASE_COUNT = 4;
