/**
 * Page copy for the special-tests section.
 *
 * The Arabic intro is the opening page of the reference itself, copied as it
 * stands. The English is a faithful rendering of that same page: nothing added,
 * no extra clinical instruction.
 */
import {arabicRegionCount, arabicTestCount, type SpecialTestLang} from './index';

export type SpecialTestsCopy = {
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  heroTitle: string;
  allRegions: string;
  searchPlaceholder: string;
  searchLabel: string;
  regionFilterLabel: string;
  clear: string;
  testsLabel: string;
  regionsLabel: string;
  resultsLabel: (count: number) => string;
  countTests: (count: number) => string;
  countRegions: (count: number) => string;
  noResults: string;
  noResultsHint: string;
  open: string;
  howToReadHeading: string;
  howToReadBody: string;
  lrHeading: string;
  lrBody: string;
  honestyHeading: string;
  honestyPoints: string[];
  sourcesHeading: string;
  sourcesIntro: string;
  sourcesLink: string;
  goalLabel: string;
  methodLabel: string;
  positiveLabel: string;
  figuresLabel: string;
  statNoteLabel: string;
  sourceLabel: string;
  teachingSource: string;
  noFigures: string;
  notAvailable: string;
  translatedNote: string;
  regionIntroLabel: string;
  backToLibrary: string;
  testCodeLabel: string;
  pendingEnglish: string;
};

const ar: SpecialTestsCopy = {
  navLabel: 'الاختبارات الخاصة',
  eyebrow: 'مرجع سريري',
  title: 'الاختبارات الخاصة',
  metaTitle: 'الاختبارات الخاصة في التقييم العضلي الهيكلي | 94 اختبار',
  description:
    'مرجع للاختبارات الخاصة: 94 اختبارًا في 8 مناطق جسم، لكل اختبار هدفه وطريقة أدائه والنتيجة الإيجابية وأرقام الحساسية والتخصص ومصدرها.',
  heroTitle: '94 اختبارًا خاصًا، مرتبة حسب منطقة الجسم',
  allRegions: 'كل المناطق',
  searchPlaceholder: 'اكتب اسم اختبار أو كوده…',
  searchLabel: 'بحث في الاختبارات',
  regionFilterLabel: 'تصفية حسب المنطقة',
  clear: 'مسح',
  testsLabel: 'اختبار',
  regionsLabel: 'منطقة جسم',
  resultsLabel: (count) =>
    count === 1
      ? 'نتيجة واحدة'
      : count === 2
        ? 'نتيجتين'
        : count >= 3 && count <= 10
          ? `${count} نتائج`
          : `${count} نتيجة`,
  countTests: arabicTestCount,
  countRegions: arabicRegionCount,
  noResults: 'مفيش نتائج مطابقة',
  noResultsHint: 'جرّب تشيل فلتر أو تكتب جزء من اسم الاختبار.',
  open: 'افتح الاختبار',
  howToReadHeading: 'إزاي تقرأ المرجع ده',
  howToReadBody:
    'كل اختبار له بطاقة بنفس الترتيب: الاسم، الهدف (بيشك في إيه)، طريقة الأداء، النتيجة الإيجابية، الـSensitivity وSpecificity، والمصدر. الاختصارات: Sn هي sensitivity، وSp هي specificity، وLR+ وLR- هما likelihood ratios.',
  lrHeading: 'ليه اختبار واحد نادرًا ما يشخّص؟',
  lrBody:
    'الاختبار الخاص بيغير الاحتمال، مش بيحسم التشخيص. LR+ = Sn / (1 - Sp) و LR- = (1 - Sn) / Sp. القاعدة التقريبية: LR+ أكبر من 10 أو LR- أقل من 0.1 بيغيروا الاحتمال بشكل كبير، لكن LR+ بين 2 و5 بيغير شوية بس. أغلب الاختبارات في الجداول دي LR+ عندها أقل من 5، يعني الإيجابي بيزود الشك شوية، والسلبي بيقلله شوية. عشان كده في الإكلينيك بنعمل cluster (مجموعة اختبارات مع بعض) ونربطهم بالتاريخ المرضي والـROM والقوة والـimaging لو لزم. ولما الاختبار حساسيته عالية (SnNout) السلبي بيستبعد، ولما تخصصه عالي (SpPin) الإيجابي بيأكد، بس لو الأرقام نفسها ثابتة وموثوقة.',
  honestyHeading: 'صراحة عن المصادر (مهم)',
  honestyPoints: [
    'أرقام Sn/Sp/LR كلها منقولة من المصادر المذكورة في آخر المرجع (مراجعات منهجية، ومقالات منشورة)، وقُريت فعلًا مش من الذاكرة. لو الأرقام متضاربة بين مصادر كتبت الاتنين.',
    'لو مفيش رقم موثوق اتكتب «مش متوفرة بشكل موثوق». ما اتخترعش أي رقم.',
    'طريقة الأداء والنتيجة الإيجابية وصف تعليمي قياسي مكتوب بإيجاز، ومش منقول من كتاب محدد. اتبع الطريقة اللي دكتور المادة بيدرّسها وكتاب المنهج (زي Magee) لو في فرق.',
    'عدد كبير من الدراسات الأصلية صغيرة أو فيها تحيز. اللي ضعيف مكتوب إنه ضعيف.',
    'المرجع تعليمي، مش بديل عن التقييم الإكلينيكي الكامل ولا عن رأي الدكتور المشرف.',
  ],
  sourcesHeading: 'المصادر',
  sourcesIntro: 'كل رقم في المرجع ده منسوب لمصدر من القائمة دي.',
  sourcesLink: 'كل المصادر (27)',
  goalLabel: 'الهدف',
  methodLabel: 'طريقة الأداء',
  positiveLabel: 'النتيجة الإيجابية',
  figuresLabel: 'الحساسية والتخصص',
  statNoteLabel: 'ملاحظة على الأرقام',
  sourceLabel: 'المصدر',
  teachingSource: 'وصف تعليمي قياسي (من غير مصدر محدد للأرقام)',
  noFigures: 'مفيش أرقام حساسية وتخصص موثوقة للاختبار ده في المرجع.',
  notAvailable: 'مش متوفرة بشكل موثوق',
  translatedNote: '',
  regionIntroLabel: 'عن المنطقة',
  backToLibrary: 'كل الاختبارات',
  testCodeLabel: 'الكود',
  pendingEnglish: '',
};

const en: SpecialTestsCopy = {
  navLabel: 'Special tests',
  eyebrow: 'Clinical reference',
  title: 'Special tests',
  metaTitle: 'Orthopaedic special tests: 94 tests with Sn and Sp | Active-Rehab',
  description:
    'A reference for orthopaedic special tests: 94 tests across 8 body regions, each with its goal, how to perform it, the positive finding, sensitivity and specificity figures and the source behind them.',
  heroTitle: '94 special tests, ordered by body region',
  allRegions: 'All regions',
  searchPlaceholder: 'Search a test or its code…',
  searchLabel: 'Search the tests',
  regionFilterLabel: 'Filter by region',
  clear: 'Clear',
  testsLabel: 'tests',
  regionsLabel: 'body regions',
  resultsLabel: (count) => `${count} results`,
  countTests: (count) => `${count} tests`,
  countRegions: (count) => `${count} body regions`,
  noResults: 'No matching tests',
  noResultsHint: 'Try clearing a filter or using a shorter part of the name.',
  open: 'Open test',
  howToReadHeading: 'How to read this reference',
  howToReadBody:
    'Every test has a card in the same order: the name, the goal (what it is testing for), how to perform it, the positive finding, Sensitivity and Specificity, and the source. Abbreviations: Sn is sensitivity, Sp is specificity, and LR+ and LR- are likelihood ratios.',
  lrHeading: 'Why one test rarely makes a diagnosis',
  lrBody:
    'A special test shifts the probability; it does not settle the diagnosis. LR+ = Sn / (1 - Sp) and LR- = (1 - Sn) / Sp. Rule of thumb: an LR+ above 10 or an LR- below 0.1 shift the probability a lot, while an LR+ between 2 and 5 shifts it only a little. Most tests in these tables have an LR+ under 5, meaning a positive raises the suspicion a little and a negative lowers it a little. That is why clinically we use a cluster (a group of tests together) and tie it to the history, ROM, strength and imaging where needed. When a test has high sensitivity (SnNout) a negative rules out, and when it has high specificity (SpPin) a positive confirms, but only if the numbers themselves are stable and reliable.',
  honestyHeading: 'Honesty about the sources (important)',
  honestyPoints: [
    'Every Sn/Sp/LR figure is taken from the sources listed at the end of this reference (systematic reviews and published papers) and was actually read, not recalled from memory. Where sources disagree, both are written.',
    'Where no reliable figure exists, "Not reliably available" is written. No number was invented.',
    'The method of performance and the positive finding are standard teaching text, written briefly, and not copied from one specific book. Follow the way your course instructor teaches it and the set textbook (such as Magee) where they differ.',
    'Many of the original studies are small or carry bias. What is weak is written as weak.',
    "This reference is educational, not a substitute for a full clinical assessment or the supervising doctor's opinion.",
  ],
  sourcesHeading: 'Sources',
  sourcesIntro: 'Every figure in this reference is attributed to a source in this list.',
  sourcesLink: 'All 27 sources',
  goalLabel: 'Goal',
  methodLabel: 'How to perform it',
  positiveLabel: 'Positive finding',
  figuresLabel: 'Sensitivity and specificity',
  statNoteLabel: 'Note on the figures',
  sourceLabel: 'Source',
  teachingSource: 'Standard teaching text (no specific source for the figures)',
  noFigures: 'No reliable sensitivity or specificity figures for this test in the reference.',
  notAvailable: 'Not reliably available',
  translatedNote: 'Translated from the Arabic reference, which stays the source of truth.',
  regionIntroLabel: 'About this region',
  backToLibrary: 'All tests',
  testCodeLabel: 'Code',
  pendingEnglish: 'The English text for this test is being added. The Arabic entry is complete.',
};

const COPY: Record<SpecialTestLang, SpecialTestsCopy> = {ar, en};

export function specialTestsCopy(lang: SpecialTestLang): SpecialTestsCopy {
  return COPY[lang];
}
