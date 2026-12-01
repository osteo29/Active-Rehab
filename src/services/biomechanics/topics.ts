export type BiomechanicsSection = {
  heading: {en: string; ar: string};
  body: {en: string; ar: string}[];
  diagram?: 'planes' | 'lever' | 'rollGlide';
};

export type BiomechanicsTopic = {
  slug: string;
  title: {en: string; ar: string};
  summary: {en: string; ar: string};
  track: 'foundations' | 'regional';
  sections: BiomechanicsSection[];
  relatedRegions?: string[];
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
];

export const getBiomechanicsTopic = (slug: string) => biomechanicsTopics.find((topic) => topic.slug === slug) ?? null;
export const getFoundationsTopics = () => biomechanicsTopics.filter((topic) => topic.track === 'foundations');
export const getRegionalTopics = () => biomechanicsTopics.filter((topic) => topic.track === 'regional');
