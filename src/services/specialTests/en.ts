/**
 * English renderings of the reference's Arabic entries.
 *
 * Rules these follow, and must keep following:
 * - A faithful rendering of the Arabic only: nothing added, nothing dropped,
 *   no extra clinical advice.
 * - Numbers, percentages, LR values and the "not reliably available" marker are
 *   carried over exactly as written in data.ts. Nothing is recomputed or rounded.
 * - Standard English test names and anatomical terms are kept as a physio would
 *   use them.
 * - Where the Arabic note names a study or a sample size, the English keeps it.
 *
 * A code with no entry here has not been rendered yet; the detail page says so
 * instead of showing anything invented.
 */

export type SpecialTestEnglishBody = {
  goal: string;
  method: string;
  pos: string;
  note: string;
};

export const SPECIAL_TEST_EN_BODY: Record<string, SpecialTestEnglishBody> = {
  'C-01': {
    goal: 'Suspicion of cervical radiculopathy (nerve root compression in the intervertebral foramen).',
    method:
      'The patient is seated. The neck moves into extension and lateral flexion towards the affected side (sometimes with rotation, depending on the version), then the examiner applies light axial pressure on the head.',
    pos: "Appearance or increase of pain or tingling that radiates into the arm, matching the patient's complaint (not neck pain alone).",
    note: 'The figures are a range across several studies (Wainner, Viikari-Juntura and Tong). The Shah study reported Sn 90%, but the reviewers recalculated it and it came out at about Sn 53% and Sp 94%. So: weak sensitivity, which means a negative does not rule it out, and a positive supports the diagnosis.',
  },
  'S-01': {
    goal: 'Subacromial impingement syndrome (and tendinopathy).',
    method:
      'The patient is seated or standing. The examiner flexes the shoulder to 90° and the elbow to 90°, then passively internally rotates the shoulder.',
    pos: 'Pain under the acromion.',
    note: 'These figures come from Gismervik 2017 (two high-quality studies). The older Hegedus 2008 review gave Sn 79/Sp 59, and the 2012 update gave a DOR of 5.18. So the figures disagree between sources, and everyone agrees the test cannot discriminate on its own.',
  },
  'S-02': {
    goal: 'Subacromial impingement syndrome.',
    method:
      'The examiner stabilises the scapula and passively raises the arm, held in internal rotation, in the scapular plane to end range.',
    pos: 'Pain at end range.',
    note: 'From Gismervik 2017. Hegedus 2008 gave Sn 79/Sp 53, which is different figures. Both agree: limited diagnostic value.',
  },
  'S-03': {
    goal: 'Subacromial impingement and rotator cuff tendinopathy.',
    method:
      'The patient actively raises the arm in the scapular plane or abduction slowly to overhead and then lowers it.',
    pos: 'Pain between roughly 60° and 120° of elevation.',
    note: 'The Hegedus 2012 review found that Hawkins-Kennedy, Neer and the painful arc do not discriminate strongly, none of them. Not reliably available.',
  },
  'S-04': {
    goal: 'Rotator cuff tear (especially supraspinatus).',
    method:
      'The arm is at 90° scaption (30° in front of the body) with internal rotation and the thumb pointing down. The examiner presses down and the patient resists.',
    pos: 'Weakness (some count pain as well). In the stronger studies, weakness is the criterion.',
    note: 'From Gismervik 2017 (two studies). It has the highest DOR in the review (9.24), but an LR+ of 3.22 means a relatively small change in probability. The review warns that the criterion for a positive (pain or weakness) changes the result.',
  },
  'S-05': {
    goal: 'Large tear of the supraspinatus/rotator cuff.',
    method:
      'The examiner raises the arm to 90° abduction. The patient tries to lower it slowly to the side.',
    pos: 'Inability to lower it smoothly (it drops), or severe pain.',
    note: 'Studied in more than one study, but the Hegedus 2008 review found that none of the 9 rotator cuff tests gave an LR that consistently changed the probability by a moderate or large amount. Not reliably available.',
  },
  'S-06': {
    goal: 'Subscapularis tear.',
    method:
      'The patient places the back of the hand on the lower back (internal rotation). They are asked to lift the hand away from the back, and the examiner resists or lets go.',
    pos: 'Inability to lift the hand away from the back, or clear weakness.',
    note: 'An earlier review cited in Gismervik 2017 suggested that a positive result may help confirm a subscapularis tear, but the figures were not presented in the source that was read. Not reliably available.',
  },
  'S-07': {
    goal: 'Subscapularis tear (an alternative to Lift-Off when internal rotation is limited).',
    method:
      'The patient places the palm on the abdomen with the elbow in front of the body. They press on the abdomen and the examiner watches the elbow and the wrist.',
    pos: 'The elbow moves back, or the wrist flexes, to compensate for subscapularis weakness.',
    note: 'Not reliably available. I found no reliable figures for it in the sources that were read.',
  },
  'S-08': {
    goal: 'Anterior shoulder instability.',
    method:
      'Supine. The shoulder at 90° abduction and the elbow at 90°, and the examiner applies gradual external rotation.',
    pos: "The patient's feeling of apprehension, or that the shoulder is about to dislocate. Pain alone is not enough.",
    note: 'Hegedus 2012 found that apprehension, relocation and surprise were all good with high specificity, and apprehension had the highest DOR and the highest LR+ (only two studies). The Surprise test Sn 81.8% (69.1 to 90.9). The exact Sn/Sp figures for the test itself are not reliably available.',
  },
  'S-09': {
    goal: 'Confirming anterior instability after apprehension.',
    method:
      'The same position as apprehension, and the examiner applies a posterior force to the front of the humeral head.',
    pos: 'Disappearance or reduction of the apprehension or pain with the posterior force.',
    note: 'Good for specificity according to Hegedus 2012 for diagnosing anterior instability (not reliably available as single Sn/Sp figures). If it is used as a test for SLAP: Sn 61% and Sp 47% only (LR+ 1.15), meaning it does not work for that.',
  },
  'S-10': {
    goal: 'Long head of biceps inflammation, and SLAP lesion (questionable).',
    method:
      'The elbow is extended and the forearm supinated, with the shoulder at 90° flexion. The examiner presses down and the patient resists.',
    pos: 'Pain in the bicipital groove.',
    note: 'Both agreed the test is very weak for SLAP (DOR below 1, and the confidence interval crosses 1 in Hegedus 2008, meaning no proven diagnostic usefulness).',
  },
  'S-11': {
    goal: 'Long head of biceps disorder or SLAP.',
    method:
      "The elbow at 90° and the forearm pronated. The patient supinates and externally rotates against the examiner's resistance.",
    pos: 'Pain in the bicipital groove or the tendon slipping.',
    note: 'From Gismervik 2017 (3 studies). A positive changes the probability by a small amount, and a negative is of no use.',
  },
  'S-12': {
    goal: 'SLAP lesion (and AC joint problems).',
    method:
      'The shoulder at 90° flexion and 10 to 15° adduction. Once with internal rotation (thumb down) and once with supination. The examiner presses down.',
    pos: 'Deep pain inside the shoulder in the internal rotation position that decreases or disappears in the supination position.',
    note: 'From Gismervik 2017 (3 studies after excluding the original study because it was an outlier). The LR is about 1, meaning the test does not change the probability. Very famous in exams, but the recent figures are weak.',
  },
  'S-13': {
    goal: 'SLAP lesion and labral tear.',
    method:
      'The shoulder at 160° elevation in the scapular plane. The examiner applies axial compression with internal and external rotation.',
    pos: 'Pain with a click or catching.',
    note: 'From Gismervik 2017. Hegedus 2012: DOR 5.81 but the confidence interval (0.47 to 71.5) is wide enough to make it unreliable.',
  },
  'S-14': {
    goal: 'SLAP lesion and labral tear.',
    method:
      'Supine. The shoulder at 90° abduction and the elbow at 90°. The examiner applies axial compression to the humeral head and rotates.',
    pos: 'Pain or a click or catching in the shoulder.',
    note: 'The highest DOR among the SLAP tests in Gismervik 2017 (6.36), but from only two studies. Even so, the LR+ is under 5.',
  },
  'S-15': {
    goal: 'Pain in the AC joint.',
    method:
      'The shoulder at 90° flexion and the examiner passively horizontally adducts the arm across the chest.',
    pos: 'Localised pain over the AC joint.',
    note: 'Not reliably available. The Hegedus 2008 review covered AC joint tests but I could not pull a figure from it that could be stated with confidence.',
  },
  'E-01': {
    goal: 'Lateral elbow tendinopathy (tennis elbow, extensor carpi radialis brevis).',
    method:
      "The elbow is extended or nearly extended and the forearm pronated. The patient extends the wrist against the examiner's resistance.",
    pos: 'Pain at the lateral epicondyle.',
    note: 'The J Hand Ther 2021 review found only two studies of the physical tests and all of them at high risk of bias. Sn 91% from the review, and 84% from Saroja 2014 as cited in another article. The figures come from small samples, so treat them as indicative.',
  },
  'E-02': {
    goal: 'Lateral epicondylitis with extensor digitorum communis involvement.',
    method: "The elbow extended. The patient extends the middle finger against the examiner's resistance.",
    pos: 'Pain at the lateral epicondyle.',
    note: 'From Saroja 2014 as cited by the article published in PMC8190485. One study, and specificity is not presented here. Not reliably available for specificity.',
  },
  'E-03': {
    goal: 'Lateral epicondylitis.',
    method:
      'The elbow and wrist extended. The examiner passively pronates with wrist flexion and stretches the extensors.',
    pos: 'Pain at the lateral epicondyle.',
    note: 'The same source as Maudsley (Saroja 2014, one study). Sensitivity is relatively weak, and specificity is not reliably available.',
  },
  'E-04': {
    goal: 'Medial epicondylalgia (flexor-pronator).',
    method:
      "The elbow extended and the forearm supinated. The patient performs wrist flexion against the examiner's resistance.",
    pos: 'Pain at the medial epicondyle.',
    note: 'Not reliably available. I found no source with figures.',
  },
  'E-05': {
    goal: 'Tear or laxity of the medial (ulnar) collateral ligament.',
    method:
      'The elbow at 20 to 30° flexion (to free the olecranon). The examiner stabilises the humerus and applies a valgus force to the forearm.',
    pos: 'Pain or excess laxity or absence of a clear end-point compared with the unaffected side.',
    note: 'Not reliably available. The only study that was read (moving valgus) is very small, see the next test.',
  },
  'E-06': {
    goal: 'Medial collateral ligament injury (especially in javelin and baseball throwers).',
    method:
      'The shoulder at 90° abduction. The examiner applies a constant valgus to the fully flexed elbow and then extends the elbow quickly while maintaining the pressure.',
    pos: 'Pain on the medial aspect of the elbow between roughly 120° and 70° flexion, with maximum pain at 90°.',
    note: 'A very small sample (21 patients, and specificity from 4 cases). These figures are illustrative only; do not treat them as real precision.',
  },
  'E-07': {
    goal: 'Laxity of the lateral collateral ligament complex.',
    method:
      'The elbow at 20 to 30° flexion. The examiner stabilises the humerus and applies a varus force to the forearm.',
    pos: 'Excess laxity or pain compared with the unaffected side.',
    note: 'Not reliably available.',
  },
  'E-08': {
    goal: 'Ulnar nerve compression at the elbow (cubital tunnel syndrome).',
    method:
      'Full elbow flexion with wrist extension for about 60 seconds. And Tinel: tapping the ulnar nerve in the groove behind the medial epicondyle.',
    pos: 'Tingling or pins and needles in the little and ring fingers (ulnar distribution).',
    note: 'Not reliably available.',
  },
  'W-01': {
    goal: 'Carpal tunnel syndrome (median nerve compression).',
    method:
      'The patient presses the backs of both hands together in 90° wrist flexion (reverse prayer) for about 60 seconds.',
    pos: 'Tingling or pins and needles in the median nerve distribution (thumb, index, middle and half the ring finger).',
    note: 'Median of 48 studies, and the two bounds are Q1 and Q3 (not a confidence interval). The variation between studies is large.',
  },
  'W-02': {
    goal: 'Carpal tunnel syndrome.',
    method:
      'The examiner taps lightly on the median nerve at the carpal tunnel (over the wrist on the palmar side).',
    pos: 'Tingling or an electric shock in the median nerve distribution.',
    note: 'Median of 45 studies (Q1-Q3). Sensitivity is relatively weak.',
  },
  'W-03': {
    goal: 'Carpal tunnel syndrome.',
    method:
      'Pressure with both thumbs directly on the transverse carpal ligament for about 30 seconds, with the wrist in a neutral position.',
    pos: 'Onset of tingling in the median nerve distribution.',
    note: 'Median of 21 studies (Q1-Q3).',
  },
  'W-04': {
    goal: 'Carpal tunnel syndrome (and peripheral nerve compression in general).',
    method:
      'The patient resists external rotation of both shoulders and the examiner presses. The examiner scratches lightly over the carpal tunnel and repeats the resistance.',
    pos: 'Momentary loss (collapse) of the external rotation resistance on the scratched side.',
    note: 'Median of only 7 studies. Sensitivity is weak, and the test itself is disputed between researchers.',
  },
  'W-05': {
    goal: 'Loss of sensation due to median nerve injury.',
    method:
      "The examiner touches the fingertip with two points (with a device or a clip) and the patient's eyes are closed. The distance between them is varied.",
    pos: 'Inability to distinguish two points at a distance greater than normal (usually greater than 5 mm at the fingertip).',
    note: 'Median of 6 studies (Q1-Q3). A small number.',
  },
  'W-06': {
    goal: 'Loss of light touch sensation in the median nerve.',
    method:
      "The examiner touches points in the nerve distribution with monofilaments of different sizes and the patient's eyes are closed.",
    pos: 'Failure to feel a monofilament larger than the normal threshold.',
    note: 'Median of 11 studies (Q1-Q3). Weak sensitivity and large variation.',
  },
  'W-07': {
    goal: "de Quervain's tenosynovitis (inflammation of the first dorsal compartment tendons).",
    method:
      'The patient places the thumb inside a fist, and the examiner passively ulnar-deviates the wrist.',
    pos: 'Sharp pain over the radial styloid above the APL and EPB tendons.',
    note: 'The only available study was done on healthy people and had no patients, so there is no Sn. The study also compared Eichhoff (the next test) and found Finkelstein more suitable because it has fewer false positives. Not reliably available for sensitivity.',
  },
  'W-08': {
    goal: "de Quervain's tenosynovitis (another version).",
    method:
      'The patient holds the thumb in a fist, and the examiner ulnar-deviates with traction on the thumb.',
    pos: 'Pain over the radial styloid.',
    note: 'The same study. Eichhoff gives more false positives than Finkelstein (8 of the healthy people versus zero), so the study recommends Finkelstein. Not reliably available for sensitivity.',
  },
  'W-09': {
    goal: 'Scapholunate ligament tear.',
    method:
      'The examiner holds the wrist and presses with the thumb on the scaphoid tubercle on the palmar side, and moves the wrist from ulnar deviation to radial deviation.',
    pos: 'Pain or a clunk or sound or subluxation at the dorsal scaphoid.',
    note: 'A study of 447 patients with arthroscopy as the reference. The study says: a single test has limited value, with higher sensitivity in severe injuries (Geissler 3 and 4: Sn 0.66).',
  },
  'W-10': {
    goal: 'Weakness of the adductor pollicis (ulnar nerve injury).',
    method: 'The patient holds a piece of paper between the thumb and index finger and the examiner pulls it.',
    pos: 'The patient compensates with flexion of the IP joint of the thumb (flexor pollicis longus).',
    note: 'Not reliably available.',
  },
  'W-11': {
    goal: 'Assessing blood flow in the radial and ulnar arteries of the hand.',
    method:
      'The patient clenches the fist firmly. The examiner presses on both arteries. The hand is opened and then one artery is released while the return of colour is watched.',
    pos: 'A delay in the return of colour of more than 5 to 10 seconds means inadequate flow from the artery that was released.',
    note: 'Not reliably available.',
  },
  'L-01': {
    goal: 'Lumbar disc herniation with radiculopathy (mostly L5-S1).',
    method:
      'The patient is supine. The examiner passively raises the straight leg with optional dorsiflexion for sensitising. The angle is noted.',
    pos: 'Radicular pain below the knee (not posterior thigh pain alone) between roughly 30° and 70°.',
    note: 'Pooled from Cochrane 2010 in surgical patients (high prevalence, 58 to 98%). With imaging as the reference, sensitivity is lower. Very sensitive, not specific: a negative is useful for ruling out in surgical patients. Generalising it to primary care is uncertain.',
  },
  'L-02': {
    goal: 'Lumbar disc herniation (the most specific test).',
    method: 'The same as SLR but the unaffected leg is raised.',
    pos: 'Appearance of pain in the affected (other) leg.',
    note: 'Pooled from Cochrane 2010. High specificity and weak sensitivity: a positive supports disc herniation relatively strongly.',
  },
  'L-03': {
    goal: 'Nerve sensitivity (neural tension) in lumbar radiculopathy.',
    method:
      'The patient sits on the edge of the bed. They slump (spinal flexion), then neck flexion, then knee extension, then ankle dorsiflexion.',
    pos: "Reproduction of the patient's symptoms, and their change with lifting the neck (release).",
    note: 'Cochrane 2010 mentioned that the slump is among the tests whose performance is somewhat better, but the number of studies is small. Not reliably available.',
  },
  'L-04': {
    goal: 'Compression of the upper roots (L2-L4).',
    method: 'The patient lies prone. The examiner flexes the knee and then performs hip extension.',
    pos: 'Anterior thigh pain that extends over the anterior region.',
    note: 'Not reliably available.',
  },
  'L-05': {
    goal: 'Sacroiliac joint pain (SIJ pain).',
    method:
      "The tests used: distraction, thigh thrust, compression, sacral thrust, Gaenslen's (right and left). Each one tries to reproduce the patient's usual pain.",
    pos: '3 or more of 6 tests reproducing the usual pain: SIJ is more likely. If all of them are negative, it is ruled out.',
    note: 'Only 48 patients, with an intra-articular anaesthetic injection as the reference. The article says that if all six tests do not reproduce the usual pain, the joint can be excluded as the source of the current pain. It needs replication.',
  },
  'L-06': {
    goal: 'Sacroiliac joint pain.',
    method:
      'Supine. The hip and knee at 90° flexion with slight adduction. The examiner applies axial pressure to the femur posteriorly.',
    pos: "Reproduction of the patient's pain in the sacroiliac region.",
    note: 'Part of the sacroiliac cluster (L-05). Individual figures are not reliably available in the source that was read.',
  },
  'L-07': {
    goal: 'Sacroiliac joint pain.',
    method: 'Supine. The examiner presses on the ASIS outward and backward with both hands.',
    pos: 'Reproduction of the usual pain in the SIJ region.',
    note: 'Part of the cluster (L-05). Individual figures are not reliably available.',
  },
  'L-08': {
    goal: 'Sacroiliac joint pain.',
    method: 'The patient lies on their side. The examiner presses down on the iliac crest.',
    pos: 'Reproduction of the usual pain.',
    note: 'Part of the cluster (L-05). Individual figures are not reliably available.',
  },
  'L-09': {
    goal: 'Sacroiliac joint pain, and hip problems.',
    method:
      'Supine at the edge of the bed. The opposite hip is flexed to the chest. The leg on the edge drops (extension) and the examiner presses.',
    pos: 'Reproduction of the usual pain in the SIJ.',
    note: 'Part of the cluster (L-05). Individual figures are not reliably available.',
  },
  'L-10': {
    goal: 'Sacroiliac joint pain.',
    method:
      'The patient lies prone. The examiner presses on the sacrum with the palm of the hand anteriorly.',
    pos: 'Reproduction of the usual pain.',
    note: 'Part of the cluster (L-05). Individual figures are not reliably available.',
  },
  'L-11': {
    goal: 'Suspicion of lumbar segmental instability.',
    method:
      'The patient lies prone with the legs off the bed. The examiner applies PA pressure to the vertebrae and notes the pain, then the patient lifts the legs and the examiner repeats the pressure.',
    pos: 'The pain is present at rest and decreases or disappears when the muscles activate (lifting the legs).',
    note: 'Not reliably available.',
  },
  'H-01': {
    goal: 'Femoroacetabular impingement (FAI) and labral tear.',
    method: 'Supine. The hip at 90° flexion, then passive adduction and internal rotation.',
    pos: 'Reproduction of the usual groin pain.',
    note: 'The range comes from 7 studies in a 2025 review with different references (MRI, MRA, injection and others). The variation is very large, meaning you cannot state a single figure. Sensitivity is usually relatively high and specificity varies.',
  },
  'H-02': {
    goal: 'Hip or SIJ pain (labral tear, FAI and SIJ).',
    method:
      'Supine. The ankle on the opposite knee (flexion-abduction-external rotation). The examiner stabilises the opposite ASIS and presses the knee down.',
    pos: 'Groin pain or SIJ pain, or a restriction in range compared with the other side.',
    note: 'The range comes from studies (Mitchell, Maslowski, Troelsen, Martin and Tijssen) with different references. It varies with which pain location counts as positive (groin or SIJ).',
  },
  'H-03': {
    goal: 'Labral tear and intra-articular pathology.',
    method:
      'Supine. Hip flexion and adduction, then the examiner moves through an arc and applies axial compression.',
    pos: 'Pain or catching or a restriction in range.',
    note: 'One study (Maslowski) with an intra-articular injection as the reference. Poor accuracy.',
  },
  'H-04': {
    goal: 'FAI and labral tear.',
    method:
      'Supine. The hip and knee flexed, and the examiner applies internal rotation with axial compression through the knee.',
    pos: 'The usual hip pain.',
    note: 'One study (Maslowski). High sensitivity but very weak specificity.',
  },
  'H-05': {
    goal: 'Hip flexor tightness (rectus femoris and iliopsoas), and also labral tear.',
    method:
      'Supine at the edge of the bed. The opposite knee to the chest and the tested leg hangs. The position of the thigh and knee is noted.',
    pos: 'The thigh does not drop to the level of the bed (iliopsoas tightness), or the knee does not flex 80° or more (rectus femoris). And for labral tear: a click or pain.',
    note: 'One study for labral tear (Narvani) with MRA as the reference. This figure is for labral tear only and not for measuring muscle tightness. For measuring tightness it is not reliably available.',
  },
  'H-06': {
    goal: 'Fracture (especially occult hip fracture) in the hip and pelvis.',
    method:
      'The patient is supine. The examiner places a stethoscope on the pubic symphysis and taps the patellae alternately and compares the sound.',
    pos: 'A weaker or different sound on the affected side.',
    note: 'Pooled from the BJSM 2013 review, and it is the only test the review considered supported as a single test. It is mainly useful for occult fractures (it does not differentiate FAI).',
  },
  'H-07': {
    goal: 'Weakness of the gluteus medius (or the hip abductors), or pain, or hip instability.',
    method:
      'The patient stands on one leg (the affected leg) for about 30 seconds. The examiner watches the pelvis from behind.',
    pos: 'Drop of the pelvis on the opposite side (the raised side).',
    note: 'Not reliably available. For GTPS there is a JOSPT 2023 review, but it was not read in this work.',
  },
  'H-08': {
    goal: 'Intra-articular hip problem or fracture.',
    method: 'Supine. The examiner passively rotates the femur internally and externally without moving the hip.',
    pos: 'Pain or a click or a restriction, because it moves the joint without stretching the muscles.',
    note: 'Not reliably available.',
  },
  'H-09': {
    goal: 'Iliotibial band / tensor fasciae latae tightness.',
    method:
      'The patient lies on their side. The lower hip is flexed. The examiner abducts and extends the upper hip and then lets it drop into adduction.',
    pos: 'The leg does not drop below the level of the body (IT band tightness).',
    note: 'Not reliably available.',
  },
  'H-10': {
    goal: 'Symptomatic hip osteoarthritis.',
    method: 'The patient performs a full squat.',
    pos: 'Hip pain during the squat.',
    note: 'From the Sutlive 2008 study as presented in the Reiman 2013 review (reference: radiography). The sample is small (72), and the confidence interval is wide.',
  },
  'H-11': {
    goal: 'Symptomatic hip osteoarthritis.',
    method:
      'A set of 5 clinical variables (one of them pain with abduction or adduction with the patient supine). The positive ones are counted.',
    pos: '3 or more positive variables make OA more likely.',
    note: 'From the Sutlive 2008 study as presented in Reiman 2013, the same small sample. The names of all five items were not read in the source, so see the original paper. For comparison: pain with abduction or adduction alone Sn 33%/Sp 94%.',
  },
  'K-01': {
    goal: 'ACL tear.',
    method:
      'The knee at 20 to 30° flexion. The examiner stabilises the femur with one hand and pulls the tibia forward with the other.',
    pos: 'Excess translation of the tibia with a soft or absent end-point compared with the unaffected side.',
    note: 'Pooled from 28 studies (meta-analysis, JOSPT 2006). The best test for diagnosing the ACL according to the review.',
  },
  'K-02': {
    goal: 'ACL tear.',
    method: 'The knee at 90° flexion with the foot fixed. The examiner pulls the tibia forward.',
    pos: 'Excess translation of the tibia compared with the unaffected side.',
    note: 'From the same review: good in chronic cases, but not in acute ones (pain, swelling and hamstring spasm).',
  },
  'K-03': {
    goal: 'ACL insufficiency (rotational instability).',
    method:
      'The knee extended with internal rotation of the tibia and valgus. The examiner flexes the knee gradually.',
    pos: 'A slip or clunk of the tibia (reduction) between 20 and 40° flexion.',
    note: 'From the same review. Very high specificity and weak sensitivity (because it is difficult with an awake patient and needs full relaxation). A positive confirms, and a negative does not rule out.',
  },
  'K-04': {
    goal: 'PCL tear.',
    method: 'The knee at 90° flexion. The examiner pushes the tibia posteriorly and notes the step-off.',
    pos: 'Excess posterior translation or absence of the tibial step-off.',
    note: 'Not reliably available. I found no review that was read with reliable figures.',
  },
  'K-05': {
    goal: 'MCL injury.',
    method: 'The examiner applies a valgus force once at 0° and once at 30° flexion.',
    pos: 'Excess opening on the medial side or pain. Laxity at 0° means a more severe injury (involving the PCL/capsule).',
    note: 'Not reliably available.',
  },
  'K-06': {
    goal: 'LCL injury.',
    method: 'The examiner applies a varus force once at 0° and once at 30° flexion.',
    pos: 'Excess opening on the lateral side or pain.',
    note: 'Not reliably available.',
  },
  'K-07': {
    goal: 'Meniscus tear.',
    method: 'Palpation of the medial and lateral joint line with the knee at 90° flexion.',
    pos: 'Localised pain on the joint line.',
    note: 'Pooled from the JOSPT 2007 review, but the studies vary. A second review (Clin Rehabil 2008) found it the best of the common tests (DOR 10.98). Overall result: no single test is accurate.',
  },
  'K-08': {
    goal: 'Meniscus tear.',
    method:
      'Supine. The knee fully flexed, the examiner rotates the tibia (internal rotation for the lateral, external rotation for the medial) with varus/valgus, then extends the knee gradually.',
    pos: 'A click or pain or locking on the joint line.',
    note: 'Pooled from the JOSPT 2007 review with large variation, and the NIHR HTA 2015 found a diagnostic accuracy of 54% in primary care. DOR = 3.99 in the second review.',
  },
  'K-09': {
    goal: 'Meniscus tear.',
    method: 'Prone. The knee at 90° flexion. The examiner presses down on the heel and rotates.',
    pos: 'Pain or a click on the joint line.',
    note: 'Pooled from JOSPT 2007. DOR = 2.2 in the second review (the lowest of the three). Its usefulness is weak.',
  },
  'K-10': {
    goal: 'Meniscus tear.',
    method:
      'The patient stands on one leg with the knee at 20° flexion. They rotate the body to the right and left 3 times and the examiner supports them.',
    pos: 'Pain on the joint line or a feeling of locking/catching.',
    note: 'From the large NIHR HTA 2015 study with MRI as the reference. Older studies (Clin Rehabil 2008) reported DOR = 227 but with very small samples. The conflict is very large: the newer and larger study did not establish Thessaly as superior to the other tests.',
  },
  'K-11': {
    goal: 'Patellofemoral pain syndrome.',
    method:
      'The knee extended. The examiner presses the patella down and asks the patient to tighten the quadriceps.',
    pos: 'Pain behind the patella and inability to hold the contraction.',
    note: 'Not reliably available. The review that was read says the PFPS tests alone should not be relied on and that reliability is weak.',
  },
  'K-12': {
    goal: 'Patellar instability (patellar dislocation).',
    method: 'The knee at 20 to 30° flexion. The examiner pushes the patella sideways.',
    pos: 'Apprehension or a quadriceps contraction to prevent dislocation.',
    note: 'Not reliably available.',
  },
  'K-13': {
    goal: 'Presence of fluid inside the knee joint (effusion).',
    method:
      'The knee extended. The examiner sweeps the fluid upwards from the medial side and then taps or sweeps the lateral side.',
    pos: 'A fluid wave appearing on the medial side.',
    note: 'Not reliably available.',
  },
  'K-14': {
    goal: 'Patellofemoral pain syndrome by combining history and examination.',
    method:
      'Cluster 1: under 40 years old with isolated anterior pain or pain on palpation of the medial patellar facet. Cluster 2: age 40 to 58 with anterior or diffuse pain, difficulty going down stairs, pain on the medial patellar facet, and full passive knee extension.',
    pos: 'Meeting the criteria of one of the two clusters.',
    note: '279 patients (75 PFPS), a review article. It needs external confirmation. The article notes that the reliability of individual tests is weak and that clustering is better.',
  },
  'A-01': {
    goal: 'Tear of the anterior talofibular ligament (ATFL).',
    method:
      'The ankle at 10 to 20° plantarflexion. The examiner stabilises the tibia with one hand and pulls the heel forward with the other.',
    pos: 'Excess translation of the talus compared with the unaffected side, or a dimple/sulcus in front of the lateral malleolus.',
    note: 'Pooled from 6 studies (885 observations). Large variation between studies (I2 94% for sensitivity). Accuracy is better when the examination is done 2 to 7 days after the injury, and when mild laxity is counted as negative.',
  },
  'A-02': {
    goal: 'Calcaneofibular ligament (CFL) and ATFL injury.',
    method:
      'The ankle neutral (or slight dorsiflexion). The examiner stabilises the tibia and inverts the calcaneus.',
    pos: 'Greater tilt of the talus compared with the unaffected side.',
    note: 'One small study (Hertel, 20 people, reference stress fluoroscopy). The confidence intervals are very wide.',
  },
  'A-03': {
    goal: 'Acute lateral ankle ligament injury.',
    method:
      'Palpation of the ligament along the course of the ATFL (in front of and below the lateral malleolus) and the CFL.',
    pos: 'Localised pain at the ligament.',
    note: 'A range from 6 studies for each ligament. High sensitivity for the ATFL but very weak specificity. Meaning it does not confirm the injury, but a negative rules it out somewhat.',
  },
  'A-04': {
    goal: 'High ankle sprain (syndesmosis injury).',
    method: 'The examiner squeezes the tibia and fibula together at the mid-calf.',
    pos: 'Pain at the distal tibiofibular syndesmosis.',
    note: 'One study (de Cesar, 56 patients). Very weak sensitivity.',
  },
  'A-05': {
    goal: 'Syndesmosis and deltoid injury.',
    method:
      'The knee at 90° flexion and the ankle neutral. The examiner stabilises the leg and externally rotates the foot.',
    pos: 'Pain at the syndesmosis or the deltoid.',
    note: 'Two studies (de Cesar and Beumer). Very weak sensitivity, and high specificity but from a study without Sn (Beumer).',
  },
  'A-06': {
    goal: 'Syndesmosis injury.',
    method: 'The examiner stabilises the tibia and moves the talus laterally (lateral translation).',
    pos: 'Excess movement of the talus compared with the unaffected side.',
    note: 'One study (Beumer, 28 ankles). Not reliably available for specificity.',
  },
  'A-07': {
    goal: 'Syndesmosis injury.',
    method: 'The examiner holds the fibula and moves it anteriorly and posteriorly relative to the tibia.',
    pos: 'Excess movement or pain compared with the other side.',
    note: 'One large study (Beumer, 322 ankles). The best performance among the syndesmosis tests in the review, but from one study.',
  },
  'A-08': {
    goal: 'Anterior ankle impingement.',
    method: 'The ankle is forcibly dorsiflexed (usually the examiner presses).',
    pos: 'Anterior ankle pain.',
    note: 'One study (Molloy, 73 people, reference arthroscopy). The figures are excellent but from one study, so treat them with caution.',
  },
  'A-09': {
    goal: 'Complete tear of the Achilles tendon.',
    method: 'The patient lies prone with the foot off the bed. The examiner squeezes the calf muscle.',
    pos: 'Absence of plantarflexion (the foot does not move).',
    note: 'One study (Maffulli, 161 patients). Strong results but from one study.',
  },
  'A-10': {
    goal: 'Achilles tendon tear.',
    method: 'The patient lies prone. They flex both knees to 90° and the position of the feet is watched.',
    pos: 'The affected foot stays in dorsiflexion or a neutral position (less plantarflexion than the unaffected side).',
    note: 'One study (Maffulli, 105 patients).',
  },
  'A-11': {
    goal: 'Achilles tendon tear.',
    method: 'The examiner palpates the tendon along its length.',
    pos: 'A gap or discontinuity that can be felt.',
    note: 'The same Maffulli study (161 patients).',
  },
  'A-12': {
    goal: 'Tarsal tunnel syndrome (compression of the posterior tibial nerve).',
    method: 'Tapping on the posterior tibial nerve behind the medial malleolus.',
    pos: 'Tingling or pins and needles in the sole of the foot.',
    note: 'One study (Oloff, 19 feet). Not reliably available for specificity.',
  },
  'A-13': {
    goal: 'Ruling out a fracture before requesting radiographs after an acute sprain.',
    method:
      'Radiographs are required if there is pain in the ankle/midfoot region with: bone pain at the edge or tip of the malleolus (the posterior 6 cm), or at the base of the fifth metatarsal or the navicular, or inability to bear weight for 4 steps.',
    pos: 'Any positive criterion: radiographs are required. If all are negative, a fracture is unlikely.',
    note: 'Pooled from 15 studies (8560 patients). The article mentions other reviews with Sn 97 to 99% (Bachmann and Beckenkamp). The variation between studies is large, and specificity is low, so it is examined and confirmed. The description of the criteria here is standard teaching text.',
  },
  'C-02': {
    goal: 'Confirming cervical radiculopathy (symptoms ease when the pressure on the root decreases).',
    method:
      'The patient lies supine. The examiner holds the chin and the back of the head and pulls the head gradually upwards (traction) with light force.',
    pos: 'Easing or disappearance of the arm symptoms.',
    note: 'Only two studies (Wainner: Sn 44/Sp 90, and Viikari-Juntura: Sn 44/Sp 97), and the samples are small. Useful for confirming more than for ruling out.',
  },
  'C-03': {
    goal: 'Suspicion of cervical radiculopathy (roughly C5-C7) by tensioning the nervous system.',
    method:
      'Supine. Shoulder depression, shoulder abduction to about 110° with external rotation, elbow extension, supination, wrist and finger extension, then lateral flexion of the neck to the opposite side as a sensitising manoeuvre.',
    pos: "Reproduction of the patient's symptoms, or a difference in symptoms with neck movement (increases to the opposite side and decreases to the same side), or a clear difference in elbow extension range between the two sides.",
    note: 'The figure is from Wainner (according to the criterion for a positive in that study). The Quintner study gave Sn 83/Sp 11 with a different reference. High sensitivity and very weak specificity: a negative rules out radiculopathy well, but a positive alone does not establish anything.',
  },
  'C-04': {
    goal: 'Suspicion of cervical radiculopathy (mostly C4-C6).',
    method:
      'The patient is seated. They raise the affected hand and place it on the head (shoulder abduction). The examiner asks: have the symptoms changed?',
    pos: 'Clear easing of the arm pain (relief).',
    note: 'Very large variation across 3 studies depending on study quality and the reference used, so there is no single figure to rely on.',
  },
  'C-05': {
    goal: 'Suspicion of nerve root compression (a rise in pressure inside the canal).',
    method:
      'The patient takes a deep breath and pushes with the mouth closed (as if trying to breathe out) without letting the air out.',
    pos: 'Increase or appearance of radicular pain in the neck and arm.',
    note: 'The review described the test as low to moderate sensitivity and high specificity (one study), and no figures were presented that could be relied on. Not reliably available.',
  },
  'C-06': {
    goal: 'Favouring cervical radiculopathy instead of relying on a single test.',
    method:
      'The items known in the cluster: a positive ULTT A, a positive Spurling, a positive distraction, and cervical rotation of less than 60° towards the affected side.',
    pos: 'All four items positive strongly favours the diagnosis (a very high LR+).',
    note: 'The confidence intervals are very wide (only 82 patients, and 19 cases), and the cluster needs confirmation in other studies. Note: the abstract that was read states 4 items and an LR+ of 30.3 and names ULTT A as the best test for ruling out; the names of the four items come from the well-known teaching of the cluster and are not quoted verbatim from the page.',
  },
  'C-07': {
    goal: 'Suspicion of cervical spondylotic myelopathy (an UMN sign in the upper limb).',
    method:
      'The patient is relaxed with the hand resting. The examiner holds the middle finger and flicks the nail quickly (flexion and then release).',
    pos: 'Involuntary flexion of the thumb and index finger.',
    note: '10 studies with enormous variation, and the review itself said the validity of the results is unconfirmed because of poor quality. Not a figure to put in a report.',
  },
  'C-08': {
    goal: 'Suspicion of an UMN lesion (myelopathy).',
    method:
      'The patient is supine. The examiner strokes the lateral side of the sole of the foot from the heel upwards with the tip of a blunt object.',
    pos: 'Extension of the big toe (dorsiflexion) with fanning of the toes.',
    note: 'The review (7 studies) gave the first range, and the JOSPT study gave the LR. High specificity and weak sensitivity: a positive draws attention and a negative does not rule out.',
  },
  'C-09': {
    goal: 'Suspicion of myelopathy at the C5-C6 level.',
    method: 'A light tap with the hammer on the brachioradialis tendon (at the distal radius).',
    pos: 'An inverted response: the fingers flex with absent or weak normal forearm flexion.',
    note: 'The range is from a review of 5 studies, and the LR+ from a cluster study (249 patients), with a very wide confidence interval. Note: the sign itself is uncommon, so a positive helps and a negative does not rule out.',
  },
  'C-10': {
    goal: 'Suspicion of an UMN lesion (myelopathy).',
    method:
      'The patient is supine with the knee slightly flexed. The examiner performs a quick, sudden dorsiflexion of the ankle and holds it.',
    pos: 'Repeated rhythmic beats (clonic beats) as long as the pressure continues (usually 3 beats or more).',
    note: 'Only 4 studies. Very high specificity and very weak sensitivity.',
  },
  'C-11': {
    goal: 'Favouring or ruling out cervical spine myelopathy from a set of signs instead of a single sign.',
    method:
      'The five items: gait deviation, positive Hoffmann, positive inverted supinator, positive Babinski, and age over 45 years.',
    pos: '3 of 5 positive favours the condition, and at least 1 of 5 must be present for ruling out.',
    note: 'Based on 249 patients with a clinical diagnosis as the reference with imaging confirmation. It needs validation. And the JOSPT 2009 study found that clustering the tests did not improve accuracy over a single test, so the matter is still disputed.',
  },
};

export function englishBodyFor(code: string): SpecialTestEnglishBody | undefined {
  return SPECIAL_TEST_EN_BODY[code];
}
