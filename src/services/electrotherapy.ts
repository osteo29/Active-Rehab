/**
 * Electrotherapy reference. Every parameter below is stated in a source that was opened and read.
 * A modality is only listed when its numbers are in a read source; anything a source does not state is left out.
 * The Arabic is written from the English and is marked for review.
 * Educational only: parameters are set by a licensed clinician for a specific patient.
 */
type Bi = {en: string; ar: string};
export type ElectroSource = {id: string; label: string; url: string; verifiedOn: string; claim: Bi};
export type ElectroModality = {
  id: string;
  name: Bi;
  abbr: string;
  summary: Bi;
  parameters: {label: Bi; value: Bi}[];
  application: Bi[];
  cautions: Bi[];
  sourceIds: string[];
};

export const electroSources: ElectroSource[] = [
  {
    id: 'johnson-tens-2015',
    label: 'Transcutaneous Electrical Nerve Stimulation: Mechanisms, Clinical Application and Evidence (PMC4589923)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4589923/',
    verifiedOn: '2026-12-02',
    claim: {
      en: 'Describes IASP characteristics of conventional and acupuncture-like TENS, electrode positions to avoid, and contraindications and precautions.',
      ar: 'يصف خصائص TENS التقليدي والشبيه بالوخز بحسب IASP، ومواضع الأقطاب التي تُتجنب، وموانع الاستعمال والاحتياطات.',
    },
  },
  {
    id: 'nmes-quad-2021',
    label: 'A Comparison of Neuromuscular Electrical Stimulation Parameters for Postoperative Quadriceps Strength in Patients After Knee Surgery: A Systematic Review (PMC8167342)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8167342/',
    verifiedOn: '2026-12-02',
    claim: {
      en: 'SORT level B evidence for NMES after knee surgery; setup parameters taken from the studies with large treatment effects.',
      ar: 'دليل من مستوى B بحسب SORT لاستخدام NMES بعد جراحة الركبة، والمعاملات مأخوذة من الدراسات ذات التأثير الكبير.',
    },
  },
  {
    id: 'epa-contra-2010',
    label: 'Electrophysical Agents: Contraindications and Precautions, an evidence-based approach to clinical decision making in physical therapy (PMC3031347)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/',
    verifiedOn: '2026-12-02',
    claim: {
      en: 'Expert-consensus guidance on contraindications and precautions across electrophysical agents. The foreword notes there appears to be no evidence for contraindicating NMES everywhere in pregnancy, while the abdomen and lumbar spine are avoided.',
      ar: 'إرشادات بإجماع الخبراء عن موانع الاستعمال والاحتياطات للوسائل الفيزيائية الكهربائية. وتذكر المقدمة أنه لا يبدو أن هناك دليلاً على منع NMES في كل مناطق الجسم أثناء الحمل، مع تجنب البطن والفقرات القطنية.',
    },
  },
];

export const electroModalities: ElectroModality[] = [
  {
    id: 'tens-conventional',
    name: {en: 'Conventional TENS', ar: 'التحفيز الكهربائي العصبي عبر الجلد (TENS) التقليدي'},
    abbr: 'TENS',
    summary: {
      en: 'Aims to stimulate large-diameter, low-threshold touch nerve fibres in the same body region as the pain, using a strong but comfortable tingling.',
      ar: 'يهدف إلى تنشيط الألياف العصبية الكبيرة ذات العتبة المنخفضة في نفس منطقة الألم، بإحساس وخز قوي ومريح.',
    },
    parameters: [
      {label: {en: 'Frequency (IASP)', ar: 'التردد (IASP)'}, value: {en: 'High, 50 to 100 Hz', ar: 'مرتفع، من 50 إلى 100 هرتز'}},
      {label: {en: 'Intensity (IASP)', ar: 'الشدة (IASP)'}, value: {en: 'Low: tingling that is not painful', ar: 'منخفضة: وخز غير مؤلم'}},
      {label: {en: 'Pulse width (IASP)', ar: 'عرض النبضة (IASP)'}, value: {en: 'Small, 50 to 200 microseconds', ar: 'صغير، من 50 إلى 200 ميكروثانية'}},
    ],
    application: [
      {en: 'Raise the amplitude until there is a strong, comfortable, non-painful tingling under the electrodes. A painful sensation is not the aim.', ar: 'ارفع الشدة حتى يظهر وخز قوي ومريح وغير مؤلم تحت الأقطاب. الإحساس المؤلم ليس هو الهدف.'},
      {en: 'Place electrodes along the main nerves proximal to the pain first. Other options are paravertebral at the related spinal segments, or a contralateral mirror site.', ar: 'ضع الأقطاب أولاً على امتداد الأعصاب الرئيسية فوق مكان الألم. من البدائل: جانب العمود الفقري عند الفقرات المرتبطة، أو الموضع المقابل في الجهة الأخرى.'},
      {en: 'The review states that in practice pulse pattern, frequency and width are settled by trial and error from the patient report of comfort, because research has not isolated the effect of each parameter.', ar: 'تذكر المراجعة أن نمط النبضة وتردداتها وعرضها تُحدد عملياً بالتجربة بحسب راحة المريض، لأن الأبحاث لم تعزل تأثير كل معامل على حدة.'},
    ],
    cautions: [
      {en: 'Do not place electrodes on the front of the neck, over the eyes, or through the chest (front and back). Internal use is only for devices made for it.', ar: 'لا تضع الأقطاب على مقدمة الرقبة أو فوق العينين أو عبر الصدر (من الأمام والخلف). الاستخدام الداخلي فقط للأجهزة المصممة له.'},
      {en: 'Manufacturers list cardiac pacemakers, pregnancy and epilepsy as contraindications. Use in these patients needs the advice of the relevant medical specialist, with no electrodes over the chest, abdomen, or head and neck respectively.', ar: 'تُدرج الشركات المصنعة منظمات القلب والحمل والصرع ضمن موانع الاستعمال. استخدامه لهؤلاء المرضى يحتاج رأي الطبيب المختص، دون أقطاب على الصدر أو البطن أو الرأس والرقبة على الترتيب.'},
      {en: 'Not over an active tumour that can still be treated. Not over numb skin, damaged or fragile skin (wounds, eczema), or where touch increases pain (hyperaesthesia, allodynia).', ar: 'ليس فوق ورم نشط لا يزال قابلاً للعلاج. وليس فوق جلد فاقد الإحساس أو متضرر أو هش (جروح، إكزيما)، أو حيث تزيد اللمسة الألم.'},
      {en: 'Keep away from transdermal drug patches. Do not use while driving. Skin irritation under the electrodes can happen.', ar: 'ابتعد عن لصقات الأدوية عبر الجلد. لا يُستخدم أثناء القيادة. قد يحدث تهيج للجلد تحت الأقطاب.'},
    ],
    sourceIds: ['johnson-tens-2015', 'epa-contra-2010'],
  },
  {
    id: 'tens-al',
    name: {en: 'Acupuncture-like TENS', ar: 'TENS الشبيه بالوخز'},
    abbr: 'AL-TENS',
    summary: {
      en: 'A form of hyperstimulation used if a patient does not respond to conventional TENS. It aims to activate small-diameter nerve fibres and the descending pain-inhibition pathways.',
      ar: 'نوع من التحفيز المكثف يُستخدم إذا لم يستجب المريض للـ TENS التقليدي. يهدف إلى تنشيط الألياف الصغيرة ومسارات تثبيط الألم النازلة.',
    },
    parameters: [
      {label: {en: 'Frequency (IASP)', ar: 'التردد (IASP)'}, value: {en: 'Low, 2 to 4 Hz', ar: 'منخفض، من 2 إلى 4 هرتز'}},
      {label: {en: 'Intensity (IASP)', ar: 'الشدة (IASP)'}, value: {en: 'Higher, up to the tolerance threshold', ar: 'أعلى، حتى حد التحمل'}},
      {label: {en: 'Pulse width (IASP)', ar: 'عرض النبضة (IASP)'}, value: {en: 'Longer, 100 to 400 microseconds', ar: 'أطول، من 100 إلى 400 ميكروثانية'}},
    ],
    application: [
      {en: 'In practice, trains of 2 to 4 Hz made of high-frequency pulses (100 to 200 pulses per second) are often used.', ar: 'عملياً تُستخدم كثيراً رشقات بتردد 2 إلى 4 هرتز تتكون من نبضات عالية التردد (100 إلى 200 نبضة في الثانية).'},
      {en: 'Non-painful muscle twitches occur during stimulation. Electrodes go over myotomes, trigger points and acupuncture points.', ar: 'تحدث انقباضات عضلية غير مؤلمة أثناء التحفيز. توضع الأقطاب فوق المناطق العضلية العصبية ونقاط الزناد ونقاط الوخز.'},
      {en: 'Patients are advised to use it less often than conventional TENS, for example 20 minutes, 3 times a day.', ar: 'يُنصح المرضى باستخدامه أقل من TENS التقليدي، مثلاً 20 دقيقة، 3 مرات يومياً.'},
    ],
    cautions: [
      {en: 'The same electrode-position limits and contraindications as conventional TENS apply.', ar: 'تنطبق نفس حدود مواضع الأقطاب وموانع الاستعمال الخاصة بـ TENS التقليدي.'},
      {en: 'The review notes the term is used loosely in the literature, which makes research findings hard to combine.', ar: 'تذكر المراجعة أن المصطلح يُستخدم بشكل فضفاض في الأبحاث، مما يصعّب جمع نتائجها.'},
    ],
    sourceIds: ['johnson-tens-2015'],
  },
  {
    id: 'nmes',
    name: {en: 'Neuromuscular electrical stimulation', ar: 'التحفيز الكهربائي العصبي العضلي'},
    abbr: 'NMES',
    summary: {
      en: 'Electrical stimulation that produces a muscle contraction. The reviewed evidence is for recovering quadriceps strength in the first 2 weeks after knee surgery (SORT level B).',
      ar: 'تحفيز كهربائي يُحدث انقباضاً في العضلة. الدليل المراجَع هو لاستعادة قوة العضلة الرباعية في الأسبوعين الأولين بعد جراحة الركبة (مستوى B بحسب SORT).',
    },
    parameters: [
      {label: {en: 'Frequency', ar: 'التردد'}, value: {en: '50 Hz or higher', ar: '50 هرتز أو أعلى'}},
      {label: {en: 'Pulse duration', ar: 'مدة النبضة'}, value: {en: '250 microseconds to 1 millisecond', ar: 'من 250 ميكروثانية إلى 1 ميلي ثانية'}},
      {label: {en: 'Duty cycle (on to off)', ar: 'دورة العمل (تشغيل إلى إيقاف)'}, value: {en: '1:2 to 1:3', ar: 'من 1:2 إلى 1:3'}},
      {label: {en: 'Ramp-up time', ar: 'زمن التصاعد'}, value: {en: '2 to 3 seconds, for comfort', ar: 'من 2 إلى 3 ثوان، للراحة'}},
      {label: {en: 'Intensity', ar: 'الشدة'}, value: {en: 'The patient\'s maximal tolerance, continually increased', ar: 'أقصى ما يتحمله المريض، مع زيادتها باستمرار'}},
      {label: {en: 'Current and electrodes', ar: 'التيار والأقطاب'}, value: {en: 'Biphasic current (or alternating current), electrodes of 40 cm² or larger', ar: 'تيار ثنائي الطور (أو متناوب)، وأقطاب مساحتها 40 سم² أو أكثر'}},
      {label: {en: 'Knee position', ar: 'وضع الركبة'}, value: {en: 'Full extension to 60 degrees of flexion, as close to 60 as is medically safe', ar: 'من الامتداد الكامل إلى ثني 60 درجة، وأقرب ما يمكن إلى 60 إذا كان ذلك آمناً طبياً'}},
      {label: {en: 'Session length', ar: 'مدة الجلسة'}, value: {en: 'Ranged from 15 to 40 minutes, 1 to 3 times a day, for 2 to 12 weeks in the positive studies. The review found too little evidence to settle a consensus on volume.', ar: 'تراوحت من 15 إلى 40 دقيقة، من مرة إلى 3 مرات يومياً، لمدة 2 إلى 12 أسبوعاً في الدراسات الإيجابية. ورأت المراجعة أن الدليل لا يكفي لتحديد إجماع على الحجم.'}},
    ],
    application: [
      {en: 'The review recommends starting NMES in the first 2 weeks after surgery.', ar: 'توصي المراجعة ببدء NMES في الأسبوعين الأولين بعد الجراحة.'},
      {en: 'Intensity is the hardest parameter to control, because the patient sets it and discomfort can stop them from raising it.', ar: 'الشدة هي أصعب معامل في التحكم، لأن المريض هو من يضبطها وقد يمنعه الانزعاج من رفعها.'},
    ],
    cautions: [
      {en: 'The review found no evidence for contraindicating NMES everywhere in pregnancy. The abdomen and lumbar spine are avoided.', ar: 'لم تجد المراجعة دليلاً على منع NMES في كل مناطق الجسم أثناء الحمل. ويُتجنب البطن والفقرات القطنية.'},
      {en: 'The parameters come from studies of quadriceps after knee surgery. They are not a general protocol for other muscles or conditions.', ar: 'المعاملات مأخوذة من دراسات على العضلة الرباعية بعد جراحة الركبة، وليست بروتوكولاً عاماً لعضلات أو حالات أخرى.'},
    ],
    sourceIds: ['nmes-quad-2021', 'epa-contra-2010'],
  },
];

/** Modalities not yet covered because no source with their parameters has been read. */
export const electroPending = ['Interferential current', 'Therapeutic ultrasound', 'Shortwave diathermy', 'High-voltage pulsed current', 'Iontophoresis', 'Low-level laser'];
