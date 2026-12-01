/**
 * Verified reference layer for the biomechanics section.
 *
 * Rules this file exists to enforce:
 * - A source is listed only after the URL was opened and the claim was read in it.
 * - `claim` states what the source actually reports, in its own scope, including the
 *   sample and the task when those limit what the number means.
 * - Numbers are never extrapolated past what the source says.
 *
 * Every entry carries `verifiedOn`, the date the link was opened and checked.
 */

export type BiomechanicsReference = {
  id: string;
  /** Full citation, Vancouver-ish, as it should appear on the page */
  citation: string;
  /** Short author-year label for inline use */
  short: string;
  url: string;
  kind: 'study' | 'systematic-review' | 'book';
  /** What the source supports, written so it cannot be read as a wider claim */
  claim: {en: string; ar: string};
  /** ISO date the URL was opened and the claim confirmed */
  verifiedOn: string;
};

export const biomechanicsReferences: BiomechanicsReference[] = [
  {
    id: 'sheehan-2007-patellar-tendon-moment-arm',
    short: 'Sheehan 2007',
    citation:
      'Sheehan FT. The 3D patellar tendon moment arm: quantified in vivo during volitional activity. J Biomech. 2007. PMID 17161841.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/17161841/',
    kind: 'study',
    claim: {
      en: 'In 34 participants, measured with fast phase-contrast MRI during volitional knee extension, the patellar tendon moment arm generally increased from 20 to 50 mm. That is a group finding for that task, not a point-by-point curve, and not a measure of quadriceps fascicle length or joint contact force.',
      ar: 'في 34 مشاركًا، وبقياس التصوير بالرنين المغناطيسي سريع التباين الطوري أثناء بسط الركبة الطوعي، زاد ذراع العزم لوتر الرضفة بوجه عام من 20 إلى 50 مم. هذه نتيجة مجموعة في تلك المهمة، وليست منحنى نقطة بنقطة، ولا قياسًا لطول حزمة العضلة الرباعية، ولا لقوة التلامس المفصلي.',
    },
    verifiedOn: '2026-12-02',
  },
  {
    id: 'hik-ackland-2018-shoulder-moment-arms',
    short: 'Hik & Ackland 2018',
    citation:
      'Hik F, Ackland DC. The moment arms of the muscles spanning the glenohumeral joint: a systematic review. 2018. PMC6284439.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6284439/',
    kind: 'systematic-review',
    claim: {
      en: 'Across three studies, the middle deltoid abductor moment arm in coronal-plane abduction increased with abduction angle and peaked near mid-range, with a mean magnitude of 26.8 ± 1.7 mm. One further study reported a continuously increasing moment arm instead, so the peak is not a settled shape.',
      ar: 'في ثلاث دراسات، زاد ذراع عزم العضلة الدالية الوسطى كمُبعِد في البسط بالمستوى الإكليلي مع زاوية البسط وبلغ ذروته قرب منتصف المدى بمتوسط 26.8 ± 1.7 مم. ودراسة أخرى أبلغت عن زيادة مستمرة بدلًا من ذلك، لذا فشكل الذروة ليس محسومًا.',
    },
    verifiedOn: '2026-12-02',
  },
  {
    id: 'ackland-2008-shoulder-moment-arms',
    short: 'Ackland et al. 2008',
    citation:
      'Ackland DC, Pak P, Richardson M, Pandy MG. Moment arms of the muscles crossing the anatomical shoulder. 2008. PMC2644775.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2644775/',
    kind: 'study',
    claim: {
      en: 'Moment arms depend on the plane of movement: a muscle can act as an abductor in one plane and an adductor in another. Scaption is defined parallel to the scapular plane, about 30 degrees anterior to the coronal plane, so scaption and coronal abduction are not interchangeable.',
      ar: 'تعتمد أذرع العزم على مستوى الحركة: قد تعمل العضلة كمُبعِد في مستوى ومُقرِّب في مستوى آخر. ويُعرَّف مستوى الكتف بأنه موازٍ لمستوى لوح الكتف، أي أمام المستوى الإكليلي بنحو 30 درجة، لذا لا يمكن تبديل البسط في مستوى الكتف بالبسط الإكليلي.',
    },
    verifiedOn: '2026-12-02',
  },
];

export const getBiomechanicsReference = (id: string) =>
  biomechanicsReferences.find((reference) => reference.id === id) ?? null;

export const resolveBiomechanicsReferences = (ids: string[] = []) =>
  ids.map(getBiomechanicsReference).filter((reference): reference is BiomechanicsReference => Boolean(reference));

/**
 * Concepts taught here follow standard kinesiology teaching. The book is a concept
 * reference, not the source of any measured number on the page.
 */
export const biomechanicsConceptReference = {
  citation: 'Neumann DA. Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation. Elsevier.',
  short: 'Neumann',
  note: {
    en: 'Concept reference only. No measured value on this page is taken from it, and no diagram is reproduced from it.',
    ar: 'مرجع مفاهيمي فقط. لا تُنقل منه أي قيمة مقاسة على هذه الصفحة، ولا يُنقل منه أي رسم.',
  },
};
