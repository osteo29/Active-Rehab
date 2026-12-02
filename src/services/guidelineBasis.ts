/**
 * Guideline basis shown on protocol pages. Each entry paraphrases a recommendation from a clinical
 * practice guideline that was opened and read on the date given. Grades of recommendation are not stated
 * because the text read did not show them. Educational only. Arabic is written from the English, marked for review.
 */
type Bi = {en: string; ar: string};
export type GuidelineBasis = {
  source: {label: string; url: string; verifiedOn: string};
  items: {kind: 'do' | 'may' | 'avoid'; text: Bi}[];
};

export const guidelineBasisByInjury: Record<string, GuidelineBasis> = {
  patellofemoral_pain: {
    source: {
      label: 'Patellofemoral Pain: Clinical Practice Guidelines Linked to the International Classification of Functioning, Disability and Health, JOSPT 2019',
      url: 'https://www.jospt.org/doi/10.2519/jospt.2019.0302',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'Exercise therapy that combines hip-targeted and knee-targeted exercises is the core of treatment. Hip work targets the muscles at the back and side of the hip. Knee work can be weight-bearing (resisted squats) or non-weight-bearing (resisted knee extension).',
        ar: 'العلاج بالتمارين التي تجمع بين تمارين الورك وتمارين الركبة هو أساس العلاج. تمارين الورك تستهدف العضلات في خلفية الورك وجانبه. وتمارين الركبة قد تكون بحمل الوزن (سكوات بمقاومة) أو دون حمل الوزن (بسط الركبة بمقاومة).',
      }},
      {kind: 'do', text: {
        en: 'Prefabricated foot orthoses can be used for people with greater than normal pronation, for short-term pain relief (up to 6 weeks), together with an exercise program.',
        ar: 'يمكن استخدام نعل طبي جاهز لمن لديهم كبّ للقدم أكثر من الطبيعي، لتخفيف الألم على المدى القصير (حتى 6 أسابيع)، مع برنامج تمارين.',
      }},
      {kind: 'may', text: {
        en: 'Patellar taping can be added to exercise for short-term pain relief (about 4 weeks). It may not help in the longer term.',
        ar: 'يمكن إضافة لصق الرضفة إلى التمارين لتخفيف الألم على المدى القصير (نحو 4 أسابيع). وقد لا يفيد على المدى الأطول.',
      }},
      {kind: 'may', text: {
        en: 'Running gait retraining (cues for forefoot strike, higher cadence, or less hip adduction) can be used for runners.',
        ar: 'يمكن استخدام إعادة تدريب الجري (توجيهات للهبوط على مقدمة القدم، أو زيادة عدد الخطوات، أو تقليل ضم الورك) للعدائين.',
      }},
      {kind: 'may', text: {
        en: 'Patient education on load management, adherence to exercise, and the evidence for the treatment options can help people stick with the plan.',
        ar: 'يمكن أن يساعد تثقيف المريض عن إدارة الحمل والالتزام بالتمارين والدليل على خيارات العلاج في الاستمرار على الخطة.',
      }},
      {kind: 'avoid', text: {
        en: 'Biophysical agents are not recommended for patellofemoral pain: ultrasound, cryotherapy, phonophoresis, iontophoresis, electrical stimulation and therapeutic laser.',
        ar: 'لا يُوصى بالوسائل الفيزيائية في ألم الرضفة والفخذ: الموجات فوق الصوتية، والعلاج بالتبريد، والفونوفوريسيس، والأيونتوفوريسيس، والتحفيز الكهربائي، والليزر العلاجي.',
      }},
      {kind: 'avoid', text: {
        en: 'Not recommended: patellofemoral braces, sleeves or straps; dry needling; manual therapy used alone; EMG biofeedback on the vastus medialis; visual biofeedback on limb alignment.',
        ar: 'لا يُوصى بـ: دعامات الرضفة أو الأكمام أو الأحزمة؛ الإبر الجافة؛ العلاج اليدوي وحده؛ التغذية الراجعة بتخطيط العضلات للعضلة المتسعة الإنسية؛ التغذية الراجعة البصرية لمحاذاة الطرف.',
      }},
    ],
  },
};
