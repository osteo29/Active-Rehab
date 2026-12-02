/**
 * Plain-language definitions of the terms the lessons and protocols use.
 * Textbook-level meanings only: no numbers, no thresholds, no claims about outcomes.
 * The Arabic is written from the English and is marked for review.
 */
export type GlossaryTerm = {
  id: string;
  term: {en: string; ar: string};
  abbr?: string;
  definition: {en: string; ar: string};
};

export const glossaryTerms: GlossaryTerm[] = [
  {id: 'rom', term: {en: 'Range of motion', ar: 'مدى الحركة'}, abbr: 'ROM',
    definition: {en: 'How far a joint can move in a given direction, usually measured in degrees.', ar: 'المسافة التي يستطيع المفصل أن يتحركها في اتجاه معين، وتُقاس عادة بالدرجات.'}},
  {id: 'arom', term: {en: 'Active range of motion', ar: 'مدى الحركة النشط'}, abbr: 'AROM',
    definition: {en: 'The range a person reaches using their own muscles, with no help.', ar: 'المدى الذي يصل إليه الشخص بعضلاته هو دون مساعدة.'}},
  {id: 'prom', term: {en: 'Passive range of motion', ar: 'مدى الحركة السلبي'}, abbr: 'PROM',
    definition: {en: 'The range a joint reaches when someone or something else moves it and the muscles stay relaxed.', ar: 'المدى الذي يصل إليه المفصل عندما يحركه شخص آخر أو أداة وتبقى العضلات مرتخية.'}},
  {id: 'osteokinematics', term: {en: 'Osteokinematics', ar: 'الحركة العظمية'},
    definition: {en: 'The movement of a bone through space, the part you can see and measure in degrees.', ar: 'حركة العظم في الفراغ، وهي الجزء الذي تراه وتقيسه بالدرجات.'}},
  {id: 'arthrokinematics', term: {en: 'Arthrokinematics', ar: 'الحركة داخل المفصل'},
    definition: {en: 'The small movements between joint surfaces: rolling, gliding and spinning.', ar: 'الحركات الصغيرة بين أسطح المفصل: التدحرج والانزلاق والدوران.'}},
  {id: 'moment-arm', term: {en: 'Moment arm', ar: 'ذراع القوة'},
    definition: {en: 'The perpendicular distance from a joint centre to the line of a force. A longer arm gives the same force more turning effect.', ar: 'المسافة العمودية بين مركز المفصل وخط عمل القوة. كلما طال الذراع زاد أثر القوة نفسها في إدارة المفصل.'}},
  {id: 'torque', term: {en: 'Moment (torque)', ar: 'العزم'},
    definition: {en: 'A force multiplied by its moment arm: the turning effect around a joint.', ar: 'القوة مضروبة في ذراعها: الأثر الدوراني حول المفصل.'}},
  {id: 'isometric', term: {en: 'Isometric contraction', ar: 'انقباض ثابت'},
    definition: {en: 'A muscle contraction where the muscle produces force but the joint does not move.', ar: 'انقباض تنتج فيه العضلة قوة دون أن يتحرك المفصل.'}},
  {id: 'concentric', term: {en: 'Concentric contraction', ar: 'انقباض مركزي'},
    definition: {en: 'A contraction where the muscle shortens while it produces force.', ar: 'انقباض تقصر فيه العضلة أثناء إنتاج القوة.'}},
  {id: 'eccentric', term: {en: 'Eccentric contraction', ar: 'انقباض لامركزي'},
    definition: {en: 'A contraction where the muscle lengthens while it produces force, such as lowering a weight slowly.', ar: 'انقباض تطول فيه العضلة أثناء إنتاج القوة، مثل إنزال ثقل ببطء.'}},
  {id: 'proprioception', term: {en: 'Proprioception', ar: 'الحس العميق'},
    definition: {en: 'The body\u2019s sense of where its joints and limbs are without looking.', ar: 'إحساس الجسم بمكان مفاصله وأطرافه دون النظر إليها.'}},
  {id: 'wb', term: {en: 'Weight bearing', ar: 'تحميل الوزن'}, abbr: 'WB',
    definition: {en: 'Putting body weight through a limb. Non-weight bearing (NWB) means no weight through it; the amount allowed is set by the treating clinician.', ar: 'نقل وزن الجسم عبر الطرف. عدم التحميل (NWB) يعني ألا يمر وزن عبره، ويحدد الطبيب المعالج المقدار المسموح.'}},
  {id: 'adl', term: {en: 'Activities of daily living', ar: 'أنشطة الحياة اليومية'}, abbr: 'ADL',
    definition: {en: 'Everyday tasks such as walking, dressing, washing and climbing stairs.', ar: 'المهام اليومية مثل المشي وارتداء الملابس والاستحمام وصعود السلم.'}},
  {id: 'lsi', term: {en: 'Limb symmetry index', ar: 'مؤشر تماثل الطرفين'}, abbr: 'LSI',
    definition: {en: 'The result of the injured limb in a test, written as a percentage of the uninjured limb.', ar: 'نتيجة الطرف المصاب في اختبار ما، مكتوبة كنسبة مئوية من الطرف السليم.'}},
  {id: 'vas', term: {en: 'Visual analogue scale', ar: 'مقياس التناظر البصري للألم'}, abbr: 'VAS',
    definition: {en: 'A line on which a person marks their pain from none to the worst imaginable, giving a score out of 10.', ar: 'خط يضع عليه الشخص علامة لألمه من لا ألم إلى أشد ألم يمكن تخيله، فتخرج درجة من 10.'}},
  {id: 'hsr', term: {en: 'Heavy slow resistance', ar: 'تمرين مقاومة ثقيلة وبطيئة'}, abbr: 'HSR',
    definition: {en: 'A way of strength training in which loads are heavy and each repetition is slow, often used for tendons.', ar: 'أسلوب تمرين للقوة تكون فيه الأحمال ثقيلة وكل تكرار بطيء، ويُستخدم كثيرًا للأوتار.'}},
  {id: 'closed-chain', term: {en: 'Closed chain exercise', ar: 'تمرين السلسلة المغلقة'},
    definition: {en: 'An exercise where the end of the limb is fixed, for example on the floor or a platform, such as a squat.', ar: 'تمرين يكون فيه طرف العضو ثابتًا، مثلًا على الأرض أو منصة، مثل القرفصاء.'}},
  {id: 'open-chain', term: {en: 'Open chain exercise', ar: 'تمرين السلسلة المفتوحة'},
    definition: {en: 'An exercise where the end of the limb moves freely in space, such as a seated knee extension.', ar: 'تمرين يتحرك فيه طرف العضو بحرية في الفراغ، مثل بسط الركبة من الجلوس.'}},
  {id: 'gait', term: {en: 'Gait', ar: 'المشية'},
    definition: {en: 'The way a person walks. A gait cycle runs from one heel strike to the next heel strike of the same foot.', ar: 'طريقة مشي الشخص. تمتد دورة المشي من ملامسة الكعب للأرض حتى ملامسته التالية للقدم نفسها.'}},
  {id: 'red-flag', term: {en: 'Red flag', ar: 'علامة تحذير'},
    definition: {en: 'A sign or symptom that may point to a serious condition and needs prompt medical assessment rather than home exercise.', ar: 'عَرَض أو علامة قد تدل على حالة خطيرة وتحتاج إلى تقييم طبي سريع بدلًا من التمرين في البيت.'}},
];
