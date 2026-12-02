import {getExerciseSlug, getStaticExercises} from './exerciseService';
import type {Language} from './translations';
import {navigationPaths} from '../utils/langUrlHelper';

export type LibraryExerciseMatch = {label: string; href: string; slug: string};

/**
 * Normalizes an exercise name for exact comparison: case, diacritics,
 * punctuation, hyphens and repeated whitespace are ignored, nothing else.
 */
export function normalizeExerciseName(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u0652\u0670]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

type IndexEntry = {slug: string; region: string; name: string};

let index: Map<string, IndexEntry[]> | null = null;

function getIndex(): Map<string, IndexEntry[]> {
  if (index) return index;
  const next = new Map<string, IndexEntry[]>();
  for (const exercise of getStaticExercises()) {
    const entry: IndexEntry = {
      slug: getExerciseSlug(exercise.name),
      region: String((exercise as {region?: string}).region || ''),
      name: exercise.name,
    };
    const keys = new Set<string>([normalizeExerciseName(exercise.name)]);
    if (exercise.nameAr) keys.add(normalizeExerciseName(exercise.nameAr));
    for (const key of keys) {
      if (!key) continue;
      const bucket = next.get(key) || [];
      if (!bucket.some((item) => item.slug === entry.slug)) bucket.push(entry);
      next.set(key, bucket);
    }
  }
  index = next;
  return index;
}

/**
 * Returns a library exercise only when the name matches exactly one exercise
 * after normalization. Ambiguous or missing names return null, so a protocol
 * exercise is never pointed at a guessed library entry.
 */
export function findLibraryExerciseForPlan(label: string, lang: Language): LibraryExerciseMatch | null {
  const key = normalizeExerciseName(label || '');
  if (!key) return null;
  const matches = getIndex().get(key);
  if (!matches || matches.length !== 1) return null;
  const match = matches[0];
  if (!match.region) return null;
  return {
    label: match.name,
    slug: match.slug,
    href: `${navigationPaths.exercisesMuscle(lang, match.region)}#exercise-${match.slug}`,
  };
}
