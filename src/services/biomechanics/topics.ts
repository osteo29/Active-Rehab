export type BiomechanicsSection = {
  heading: {en: string; ar: string};
  body: {en: string; ar: string}[];
  diagram?: 'planes' | 'lever' | 'rollGlide' | 'shoulderAbduction' | 'kneeExtensor' | 'elbowCarry';
  interactive?: 'joint' | 'leverLab';
};

export type BiomechanicsTopic = {
  slug: string;
  title: {en: string; ar: string};
  summary: {en: string; ar: string};
  track: 'foundations' | 'regional';
  sections: BiomechanicsSection[];
  relatedRegions?: string[];
  /** Verified sources this lesson cites, by id from ./references */
  referenceIds?: string[];
};

export const biomechanicsTopics: BiomechanicsTopic[] = [
  {
    slug: 'joint-structure-and-arthrokinematics',
    track: 'foundations',
    title: {en: 'Joint structure and arthrokinematics', ar: 'تركيب المفصل والحركة داخل المفصل'},
    summary: {
      en: 'What actually moves inside a joint when a limb moves, and why the shape of the joint surfaces decides the direction of that movement.',
      ar: 'ما الذي يتحرك داخل المفصل فعليًا عند حركة الطرف، ولماذا يحدد شكل أسطح المفصل اتجاه هذه الحركة.',
    },
    sections: [
      {
        heading: {en: 'Two kinds of motion', ar: 'نوعان من الحركة'},
        body: [
          {
            en: 'Osteokinematics describes the movement you can see: the bone swinging through space, measured in degrees. Arthrokinematics describes what happens on the joint surfaces themselves: one surface rolling, gliding and spinning on the other.',
            ar: 'الحركة العظمية تصف ما تراه بالعين: العظم يتحرك في الفراغ وتُقاس حركته بالدرجات. أما الحركة داخل المفصل فتصف ما يحدث على أسطح المفصل نفسها: سطح يتدحرج وينزلق ويدور على السطح المقابل.',
          },
        ],
      },
      {
        heading: {en: 'Roll, glide and spin', ar: 'التدحرج والانزلاق والدوران'},
        body: [
          {
            en: 'Rolling means new points on one surface keep meeting new points on the other, like a tyre on a road. Gliding means the same point slides across the opposite surface. Spin means rotation around a fixed axis, like a coin turning on a table.',
            ar: 'التدحرج يعني أن نقاطًا جديدة على سطح ما تلتقي بنقاط جديدة على السطح المقابل، مثل إطار على الطريق. والانزلاق يعني أن النقطة نفسها تنزلق على السطح المقابل. والدوران يعني حركة حول محور ثابت، مثل عملة تدور على طاولة.',
          },
        ],
      },
      {
        heading: {en: 'The concave-convex rule', ar: 'قاعدة التقعر والتحدب'},
        body: [
          {
            en: 'When a convex surface moves on a fixed concave one, the roll and the glide go in opposite directions. When a concave surface moves on a fixed convex one, they go in the same direction. That is why a shoulder and a knee feel different to mobilise even at the same number of degrees.',
            ar: 'عندما يتحرك سطح محدب على سطح مقعر ثابت، يكون التدحرج والانزلاق في اتجاهين متعاكسين. وعندما يتحرك سطح مقعر على سطح محدب ثابت، يكونان في الاتجاه نفسه. ولهذا يختلف إحساس تحريك الكتف عن الركبة حتى لو تحركا بالعدد نفسه من الدرجات.',
          },
        ],
        diagram: 'rollGlide',
      },
      {
        heading: {en: 'Why it matters in rehab', ar: 'لماذا يهم ذلك في التأهيل'},
        body: [
          {
            en: 'A joint that has lost its normal glide loses range even when the muscles are strong. That is why mobilisation and controlled range work sit next to strengthening in a protocol rather than replacing it.',
            ar: 'المفصل الذي فقد انزلاقه الطبيعي يفقد مداه حتى لو كانت العضلات قوية. ولهذا تأتي تمارين التحريك والعمل في مدى محكوم بجانب التقوية في البروتوكول، لا بديلًا عنها.',
          },
        ],
      },
    ],
    relatedRegions: ['shoulder', 'knee'],
  },
  {
    slug: 'osteokinematics-and-planes',
    track: 'foundations',
    title: {en: 'Osteokinematics, planes and axes', ar: 'الحركة العظمية والمستويات والمحاور'},
    summary: {
      en: 'The vocabulary that makes a movement describable: which plane it happens in, which axis it turns around, and what counts as a normal range.',
      ar: 'المصطلحات التي تجعل الحركة قابلة للوصف: في أي مستوى تحدث، وحول أي محور تدور، وما يُعد مدى طبيعيًا.',
    },
    sections: [
      {
        heading: {en: 'Three planes', ar: 'ثلاثة مستويات'},
        body: [
          {
            en: 'The sagittal plane divides the body into left and right and carries flexion and extension. The frontal plane divides it into front and back and carries abduction and adduction. The transverse plane divides it into top and bottom and carries rotation.',
            ar: 'المستوى السهمي يقسم الجسم إلى يمين ويسار وفيه تحدث الثني والتمديد. والمستوى الأمامي يقسمه إلى أمام وخلف وفيه تحدث الإبعاد والتقريب. والمستوى المستعرض يقسمه إلى أعلى وأسفل وفيه يحدث الدوران.',
          },
        ],
        diagram: 'planes',
      },
      {
        heading: {en: 'The axis follows the plane', ar: 'المحور يتبع المستوى'},
        body: [
          {
            en: 'Movement in a plane turns around an axis perpendicular to that plane. Knee flexion happens in the sagittal plane, so it turns around a frontal axis running side to side through the knee.',
            ar: 'الحركة في أي مستوى تدور حول محور عمودي على ذلك المستوى. فثني الركبة يحدث في المستوى السهمي، ولذلك يدور حول محور أمامي يمر جانبًا إلى جانب عبر الركبة.',
          },
        ],
      },
      {
        heading: {en: 'Range is a measurement, not a feeling', ar: 'المدى قياس وليس إحساسًا'},
        body: [
          {
            en: 'A range of motion number means something only when the starting position, the joint and the method are stated. Two clinicians can disagree about a knee and both be right if one measured supine and the other sitting.',
            ar: 'رقم مدى الحركة لا يعني شيئًا إلا إذا ذُكر وضع البداية والمفصل وطريقة القياس. وقد يختلف أخصائيان في قياس الركبة وكلاهما صحيح، إذا قاس أحدهما والمريض مستلقٍ والآخر وهو جالس.',
          },
        ],
      },
    ],
    relatedRegions: ['shoulder', 'hip', 'knee'],
  },
  {
    slug: 'levers-torque-and-moment-arms',
    track: 'foundations',
    title: {en: 'Levers, torque and moment arms', ar: 'الروافع والعزم وأذرع القوة'},
    summary: {
      en: 'Why the same muscle is strong in one position and weak in another, and why a small change in joint angle changes the load on a tendon.',
      ar: 'لماذا تكون العضلة نفسها قوية في وضع وضعيفة في وضع آخر، ولماذا يغير تغير بسيط في زاوية المفصل الحمل على الوتر.',
    },
    sections: [
      {
        heading: {en: 'Torque is force times moment arm', ar: 'العزم هو القوة مضروبة في ذراع القوة'},
        body: [
          {
            en: 'A muscle does not produce movement directly. It produces torque around a joint: the force it pulls with multiplied by the perpendicular distance from the joint centre to the line of pull. That distance is the moment arm.',
            ar: 'العضلة لا تنتج حركة مباشرة، بل تنتج عزمًا حول المفصل: قوة شدها مضروبة في المسافة العمودية من مركز المفصل إلى خط الشد. هذه المسافة هي ذراع القوة.',
          },
        ],
        diagram: 'lever',
      },
      {
        heading: {en: 'Three classes of lever', ar: 'ثلاث فئات من الروافع'},
        body: [
          {
            en: 'In a first-class lever the axis sits between the load and the effort, as when the head nods. In a second-class lever the load sits between the axis and the effort, as in a calf raise. In a third-class lever the effort sits between the axis and the load, and that is most of the body: it trades force for speed and range.',
            ar: 'في الرافعة من الفئة الأولى يقع المحور بين الحمل والجهد، كما في تحريك الرأس. وفي الفئة الثانية يقع الحمل بين المحور والجهد، كما في رفع السمانة. وفي الفئة الثالثة يقع الجهد بين المحور والحمل، وهذا حال معظم الجسم: يقايض القوة بالسرعة والمدى.',
          },
        ],
      },
      {
        heading: {en: 'The moment arm changes with angle', ar: 'ذراع القوة يتغير بتغير الزاوية'},
        body: [
          {
            en: 'The moment arm is largest when the line of pull is perpendicular to the bone and smallest when the pull runs along it. That is why a quadriceps set at full extension is easy to hold but produces little torque, while the same muscle near 60 degrees of flexion produces much more.',
            ar: 'يكون ذراع القوة أكبر ما يمكن عندما يكون خط الشد عموديًا على العظم، وأصغر ما يمكن عندما يجري الشد بمحاذاة العظم. ولهذا يكون شد عضلة الفخذ الأمامية في التمديد الكامل سهلًا لكنه ينتج عزمًا قليلًا، بينما تنتج العضلة نفسها عزمًا أكبر بكثير قرب ٦٠ درجة من الثني.',
          },
        ],
      },
    ],
    relatedRegions: ['knee', 'ankle-foot'],
  },
  {
    slug: 'kinematics-and-kinetics',
    track: 'foundations',
    title: {en: 'Kinematics and kinetics', ar: 'الحركة والقوى'},
    summary: {
      en: 'One side describes movement, the other explains it. Position, velocity and acceleration are measurements. Force and moment are the causes. A worked torque example shows how the two connect.',
      ar: 'جانب يصف الحركة، وجانب يفسرها. الموقع والسرعة والتسارع قياسات، أما القوة والعزم فهما السبب. ومثال محسوب للعزم يوضح كيف يرتبط الاثنان.',
    },
    sections: [
      {
        heading: {en: 'Describing movement', ar: 'وصف الحركة'},
        body: [
          {
            en: 'Kinematics answers what moved, how far, how fast and how quickly the speed changed. Displacement is measured in metres for a body moving through space and in degrees for a joint. Velocity is displacement divided by time, and acceleration is the change in velocity divided by time.',
            ar: 'الحركة تصف ما الذي تحرك، وإلى أي مدى، وبأي سرعة، وبأي معدل تغيرت السرعة. تُقاس الإزاحة بالأمتار للجسم المتحرك في الفراغ وبالدرجات للمفصل. والسرعة هي الإزاحة مقسومة على الزمن، والتسارع هو تغير السرعة مقسومًا على الزمن.',
          },
          {
            en: 'Worked example. The knee flexes from 0 to 90 degrees in 1.5 seconds. Average angular velocity is 90 divided by 1.5, which is 60 degrees per second. If the same 90 degrees took 3 seconds, the average would be 30 degrees per second. The angle is the same in both; only the time changed.',
            ar: 'مثال محسوب. تثني الركبة من 0 إلى 90 درجة في 1.5 ثانية. متوسط السرعة الزاوية = ⁦90 ÷ 1.5 = 60⁩ درجة في الثانية. وإذا استغرق نفس المدى 3 ثوانٍ لكان المتوسط 30 درجة في الثانية. الزاوية نفسها في الحالتين، والذي تغيّر هو الزمن.',
          },
        ],
      },
      {
        heading: {en: 'What causes movement', ar: 'ما الذي يسبب الحركة'},
        body: [
          {
            en: 'Kinetics deals with forces and the moments they create. A force is a push or a pull in newtons. A moment, also called torque, is the turning effect of a force about an axis: force multiplied by the perpendicular distance from the axis to the line of the force. Its unit is the newton metre.',
            ar: 'القوى تتعامل مع القوى والعزوم التي تنتج عنها. القوة دفع أو سحب وتُقاس بالنيوتن. والعزم هو أثر الدوران الذي تحدثه القوة حول محور: القوة مضروبة في المسافة العمودية من المحور إلى خط عمل القوة، ووحدته نيوتن·متر.',
          },
          {
            en: 'Worked example. The quadriceps pulls with 500 N, and the perpendicular distance from the knee axis to the patellar tendon is 0.045 m. The internal moment is 500 times 0.045, which is 22.5 N·m. A shank weight creating 40 N at 0.15 m produces 6 N·m in the opposite direction. The internal moment is larger, so the knee extends. Change either distance and the balance changes with it.',
            ar: 'مثال محسوب. تشد العضلة الرباعية بقوة 500 نيوتن، والمسافة العمودية من محور الركبة إلى وتر الرضفة 0.045 متر. إذن العزم الداخلي = ⁦500 × 0.045 = 22.5⁩ نيوتن·متر. ووزن الساق ينتج قوة 40 نيوتن على مسافة 0.15 متر، أي عزم خارجي 6 نيوتن·متر في الاتجاه المضاد. العزم الداخلي أكبر، لذلك تبسط الركبة. ولو تغيّرت أي من المسافتين تغيّر التوازن معها.',
          },
        ],
      },
      {
        heading: {en: 'Reading a number in a paper', ar: 'كيف تقرأ رقمًا في دراسة'},
        body: [
          {
            en: 'Check the unit first, then what was divided by what. Torque appears in N·m, sometimes normalised to body mass as N·m per kg so that people of different sizes can be compared. Moment arms appear in millimetres or centimetres. A larger moment arm means more torque from the same force, and nothing more: it says nothing about muscle length, tendon stress or how much load the joint surface carries.',
            ar: 'تحقق من الوحدة أولًا، ثم من القيمة المقيسة نفسها. يظهر العزم بوحدة نيوتن·متر، وأحيانًا يُقسَّم على كتلة الجسم (نيوتن·متر لكل كجم) لمقارنة أشخاص مختلفي الحجم. وتظهر أذرع القوة بالمليمتر أو السنتيمتر. وذراع القوة الأكبر يعني عزمًا أكبر من القوة نفسها ولا شيء أكثر: لا يقول شيئًا عن طول العضلة ولا إجهاد الوتر ولا مقدار الحمل على سطح المفصل.',
          },
        ],
      },
    ],
    relatedRegions: ['knee', 'shoulder'],
  },
  {
    slug: 'gait-cycle',
    track: 'foundations',
    title: {en: 'The gait cycle', ar: 'دورة المشي'},
    summary: {
      en: 'Walking is two phases repeating: one foot on the ground, then the other. The joints, the ground reaction force and the speed all follow from that rhythm.',
      ar: 'المشي مرحلتان تتكرران: قدم على الأرض ثم الأخرى. حركة المفاصل وقوة رد فعل الأرض والسرعة كلها تتبع هذا الإيقاع.',
    },
    sections: [
      {
        heading: {en: 'Stance and swing', ar: 'الارتكاز والتأرجح'},
        body: [
          {
            en: 'One gait cycle is from the heel strike of one foot to the next heel strike of the same foot. In normal walking, stance takes about 60 percent of the cycle and swing about 40 percent, so both feet are on the ground twice per cycle for a short time. That overlap is called double support, and it disappears when walking turns into running.',
            ar: 'الدورة الكاملة للمشي تبدأ من ملامسة كعب قدم للأرض حتى ملامسة الكعب نفسه مرة أخرى. في المشي الطبيعي يستغرق الارتكاز نحو 60% من الدورة والتأرجح نحو 40%، لذا تكون القدمان على الأرض معًا مرتين في كل دورة لوقت قصير. هذا التداخل يسمى الارتكاز المزدوج، ويختفي عندما يتحول المشي إلى جري.',
          },
        ],
      },
      {
        heading: {en: 'What the joints do', ar: 'ماذا تفعل المفاصل'},
        body: [
          {
            en: 'The knee flexes a little after heel strike to absorb load, extends through mid-stance, and flexes again to about 60 degrees in swing so the foot clears the ground. The ankle dorsiflexes as the body moves over the foot, then plantarflexes to push off. The hip extends through stance and flexes to bring the limb forward. None of these patterns is fixed: speed, pain, footwear and strength all change them.',
            ar: 'تثني الركبة قليلًا بعد ملامسة الكعب لامتصاص الحمل، ثم تبسط في منتصف الارتكاز، ثم تثني مرة أخرى إلى نحو 60 درجة في التأرجح حتى ترتفع القدم عن الأرض. ويثني الكاحل ثنيًا ظهريًا أثناء مرور الجسم فوق القدم، ثم ثنيًا أخمصيًا للدفع. ويمتد الورك خلال الارتكاز ويثني لإعادة الطرف للأمام. ولا شيء من هذه الأنماط ثابت: السرعة والألم والحذاء والقوة كلها تغيّرها.',
          },
        ],
      },
      {
        heading: {en: 'Worked example: speed from two numbers', ar: 'مثال محسوب: السرعة من رقمين'},
        body: [
          {
            en: 'Walking speed is step length multiplied by cadence. With a step length of 0.7 m and a cadence of 110 steps per minute, the speed is 0.7 times 110, which is 77 m per minute, or about 1.28 m per second. To walk faster you lengthen the step, raise the cadence, or both, and each choice loads the joints differently. That is why a person can walk at the same speed with a short quick gait or a long slow one and feel very different doing it.',
            ar: 'سرعة المشي = طول الخطوة × عدد الخطوات في الدقيقة. بطول خطوة 0.7 متر وعدد خطوات 110 في الدقيقة، تكون السرعة ⁦0.7 × 110 = 77⁩ مترًا في الدقيقة، أي نحو ⁦1.28⁩ متر في الثانية. ولكي تمشي أسرع تُطيل الخطوة أو تزيد الإيقاع أو كليهما، وكل اختيار يحمّل المفاصل بشكل مختلف. لهذا قد يمشي شخصان بالسرعة نفسها، أحدهما بخطوات قصيرة سريعة والآخر بخطوات طويلة بطيئة، ويشعر كل منهما بشيء مختلف.',
          },
        ],
      },
    ],
    relatedRegions: ['knee', 'ankle-foot'],
  },
  {
    slug: 'shoulder-glenohumeral-biomechanics',
    track: 'regional',
    title: {en: 'Shoulder: the glenohumeral joint', ar: 'الكتف: المفصل الحقاني العضدي'},
    summary: {
      en: 'A shallow socket that buys range with stability, and the deltoid and cuff muscles that make the trade work. Where the leverage sits, and what a moment arm does and does not tell you about shoulder load.',
      ar: 'تجويف ضحل يشتري المدى على حساب الثبات، والعضلة الدالية والكفة المدورة تديران هذه المقايضة. أين تقع الرافعة، وما الذي يخبرك به ذراع القوة وما لا يخبرك به عن حمل الكتف.',
    },
    sections: [
      {
        heading: {en: 'Range bought with stability', ar: 'مدى مشترى بالثبات'},
        body: [
          {
            en: 'The glenoid is much smaller than the humeral head, so only part of the head is in contact at any moment. That mismatch is why the shoulder moves through more range than any other joint in the body, and why it depends on soft tissue for the rest: the labrum deepens the rim a little, the capsule and ligaments set the end of range, and the rotator cuff pulls the head into the socket while the larger muscles move the arm.',
            ar: 'التجويف الحقاني أصغر بكثير من رأس العضد، لذا لا يكون إلا جزء من الرأس على تماس في أي لحظة. هذا التفاوت هو سبب مدى الكتف الأوسع من أي مفصل آخر، وسبب اعتماده على الأنسجة الرخوة في الباقي: الحلقة الليفية تعمّق الحافة قليلًا، والمحفظة والأربطة تحدد نهاية المدى، والكفة المدورة تسحب الرأس إلى التجويف بينما تحرك العضلات الكبيرة الذراع.',
          },
          {
            en: 'This is why a shoulder can look normal on a still image and still fail in motion: the alignment that matters is the one the cuff and scapula create while the arm is moving, not the one visible at rest.',
            ar: 'لهذا قد يبدو الكتف طبيعيًا في صورة ثابتة ومع ذلك يفشل أثناء الحركة: التراصف المهم هو ما تصنعه الكفة ولوح الكتف أثناء حركة الذراع، لا ما يظهر في الراحة.',
          },
        ],
      },
      {
        heading: {en: 'Where the leverage sits in abduction', ar: 'أين تقع الرافعة في البسط الجانبي'},
        body: [
          {
            en: 'Raising the arm sideways is the clearest example. The middle deltoid pulls almost along the bone near the start of the movement, so its perpendicular moment arm is short. As the arm rises, the angle between the muscle and the bone opens up, the moment arm grows, and the same muscle force produces more torque.',
            ar: 'رفع الذراع جانبيًا أوضح مثال. تسحب الدالية الوسطى بمحاذاة العظم تقريبًا في بداية الحركة، لذا يكون ذراع قوتها العمودي قصيرًا. ومع ارتفاع الذراع تتسع الزاوية بين العضلة والعظم فيطول ذراع القوة، وتنتج القوة نفسها عزمًا أكبر.',
          },
          {
            en: 'Measured data put the peak of that middle-deltoid abductor moment arm close to the middle of the range, with a mean of 26.8 ± 1.7 mm across three studies, and at least one study reporting a continuously increasing moment arm instead of a peak. Both are in the sources below, quoted as they were reported. The practical point is not the exact millimetres: it is that the shoulder does not produce torque evenly through range, and that the weakest point of the lever is near the start.',
            ar: 'تُظهر البيانات المقاسة أن ذروة ذراع عزم الدالية الوسطى كمُبعِد تقع قرب منتصف المدى، بمتوسط 26.8 ± 1.7 مم في ثلاث دراسات، مع دراسة واحدة على الأقل أبلغت عن زيادة مستمرة بدلًا من ذروة. الاثنان مذكوران في المصادر أدناه كما وردا. والفكرة العملية ليست المليمترات الدقيقة: بل أن الكتف لا ينتج العزم بالتساوي خلال المدى، وأن أضعف نقطة في الرافعة قريبة من البداية.',
          },
        ],
        diagram: 'shoulderAbduction',
      },
      {
        heading: {en: 'The plane changes the answer', ar: 'المستوى يغيّر الإجابة'},
        body: [
          {
            en: 'The same muscle can be an abductor in one plane and an adductor in another. Scaption is defined parallel to the scapular plane, roughly 30 degrees anterior to the coronal plane, and moment arms measured in scaption are not interchangeable with those measured in coronal abduction. Reading a shoulder study means checking which plane was tested before comparing its numbers with anything else.',
            ar: 'قد تكون العضلة نفسها مُبعِدة في مستوى ومُقرِّبة في مستوى آخر. ويُعرَّف مستوى لوح الكتف بأنه موازٍ لمستوى اللوح، أي أمام المستوى الإكليلي بنحو 30 درجة، وأذرع القوة المقاسة في هذا المستوى لا تُبدَّل بأذرع القوة المقاسة في البسط الإكليلي. وقراءة دراسة عن الكتف تعني التحقق من المستوى الذي اختُبر قبل مقارنة أرقامه بأي شيء آخر.',
          },
        ],
      },
      {
        heading: {en: 'What this does not tell you', ar: 'ما لا تخبرك به هذه الأرقام'},
        body: [
          {
            en: 'A moment arm is leverage. It does not measure tendon load, muscle length, or how much force crosses the joint surface, and it does not transfer from one person to another or from one task to another. The interactive model in the foundations track is an illustrative geometry with a force you set yourself; the measured values are shown separately for exactly that reason.',
            ar: 'ذراع القوة رافعة. لا يقيس حمل الوتر ولا طول العضلة ولا مقدار القوة العابرة لسطح المفصل، ولا ينتقل من شخص لآخر ولا من مهمة لأخرى. والنموذج التفاعلي في المسار التأسيسي هندسة توضيحية بقوة تختارها أنت، والأرقام المقاسة تُعرض منفصلة لهذا السبب تحديدًا.',
          },
        ],
      },
    ],
    relatedRegions: ['shoulder'],
    referenceIds: ['hik-ackland-2018-shoulder-moment-arms', 'ackland-2008-shoulder-moment-arms'],
  },
  {
    slug: 'knee-patellofemoral-biomechanics',
    track: 'regional',
    title: {en: 'Knee: the extensor mechanism', ar: 'الركبة: جهاز البسط'},
    summary: {
      en: 'The quadriceps pulls through the patella, and the patella decides how much leverage that pull gets. Why the tendon moment arm changes with angle, and why a bigger number is not automatically a bigger joint load.',
      ar: 'تشد العضلة الرباعية عبر الرضفة، والرضفة تحدد مقدار الرافعة التي تحصل عليها هذه الشدة. لماذا يتغير ذراع عزم الوتر مع الزاوية، ولماذا لا يعني الرقم الأكبر تلقائيًا حملًا أكبر على المفصل.',
    },
    sections: [
      {
        heading: {en: 'A pulley that moves', ar: 'بكرة تتحرك'},
        body: [
          {
            en: 'The patella is a sesamoid bone inside the quadriceps tendon. It holds the tendon away from the axis of the knee, which turns a pull that would otherwise pass close to the centre into one with a usable lever. Remove the patella, or change how it tracks, and the lever changes with it.',
            ar: 'الرضفة عظم سمسماني داخل وتر العضلة الرباعية. تُبعد الوتر عن محور الركبة، فتحوّل شدة كانت ستمر قريبة من المركز إلى شدة لها رافعة صالحة للعمل. وإذا غابت الرضفة أو تغيّر مسارها تغيّرت الرافعة معها.',
          },
        ],
      },
      {
        heading: {en: 'The moment arm through range', ar: 'ذراع العزم خلال المدى'},
        body: [
          {
            en: 'In vivo measurement during volitional knee extension in 34 participants found the patellar tendon moment arm generally increasing from 20 to 50 mm through the movement. That is a group average in one task measured with fast phase-contrast MRI, not a point-by-point curve you can apply to one knee. It does establish the direction: the extensor mechanism has less leverage near full extension than it does further into flexion.',
            ar: 'أظهر قياس داخل الجسم أثناء بسط الركبة الطوعي في 34 مشاركًا أن ذراع عزم وتر الرضفة يزيد بوجه عام من 20 إلى 50 مم خلال الحركة. هذا متوسط مجموعة في مهمة واحدة بقياس التصوير سريع التباين الطوري، وليس منحنى نقطة بنقطة يمكن تطبيقه على ركبة واحدة. لكنه يثبت الاتجاه: رافعة جهاز البسط أقل قرب البسط الكامل منها في الثني الأعمق.',
          },
        ],
        diagram: 'kneeExtensor',
      },
      {
        heading: {en: 'What changes the number', ar: 'ما الذي يغيّر الرقم'},
        body: [
          {
            en: 'The angle between the tendon and the tibia, the height of the patella, how the patella sits in the trochlea and the axis you choose all move the moment arm. That is why two studies can report different values for the same knee angle without either being wrong, and why a moment arm from a paper is a starting point for reasoning, not a personal measurement.',
            ar: 'الزاوية بين الوتر والظنبوب، وارتفاع الرضفة، وموضع الرضفة داخل البكرة، والمحور الذي تختاره، كلها تغيّر ذراع العزم. لهذا قد تبلغ دراستان بقيمتين مختلفتين لزاوية الركبة نفسها دون أن تكون أي منهما خاطئة، ولهذا فذراع العزم من دراسة نقطة بداية للتفكير وليس قياسًا لشخص بعينه.',
          },
        ],
      },
      {
        heading: {en: 'Leverage is not load', ar: 'الرافعة ليست الحمل'},
        body: [
          {
            en: 'A longer moment arm means more torque for the same muscle force. It does not mean more force on the joint surface, more tendon stress, or more stretch on the quadriceps. Those depend on the force, the contact area and the geometry of the moment, and a moment arm alone cannot answer them. Any statement that a moment arm curve shows where the knee is most loaded has added something the measurement did not contain.',
            ar: 'ذراع العزم الأطول يعني عزمًا أكبر من قوة العضلة نفسها. ولا يعني قوة أكبر على سطح المفصل، ولا إجهادًا أكبر في الوتر، ولا شدًا أكبر للعضلة الرباعية. فهذه تعتمد على القوة ومساحة التلامس وهندسة العزم، ولا يستطيع ذراع العزم وحده الإجابة عنها. وأي عبارة تقول إن منحنى ذراع العزم يوضح أين يكون الحمل على الركبة أكبر فقد أضافت ما لم يحتوِه القياس.',
          },
        ],
      },
    ],
    relatedRegions: ['knee'],
    referenceIds: ['sheehan-2007-patellar-tendon-moment-arm'],
  },
  {
    slug: 'muscle-action-and-force',
    track: 'foundations',
    title: {en: 'Muscle action: length, velocity and force', ar: 'عمل العضلة: الطول والسرعة والقوة'},
    summary: {
      en: 'The same muscle produces different force depending on how long it is and how fast it is changing length. That single fact explains most of what makes a strength program progress.',
      ar: 'تنتج العضلة نفسها قوة مختلفة حسب طولها وحسب سرعة تغيّر طولها. وهذه الحقيقة وحدها تفسر معظم ما يجعل برنامج القوة يتقدم.',
    },
    sections: [
      {
        heading: {en: 'Three kinds of action', ar: 'ثلاثة أنواع من العمل'},
        body: [
          {
            en: 'An isometric action produces force without changing length: pushing a wall that does not move. A concentric action produces force while shortening: standing up out of a chair. An eccentric action produces force while lengthening: sitting down under control. The joint movement is the same in the last two; what differs is which way the muscle length is changing while it pulls.',
            ar: 'العمل الثابت ينتج قوة دون تغيّر في الطول: كالدفع في حائط لا يتحرك. والعمل التقريبي ينتج قوة مع تقصّر العضلة: كالنهوض من الكرسي. والعمل الإطالي ينتج قوة مع استطالة العضلة: كالجلوس بتحكم. حركة المفصل واحدة في الأخيرين، والفرق في اتجاه تغيّر طول العضلة وهي تشد.',
          },
        ],
      },
      {
        heading: {en: 'Length changes the force', ar: 'الطول يغيّر القوة'},
        body: [
          {
            en: 'Force depends on overlap between the filaments inside the muscle. At a very short or a very long length, fewer cross-bridges can form and the force the muscle can produce drops. In the middle of the range it can produce the most. This is one reason a joint is hardest to control at its end ranges, and why exercises are often chosen to work in the middle of the range before the ends.',
            ar: 'تعتمد القوة على مقدار التداخل بين الخيوط داخل العضلة. في الطول القصير جدًا أو الطويل جدًا يتكوّن عدد أقل من الجسور العرضية فتنخفض القوة الممكنة. وفي منتصف المدى تنتج العضلة أقصى قوة. ولهذا يكون التحكم في المفصل أصعب عند نهايات المدى، ولهذا تُختار التمارين غالبًا للعمل في منتصف المدى قبل الطرفين.',
          },
        ],
      },
      {
        heading: {en: 'Velocity changes the force too', ar: 'السرعة تغيّر القوة أيضًا'},
        body: [
          {
            en: 'A muscle shortens slower as the load gets heavier, and the faster it shortens the less force it can produce. Eccentric actions reverse the picture: a lengthening muscle can hold more than it can lift at the same speed. That is why a person can lower a weight they cannot lift, and why lowering slowly is a way to load tissue without needing to lift the same load.',
            ar: 'تقصّر العضلة أبطأ كلما زاد الحمل، وكلما زادت سرعة تقصّرها قلّت القوة التي تنتجها. أما العمل الإطالي فيعكس الصورة: العضلة المستطيلة تتحمل أكثر مما تستطيع رفعه بالسرعة نفسها. لهذا يستطيع الشخص إنزال وزن لا يستطيع رفعه، ولهذا يكون الإنزال البطيء طريقة لتحميل الأنسجة دون الحاجة لرفع الحمل نفسه.',
          },
          {
            en: 'Worked example. A 10 kg load needs about 98 N to hold still, since force equals mass times gravitational acceleration, 10 times 9.8. Lift it quickly and the muscle must produce more than 98 N to accelerate it; lower it slowly and the muscle produces slightly less than 98 N while lengthening. The load never changed. The demand did.',
            ar: 'مثال محسوب. حمل 10 كجم يحتاج نحو 98 نيوتن ليبقى ساكنًا، لأن القوة = الكتلة × تسارع الجاذبية، أي 10 × 9.8. ورفعه بسرعة يتطلب من العضلة أكثر من 98 نيوتن لتعطيه تسارعًا، وإنزاله ببطء يجعل العضلة تنتج أقل قليلًا من 98 نيوتن وهي تستطيل. الحمل لم يتغيّر، والذي تغيّر هو المطلوب من العضلة.',
          },
        ],
      },
      {
        heading: {en: 'What this means for a program', ar: 'ماذا يعني هذا للبرنامج'},
        body: [
          {
            en: 'Because force depends on length and velocity, changing the range, the tempo or the load changes the stimulus even when the exercise name stays the same. A slow eccentric phase in the middle of the range is not the same exercise as a fast lift through the whole range, and progress can come from any of those changes rather than from adding weight alone.',
            ar: 'لأن القوة تعتمد على الطول والسرعة، فإن تغيير المدى أو الإيقاع أو الحمل يغيّر المثير حتى لو بقي اسم التمرين واحدًا. فالطور الإطالي البطيء في منتصف المدى ليس التمرين نفسه الذي يُرفع بسرعة عبر المدى كله، والتقدم قد يأتي من أي من هذه التغييرات لا من زيادة الوزن وحدها.',
          },
        ],
      },
    ],
    relatedRegions: ['knee', 'shoulder'],
  },
  {
    slug: 'interactive-joint-and-lever-model',
    track: 'foundations',
    title: {en: 'Try it: joint angle, moment arm and torque', ar: 'جرّبها: زاوية المفصل وذراع القوة والعزم'},
    summary: {
      en: 'Move a joint angle and a hypothetical force, and watch the perpendicular moment arm and the torque it produces. Then move a load along a beam and see what the muscle has to match.',
      ar: 'حرّك زاوية المفصل وقوة افتراضية، وشاهد ذراع القوة العمودي والعزم الناتج. ثم حرّك الحمل على عارضة لترى ما يجب أن تقابله العضلة.',
    },
    sections: [
      {
        heading: {en: 'Angle changes the lever', ar: 'الزاوية تغيّر الرافعة'},
        body: [
          {
            en: 'The muscle pulls with roughly the same force at every angle, but the distance from the joint centre to its line of pull changes as the joint moves. That distance is the perpendicular moment arm, and torque is force multiplied by it. Slide the angle and watch the torque fall away even though the force has not changed.',
            ar: 'تشد العضلة بقوة شبه ثابتة في كل زاوية، لكن المسافة من مركز المفصل إلى خط شدها تتغير مع حركة المفصل. هذه المسافة هي ذراع القوة العمودي، والعزم هو القوة مضروبة فيها. حرّك الزاوية وشاهد العزم يقل رغم أن القوة لم تتغير.',
          },
        ],
        interactive: 'joint',
      },
      {
        heading: {en: 'What the numbers here are, and what they are not', ar: 'ما الذي تمثله هذه الأرقام وما لا تمثله'},
        body: [
          {
            en: 'The curve in this demo comes from an assumed lever length and a force you set yourself: it is a teaching model, not a measurement of your joint. Measured moment arms are shown separately in the panel above, quoted as their studies report them. A moment arm tells you about leverage, not about muscle length, tendon load or joint contact force, and it does not transfer between people or between planes of motion.',
            ar: 'المنحنى في هذا العرض مبني على طول ذراع مفترض وقوة تختارها أنت: إنه نموذج تعليمي وليس قياسًا لمفصلك. أما أذرع القوة المقاسة فتُعرض منفصلة في اللوحة أعلاه كما وردت في دراساتها. وذراع القوة يخبرك عن الرافعة، لا عن طول العضلة ولا حمل الوتر ولا قوة التلامس في المفصل، ولا ينتقل بين الأشخاص ولا بين مستويات الحركة.',
          },
        ],
      },
      {
        heading: {en: 'The lever lab', ar: 'مختبر الروافع'},
        body: [
          {
            en: 'Move the load further from the axis and the torque it creates grows in proportion. Move the effort closer to the axis and the force needed to match it grows just as fast. Most muscles work on the short end of that trade, which is why they gain range and speed but pay for it in force.',
            ar: 'كلما أبعدت الحمل عن المحور زاد العزم الذي ينتجه بنسبة طردية. وكلما قرّبت الجهد من المحور زادت القوة المطلوبة لمقابلته بالقدر نفسه. ومعظم عضلات الجسم تعمل على الطرف الأقصر من هذه المقايضة، فتكسب مدى وسرعة وتدفع الثمن قوةً.',
          },
        ],
        interactive: 'leverLab',
      },
    ],
    relatedRegions: ['knee', 'shoulder'],
    referenceIds: [
      'sheehan-2007-patellar-tendon-moment-arm',
      'hik-ackland-2018-shoulder-moment-arms',
      'ackland-2008-shoulder-moment-arms',
    ],
  },
  {
    slug: 'elbow-carrying-angle-and-forearm-rotation',
    track: 'regional',
    title: {en: 'Elbow: carrying angle and forearm rotation', ar: 'الكوع: الزاوية الحاملة ودوران الساعد'},
    summary: {
      en: 'Why the arm is not a straight line from shoulder to hand, what the tilt does to the load, and why turning the palm over is not a simple spin.',
      ar: 'لماذا لا يكون الذراع خطًا مستقيمًا من الكتف إلى اليد، وما تفعله هذه الزاوية بالحمل، ولماذا ليس تدوير الكف دورانًا بسيطًا.',
    },
    sections: [
      {
        heading: {en: 'A hinge with a tilt', ar: 'مفصل مفصلي بميل'},
        body: [
          {
            en: 'The elbow is described as a hinge, and it does flex and extend like one, but the two bones it joins are not in line. The trochlea, the spool the ulna wraps around, has a medial ridge that stands out more than the lateral one, so the ulna sits a few degrees off the humeral axis. Add that to the shape of the distal humerus and you get the carrying angle: with the arm hanging and the palm forward, the forearm leaves the upper arm at an angle instead of continuing straight down.',
            ar: 'يوصف الكوع بأنه مفصل مفصلي، وهو فعلًا يثني ويتمدد كذلك، لكن العظمين اللذين يربطهما ليسا على استقامة واحدة. فبكرة العضد، وهي المجرى الذي يلتف حوله الزند، حافتها الإنسية أبرز من الوحشية، لذا يستقر الزند على بعد درجات من محور العضد. أضف إلى ذلك شكل الطرف السفلي للعضد فتحصل على الزاوية الحاملة: عندما تكون الذراع منسدلة والكف إلى الأمام، يخرج الساعد من العضد بزاوية بدلًا من أن يكمل نزولًا باستقامة.',
          },
          {
            en: 'The review cited below puts the carrying angle at roughly 10 to 15 degrees in men and 15 to 20 degrees in women, and explains part of it through the tilt of the trochlea: 6 to 8 degrees of valgus at the ulnohumeral joint. It also points out that the flexion-extension axis is internally rotated by about 14 degrees because the capitellum is flexed forward, which is why the angle you measure in extension is not quite the angle you measure in flexion.',
            ar: 'تذكر المراجعة المذكورة أدناه أن الزاوية الحاملة تتراوح نحو 10 إلى 15 درجة في الرجال و15 إلى 20 درجة في النساء، وتفسر جزءًا منها بميل البكرة: من 6 إلى 8 درجات أروحية عند المفصل الزندي العضدي. وتشير أيضًا إلى أن محور الثني والتمديد يدور داخليًا بنحو 14 درجة لأن الرؤيس مائل للأمام، ولهذا تختلف الزاوية التي تقيسها في التمديد عن الزاوية التي تقيسها في الثني.',
          },
        ],
        diagram: 'elbowCarry',
      },
      {
        heading: {en: 'What the tilt does to the load', ar: 'ما تفعله هذه الزاوية بالحمل'},
        body: [
          {
            en: 'The angle means the forearm is a lever set at an angle to the upper arm, and a load through the hand therefore produces a sideways moment at the elbow, not only a bending one. That is the mechanical reason a valgus load puts tension on the medial side of the joint and compression on the lateral side, and it is why the medial structures of a throwing elbow and the lateral structures of a working elbow fail for different reasons.',
            ar: 'تعني هذه الزاوية أن الساعد رافعة تقف بزاوية على العضد، ولذلك ينتج الحمل المار عبر اليد عزمًا جانبيًا عند الكوع، لا عزمًا للثني فقط. هذا هو السبب الميكانيكي لأن يضع الحمل الأروحي شدًا على الجانب الإنسي وضغطًا على الجانب الوحشي، ولهذا تفشل البنى الإنسية في كوع الرامي والبنى الوحشية في كوع العامل لأسباب مختلفة.',
          },
        ],
      },
      {
        heading: {en: 'Turning the palm over is two joints, not one', ar: 'تدوير الكف مفصلان لا مفصل واحد'},
        body: [
          {
            en: 'Pronation and supination look like the radius spinning in place. It is not. The radius rotates around the ulna at both ends at once: at the wrist through the distal radioulnar joint, and at the elbow through the proximal one, where the radial head turns inside the ring of the annular ligament.',
            ar: 'يبدو الكب والبسط كأن الكعبرة تدور في مكانها. الأمر ليس كذلك. تدور الكعبرة حول الزند عند الطرفين في الوقت نفسه: عند الرسغ عبر المفصل الكعبري الزندي البعيد، وعند الكوع عبر المفصل القريب، حيث يدور رأس الكعبرة داخل حلقة الرباط الحلقي.',
          },
          {
            en: 'The radial head is not a cylinder. The review describes it as elliptical, with the part that meets the capitellum offset from its centre, so the head shifts forward in pronation and backward in supination. Each shift tightens a different part of the annular ligament. Rotation is therefore a translation as well as a turn, which matters when the forearm is stiff after an injury: getting the turn back means getting the glide back too.',
            ar: 'رأس الكعبرة ليس أسطوانة. تصفه المراجعة بأنه بيضاوي، والجزء الذي يلاقي الرؤيس غير متمركز، لذا ينتقل الرأس للأمام في الكب وإلى الخلف في البسط. وكل انتقال يشد جزءًا مختلفًا من الرباط الحلقي. لذلك فالتدوير انتقال مكاني إلى جانب الدوران، وهذا مهم عندما يكون الساعد متيبسًا بعد إصابة: عودة الدوران تعني عودة الانزلاق أيضًا.',
          },
        ],
      },
      {
        heading: {en: 'What this does not tell you', ar: 'ما لا تخبرك به هذه الأرقام'},
        body: [
          {
            en: 'A carrying angle is an average, measured in a described position, and it differs with sex, build and how the measurement was taken. The ranges here are for understanding the shape of the joint, not a target to chase in a patient, and nothing on this page says how much range or strength a particular elbow should reach.',
            ar: 'الزاوية الحاملة قيمة متوسطة، تُقاس في وضع محدد، وتختلف بالجنس والبنية وطريقة القياس. والنطاقات المذكورة هنا لفهم شكل المفصل، وليست هدفًا يُطارَد في مريض، ولا تقول هذه الصفحة مقدار المدى أو القوة الذي يجب أن يصل إليه كوع بعينه.',
          },
        ],
      },
    ],
    relatedRegions: ['elbow'],
    referenceIds: ['chin-2021-elbow-anatomy-biomechanics'],
  },
];

export const getBiomechanicsTopic = (slug: string) => biomechanicsTopics.find((topic) => topic.slug === slug) ?? null;
export const getFoundationsTopics = () => biomechanicsTopics.filter((topic) => topic.track === 'foundations');
export const getRegionalTopics = () => biomechanicsTopics.filter((topic) => topic.track === 'regional');
