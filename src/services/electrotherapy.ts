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
  {
    id: 'ifc-tens-2018',
    label: 'Transcutaneous electrical nerve stimulation and interferential current demonstrate similar effects in relieving acute and chronic pain: a systematic review with meta-analysis (PMC6157468)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6157468/',
    verifiedOn: '2026-12-02',
    claim: {
      en: 'Defines IFC and reports the settings used across included studies; found no difference between TENS and IFC for pain on the visual analogue scale.',
      ar: 'يعرّف التيار التداخلي ويذكر الإعدادات المستخدمة في الدراسات المشمولة، ولم يجد فرقاً بين TENS والتيار التداخلي في الألم بحسب المقياس البصري التناظري.',
    },
  },
  {
    id: 'us-2024',
    label: 'Overview of therapeutic ultrasound applications and safety considerations: 2024 update (PMC11796337)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11796337/',
    verifiedOn: '2026-12-02',
    claim: {
      en: 'States the intensity range of unfocused physiotherapy ultrasound and that the benefit of heating for these injuries is debated.',
      ar: 'يذكر مدى شدة الموجات فوق الصوتية غير المركّزة في العلاج الطبيعي، وأن فائدة التسخين لهذه الإصابات محل جدل.',
    },
  },
  {
    id: 'cpg-pfp-2019',
    label: 'Patellofemoral Pain: Clinical Practice Guidelines, JOSPT 2019',
    url: 'https://www.jospt.org/doi/10.2519/jospt.2019.0302',
    verifiedOn: '2026-12-02',
    claim: {en: 'Recommends against biophysical agents, including electrical stimulation, for patellofemoral pain.', ar: 'توصي بعدم استخدام الوسائل الفيزيائية، ومنها التحفيز الكهربائي، في ألم الرضفة والفخذ.'},
  },
  {
    id: 'cpg-ankle-2021',
    label: 'Ankle Stability and Movement Coordination Impairments: Lateral Ankle Ligament Sprains Revision 2021, JOSPT 2021',
    url: 'https://www.jospt.org/doi/full/10.2519/jospt.2021.0302',
    verifiedOn: '2026-12-02',
    claim: {en: 'Statements on shortwave diathermy, laser and ultrasound for acute lateral ankle sprain.', ar: 'توصيات عن الموجات القصيرة والليزر والموجات فوق الصوتية في التواء الكاحل الجانبي الحاد.'},
  },
  {
    id: 'cpg-heel-2023',
    label: 'Heel Pain - Plantar Fasciitis: Revision 2023, JOSPT 2023',
    url: 'https://www.jospt.org/doi/10.2519/jospt.2023.0303',
    verifiedOn: '2026-12-02',
    claim: {en: 'Statements on laser, ultrasound, iontophoresis, interferential current and phonophoresis for plantar heel pain.', ar: 'توصيات عن الليزر والموجات فوق الصوتية والأيونتوفوريسيس والتيار التداخلي والفونوفوريسيس في ألم الكعب الأخمصي.'},
  },
  {
    id: 'hvpc-wound-2014',
    label: 'High-Voltage Pulsed Current Electrical Stimulation in Wound Treatment (PMC3928985)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3928985/',
    verifiedOn: '2026-12-02',
    claim: {en: 'Defines HVPC and lists the stimulus settings used in the wound-healing trials it reviews.', ar: 'يعرّف HVPC ويذكر إعدادات التحفيز المستخدمة في تجارب التئام الجروح التي يراجعها.'},
  },
  {
    id: 'swd-koa-2019',
    label: 'Effectiveness of continuous versus pulsed short-wave diathermy in the management of knee osteoarthritis: A randomized pilot study (PMC6856911)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6856911/',
    verifiedOn: '2026-12-02',
    claim: {en: 'States the frequency, modes and session schedule used in a trial of continuous versus pulsed SWD for knee osteoarthritis.', ar: 'يذكر التردد والأنماط وجدول الجلسات في تجربة قارنت الموجات القصيرة المستمرة والنابضة في خشونة الركبة.'},
  },
  {
    id: 'ionto-cts-2023',
    label: 'Use of Iontophoresis with Corticosteroid in Carpal Tunnel Syndrome: Systematic Review and Meta-Analysis (PMC10001463)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10001463/',
    verifiedOn: '2026-12-02',
    claim: {en: 'Table of the current, dose and session settings used in the included carpal tunnel trials.', ar: 'جدول بالتيار والجرعة وعدد الجلسات المستخدمة في تجارب متلازمة النفق الرسغي المشمولة.'},
  },
  {
    id: 'lllt-dose-2020',
    label: 'Low-Level Laser Light Therapy Dosage Variables vs Treatment Efficacy of Neuromusculoskeletal Conditions: A Scoping Review (PMC7729198)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7729198/',
    verifiedOn: '2026-12-02',
    claim: {en: 'Scoping review of laser dose variables. It found doses too inconsistently reported to link any dose to outcome.', ar: 'مراجعة نطاق لمتغيرات جرعة الليزر. وجدت أن الجرعات تُذكر بشكل غير متسق بحيث لا يمكن ربط جرعة بنتيجة.'},
  },
  {
    id: 'cpg-elbow-2022',
    label: 'Lateral Elbow Pain and Muscle Function Impairments: Clinical Practice Guidelines, JOSPT 2022',
    url: 'https://www.orthopt.org/uploads/content_files/files/lucado_et_al_2022_lateral_elbow_pain_and_muscle_function_impairments.pdf',
    verifiedOn: '2026-12-02',
    claim: {en: 'Grade C recommendations on burst TENS, cryotherapy with burst TENS, laser and iontophoresis for lateral elbow pain.', ar: 'توصيات من درجة C عن TENS النابض والعلاج بالتبريد مع TENS النابض والليزر والأيونتوفوريزيس لألم الكوع الجانبي.'},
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
  {
    id: 'ifc',
    name: {en: 'Interferential current', ar: 'التيار التداخلي'},
    abbr: 'IFC',
    summary: {
      en: 'Two medium-frequency alternating currents cross inside the tissue and produce an amplitude-modulated frequency of 1 to 200 Hz. It is used for pain.',
      ar: 'يتقاطع تياران متناوبان متوسطا التردد داخل النسيج وينتجان تردداً معدَّل السعة من 1 إلى 200 هرتز. يُستخدم للألم.',
    },
    parameters: [
      {label: {en: 'Modulated frequency', ar: 'التردد المعدَّل'}, value: {en: '1 to 200 Hz (definition). In the reviewed studies, 0.2 to 120 Hz was used and 100 Hz was most common.', ar: 'من 1 إلى 200 هرتز (التعريف). في الدراسات المراجَعة استُخدم من 0.2 إلى 120 هرتز، وكان 100 هرتز الأكثر شيوعاً.'}},
      {label: {en: 'Carrier frequency', ar: 'التردد الحامل'}, value: {en: '4000 Hz in six of the eight IFC studies; not stated in the other two', ar: '4000 هرتز في ست من ثماني دراسات؛ ولم يُذكر في الدراستين الأخريين'}},
      {label: {en: 'Session length', ar: 'مدة الجلسة'}, value: {en: '20 minutes was the most common (51%), then 30 minutes (29%)', ar: '20 دقيقة هي الأكثر شيوعاً (51%)، ثم 30 دقيقة (29%)'}},
      {label: {en: 'Intensity', ar: 'الشدة'}, value: {en: 'Set by touch sensation, with no visible muscle contraction', ar: 'تُضبط بحسب الإحساس باللمس، دون انقباض عضلي ظاهر'}},
    ],
    application: [
      {en: 'The meta-analysis found no difference between TENS and IFC for pain. The differences between the two remain unclear.', ar: 'لم تجد المراجعة التحليلية فرقاً بين TENS والتيار التداخلي في الألم. وما زالت الفروق بينهما غير واضحة.'},
      {en: 'The included studies varied widely in settings, and none adjusted intensity for sensory habituation.', ar: 'اختلفت الإعدادات كثيراً بين الدراسات المشمولة، ولم تعدّل أي منها الشدة بسبب التعوّد الحسي.'},
    ],
    cautions: [
      {en: 'The source read for IFC does not list contraindications, so none are stated here. Do not assume the TENS limits are complete for IFC.', ar: 'المصدر الذي قُرئ عن التيار التداخلي لا يذكر موانع الاستعمال، لذلك لا تُذكر هنا. لا تفترض أن حدود TENS كافية للتيار التداخلي.'},
    ],
    sourceIds: ['ifc-tens-2018'],
  },
  {
    id: 'us',
    name: {en: 'Therapeutic ultrasound', ar: 'الموجات فوق الصوتية العلاجية'},
    abbr: 'US',
    summary: {
      en: 'Unfocused ultrasound used for osteoarthritis, soft-tissue injuries and myofascial pain, mainly to heat injured tissue. Whether heating helps these injuries is debated in the physical therapy community.',
      ar: 'موجات فوق صوتية غير مركّزة تُستخدم في خشونة المفاصل وإصابات الأنسجة الرخوة وألم اللفافة العضلية، أساساً لتسخين النسيج المصاب. وفائدة التسخين لهذه الإصابات محل جدل بين المعالجين الطبيعيين.',
    },
    parameters: [
      {label: {en: 'Spatial-average temporal-average intensity', ar: 'متوسط الشدة المكاني والزمني'}, value: {en: '0.02 to 2.5 W/cm²', ar: 'من 0.02 إلى 2.5 واط/سم²'}},
      {label: {en: 'Frequency in physiotherapy devices', ar: 'التردد في أجهزة العلاج الطبيعي'}, value: {en: '1 to 3 MHz (9 of 10 devices listed), 90 kHz (1 of 10); continuous or pulsed wave', ar: 'من 1 إلى 3 ميغاهرتز (9 من 10 أجهزة)، و90 كيلوهرتز (جهاز واحد)؛ موجة مستمرة أو نابضة'}},
    ],
    application: [
      {en: 'The source gives the range of intensity and frequency, not a dose for a particular injury. No dose per condition is given here for that reason.', ar: 'يذكر المصدر مدى الشدة والتردد وليس جرعة لإصابة محددة. لذلك لا تُذكر هنا جرعة لكل حالة.'},
    ],
    cautions: [
      {en: 'The source read for ultrasound does not list contraindications for physiotherapy use, so none are stated here.', ar: 'المصدر الذي قُرئ عن الموجات فوق الصوتية لا يذكر موانع الاستعمال في العلاج الطبيعي، لذلك لا تُذكر هنا.'},
    ],
    sourceIds: ['us-2024'],
  },
  {
    id: 'hvpc',
    name: {en: 'High-voltage pulsed current', ar: 'التيار النابض عالي الجهد'},
    abbr: 'HVPC',
    summary: {en: 'A monophasic pulsed current of double-peaked impulses. The source describes it for wound healing; its settings below come from those wound trials, not from pain or muscle use.', ar: 'تيار نابض أحادي الطور من نبضات مزدوجة القمة. يصفه المصدر لالتئام الجروح، والإعدادات أدناه من تجارب الجروح وليست لاستخدامه في الألم أو العضلات.'},
    parameters: [
      {label: {en: 'Pulse duration', ar: 'مدة النبضة'}, value: {en: '5 to 200 microseconds', ar: 'من 5 إلى 200 ميكروثانية'}},
      {label: {en: 'Peak current', ar: 'ذروة التيار'}, value: {en: '2 to 2.5 A', ar: 'من 2 إلى 2.5 أمبير'}},
      {label: {en: 'Voltage', ar: 'الجهد'}, value: {en: 'Up to 500 V', ar: 'حتى 500 فولت'}},
      {label: {en: 'Frequency', ar: 'التردد'}, value: {en: '1 to 125 pulses per second', ar: 'من 1 إلى 125 نبضة في الثانية'}},
      {label: {en: 'Settings used in the reviewed wound trials', ar: 'الإعدادات في تجارب الجروح المراجَعة'}, value: {en: '100 microseconds, 100 pulses per second, 100 V, 50 minutes, 6 days a week, felt as comfortable sub-motor sensation. Another trial used 50 V at 100 microseconds, worn overnight for 8 hours with 20 minutes on and 40 off.', ar: '100 ميكروثانية، 100 نبضة في الثانية، 100 فولت، 50 دقيقة، 6 أيام في الأسبوع، بإحساس مريح دون انقباض عضلي. وفي تجربة أخرى 50 فولت و100 ميكروثانية، تُلبس ليلا 8 ساعات: 20 دقيقة تشغيل و40 إيقاف.'}},
    ],
    application: [
      {en: 'In the first trials, each session started with cathodal stimulation, continued for 1 to 3 weeks until granulation tissue was seen.', ar: 'في التجارب الأولى بدأت كل جلسة بالتحفيز بالقطب السالب واستمرت من أسبوع إلى 3 أسابيع حتى ظهر نسيج التحبب.'},
    ],
    cautions: [
      {en: 'The source covers wound treatment only. It does not give settings for pain, swelling or muscle work, so none are listed.', ar: 'المصدر يغطي علاج الجروح فقط ولا يذكر إعدادات للألم أو التورم أو العمل العضلي، لذلك لم تُدرج.'},
      {en: 'Contraindications and precautions for electrical stimulation are in the general contraindications source.', ar: 'موانع الاستعمال والاحتياطات للتحفيز الكهربائي في مصدر موانع الاستعمال العام.'},
    ],
    sourceIds: ['hvpc-wound-2014', 'epa-contra-2010'],
  },
  {
    id: 'swd',
    name: {en: 'Shortwave diathermy', ar: 'الموجات القصيرة'},
    abbr: 'SWD',
    summary: {en: 'Electromagnetic radiation at 27.12 MHz, given as continuous (thermal) or pulsed (athermal) mode. Settings below are from one small trial in knee osteoarthritis.', ar: 'إشعاع كهرومغناطيسي بتردد 27.12 ميجاهرتز، يُعطى بنمط مستمر (حراري) أو نابض (غير حراري). الإعدادات أدناه من تجربة صغيرة واحدة في خشونة الركبة.'},
    parameters: [
      {label: {en: 'Frequency', ar: 'التردد'}, value: {en: '27.12 MHz', ar: '27.12 ميجاهرتز'}},
      {label: {en: 'Modes', ar: 'الأنماط'}, value: {en: 'Continuous (thermal) or pulsed (athermal)', ar: 'مستمر (حراري) أو نابض (غير حراري)'}},
      {label: {en: 'Session length', ar: 'مدة الجلسة'}, value: {en: '15 minutes', ar: '15 دقيقة'}},
      {label: {en: 'Schedule in the trial', ar: 'الجدول في التجربة'}, value: {en: '5 consecutive days a week for 3 weeks', ar: '5 أيام متتالية في الأسبوع لمدة 3 أسابيع'}},
      {label: {en: 'Thermal dose, per the contraindications guide', ar: 'الجرعة الحرارية بحسب دليل موانع الاستعمال'}, value: {en: 'Perceptible warming and at least 1 degree C deep heating is considered likely at a mean power of about 35 to 40 W or higher', ar: 'الدفء المحسوس وارتفاع حرارة الأنسجة العميقة درجة مئوية على الأقل مرجح عند متوسط قدرة نحو 35 إلى 40 واط أو أعلى'}},
    ],
    application: [
      {en: 'In the trial both modes reduced pain and improved function in knee osteoarthritis, with a small effect size and no clear winner. Walking capacity did not improve.', ar: 'في التجربة خفض النمطان الألم وحسّنا الوظيفة في خشونة الركبة بحجم تأثير صغير ودون تفوق واضح. ولم تتحسن القدرة على المشي.'},
    ],
    cautions: [
      {en: 'The contraindications guide raises keeping metal furniture at least 2 m from the operating unit, and notes this may be hard in current clinics.', ar: 'يذكر دليل موانع الاستعمال إبعاد الأثاث المعدني مترين على الأقل عن الجهاز العامل، ويشير إلى أنه قد يصعب في العيادات الحالية.'},
      {en: 'A trial of 27 patients is a pilot. It is not a general protocol.', ar: 'تجربة على 27 مريضا تجربة استطلاعية وليست بروتوكولا عاما.'},
    ],
    sourceIds: ['swd-koa-2019', 'epa-contra-2010'],
  },
  {
    id: 'ionto',
    name: {en: 'Iontophoresis (corticosteroid)', ar: 'الأيونتوفوريزيس (كورتيكوستيرويد)'},
    abbr: 'IPH',
    summary: {en: 'Galvanic (direct) current used to drive a drug through the skin. Settings below are those reported in carpal tunnel trials using dexamethasone or betamethasone.', ar: 'تيار جلفاني (مستمر) يدفع الدواء عبر الجلد. الإعدادات أدناه كما وردت في تجارب متلازمة النفق الرسغي باستخدام الديكساميثازون أو البيتاميثازون.'},
    parameters: [
      {label: {en: 'Current', ar: 'التيار'}, value: {en: 'Galvanic, reported from 0.4 mA/cm2 to 4 mA depending on the trial', ar: 'جلفاني، وتراوح في التجارب من 0.4 مللي أمبير/سم2 إلى 4 مللي أمبير'}},
      {label: {en: 'Dose', ar: 'الجرعة'}, value: {en: 'Two trials report 2 mA per minute, with total doses of 40 and 80 mA-minutes', ar: 'أبلغت تجربتان عن 2 مللي أمبير في الدقيقة بجرعة كلية 40 و80 مللي أمبير-دقيقة'}},
      {label: {en: 'Session length', ar: 'مدة الجلسة'}, value: {en: '10 to 20 minutes', ar: 'من 10 إلى 20 دقيقة'}},
      {label: {en: 'Frequency of sessions', ar: 'عدد الجلسات'}, value: {en: '1 to 5 a week, for 2 to 6 weeks', ar: 'من 1 إلى 5 أسبوعيا لمدة 2 إلى 6 أسابيع'}},
      {label: {en: 'Drug solutions reported', ar: 'محاليل الدواء المذكورة'}, value: {en: 'Dexamethasone sodium phosphate 0.4%, betamethasone 0.1%', ar: 'ديكساميثازون صوديوم فوسفات 0.4%، بيتاميثازون 0.1%'}},
    ],
    application: [
      {en: 'The active electrode (carrying the drug) is placed over the carpal tunnel in the trials, with the other electrode on the forearm.', ar: 'وُضع القطب الفعال (الحامل للدواء) فوق النفق الرسغي في التجارب، والقطب الآخر على الساعد.'},
    ],
    cautions: [
      {en: 'The drug is a medical decision. A clinician orders and sets it.', ar: 'الدواء قرار طبي. الطبيب أو المعالج هو من يصفه ويضبطه.'},
      {en: 'Trials differ a lot in current and time. These are reported ranges, not a recommended dose.', ar: 'تختلف التجارب كثيرا في التيار والزمن. هذه نطاقات مذكورة وليست جرعة موصى بها.'},
    ],
    sourceIds: ['ionto-cts-2023'],
  },
  {
    id: 'laser',
    name: {en: 'Low-level laser therapy', ar: 'العلاج بالليزر منخفض الشدة'},
    abbr: 'LLLT',
    summary: {en: 'Light therapy applied to the skin. The scoping review found doses too inconsistently reported to link any dose to outcome, so no single dose is listed.', ar: 'علاج بالضوء يُطبق على الجلد. وجدت مراجعة النطاق أن الجرعات تُذكر بشكل غير متسق بحيث لا يمكن ربط جرعة بنتيجة، لذلك لا تُدرج جرعة واحدة.'},
    parameters: [
      {label: {en: 'Wavelength range in use', ar: 'نطاق الطول الموجي المستخدم'}, value: {en: 'Commonly 600 to 1000 nm. Mean 810 nm in studies with improved outcomes, 846 nm in studies without', ar: 'عادة من 600 إلى 1000 نانومتر. المتوسط 810 في الدراسات التي تحسنت فيها النتائج و846 في التي لم تتحسن'}},
      {label: {en: 'Dose', ar: 'الجرعة'}, value: {en: 'Energy in joules equals average power in watts times time in seconds', ar: 'الطاقة بالجول = متوسط القدرة بالواط × الزمن بالثانية'}},
      {label: {en: 'Reported for knee osteoarthritis (2007 review)', ar: 'المذكور لخشونة الركبة (مراجعة 2007)'}, value: {en: '1 to 4 J per point at 12 to 60 mW with a 904 nm pulsed laser', ar: 'من 1 إلى 4 جول للنقطة عند 12 إلى 60 ميلي واط بليزر نابض 904 نانومتر'}},
      {label: {en: 'Reported for neck pain', ar: 'المذكور لألم الرقبة'}, value: {en: '820 to 830 nm, 0.8 to 9 J for 15 to 180 seconds', ar: 'من 820 إلى 830 نانومتر، من 0.8 إلى 9 جول لمدة 15 إلى 180 ثانية'}},
    ],
    application: [
      {en: 'Time is the main setting a clinician can change, because machines have a fixed average and peak power.', ar: 'الزمن هو الإعداد الرئيسي الذي يغيره المعالج لأن للأجهزة متوسط قدرة وقدرة ذروة ثابتتين.'},
      {en: 'The review points to the WALT dosage guidelines as a starting point and warns that technique can make a dose too low or too high.', ar: 'تشير المراجعة إلى إرشادات WALT للجرعة كنقطة بداية وتحذر من أن أسلوب التطبيق قد يجعل الجرعة قليلة أو زائدة.'},
    ],
    cautions: [
      {en: 'Contraindications and precautions for laser are covered in the general contraindications source.', ar: 'موانع الاستعمال والاحتياطات الخاصة بالليزر موجودة في مصدر موانع الاستعمال العام.'},
      {en: 'Ranges above are reported findings, not a prescription.', ar: 'النطاقات أعلاه نتائج مذكورة وليست وصفة علاجية.'},
    ],
    sourceIds: ['lllt-dose-2020', 'epa-contra-2010'],
  },
];

/** Modalities not yet covered because no source with their parameters has been read. */
export const electroPending: string[] = [];

/** What condition-specific guidelines say about these agents. Each line is a statement in a guideline that was read. */
export const electroByCondition: {condition: Bi; lines: Bi[]; sourceId: string}[] = [
  {
    condition: {en: 'Patellofemoral pain', ar: 'ألم الرضفة والفخذ'},
    sourceId: 'cpg-pfp-2019',
    lines: [{en: 'Not recommended: ultrasound, cryotherapy, phonophoresis, iontophoresis, electrical stimulation and therapeutic laser.', ar: 'لا يُوصى بها: الموجات فوق الصوتية، والتبريد، والفونوفوريسيس، والأيونتوفوريسيس، والتحفيز الكهربائي، والليزر العلاجي.'}],
  },
  {
    condition: {en: 'Acute lateral ankle sprain', ar: 'التواء الكاحل الجانبي الحاد'},
    sourceId: 'cpg-ankle-2021',
    lines: [
      {en: 'Pulsating shortwave diathermy can be used to reduce swelling and gait deviations.', ar: 'يمكن استخدام الموجات القصيرة النابضة لتقليل التورم واضطرابات المشي.'},
      {en: 'Low-level laser therapy may be used to reduce pain in the first phase.', ar: 'يمكن استخدام الليزر منخفض الشدة لتخفيف الألم في المرحلة الأولى.'},
      {en: 'Ultrasound should not be used.', ar: 'لا ينبغي استخدام الموجات فوق الصوتية.'},
    ],
  },
  {
    condition: {en: 'Plantar fasciitis (heel pain)', ar: 'التهاب اللفافة الأخمصية (ألم الكعب)'},
    sourceId: 'cpg-heel-2023',
    lines: [
      {en: 'Low-level laser therapy should be used as part of rehabilitation to reduce pain in the short term.', ar: 'ينبغي استخدام الليزر منخفض الشدة ضمن التأهيل لتخفيف الألم على المدى القصير.'},
      {en: 'Manual therapy, stretching and orthoses may be used instead of electrotherapy. Iontophoresis or premodulated interferential current can be a second line of treatment.', ar: 'يمكن استخدام العلاج اليدوي والإطالة والنعل الطبي بدلاً من العلاج الكهربائي. ويمكن أن يكون الأيونتوفوريسيس أو التيار التداخلي المعدَّل مسبقاً خط علاج ثانياً.'},
      {en: 'Ultrasound should not be used to add to the benefit of stretching.', ar: 'لا ينبغي استخدام الموجات فوق الصوتية لإضافة فائدة إلى الإطالة.'},
    ],
  },
  {
    condition: {en: 'Lateral elbow pain (tennis elbow)', ar: 'ألم الكوع الجانبي (كوع التنس)'},
    sourceId: 'cpg-elbow-2022',
    lines: [
      {en: 'Burst TENS on the painful area, or high- or low-frequency TENS on acupuncture points, may be used for short-term pain relief (grade C).', ar: 'يمكن استخدام TENS النابض على المنطقة المؤلمة، أو TENS عالي أو منخفض التردد على نقاط الوخز، لتخفيف الألم على المدى القصير (درجة C).'},
      {en: 'Cryotherapy with burst TENS may be used for short-term pain relief when symptoms last more than 30 days (grade C).', ar: 'يمكن استخدام العلاج بالتبريد مع TENS النابض لتخفيف الألم على المدى القصير عندما تستمر الأعراض أكثر من 30 يوما (درجة C).'},
      {en: 'Laser may be used for pain and grip strength seen at follow-up beyond 4 weeks to 6 months (grade C).', ar: 'يمكن استخدام الليزر للألم وقوة القبضة التي تظهر في المتابعة بعد 4 أسابيع إلى 6 أشهر (درجة C).'},
      {en: 'Iontophoresis with an anti-inflammatory drug may be used early in rehabilitation, no later than 2 to 4 weeks from onset or aggravation (grade C).', ar: 'يمكن استخدام الأيونتوفوريزيس بدواء مضاد للالتهاب مبكرا في التأهيل، وليس بعد 2 إلى 4 أسابيع من بدء الأعراض أو تفاقمها (درجة C).'},
    ],
  },
];
