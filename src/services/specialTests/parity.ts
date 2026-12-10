/**
 * Parity rules between the Arabic reference and its English rendering.
 *
 * These exist because the English side is a translation, and the failure that
 * matters is a figure, a study name or a caveat that quietly changes on the way
 * across. Everything here compares the two texts without editing either.
 */
import {SPECIAL_TEST_NA_AR} from './data';

/** Numeric tokens: 79, 9.24, 81.8%, 0.47. Ranges keep both ends. */
export function numericTokens(text: string): string[] {
  return (text.match(/\d+(?:[.,]\d+)?%?/g) ?? []).map((token) => token.replace(',', '.'));
}

/** Author names that carry a year, e.g. "Gismervik 2017", "Hegedus 2008". */
export function citedStudyNames(text: string): Array<{name: string; year: string}> {
  const found: Array<{name: string; year: string}> = [];
  const pattern = /\b([A-Z][A-Za-z-]{2,})\s*(?:et al\.?\s*)?((?:19|20)\d{2})\b/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    found.push({name: match[1], year: match[2]});
  }
  return found;
}

/**
 * Latin words inside the Arabic text: study names without a year (Wainner,
 * Shah, Beumer) and anatomical terms alike. The Arabic embeds these as-is, so
 * anything here that is missing from the English is a lost attribution or a
 * lost term.
 */
export function latinWords(text: string): string[] {
  // Capitalised only: the Arabic embeds author names as capitalised Latin words,
  // while anatomical terms come in lower case after the Arabic article.
  const words: string[] = text.match(/[A-Z][A-Za-z'-]{2,}/g) ?? [];
  return Array.from(new Set(words.filter((word) => !['the', 'and', 'for', 'with', 'et', 'al'].includes(word.toLowerCase()))));
}

export function mentionsNotAvailable(text: string): boolean {
  const lower = text.toLowerCase();
  return lower.includes(SPECIAL_TEST_NA_AR) || lower.includes('not reliably available');
}

export type ParityIssue =
  | {kind: 'numbers'; missing: string[]; extra: string[]}
  | {kind: 'study'; name: string; year: string}
  | {kind: 'not-available'};

export type ParityInput = {
  ar: {goal: string; method: string; pos: string; note: string};
  en: {goal: string; method: string; pos: string; note: string};
};

/**
 * Compares one entry. Numbers must match as a multiset (order and repetition
 * both count), every year-anchored study name in the Arabic must appear in the
 * English, and the not-available marker must survive.
 */
export function compareEntry(input: ParityInput): ParityIssue[] {
  const issues: ParityIssue[] = [];
  const fields: Array<keyof ParityInput['ar']> = ['goal', 'method', 'pos', 'note'];

  for (const field of fields) {
    const arNumbers = numericTokens(input.ar[field]).sort();
    const enNumbers = numericTokens(input.en[field]).sort();
    const missing: string[] = [];
    const extra: string[] = [];
    const arPool = [...arNumbers];
    for (const value of enNumbers) {
      const at = arPool.indexOf(value);
      if (at >= 0) arPool.splice(at, 1);
      else extra.push(value);
    }
    const enPool = [...enNumbers];
    for (const value of arNumbers) {
      const at = enPool.indexOf(value);
      if (at >= 0) enPool.splice(at, 1);
      else missing.push(value);
    }
    if (missing.length > 0 || extra.length > 0) {
      issues.push({kind: 'numbers', missing, extra});
    }
  }

  const arText = fields.map((field) => input.ar[field]).join(' ');
  const enText = fields.map((field) => input.en[field]).join(' ');
  for (const study of citedStudyNames(arText)) {
    if (!enText.includes(study.name) || !enText.includes(study.year)) {
      issues.push({kind: 'study', name: study.name, year: study.year});
    }
  }
  for (const word of latinWords(arText)) {
    if (!enText.toLowerCase().includes(word.toLowerCase())) {
      issues.push({kind: 'study', name: word, year: '-'});
    }
  }

  if (mentionsNotAvailable(arText) && !enText.toLowerCase().includes('not reliably available')) {
    issues.push({kind: 'not-available'});
  }

  return issues;
}
