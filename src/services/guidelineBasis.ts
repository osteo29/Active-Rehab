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
  plantar_fasciitis: {
    source: {
      label: 'Heel Pain - Plantar Fasciitis: Revision 2023, Clinical Practice Guidelines, JOSPT 2023',
      url: 'https://www.jospt.org/doi/10.2519/jospt.2023.0303',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'Plantar fascia-specific stretching and calf (gastrocnemius and soleus) stretching, for short- and long-term pain and function.',
        ar: 'تمارين إطالة موجهة للفافة الأخمصية، وإطالة عضلات السمانة (التوأمية والنعلية)، لتخفيف الألم وتحسين الوظيفة على المدى القصير والطويل.',
      }},
      {kind: 'do', text: {
        en: 'Therapeutic exercise that includes resistance training for the foot and ankle muscles.',
        ar: 'تمارين علاجية تشمل تدريب المقاومة لعضلات القدم والكاحل.',
      }},
      {kind: 'do', text: {
        en: 'Manual therapy for the joints and soft tissues of the lower limb, to address joint and flexibility restrictions.',
        ar: 'علاج يدوي لمفاصل الطرف السفلي وأنسجته الرخوة، لمعالجة قيود المفاصل والمرونة.',
      }},
      {kind: 'do', text: {
        en: 'Foot taping, rigid or elastic, alongside other treatment, for short-term improvement in pain and function.',
        ar: 'لصق القدم، بشريط صلب أو مرن، مع بقية العلاج، لتحسين الألم والوظيفة على المدى القصير.',
      }},
      {kind: 'do', text: {
        en: 'A 1 to 3 month program of night splints for people who consistently have pain with the first step in the morning.',
        ar: 'برنامج جبيرة ليلية من شهر إلى 3 أشهر لمن يعانون باستمرار من الألم عند أول خطوة في الصباح.',
      }},
      {kind: 'do', text: {
        en: 'Low-level laser therapy as part of a rehabilitation program, to reduce pain in the short term.',
        ar: 'العلاج بالليزر منخفض الشدة ضمن برنامج التأهيل، لتخفيف الألم على المدى القصير.',
      }},
      {kind: 'do', text: {
        en: 'Dry needling of trigger points in the calf and foot muscles, for short- and long-term pain reduction and better function (where it is within the clinician\'s scope of practice).',
        ar: 'الإبر الجافة لنقاط الزناد في عضلات السمانة والقدم، لتخفيف الألم وتحسين الوظيفة على المدى القصير والطويل (حيث تدخل ضمن نطاق ممارسة المعالج).',
      }},
      {kind: 'may', text: {
        en: 'Foot orthoses, prefabricated or custom, when combined with other treatments.',
        ar: 'نعل طبي، جاهز أو مفصّل، عند دمجه مع علاجات أخرى.',
      }},
      {kind: 'may', text: {
        en: 'Manual therapy, stretching and orthoses can be used instead of electrotherapy. Iontophoresis or premodulated interferential current can be a second line of treatment. Phonophoresis with ketoprofen gel may reduce pain.',
        ar: 'يمكن استخدام العلاج اليدوي والإطالة والنعل الطبي بدلاً من العلاج الكهربائي. ويمكن أن يكون الأيونتوفوريسيس أو التيار التداخلي المعدَّل مسبقاً خط علاج ثانياً. وقد يخفف الفونوفوريسيس بجل الكيتوبروفين الألم.',
      }},
      {kind: 'avoid', text: {
        en: 'Not recommended: orthoses as the only treatment for short-term pain relief, and ultrasound added to stretching.',
        ar: 'لا يُوصى بـ: النعل الطبي كعلاج وحيد لتخفيف الألم على المدى القصير، ولا الموجات فوق الصوتية كإضافة للإطالة.',
      }},
    ],
  },
  ankle_instability: {
    source: {
      label: 'Ankle Stability and Movement Coordination Impairments: Lateral Ankle Ligament Sprains Revision 2021, Clinical Practice Guidelines, JOSPT 2021 (chronic ankle instability recommendations)',
      url: 'https://www.jospt.org/doi/full/10.2519/jospt.2021.0302',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'Proprioceptive and neuromuscular therapeutic exercise to improve dynamic postural stability and the patient\'s sense of stability during function.',
        ar: 'تمارين علاجية للحس العميق والتحكم العصبي العضلي لتحسين الثبات الديناميكي للوضعية وإحساس المريض بالثبات أثناء الأداء.',
      }},
      {kind: 'do', text: {
        en: 'Manual therapy such as graded joint mobilization and mobilization with movement, to improve weight-bearing ankle dorsiflexion and dynamic balance in the short term.',
        ar: 'علاج يدوي مثل تحريك المفصل المتدرج والتحريك مع الحركة، لتحسين ثني الكاحل لأعلى أثناء حمل الوزن والتوازن الديناميكي على المدى القصير.',
      }},
      {kind: 'may', text: {
        en: 'Dry needling of the fibularis muscles together with a proprioceptive training program, to reduce pain and improve function. Several interventions can be combined over the episode of care to supplement balance training.',
        ar: 'الإبر الجافة للعضلات الشظوية مع برنامج تدريب الحس العميق، لتخفيف الألم وتحسين الوظيفة. ويمكن الجمع بين عدة تدخلات خلال فترة الرعاية لدعم تدريب التوازن.',
      }},
      {kind: 'may', text: {
        en: 'Psychologically informed techniques such as motivational interviewing can support self-efficacy.',
        ar: 'يمكن أن تدعم الأساليب المراعية للجانب النفسي، مثل المقابلة التحفيزية، الثقة بالنفس.',
      }},
      {kind: 'avoid', text: {
        en: 'Braces or taping should not be the only intervention used to improve balance and postural stability in chronic ankle instability.',
        ar: 'لا ينبغي أن تكون الدعامات أو اللصق التدخل الوحيد لتحسين التوازن وثبات الوضعية في عدم ثبات الكاحل المزمن.',
      }},
    ],
  },
  low_back_pain: {
    source: {
      label: 'Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021, Clinical Practice Guidelines, JOSPT 2021',
      url: 'https://www.jospt.org/doi/10.2519/jospt.2021.0304',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'Chronic low back pain: exercise training. This includes trunk strengthening and endurance, multimodal exercise, specific trunk muscle activation, aerobic exercise, aquatic exercise and general exercise. Older adults with chronic pain should use general exercise training.',
        ar: 'ألم أسفل الظهر المزمن: التمارين العلاجية. وتشمل تقوية الجذع وتحمله، والتمارين متعددة الأنماط، وتنشيط عضلات الجذع المحددة، والتمارين الهوائية، وتمارين الماء، والتمارين العامة. وينبغي لكبار السن المصابين بألم مزمن استخدام التمارين العامة.',
      }},
      {kind: 'do', text: {
        en: 'Acute low back pain: exercise training, including specific trunk muscle activation, can be used.',
        ar: 'ألم أسفل الظهر الحاد: يمكن استخدام التمارين العلاجية، ومنها تنشيط عضلات الجذع المحددة.',
      }},
      {kind: 'do', text: {
        en: 'Thrust or non-thrust joint mobilization to reduce pain and disability, in acute and in chronic low back pain.',
        ar: 'تحريك المفاصل، بالدفع أو دونه، لتخفيف الألم والعجز، في ألم أسفل الظهر الحاد والمزمن.',
      }},
      {kind: 'do', text: {
        en: 'Chronic low back pain: pain neuroscience education alongside other treatment such as exercise or manual therapy. Active treatments (yoga, stretching, Pilates, strength training) should be used instead of education on its own.',
        ar: 'ألم أسفل الظهر المزمن: تثقيف علم الألم العصبي إلى جانب علاج آخر مثل التمارين أو العلاج اليدوي. وينبغي استخدام العلاجات النشطة (اليوغا، الإطالة، البيلاتس، تمارين القوة) بدلاً من التثقيف وحده.',
      }},
      {kind: 'may', text: {
        en: 'Chronic low back pain: movement control or trunk mobility exercise; soft tissue mobilization or massage together with other treatments for short-term benefit; dry needling together with other treatments for short-term benefit.',
        ar: 'ألم أسفل الظهر المزمن: تمارين التحكم في الحركة أو حركة الجذع؛ تحريك الأنسجة الرخوة أو التدليك مع علاجات أخرى لفائدة قصيرة المدى؛ الإبر الجافة مع علاجات أخرى لفائدة قصيرة المدى.',
      }},
      {kind: 'may', text: {
        en: 'Acute low back pain: active education (one-on-one teaching about the contributors to pain and self-management such as staying active and pacing) rather than handing out materials only.',
        ar: 'ألم أسفل الظهر الحاد: تثقيف نشط (شرح فردي لعوامل الألم وللإدارة الذاتية مثل البقاء نشيطاً وتنظيم الجهد) بدلاً من الاكتفاء بتسليم مواد مكتوبة.',
      }},
      {kind: 'avoid', text: {
        en: 'Mechanical traction is not recommended for chronic low back pain with leg pain, because it adds no benefit to other treatment.',
        ar: 'لا يُوصى بالشد الميكانيكي في ألم أسفل الظهر المزمن المصحوب بألم في الساق، لأنه لا يضيف فائدة إلى العلاجات الأخرى.',
      }},
    ],
  },
  achilles_tendinopathy: {
    source: {
      label: 'Midportion Achilles Tendinopathy: Clinical Practice Guidelines Revision 2018, Orthopaedic Section APTA (decision tree and components, JOSPT 2018;48(5))',
      url: 'https://www.orthopt.org/uploads/content_files/files/Achilles%20Revision%20Decision%20Tree%20and%20Components.pdf',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'This guideline is for midportion Achilles tendinopathy. For tendon pain lasting more than 3 months, with pain after higher-level activity such as jumping and running: mechanical loading exercise (eccentric, concentric and eccentric, or heavy and slow). Strong evidence, grade A.',
        ar: 'هذه الإرشادات خاصة بالتهاب وتر أخيل في منتصفه. لألم الوتر الذي يستمر أكثر من 3 أشهر ويظهر بعد النشاط عالي المستوى مثل القفز والجري: تمارين التحميل الميكانيكي (لا مركزية، أو مركزية ولا مركزية، أو ثقيلة وبطيئة). دليل قوي، درجة A.',
      }},
      {kind: 'do', text: {
        en: 'Patient education is part of both the acute and non-acute plans (grade B). Stretching for loss of motion (grade C).',
        ar: 'تثقيف المريض جزء من الخطة في المرحلة الحادة وغير الحادة (درجة B). الإطالة عند فقدان الحركة (درجة C).',
      }},
      {kind: 'may', text: {
        en: 'In the acute stage, with pain and inflammation, iontophoresis (grade B). Rigid taping and bracing for painful motion, and joint or soft-tissue mobilization, rest on expert opinion (grade F).',
        ar: 'في المرحلة الحادة مع الألم والالتهاب: الأيونتوفوريسيس (درجة B). أما اللصق الصلب والدعامات للحركة المؤلمة وتحريك المفاصل والأنسجة الرخوة فتستند إلى رأي الخبراء (درجة F).',
      }},
      {kind: 'may', text: {
        en: 'If the patient is not improving, the guideline suggests consulting other providers about options such as extracorporeal shockwave therapy or injections. The goal is successful recovery at 6 to 12 months, for example a VISA-A score above 80.',
        ar: 'إذا لم يتحسن المريض، تقترح الإرشادات استشارة مختصين آخرين بشأن خيارات مثل العلاج بالموجات الصدمية أو الحقن. والهدف تعافٍ ناجح خلال 6 إلى 12 شهراً، مثلاً درجة VISA-A أعلى من 80.',
      }},
    ],
  },
  lateral_ankle_sprain_grade_i_ii: {
    source: {
      label: 'Ankle Stability and Movement Coordination Impairments: Lateral Ankle Ligament Sprains Revision 2021, Clinical Practice Guidelines, JOSPT 2021 (acute lateral ankle sprain recommendations)',
      url: 'https://www.jospt.org/doi/full/10.2519/jospt.2021.0302',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'External support such as a brace or taping, and progressive weight bearing on the injured limb. The type of support depends on the severity, the phase of healing and the level of protection needed.',
        ar: 'دعم خارجي مثل الدعامة أو اللصق، مع حمل الوزن تدريجياً على الطرف المصاب. ويعتمد نوع الدعم على شدة الإصابة ومرحلة الشفاء ومستوى الحماية المطلوب.',
      }},
      {kind: 'do', text: {
        en: 'A structured therapeutic exercise program: protected active range of motion, stretching, neuromuscular training, postural re-education and balance training, in the clinic and at home.',
        ar: 'برنامج تمارين علاجية منظم: مدى حركة نشط محمي، وإطالة، وتدريب عصبي عضلي، وإعادة تأهيل الوضعية، وتدريب التوازن، في العيادة وفي البيت.',
      }},
      {kind: 'do', text: {
        en: 'Manual therapy within pain-free movement, such as lymphatic drainage, soft-tissue and joint mobilization, alongside exercise, to reduce swelling and improve pain-free mobility.',
        ar: 'علاج يدوي ضمن حركة غير مؤلمة، مثل التصريف اللمفاوي وتحريك الأنسجة الرخوة والمفاصل، إلى جانب التمارين، لتقليل التورم وتحسين الحركة دون ألم.',
      }},
      {kind: 'may', text: {
        en: 'Repeated short applications of ice together with the exercise program. Pulsating shortwave diathermy can be used to reduce swelling and gait deviations. Low-level laser may reduce pain in the first phase.',
        ar: 'تطبيقات متكررة قصيرة من الثلج مع برنامج التمارين. ويمكن استخدام الموجات القصيرة النابضة لتقليل التورم واضطرابات المشي. وقد يخفف الليزر منخفض الشدة الألم في المرحلة الأولى.',
      }},
      {kind: 'may', text: {
        en: 'Non-steroidal anti-inflammatory medication, as practice acts allow, to reduce pain and swelling. This is a medicine decision for a clinician.',
        ar: 'مضادات الالتهاب غير الستيرويدية، بحسب ما تسمح به قوانين الممارسة، لتخفيف الألم والتورم. وهذا قرار دوائي يعود للطبيب.',
      }},
      {kind: 'avoid', text: {
        en: 'Ultrasound is not recommended for acute ankle sprains.',
        ar: 'لا يُوصى بالموجات فوق الصوتية في التواء الكاحل الحاد.',
      }},
    ],
  },
  non_specific_low_back_pain_acute: {
    source: {
      label: 'Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021, Clinical Practice Guidelines, JOSPT 2021 (acute low back pain recommendations)',
      url: 'https://www.jospt.org/doi/10.2519/jospt.2021.0304',
      verifiedOn: '2026-12-02',
    },
    items: [
      {kind: 'do', text: {
        en: 'Thrust or non-thrust joint mobilization to reduce pain and disability.',
        ar: 'تحريك المفاصل، بالدفع أو دونه، لتخفيف الألم والعجز.',
      }},
      {kind: 'do', text: {
        en: 'Exercise training, including specific trunk muscle activation, can be used. With leg pain, trunk strengthening and endurance exercise may also be used.',
        ar: 'يمكن استخدام التمارين العلاجية، ومنها تنشيط عضلات الجذع المحددة. ومع وجود ألم في الساق يمكن استخدام تمارين تقوية الجذع وتحمله.',
      }},
      {kind: 'may', text: {
        en: 'Active education (one-on-one teaching about the contributors to pain and self-management such as staying active, pacing and back-protection techniques) rather than handing out materials only.',
        ar: 'تثقيف نشط (شرح فردي لعوامل الألم وللإدارة الذاتية مثل البقاء نشيطاً وتنظيم الجهد وطرق حماية الظهر) بدلاً من الاكتفاء بتسليم مواد مكتوبة.',
      }},
    ],
  },
};

// The protocol page id comes from the protocol name (for example patellofemoral_pain_syndrome_pfps), so the same block is keyed under both ids.
guidelineBasisByInjury.patellofemoral_pain_syndrome_pfps = guidelineBasisByInjury.patellofemoral_pain;

import {moreGuidelineBasis} from './guidelineBasisMore';
Object.assign(guidelineBasisByInjury, moreGuidelineBasis);
