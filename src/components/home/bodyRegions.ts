export type BodyRegionKey = 'Knee' | 'Shoulder' | 'Back' | 'Neck' | 'Ankle' | 'Hip' | 'Wrist' | 'Elbow';

export type BodyRegionChip = {label: string; value: BodyRegionKey};

/** Canonical English region keys, so a region link survives a language switch. */
export const BODY_REGIONS: {en: BodyRegionChip; ar: BodyRegionChip}[] = [
  {en: {label: 'Knee', value: 'Knee'}, ar: {label: 'الركبة', value: 'Knee'}},
  {en: {label: 'Shoulder', value: 'Shoulder'}, ar: {label: 'الكتف', value: 'Shoulder'}},
  {en: {label: 'Lower back', value: 'Back'}, ar: {label: 'أسفل الظهر', value: 'Back'}},
  {en: {label: 'Neck', value: 'Neck'}, ar: {label: 'الرقبة', value: 'Neck'}},
  {en: {label: 'Ankle', value: 'Ankle'}, ar: {label: 'الكاحل', value: 'Ankle'}},
  {en: {label: 'Hip', value: 'Hip'}, ar: {label: 'الورك', value: 'Hip'}},
  {en: {label: 'Wrist', value: 'Wrist'}, ar: {label: 'الرسغ', value: 'Wrist'}},
  {en: {label: 'Elbow', value: 'Elbow'}, ar: {label: 'الكوع', value: 'Elbow'}},
];

export function regionLabel(key: BodyRegionKey, isAr: boolean): string {
  const entry = BODY_REGIONS.find((region) => region.en.value === key);
  if (!entry) return key;
  return isAr ? entry.ar.label : entry.en.label;
}
