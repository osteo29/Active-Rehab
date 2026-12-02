/**
 * Activity energy estimate: kcal = MET x body weight (kg) x hours.
 * 1 MET is defined as 1 kcal/kg/hour in the Compendium of Physical Activities (pacompendium.com, read 2026-12-02).
 * MET values and codes are copied from the 2011 Compendium table (fitmum.ku.dk PDF copy, read 2026-12-02).
 * The Compendium notes it was not developed to give the exact energy cost for one person, so this is a rough estimate.
 */
export const COMPENDIUM_SOURCES = [
  {label: 'Compendium of Physical Activities (definition of the MET)', url: 'https://pacompendium.com/', verifiedOn: '2026-12-02'},
  {label: '2011 Compendium of Physical Activities (code and MET table)', url: 'https://fitmum.ku.dk/2011_Compendium_of_Physical_Activities.pdf', verifiedOn: '2026-12-02'},
];

export type MetActivity = {code: string; met: number; name: {en: string; ar: string}};

export const metActivities: MetActivity[] = [
  {code: '17190', met: 3.5, name: {en: 'Walking, 2.8 to 3.2 mph, level, moderate pace', ar: 'المشي، من 2.8 إلى 3.2 ميل/ساعة، على أرض مستوية بوتيرة معتدلة'}},
  {code: '17200', met: 4.3, name: {en: 'Walking, 3.5 mph, level, brisk', ar: 'المشي، 3.5 ميل/ساعة، على أرض مستوية، سريع'}},
  {code: '17220', met: 5.0, name: {en: 'Walking, 4.0 mph, level, very brisk', ar: 'المشي، 4 ميل/ساعة، على أرض مستوية، سريع جداً'}},
  {code: '01010', met: 4.0, name: {en: 'Bicycling, under 10 mph, leisure', ar: 'ركوب الدراجة، أقل من 10 ميل/ساعة، للترفيه'}},
  {code: '02011', met: 3.5, name: {en: 'Stationary bike, 30 to 50 watts, very light to light', ar: 'دراجة ثابتة، من 30 إلى 50 واط، خفيف جداً إلى خفيف'}},
  {code: '02017', met: 4.8, name: {en: 'Stationary bike, 51 to 89 watts, light to moderate', ar: 'دراجة ثابتة، من 51 إلى 89 واط، خفيف إلى معتدل'}},
  {code: '02012', met: 6.8, name: {en: 'Stationary bike, 90 to 100 watts, moderate to vigorous', ar: 'دراجة ثابتة، من 90 إلى 100 واط، معتدل إلى شديد'}},
  {code: '02054', met: 3.5, name: {en: 'Resistance training, multiple exercises, 8 to 15 reps at varied resistance', ar: 'تدريب المقاومة، تمارين متعددة، من 8 إلى 15 تكراراً بمقاومات مختلفة'}},
  {code: '12030', met: 8.3, name: {en: 'Running, 5 mph (12 min/mile)', ar: 'الجري، 5 ميل/ساعة (12 دقيقة للميل)'}},
  {code: '12050', met: 9.8, name: {en: 'Running, 6 mph (10 min/mile)', ar: 'الجري، 6 ميل/ساعة (10 دقائق للميل)'}},
];

export function estimateActivityKcal(met: number, weightKg: number, minutes: number): number | null {
  if (![met, weightKg, minutes].every(Number.isFinite)) return null;
  if (met <= 0 || weightKg <= 0 || minutes <= 0) return null;
  return met * weightKg * (minutes / 60);
}
