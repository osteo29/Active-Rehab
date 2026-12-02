/**
 * More guideline blocks. Same rules as guidelineBasis.ts: each item paraphrases a recommendation in a guideline
 * whose text was opened and read on 2026-12-02 (APTA Orthopaedic Section copies). The letter after "grade" is the
 * guideline's own grade of recommendation: A strong, B moderate, C weak, D conflicting, E theoretical, F expert opinion.
 * Arabic is written from the English and is marked for review.
 */
import type {GuidelineBasis} from './guidelineBasis';

type Kind = 'do' | 'may' | 'avoid';
const it = (kind: Kind, en: string, ar: string) => ({kind, text: {en, ar}});

const ORTHOPT = 'https://www.orthopt.org/uploads/content_files/files/';

const kneeLigament = {
  label: 'Knee Stability and Movement Coordination Impairments: Knee Ligament Sprain Revision 2017, Clinical Practice Guidelines, JOSPT 2017',
  url: `${ORTHOPT}Knee%20Ligament%20Sprain%20CPG%20-%202017.pdf`,
  verifiedOn: '2026-12-02',
};

const kneeMeniscus = {
  label: 'Knee Pain and Mobility Impairments: Meniscal and Articular Cartilage Lesions Revision 2018, Clinical Practice Guidelines, JOSPT 2018',
  url: `${ORTHOPT}Knee%20pain%20and%20mobility%20impairments%202018.pdf`,
  verifiedOn: '2026-12-02',
};

const hipSource = {
  label: 'Hip Pain and Movement Dysfunction Associated With Nonarthritic Hip Joint Pain: Revision 2023, Clinical Practice Guidelines, JOSPT 2023',
  url: `${ORTHOPT}Hip_Pain_and_Movement_Dysfunction_revision_2023.pdf`,
  verifiedOn: '2026-12-02',
};

const hipItems = [
  it('do',
    'Multimodal treatment: activity modification plus strengthening of the hip muscles (iliopsoas, gluteus medius, gluteus maximus, hip internal and external rotators), the trunk and the rest of the leg, combined with manual therapy, posture and movement correction, stretching and balance exercises (grade B).',
    'علاج متعدد الأنماط: تعديل النشاط مع تقوية عضلات الورك (الحرقفية القطنية، الألوية الوسطى، الألوية الكبرى، المدورات الداخلية والخارجية للورك) والجذع وبقية الساق، مع العلاج اليدوي وتصحيح الوضعية والحركة والإطالة وتمارين التوازن (درجة B).'),
  it('may',
    'Movement pattern training to improve the way the leg moves during daily activities that cause pain (grade C). Progressive neuromuscular re-education for movement coordination problems (grade F).',
    'تدريب نمط الحركة لتحسين طريقة تحرك الساق أثناء الأنشطة اليومية المسببة للألم (درجة C). وإعادة تأهيل عصبي عضلي متدرجة لمشكلات تناسق الحركة (درجة F).'),
  it('may',
    'Exercises for joint mobility, muscle flexibility and strength deficits found on examination (grade C). Education and counseling about aggravating factors and pain (grade C).',
    'تمارين لعجز حركة المفصل ومرونة العضلات وقوتها الذي يظهر في الفحص (درجة C). وتثقيف وإرشاد حول العوامل المهيجة والألم (درجة C).'),
  it('do',
    'Measure progress with performance tests such as the single-leg squat, the Star Excursion Balance Test, hop distance and single-leg sit to stand, and with a validated hip outcome score, at the start and at least once more (grades B and A).',
    'تابع التقدم باختبارات الأداء مثل القرفصاء على ساق واحدة واختبار توازن النجمة (Star Excursion) ومسافة القفز والجلوس والقيام على ساق واحدة، وبمقياس نتائج للورك موثّق، في البداية ومرة أخرى على الأقل (درجتا B وA).'),
];

export const moreGuidelineBasis: Record<string, GuidelineBasis> = {
  hip_labral_tear_conservative: {source: hipSource, items: hipItems},
  femoroacetabular_impingement_fai: {source: hipSource, items: hipItems},

  lateral_epicondylalgia_tennis_elbow: {
    source: {
      label: 'Lateral Elbow Pain and Muscle Function Impairments: Clinical Practice Guidelines, JOSPT 2022',
      url: `${ORTHOPT}lucado_et_al_2022_lateral_elbow_pain_and_muscle_function_impairments.pdf`,
      verifiedOn: '2026-12-02',
    },
    items: [
      it('do',
        'Resisted exercise of the wrist extensors (isometric, concentric and/or eccentric) for subacute or chronic lateral elbow tendinopathy, combined with other treatment including manual therapy (grade B).',
        'تمارين مقاومة لباسطات الرسغ (ثابتة أو مركزية أو لا مركزية) لالتهاب وتر الكوع الجانبي تحت الحاد أو المزمن، مع علاجات أخرى تشمل العلاج اليدوي (درجة B).'),
      it('do',
        'Local elbow joint mobilization or manipulation to reduce pain and improve pain-free grip strength in the short term (grade B). Tendon or trigger point dry needling for pain and function (grade B). Rigid taping for short-term pain relief in irritable cases (grade B).',
        'تحريك أو تلاعب مفصل الكوع موضعياً لتخفيف الألم وتحسين قوة القبضة دون ألم على المدى القصير (درجة B). والإبر الجافة في الوتر أو نقاط الزناد للألم والوظيفة (درجة B). واللصق الصلب لتخفيف الألم قصير المدى في الحالات المتهيجة (درجة B).'),
      it('do',
        'Track pain and function with the Patient-Rated Tennis Elbow Evaluation (PRTEE) or the DASH, plus elbow and wrist range of motion, pressure pain threshold and pain-free and maximum grip strength (grades A and B).',
        'تابع الألم والوظيفة بمقياس تقييم المريض لمرفق التنس (PRTEE) أو DASH، مع مدى حركة الكوع والرسغ وعتبة الألم بالضغط وقوة القبضة دون ألم وأقصى قوة (درجتا A وB).'),
      it('may',
        'A phased return of load for people with high-demand work, hobbies or sport (grade F). Shoulder and scapular stabilizer training when impairments are found (grade C). A forearm counterforce band or wrist support during aggravating activity (grade F). Soft-tissue mobilization or instrument-assisted mobilization (grade C). Ergonomic changes (grade E).',
        'عودة تدريجية للحمل لمن لديهم عمل أو هوايات أو رياضة عالية الطلب (درجة F). وتدريب مثبتات الكتف واللوح عند وجود قصور (درجة C). وحزام ضغط للساعد أو دعامة للرسغ أثناء النشاط المهيج (درجة F). وتحريك الأنسجة الرخوة أو بالأدوات (درجة C). وتعديلات بيئة العمل (درجة E).'),
      it('may',
        'Electrical and physical agents, all grade C: burst TENS on the painful area, or high- or low-frequency TENS on acupuncture points, for short-term pain relief; cryotherapy with burst TENS for symptoms lasting more than 30 days; laser for pain and grip strength at follow-up beyond 4 weeks; iontophoresis with an anti-inflammatory drug early (no later than 2 to 4 weeks from onset or aggravation) in highly irritable cases.',
        'الوسائل الكهربائية والفيزيائية، وكلها بدرجة C: TENS بنمط الرشقات على المنطقة المؤلمة، أو TENS عالي أو منخفض التردد على نقاط الوخز، لتخفيف الألم على المدى القصير؛ والتبريد مع TENS بالرشقات للأعراض التي تزيد على 30 يوماً؛ والليزر للألم وقوة القبضة عند المتابعة بعد أكثر من 4 أسابيع؛ والأيونتوفوريسيس بدواء مضاد للالتهاب مبكراً (في موعد لا يتجاوز 2 إلى 4 أسابيع من بدء الأعراض أو تهيجها) في الحالات شديدة التهيج.'),
      it('avoid',
        'Phonophoresis with 10% hydrocortisone gel, topical prednisolone or 1% diclofenac gel is not recommended (grade C).',
        'لا يُوصى بالفونوفوريسيس بجل هيدروكورتيزون 10% أو بريدنيزولون موضعي أو جل ديكلوفيناك 1% (درجة C).'),
    ],
  },

  frozen_shoulder_adhesive_capsulitis: {
    source: {
      label: 'Shoulder Pain and Mobility Deficits: Adhesive Capsulitis, Clinical Practice Guidelines, JOSPT 2013',
      url: `${ORTHOPT}3.%20Shoulder%20Pain%20and%20Mobility%20Deficits-Adhesive%20Capsulitis%20-%20May%202013.pdf`,
      verifiedOn: '2026-12-02',
    },
    items: [
      it('do',
        'Teach stretching exercises, with the intensity set by how irritable the tissue is (moderate evidence).',
        'علّم المريض تمارين الإطالة، مع ضبط شدتها بحسب مدى تهيج الأنسجة (دليل متوسط).'),
      it('do',
        'Patient education that explains the natural course, promotes activity changes that keep movement functional and pain-free, and matches stretching intensity to the current irritability (moderate evidence). The guideline notes that mild to moderate stiffness and pain may persist at 12 to 18 months, though many people report little or no disability.',
        'تثقيف المريض بشرح المسار الطبيعي للمرض، وتشجيع تعديل النشاط بما يحافظ على حركة وظيفية دون ألم، وملاءمة شدة الإطالة لمستوى التهيج الحالي (دليل متوسط). وتذكر الإرشادات أن تيبساً وألماً خفيفين إلى متوسطين قد يستمران بعد 12 إلى 18 شهراً، مع أن كثيرين يبلغون عن عجز قليل أو معدوم.'),
      it('may',
        'Glenohumeral joint mobilization to reduce pain and increase motion (weak evidence). Shortwave diathermy, ultrasound or electrical stimulation combined with mobility and stretching exercises to reduce pain and improve range (weak evidence).',
        'تحريك المفصل العضدي الحقاني لتخفيف الألم وزيادة الحركة (دليل ضعيف). والموجات القصيرة أو الموجات فوق الصوتية أو التحفيز الكهربائي مع تمارين الحركة والإطالة لتخفيف الألم وتحسين المدى (دليل ضعيف).'),
      it('may',
        'Translational manipulation under anesthesia for people who do not respond to conservative care (weak evidence). This is a medical procedure, decided by a physician.',
        'التلاعب بالمفصل تحت التخدير لمن لا يستجيبون للعلاج التحفظي (دليل ضعيف). وهو إجراء طبي يقرره الطبيب.'),
    ],
  },

  shoulder_impingement_syndrome: {
    source: {
      label: 'Rotator Cuff Tendinopathy: Diagnosis, Nonsurgical Medical Care, and Rehabilitation, Clinical Practice Guideline, JOSPT 2025',
      url: `${ORTHOPT}Rotator_Cuff_CPG.pdf`,
      verifiedOn: '2026-12-02',
    },
    items: [
      it('do',
        'An active rehabilitation exercise program (motor control and/or resistance training at various loads) as the initial treatment to reduce pain and disability.',
        'برنامج تمارين تأهيل نشط (تحكم حركي و/أو تدريب مقاومة بأحمال مختلفة) كعلاج أولي لتقليل الألم والعجز.'),
      it('do',
        'Individual, patient-centered education about the condition, pain management options, activity changes and self-management.',
        'تثقيف فردي يركز على المريض عن الحالة وخيارات التحكم بالألم وتعديل النشاط والإدارة الذاتية.'),
      it('do',
        'Measure active and passive range of motion with an inclinometer or goniometer rather than by eye, and shoulder strength with a hand-held dynamometer.',
        'قياس مدى الحركة النشط والسلبي بمقياس الميل أو الجونيوميتر بدلا من التقدير بالعين، وقياس قوة الكتف بجهاز قياس القوة اليدوي.'),
      it('may',
        'Manual therapy (soft tissue work or joint mobilization) alone or with other treatment, and taping added to an exercise program, for short-term pain relief.',
        'العلاج اليدوي (علاج الأنسجة الرخوة أو تحريك المفصل) وحده أو مع علاجات أخرى، والتيبينغ مع برنامج التمارين، لتخفيف الألم على المدى القصير.'),
      it('may',
        'Acetaminophen or oral anti-inflammatory drugs for short-term pain relief. These are medical decisions.',
        'الباراسيتامول أو مضادات الالتهاب الفموية لتخفيف الألم على المدى القصير. هذه قرارات طبية.'),
      it('avoid',
        'Therapeutic ultrasound, alone or added to an exercise program, for calcific or non-calcific rotator cuff tendinopathy.',
        'الموجات فوق الصوتية العلاجية، وحدها أو مع برنامج التمارين، في اعتلال أوتار الكفة المدورة سواء مع ترسب كلسي أو بدونه.'),
      it('avoid',
        'Imaging to confirm the diagnosis in the first stage of care, and corticosteroid injection as the first-line treatment. Imaging may be considered if symptoms have not improved within 12 weeks of appropriate nonsurgical care.',
        'التصوير لتأكيد التشخيص في المرحلة الأولى من الرعاية، وحقن الكورتيزون كعلاج أول. يمكن التفكير في التصوير إذا لم تتحسن الأعراض خلال 12 أسبوعا من العلاج غير الجراحي المناسب.'),
      it('do',
        'Refer to a musculoskeletal physician specialist when pain or disability stays severe despite up to 12 weeks of appropriate nonsurgical care.',
        'الإحالة إلى طبيب متخصص في العضلات والعظام إذا بقي الألم أو العجز شديدا رغم 12 أسبوعا من العلاج غير الجراحي المناسب.'),
    ],
  },

  hip_osteoarthritis_conservative: {
    source: {
      label: 'Hip Pain and Mobility Deficits, Hip Osteoarthritis: Revision 2017, Clinical Practice Guidelines, JOSPT 2017',
      url: `${ORTHOPT}Hip%20OA%20Revision%202017.pdf`,
      verifiedOn: '2026-12-02',
    },
    items: [
      it('do',
        'Individualized flexibility, strengthening and endurance exercises aimed at the hip range of motion, muscle weakness and tight thigh muscles found on examination (grade A).',
        'تمارين مرونة وتقوية وتحمل مفصلة لكل مريض، موجهة لمدى حركة الورك وضعف العضلات وشد عضلات الفخذ الذي يظهر في الفحص (درجة A).'),
      it('do',
        'Manual therapy (thrust, nonthrust and soft tissue techniques) for mild to moderate hip osteoarthritis with limited joint mobility, flexibility and/or pain, 1 to 5 times per week over 6 to 12 weeks (grade A).',
        'العلاج اليدوي (تقنيات الدفع وغير الدفع والأنسجة الرخوة) لخشونة الورك الخفيفة إلى المتوسطة مع محدودية حركة المفصل أو المرونة أو الألم، من مرة إلى 5 مرات أسبوعيا لمدة 6 إلى 12 أسبوعا (درجة A).'),
      it('do',
        'Patient education combined with exercise and/or manual therapy: activity modification, exercise, weight reduction when overweight, and ways to unload the joint (grade B).',
        'تثقيف المريض مع التمارين و/أو العلاج اليدوي: تعديل النشاط والتمارين وإنقاص الوزن عند زيادته وطرق تخفيف الحمل عن المفصل (درجة B).'),
      it('do',
        'Functional, gait and balance training, including correct use of canes, crutches or walkers, when these problems are found (grade C). Measure balance and fall risk (grade A).',
        'تدريب وظيفي وعلى المشي والتوازن، يشمل الاستخدام الصحيح للعكاز أو المشاية، عند وجود هذه المشكلات (درجة C). وقياس التوازن وخطر السقوط (درجة A).'),
      it('may',
        'Ultrasound (1 MHz, 1 W/cm2, 5 minutes to each of the front, side and back of the hip, 10 treatments over 2 weeks) added to exercise and hot packs for short-term pain and activity limitation (grade B).',
        'الموجات فوق الصوتية (1 ميجاهرتز، 1 وات/سم2، 5 دقائق لكل من أمام الورك وجانبه وخلفه، 10 جلسات خلال أسبوعين) مع التمارين والكمادات الساخنة لتخفيف الألم والحد من النشاط على المدى القصير (درجة B).'),
      it('avoid',
        'Bracing as the first line of treatment (grade F).',
        'الدعامة كخط علاج أول (درجة F).'),
      it('do',
        'Track progress with validated outcome measures such as WOMAC, the Lower Extremity Functional Scale or the Harris Hip Score, and with walking and timed tests such as the 6-minute walk and timed up and go (grade A).',
        'تابع التقدم بمقاييس نتائج موثّقة مثل WOMAC ومقياس الوظيفة للطرف السفلي أو مقياس هاريس للورك، وباختبارات المشي والاختبارات الزمنية مثل المشي 6 دقائق وTimed Up and Go (درجة A).'),
    ],
  },

  cervical_radiculopathy: {
    source: {
      label: 'Neck Pain: Revision 2017, Clinical Practice Guidelines, JOSPT 2017 (neck pain with radiating pain)',
      url: `${ORTHOPT}Neck%20Pain%20CPG%20-%20Revision%202017.pdf`,
      verifiedOn: '2026-12-02',
    },
    items: [
      it('do',
        'Chronic neck pain with radiating pain: mechanical intermittent cervical traction combined with stretching and strengthening exercise plus cervical and thoracic mobilization or manipulation (grade B).',
        'ألم الرقبة المزمن المصحوب بألم ممتد: الشد الميكانيكي المتقطع للفقرات العنقية مع تمارين الإطالة والتقوية وتحريك أو تلاعب الفقرات العنقية والصدرية (درجة B).'),
      it('do',
        'Chronic: education and counseling that encourage taking part in work and exercise (grade B).',
        'في الحالات المزمنة: تثقيف وإرشاد يشجعان على المشاركة في العمل والتمارين (درجة B).'),
      it('may',
        'Acute neck pain with radiating pain: mobilizing and stabilizing exercises, laser, and short-term use of a cervical collar (grade C).',
        'ألم الرقبة الحاد المصحوب بألم ممتد: تمارين التحريك والتثبيت، والليزر، واستخدام طوق عنقي لفترة قصيرة (درجة C).'),
      it('do',
        'Check for signs of serious pathology (such as infection, cancer, cardiac involvement, arterial insufficiency, upper cervical ligament insufficiency, unexplained cranial nerve problems or fracture) and refer when indicated (grade A).',
        'افحص علامات المرض الخطير (مثل العدوى أو السرطان أو إصابة القلب أو قصور الشرايين أو قصور الأربطة العنقية العليا أو مشكلات الأعصاب القحفية غير المفسرة أو الكسر) وأحِل المريض عند الحاجة (درجة A).'),
    ],
  },

  acl_reconstruction_hamstring_graft: {
    source: kneeLigament,
    items: [
      it('do',
        'Neuromuscular electrical stimulation for 6 to 8 weeks to add to strengthening exercise, to increase quadriceps strength and improve short-term function (grade A).',
        'التحفيز الكهربائي العصبي العضلي لمدة 6 إلى 8 أسابيع إضافة إلى تمارين التقوية، لزيادة قوة العضلة الرباعية وتحسين الوظيفة على المدى القصير (درجة A).'),
      it('do',
        'Neuromuscular re-education training together with strengthening for knee stability and movement coordination problems (grade A).',
        'تدريب إعادة التأهيل العصبي العضلي مع التقوية لمشكلات ثبات الركبة وتناسق الحركة (درجة A).'),
      it('do',
        'Immediate mobilization (within 1 week of surgery) to increase range of motion and reduce pain (grade B). Cryotherapy straight after surgery to reduce pain (grade B). Supervised exercise in the clinic, plus a supervised home program with education so the person can do it alone (grade B).',
        'التحريك الفوري (خلال أسبوع من الجراحة) لزيادة مدى الحركة وتقليل الألم (درجة B). والعلاج بالتبريد مباشرة بعد الجراحة لتخفيف الألم (درجة B). وتمارين تحت الإشراف في العيادة، مع برنامج منزلي مُشرف عليه وتثقيف ليتمكن الشخص من أدائه وحده (درجة B).'),
      it('may',
        'Early weight bearing as tolerated, within 1 week of surgery (grade C). Continuous passive motion right after surgery to reduce pain (grade C).',
        'حمل الوزن مبكراً بحسب التحمل، خلال أسبوع من الجراحة (درجة C). والحركة السلبية المستمرة مباشرة بعد الجراحة لتخفيف الألم (درجة C).'),
      it('may',
        'Functional knee bracing: the evidence is for and against it after reconstruction, so the clinician should record the patient\'s preference when deciding (grade D).',
        'دعامة الركبة الوظيفية: الدليل مع استخدامها بعد إعادة البناء وضدها، لذا ينبغي للمعالج تسجيل تفضيل المريض عند اتخاذ القرار (درجة D).'),
    ],
  },

  acl_tear_conservative_management: {
    source: kneeLigament,
    items: [
      it('do',
        'Neuromuscular re-education training together with strengthening for knee stability and movement coordination problems (grade A).',
        'تدريب إعادة التأهيل العصبي العضلي مع التقوية لمشكلات ثبات الركبة وتناسق الحركة (درجة A).'),
      it('may',
        'Functional knee bracing for people with an ACL-deficient knee (grade C).',
        'دعامة الركبة الوظيفية لمن لديهم ركبة بها قصور في الرباط الصليبي الأمامي (درجة C).'),
      it('do',
        'Track progress with the IKDC 2000 or KOOS questionnaire (grade B); the Lysholm scale may also be used.',
        'تابع التقدم باستبيان IKDC 2000 أو KOOS (درجة B)، ويمكن أيضا استخدام مقياس Lysholm.'),
    ],
  },

  pcl_tear_conservative: {
    source: kneeLigament,
    items: [
      it('may',
        'Appropriate knee bracing for acute posterior cruciate ligament injuries (grade F, expert opinion).',
        'دعامة ركبة مناسبة لإصابات الرباط الصليبي الخلفي الحادة (درجة F، رأي الخبراء).'),
      it('do',
        'Neuromuscular re-education training together with strengthening for knee stability and movement coordination problems (grade A).',
        'تدريب إعادة التأهيل العصبي العضلي مع التقوية لمشكلات ثبات الركبة وتناسق الحركة (درجة A).'),
    ],
  },

  mcl_sprain_grade_ii: {
    source: kneeLigament,
    items: [
      it('may',
        'Appropriate knee bracing for severe medial collateral ligament injuries (grade F, expert opinion).',
        'دعامة ركبة مناسبة لإصابات الرباط الجانبي الإنسي الشديدة (درجة F، رأي الخبراء).'),
      it('do',
        'Neuromuscular re-education training together with strengthening for knee stability and movement coordination problems (grade A).',
        'تدريب إعادة التأهيل العصبي العضلي مع التقوية لمشكلات ثبات الركبة وتناسق الحركة (درجة A).'),
    ],
  },

  meniscus_repair_post_operative: {
    source: kneeMeniscus,
    items: [
      it('do',
        'Supervised, progressive range-of-motion exercise, strengthening of the knee and hip muscles, and neuromuscular training (grade B).',
        'تمارين مدى حركة متدرجة تحت الإشراف، وتقوية عضلات الركبة والورك، وتدريب عصبي عضلي (درجة B).'),
      it('do',
        'Neuromuscular stimulation and re-education after meniscus procedures, to increase quadriceps strength and functional performance (grade B).',
        'التحفيز العصبي العضلي وإعادة التأهيل بعد إجراءات الغضروف الهلالي، لزيادة قوة العضلة الرباعية والأداء الوظيفي (درجة B).'),
      it('may',
        'Early progressive weight bearing in patients with meniscal repairs (grade C). Early progressive active and passive knee motion after meniscal and cartilage surgery (grade B). Early progressive return to activity (grade C), though return may need to be delayed depending on the procedure (grade E).',
        'حمل الوزن التدريجي المبكر لمن أُجري لهم إصلاح للغضروف الهلالي (درجة C). وحركة الركبة النشطة والسلبية التدريجية المبكرة بعد جراحة الغضروف الهلالي والغضروف المفصلي (درجة B). والعودة التدريجية المبكرة للنشاط (درجة C)، وقد يلزم تأخيرها بحسب الإجراء الجراحي (درجة E).'),
    ],
  },

  meniscectomy_post_operative: {
    source: kneeMeniscus,
    items: [
      it('do',
        'Exercise as part of supervised rehabilitation in the clinic after arthroscopic meniscectomy, with a supervised home program and education so the person can do it independently (grade B).',
        'التمارين ضمن برنامج تأهيل مُشرف عليه في العيادة بعد استئصال الغضروف الهلالي بالمنظار، مع برنامج منزلي مُشرف عليه وتثقيف ليتمكن الشخص من أدائه باستقلالية (درجة B).'),
      it('do',
        'Supervised, progressive range-of-motion exercise, knee and hip strengthening and neuromuscular training (grade B).',
        'تمارين مدى حركة متدرجة تحت الإشراف، وتقوية الركبة والورك، وتدريب عصبي عضلي (درجة B).'),
      it('do',
        'Neuromuscular stimulation and re-education after meniscus procedures to increase quadriceps strength and functional performance (grade B).',
        'التحفيز العصبي العضلي وإعادة التأهيل بعد إجراءات الغضروف الهلالي لزيادة قوة العضلة الرباعية والأداء الوظيفي (درجة B).'),
      it('may',
        'Early progressive active and passive knee motion after surgery (grade B).',
        'حركة الركبة النشطة والسلبية التدريجية المبكرة بعد الجراحة (درجة B).'),
    ],
  },
};
