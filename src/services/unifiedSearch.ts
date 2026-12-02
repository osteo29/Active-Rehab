import {CALCULATOR_PAGE_CONFIGS} from './calculatorPages';
import {getArticles} from './articles';
import {getExercises, ensureExercisesLoaded} from './exerciseService';
import {getAllInjuries, getInjurySlug} from './injuryDatabase';
import {biomechanicsTopics} from './biomechanics/topics';
import {translateInjury} from './injuryI18n';
import type {Language} from './translations';
import {navigationPaths} from '../utils/langUrlHelper';
import {getExerciseSlug} from './exerciseService';

export type SearchHitType = 'protocol' | 'exercise' | 'article' | 'calculator' | 'biomechanics';

export type SearchHit = {
  type: SearchHitType;
  title: string;
  subtitle: string;
  href: string;
  score: number;
};

const TYPE_WEIGHT: Record<SearchHitType, number> = {
  protocol: 3,
  exercise: 2,
  article: 2,
  calculator: 2,
  biomechanics: 2,
};

const TYPE_LABEL: Record<SearchHitType, {en: string; ar: string}> = {
  protocol: {en: 'Protocol', ar: 'بروتوكول'},
  exercise: {en: 'Exercise', ar: 'تمرين'},
  article: {en: 'Article', ar: 'مقال'},
  calculator: {en: 'Calculator', ar: 'حاسبة'},
  biomechanics: {en: 'Biomechanics', ar: 'الميكانيكا الحيوية'},
};

export function searchTypeLabel(type: SearchHitType, lang: Language) {
  return TYPE_LABEL[type][lang];
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[\u064b-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Arabic words are often typed with the definite article or without it; try both. */
function tokenVariants(token: string) {
  const variants = [token];
  if (/^[\u0600-\u06FF]{5,}$/.test(token) && token.startsWith('ال')) {
    variants.push(token.slice(2));
  }
  return variants;
}

function scoreText(haystack: string, tokens: string[], titleBonus: boolean) {
  const text = normalize(haystack);
  if (!text) return 0;
  let score = 0;
  for (const token of tokens) {
    if (!token) continue;
    const index = tokenVariants(token)
      .map((variant) => text.indexOf(variant))
      .find((position) => position !== -1);
    if (index === undefined) continue;
    score += token.length >= 4 ? 2 : 1;
    if (index === 0) score += 1;
    if (titleBonus) score += 1;
  }
  return score;
}

/**
 * One search box over the four content families the site already ships:
 * injury protocols, the exercise library, articles and calculators.
 * Pure and synchronous so it can run on every keystroke without a request.
 */
export function searchSite(rawQuery: string, lang: Language, limitPerType = 8): SearchHit[] {
  const query = normalize(rawQuery);
  if (query.length < 2) return [];
  const tokens = query.split(' ').filter(Boolean);
  const hits: SearchHit[] = [];

  // Protocols
  for (const injury of getAllInjuries()) {
    const translated = translateInjury(
      {
        slugOrId: getInjurySlug(injury),
        nameEn: injury.name,
        category: injury.category,
        regionEn: injury.bodyRegion,
        overviewEn: injury.overview,
      },
      lang,
    );
    const score =
      scoreText(`${translated.name} ${injury.name}`, tokens, true) +
      scoreText(`${translated.bodyRegion} ${translated.category} ${injury.overview ?? ''}`, tokens, false);
    if (score <= 0) continue;
    hits.push({
      type: 'protocol',
      title: translated.name,
      subtitle: `${translated.bodyRegion} · ${translated.category}`,
      href: `/${lang}/injuries/${getInjurySlug(injury)}`,
      score: score * TYPE_WEIGHT.protocol,
    });
  }

  // Exercises
  for (const exercise of getExercises()) {
    const arName = exercise.nameAr ?? '';
    const score =
      scoreText(`${exercise.name} ${arName}`, tokens, true) +
      scoreText(`${exercise.mainMuscle} ${(exercise.muscles ?? []).join(' ')} ${exercise.equipment}`, tokens, false);
    if (score <= 0) continue;
    hits.push({
      type: 'exercise',
      title: lang === 'ar' && arName ? arName : exercise.name,
      subtitle: `${exercise.mainMuscle} · ${exercise.equipment}`,
      href: `${navigationPaths.exercisesMuscle(lang, exercise.mainMuscle)}#exercise-${getExerciseSlug(exercise.name)}`,
      score: score * TYPE_WEIGHT.exercise,
    });
  }

  // Articles
  for (const article of getArticles(lang)) {
    const score = scoreText(article.title, tokens, true) + scoreText(article.excerpt, tokens, false);
    if (score <= 0) continue;
    hits.push({
      type: 'article',
      title: article.title,
      subtitle: article.category,
      href: `/${lang}/insights/${article.slug}`,
      score: score * TYPE_WEIGHT.article,
    });
  }

  // Biomechanics lessons
  for (const topic of biomechanicsTopics) {
    const score = scoreText(topic.title[lang], tokens, true) + scoreText(topic.summary[lang], tokens, false);
    if (score <= 0) continue;
    hits.push({
      type: 'biomechanics',
      title: topic.title[lang],
      subtitle: topic.summary[lang],
      href: `/${lang}/biomechanics/${topic.slug}`,
      score: score * TYPE_WEIGHT.biomechanics,
    });
  }

  // Calculators
  for (const calculator of CALCULATOR_PAGE_CONFIGS) {
    const title = lang === 'ar' ? calculator.titleAr : calculator.titleEn;
    const description = lang === 'ar' ? calculator.descriptionAr : calculator.descriptionEn;
    const score = scoreText(title, tokens, true) + scoreText(description, tokens, false);
    if (score <= 0) continue;
    hits.push({
      type: 'calculator',
      title,
      subtitle: description,
      href: navigationPaths.calculatorsDetail(lang, calculator.slug),
      score: score * TYPE_WEIGHT.calculator,
    });
  }

  const perType = new Map<SearchHitType, number>();
  return hits
    .sort((a, b) => b.score - a.score)
    .filter((hit) => {
      const count = perType.get(hit.type) ?? 0;
      if (count >= limitPerType) return false;
      perType.set(hit.type, count + 1);
      return true;
    });
}

/** Makes sure the exercise library is loaded before the first search on the page. */
export async function prepareSearchIndex() {
  try {
    await ensureExercisesLoaded();
  } catch {
    // The static library still backs search if the remote catalogue is unavailable.
  }
}
