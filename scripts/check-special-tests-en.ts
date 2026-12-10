/**
 * Reports how complete the English side of the special-tests reference is, and
 * whether each rendered entry keeps its figures, study names and markers.
 *
 * Run: npx tsx scripts/check-special-tests-en.ts
 * Exits non-zero when a rendered entry breaks a parity rule.
 */
import {SPECIAL_TEST_RECORDS} from '../src/services/specialTests';
import {SPECIAL_TEST_EN_BODY} from '../src/services/specialTests/en';
import {compareEntry} from '../src/services/specialTests/parity';
import {specialTestsCopy} from '../src/services/specialTests/uiStrings';

const total = SPECIAL_TEST_RECORDS.length;
const rendered = SPECIAL_TEST_RECORDS.filter((record) => SPECIAL_TEST_EN_BODY[record.code]);
const missing = SPECIAL_TEST_RECORDS.filter((record) => !SPECIAL_TEST_EN_BODY[record.code]);

console.log(`English bodies: ${rendered.length}/${total}`);
if (missing.length > 0) {
  console.log(`Not rendered yet (${missing.length}): ${missing.map((record) => record.code).join(', ')}`);
}

let problems = 0;
for (const record of rendered) {
  const english = SPECIAL_TEST_EN_BODY[record.code];
  const issues = compareEntry({
    ar: {goal: record.goalAr, method: record.methodAr, pos: record.posAr, note: record.noteAr},
    en: english,
  });
  for (const issue of issues) {
    problems += 1;
    if (issue.kind === 'numbers') {
      console.log(`  ${record.code}: numbers differ (missing in EN: ${issue.missing.join(', ') || '-'}; extra in EN: ${issue.extra.join(', ') || '-'})`);
    } else if (issue.kind === 'study') {
      console.log(`  ${record.code}: study ${issue.name} ${issue.year} missing in EN`);
    } else {
      console.log(`  ${record.code}: not-available marker lost in EN`);
    }
  }
}

const arCopy = specialTestsCopy('ar');
const enCopy = specialTestsCopy('en');
const caveatBoth =
  arCopy.honestyPoints.some((point) => point.includes('وصف تعليمي قياسي')) &&
  enCopy.honestyPoints.some((point) => point.includes('standard teaching text'));
const translatedLine = enCopy.translatedNote.trim().length > 0;

console.log(`Parity problems: ${problems}`);
console.log(`Teaching-text caveat in both languages: ${caveatBoth ? 'yes' : 'NO'}`);
console.log(`Translated-from-Arabic line on English pages: ${translatedLine ? 'yes' : 'NO'}`);

if (problems > 0 || !caveatBoth || !translatedLine) {
  process.exit(1);
}
