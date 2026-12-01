export type ExercisePlanOverride = {
  label: string;
  sets?: string;
  reps?: string;
  rest?: string;
  equipment?: string;
  alternatives?: string[];
  cues?: string[];
};

export type InjuryExercisePhaseOverride = {
  phaseNumber: number;
  label?: string;
  duration?: string;
  goals?: string[];
  cautions?: string[];
  progressionMarkers?: string[];
  exercises?: string[];
  exercisePlans?: ExercisePlanOverride[];
};

export type InjuryExerciseProtocolOverride = {
  sourceTitle: string;
  phases: InjuryExercisePhaseOverride[];
};

export const injuryExerciseProtocolOverrides: Record<string, InjuryExerciseProtocolOverride> = {
  "acl_reconstruction": {
    "sourceTitle": "ACL Reconstruction (Hamstring Graft)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Immediate Post-op",
        "duration": "Week 0 - 2",
        "goals": [
          "Control pain & swelling",
          "Achieve full passive knee extension",
          "Quadriceps activation",
          "Independent ambulation with crutches"
        ],
        "cautions": [
          "No active knee extension 0 - 90°",
          "Avoid hamstring loading (graft protection)",
          "PWB with crutches"
        ],
        "progressionMarkers": [
          "Full passive extension achieved",
          "SLR without extension lag",
          "Swelling <1+ on effusion scale"
        ],
        "exercises": [
          "Quadriceps Sets (Isometric)",
          "Ankle Pumps",
          "Straight Leg Raise (SLR)",
          "Heel Slides (AAROM Flexion)",
          "Passive Knee Extension (prone hang)",
          "Patellar Mobilisation"
        ],
        "exercisePlans": [
          {
            "label": "Quadriceps Sets (Isometric)",
            "sets": "3 x 20 reps, 5-sec hold Flatten back of knee to bed, feel VMO contract"
          },
          {
            "label": "Ankle Pumps",
            "sets": "3 x 30 reps Reduce DVT risk, improve circulation"
          },
          {
            "label": "Straight Leg Raise (SLR)",
            "sets": "3 x 15 reps Lock knee before lifting, no lag allowed"
          },
          {
            "label": "Heel Slides (AAROM Flexion)",
            "sets": "3 x 15 reps Slide heel toward buttocks, hold 2 sec at end range"
          },
          {
            "label": "Passive Knee Extension (prone hang)",
            "sets": "3 x 5 min Let gravity achieve full extension"
          },
          {
            "label": "Patellar Mobilisation",
            "sets": "2 x 2 min Medial, lateral, superior glides - pain- free"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Early Strengthening",
        "duration": "Week 2 - 6",
        "goals": [
          "0 - 120° ROM",
          "Normalise gait without crutches",
          "Begin CKC loading",
          "Neuromuscular re-education"
        ],
        "cautions": [
          "Avoid OKC knee extension 0 - 60°",
          "No pivoting or cutting",
          "Monitor effusion with activity"
        ],
        "progressionMarkers": [
          "Full ROM 0 - 120°",
          "Single-leg stance ≥30 sec",
          "Normal gait pattern without device"
        ],
        "exercises": [
          "Mini Squats (0 - 45°)",
          "Step-Ups (10 cm box)",
          "Leg Press (60 - 90°)",
          "Terminal Knee Extension (band)",
          "Hip Abduction - Side-lying",
          "Calf Raises (bilateral)",
          "Stationary Bike (low resistance)"
        ],
        "exercisePlans": [
          {
            "label": "Mini Squats (0 - 45°)",
            "sets": "3 x 15 reps Knees track over 2nd toe, weight through heels"
          },
          {
            "label": "Step-Ups (10 cm box)",
            "sets": "3 x 15 reps each leg Lead with affected leg, control descent"
          },
          {
            "label": "Leg Press (60 - 90°)",
            "sets": "3 x 15 reps, light load Bilateral then unilateral, avoid locking out"
          },
          {
            "label": "Terminal Knee Extension (band)",
            "sets": "3 x 20 reps Focus on last 20° - VMO activation"
          },
          {
            "label": "Hip Abduction - Side-lying",
            "sets": "3 x 20 reps Maintain pelvic stability, control return"
          },
          {
            "label": "Calf Raises (bilateral)",
            "sets": "3 x 20 reps Full ROM, slow eccentric phase"
          },
          {
            "label": "Stationary Bike (low resistance)",
            "sets": "20 min ROM & cardiovascular - no pain"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Advanced Strengthening",
        "duration": "Week 6 - 12",
        "goals": [
          "Limb Symmetry Index (LSI) >70%",
          "Begin jogging",
          "Develop strength & power",
          "Proprioception training"
        ],
        "cautions": [
          "No change-of-direction sport",
          "Monitor for effusion post-exercise",
          "Gradual plyometric loading"
        ],
        "progressionMarkers": [
          "LSI ≥80% quad & hamstring strength",
          "Hop test symmetry ≥80%",
          "Jog pain-free 30 min"
        ],
        "exercises": [
          "Bulgarian Split Squat",
          "Romanian Deadlift",
          "Lateral Band Walks",
          "Single-Leg Press",
          "Box Step-Down",
          "Double-leg Squat Jump",
          "Forward Hop (non-reactive)",
          "Linear Jog Program"
        ],
        "exercisePlans": [
          {
            "label": "Bulgarian Split Squat",
            "sets": "4 x 10 reps each Front foot flat, torso upright, 90° knee flexion"
          },
          {
            "label": "Romanian Deadlift",
            "sets": "4 x 10 reps Hip hinge pattern, neutral spine, feel hamstring load"
          },
          {
            "label": "Lateral Band Walks",
            "sets": "3 x 15 steps each direction Maintain squat position, band around ankles"
          },
          {
            "label": "Single-Leg Press",
            "sets": "4 x 12 reps Progressive loading, track limb symmetry"
          },
          {
            "label": "Box Step-Down",
            "sets": "3 x 12 reps each Slow 5-sec eccentric, control valgus collapse"
          },
          {
            "label": "Double-leg Squat Jump",
            "sets": "3 x 10 reps Soft landing, absorb force through hips and knees"
          },
          {
            "label": "Forward Hop (non-reactive)",
            "sets": "3 x 8 reps Stick landing 3 sec before next hop"
          },
          {
            "label": "Linear Jog Program",
            "sets": "Start 10 min, progress weekly Even surface, no cutting - pain-free"
          }
        ]
      },
      {
        "phaseNumber": 4,
        "label": "Return to Sport",
        "duration": "Month 4 - 9",
        "goals": [
          "LSI ≥90% all hop tests",
          "Sport-specific agility",
          "Psychological readiness",
          "Full return to unrestricted sport"
        ],
        "cautions": [
          "Clear psychological readiness (ACL-RSI score)",
          "Minimum 9 months post-op for contact sport",
          "Gradual reintroduction to team training"
        ],
        "progressionMarkers": [
          "LSI ≥90% quad/hamstring/hop",
          "ACL-RSI ≥65",
          "Clearance from surgeon + physio"
        ],
        "exercises": [
          "T-Agility Test Drills",
          "Reactive Change-of-Direction",
          "Sport-Specific Drills"
        ],
        "exercisePlans": [
          {
            "label": "T-Agility Test Drills",
            "sets": "6 sets Progressive speed increase over weeks"
          },
          {
            "label": "Reactive Change-of-Direction",
            "sets": "3 x 10 reps Controlled, then progress to reactive cues Plyometric Progression (single-"
          },
          {
            "label": "Sport-Specific Drills",
            "sets": "3 x 5 min blocks Cutting, deceleration, sport movement patterns Strength Maintenance (Gym) 3 x week Maintain gains achieved in Phase 3"
          }
        ]
      }
    ]
  },
  "acl_injury": {
    "sourceTitle": "ACL Tear - Conservative Management",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce effusion & pain",
          "Achieve full extension",
          "Restore basic quad activation"
        ],
        "cautions": [
          "Avoid pivoting/cutting",
          "Brace if instability present",
          "No impact loading"
        ],
        "progressionMarkers": [
          "Full extension",
          "Minimal effusion",
          "SLR without lag"
        ],
        "exercises": [
          "Quad Sets",
          "SLR (Flexion)",
          "Ankle Pumps",
          "Prone Knee Hang (extension)",
          "Cryotherapy"
        ],
        "exercisePlans": [
          {
            "label": "Quad Sets",
            "sets": "3 x 20 reps Isometric quad contraction, focus on VMO"
          },
          {
            "label": "SLR (Flexion)",
            "sets": "3 x 15 reps Maintain full knee extension throughout"
          },
          {
            "label": "Ankle Pumps",
            "sets": "3 x 30 reps Circulation and swelling control"
          },
          {
            "label": "Prone Knee Hang (extension)",
            "sets": "3 x 5 min Achieve neutral 0° extension"
          },
          {
            "label": "Cryotherapy",
            "sets": "20 min every 2h Post-exercise swelling management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 2 - 8",
        "goals": [
          "Full ROM",
          "Symmetrical strength",
          "Normalise gait",
          "Functional stability"
        ],
        "cautions": [
          "Avoid high-risk pivot sports without brace",
          "Monitor giving-way episodes"
        ],
        "progressionMarkers": [
          "Limb symmetry >80%",
          "No giving way with daily activities",
          "Single leg squat with good control"
        ],
        "exercises": [
          "Wall Squat (45 - 60°)",
          "Step-ups",
          "Hip Strengthening Circuit",
          "Abductors, extensors, external rotators TKE (band)",
          "Single-leg Balance",
          "Stationary Bike"
        ],
        "exercisePlans": [
          {
            "label": "Wall Squat (45 - 60°)",
            "sets": "3 x 20 reps Isometric hold 5 sec at bottom"
          },
          {
            "label": "Step-ups",
            "sets": "3 x 15 reps each Step height progresses 10→15→20 cm"
          },
          {
            "label": "Hip Strengthening Circuit",
            "sets": "3 x 15 reps each exercise"
          },
          {
            "label": "Abductors, extensors, external rotators TKE (band)",
            "sets": "3 x 20 reps Terminal knee extension focus on VMO"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 30 sec Eyes open then closed, unstable surface progression"
          },
          {
            "label": "Stationary Bike",
            "sets": "30 min No pain, moderate resistance"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Functional & Return to Sport",
        "duration": "Week 8 - 16+",
        "goals": [
          "Return to sport decision",
          "Full strength symmetry",
          "Agility & confidence"
        ],
        "cautions": [
          "If giving way persists → surgical review",
          "Use brace for high-risk sport return if needed"
        ],
        "progressionMarkers": [
          "Hop test LSI ≥90%",
          "No episodes of instability",
          "Sport clearance"
        ],
        "exercises": [
          "Single-leg Squat",
          "Plyometrics (bilateral then unilateral)",
          "Agility Ladder"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Squat",
            "sets": "4 x 12 reps Control valgus, depth to 60° minimum"
          },
          {
            "label": "Plyometrics (bilateral then unilateral)",
            "sets": "3 x 10 reps Progressive - jump, land, bound, hop"
          },
          {
            "label": "Agility Ladder",
            "sets": "3 x 4 patterns Speed progression, sharp direction changes Running Program Progressive Straight → curves → sprints → change of direction Sport-Specific Training Full session Reintegrate sport skills with team"
          }
        ]
      }
    ]
  },
  "meniscus_repair": {
    "sourceTitle": "Meniscus Repair (Post-operative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection",
        "duration": "Week 0 - 6",
        "goals": [
          "Protect repair",
          "Control effusion",
          "Maintain quad activation",
          "Toe-touch weight bearing"
        ],
        "cautions": [
          "NWB or TTWB only",
          "No flexion beyond 90°",
          "No squatting or pivoting",
          "Crutches mandatory"
        ],
        "progressionMarkers": [
          "No effusion increase with activity",
          "Full extension maintained",
          "Week 6 surgeon clearance"
        ],
        "exercises": [
          "Quad Sets",
          "SLR (4 planes)",
          "Ankle Pumps",
          "AAROM Flexion (to 90° only)",
          "Stationary Bike (seat HIGH)"
        ],
        "exercisePlans": [
          {
            "label": "Quad Sets",
            "sets": "4 x 20 reps Critical for preventing quad atrophy during NWB"
          },
          {
            "label": "SLR (4 planes)",
            "sets": "3 x 15 reps each Flexion, abduction, adduction, extension"
          },
          {
            "label": "Ankle Pumps",
            "sets": "3 x 30 reps DVT prevention"
          },
          {
            "label": "AAROM Flexion (to 90° only)",
            "sets": "3 x 15 reps Heel slides, stop at 90° - respect repair"
          },
          {
            "label": "Stationary Bike (seat HIGH)",
            "sets": "15 min Minimal knee flexion, low resistance - after week 4"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Week 6 - 12",
        "goals": [
          "Full ROM 0 - 130°",
          "WBAT progressing to FWB",
          "Functional strength",
          "Normalise gait"
        ],
        "cautions": [
          "Avoid deep squat >90° until week 10",
          "No running yet",
          "Monitor for joint line pain"
        ],
        "progressionMarkers": [
          "Full ROM achieved",
          "FWB without pain",
          "Normal gait without assistive device"
        ],
        "exercises": [
          "Mini Squats (0 - 60°)",
          "Leg Press (bilateral)",
          "Step-ups (forward & lateral)",
          "Single-leg Balance",
          "Hip Strengthening",
          "Pool Walking"
        ],
        "exercisePlans": [
          {
            "label": "Mini Squats (0 - 60°)",
            "sets": "3 x 15 reps Progress range weekly, bilateral first"
          },
          {
            "label": "Leg Press (bilateral)",
            "sets": "3 x 15 reps 60 - 90° range, controlled"
          },
          {
            "label": "Step-ups (forward & lateral)",
            "sets": "3 x 15 each 10 cm → 15 cm box progression"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 45 sec Stable then unstable surface"
          },
          {
            "label": "Hip Strengthening",
            "sets": "3 x 15 each Abductors and extensors - key for knee stability"
          },
          {
            "label": "Pool Walking",
            "sets": "20 min Offload joint while gaining ROM and strength"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Function",
        "duration": "Month 3 - 6",
        "goals": [
          "Return to running (month 4)",
          "Sport-specific training",
          "Full symmetrical function"
        ],
        "cautions": [
          "No contact sport before month 6",
          "Avoid deep pivoting positions until month 5"
        ],
        "progressionMarkers": [
          "LSI >90% strength & hop tests",
          "No pain with sport activity",
          "Surgeon clearance at 6 months"
        ],
        "exercises": [
          "Single-leg Squat",
          "Plyometrics",
          "Agility Drills"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Squat",
            "sets": "4 x 12 reps Full depth, control valgus Running Program Walk-jog progression Begin month 4 - even surface, build duration"
          },
          {
            "label": "Plyometrics",
            "sets": "3 x 10 reps Bilateral jumps first, then unilateral hops"
          },
          {
            "label": "Agility Drills",
            "sets": "3 sets Carioca, T-drill, shuttle runs Sport-Specific Skills Progressive Full sport return month 6 with surgeon clearance"
          }
        ]
      }
    ]
  },
  "patellofemoral_pain": {
    "sourceTitle": "Patellofemoral Pain Syndrome (PFPS)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction",
        "duration": "Week 0 - 3",
        "goals": [
          "Reduce anterior knee pain",
          "Restore pain-free ROM",
          "Patient education on load management"
        ],
        "cautions": [
          "Avoid pain >4/10 with exercise",
          "No deep squatting or stairs initially",
          "Patellar taping as adjunct"
        ],
        "progressionMarkers": [
          "Pain ≤2/10 with ADLs",
          "Full pain-free ROM",
          "Ready for CKC loading"
        ],
        "exercises": [
          "Straight Leg Raise",
          "Hip Abduction (side-lying)",
          "Hip External Rotation (clamshell)",
          "Quad Sets + Biofeedback",
          "Stationary Bike (pain-free range)"
        ],
        "exercisePlans": [
          {
            "label": "Straight Leg Raise",
            "sets": "3 x 15 reps VMO activation without PFJ stress"
          },
          {
            "label": "Hip Abduction (side-lying)",
            "sets": "3 x 20 reps Key - hip weakness major driver of PFPS"
          },
          {
            "label": "Hip External Rotation (clamshell)",
            "sets": "3 x 20 reps Band around knees, control movement"
          },
          {
            "label": "Quad Sets + Biofeedback",
            "sets": "3 x 20 reps VMO focus, biofeedback if available"
          },
          {
            "label": "Stationary Bike (pain-free range)",
            "sets": "20 min High seat to limit flexion load"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 3 - 8",
        "goals": [
          "Hip and quad strengthening",
          "Neuromuscular control",
          "Load tolerance for stairs & squatting"
        ],
        "cautions": [
          "Monitor for pain increase post-exercise",
          "Avoid OKC exercises if painful"
        ],
        "progressionMarkers": [
          "Stairs pain-free",
          "Single-leg squat controlled",
          "Running 20 min pain-free"
        ],
        "exercises": [
          "Wall Squat (0 - 60°)",
          "Step-down (eccentric focus)",
          "Hip Thrust",
          "Lateral Band Walk",
          "TKE (band)",
          "Running on flat surface"
        ],
        "exercisePlans": [
          {
            "label": "Wall Squat (0 - 60°)",
            "sets": "3 x 20 reps Focus on hip-knee-foot alignment"
          },
          {
            "label": "Step-down (eccentric focus)",
            "sets": "3 x 15 reps Slow 4-sec descent, control knee valgus"
          },
          {
            "label": "Hip Thrust",
            "sets": "3 x 15 reps Glute activation and posterior chain loading"
          },
          {
            "label": "Lateral Band Walk",
            "sets": "3 x 15 steps each Hip external rotator and abductor activation"
          },
          {
            "label": "TKE (band)",
            "sets": "3 x 20 reps VMO activation in functional position"
          },
          {
            "label": "Running on flat surface",
            "sets": "Start 10 min Pain-free only - cadence focus"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 8 - 16",
        "goals": [
          "Sport-specific loading",
          "Full return to running and sport",
          "Long-term self-management"
        ],
        "cautions": [
          "Maintain hip strengthening long-term",
          "Manage training load spikes"
        ],
        "progressionMarkers": [
          "Pain-free with all sport demands",
          "Confident return to training",
          "Self-managed home program"
        ],
        "exercises": [
          "Single-leg Squat Progression",
          "Plyometrics (bilateral → unilateral)"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Squat Progression",
            "sets": "4 x 12 reps Add load, depth, and speed progressively"
          },
          {
            "label": "Plyometrics (bilateral → unilateral)",
            "sets": "3 x 10 reps Ensure pain-free landing mechanics Running Program Progressive duration & intensity 10% rule for weekly mileage increase Sport-Specific Drills Full sessions Cutting, jumping, sport movement patterns"
          }
        ]
      }
    ]
  },
  "patellar_tendinopathy": {
    "sourceTitle": "Patellar Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Isometrics",
        "duration": "Week 0 - 4",
        "goals": [
          "Pain reduction",
          "Tendon loading via isometrics",
          "Reduce reactive tendinopathy"
        ],
        "cautions": [
          "Avoid stretching tendon",
          "Avoid high load eccentric initially if reactive",
          "Manage training load"
        ],
        "progressionMarkers": [
          "VISA-P score improvement",
          "Pain ≤3/10 with isometrics",
          "Morning stiffness reducing"
        ],
        "exercises": [
          "Isometric Leg Press (70° knee flexion)",
          "Isometric Wall Squat",
          "Hip Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Leg Press (70° knee flexion)",
            "sets": "5 x 45 sec hold, 80% effort Immediate analgesic effect - key exercise"
          },
          {
            "label": "Isometric Wall Squat",
            "sets": "5 x 45 sec hold Same benefit as leg press if no machine available"
          },
          {
            "label": "Hip Strengthening",
            "sets": "3 x 15 reps Glutes, hip abductors - reduce tendon load Upper body & non-painful conditioning As tolerated Maintain fitness without tendon provocation"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 8",
        "goals": [
          "Tendon structural adaptation",
          "Strength gains",
          "Return to light sport-specific loading"
        ],
        "cautions": [
          "Avoid plyometrics",
          "Monitor 24h pain response after loading"
        ],
        "progressionMarkers": [
          "VISA-P ≥60",
          "Tolerating heavy loading without spike",
          "Ready for plyometric introduction"
        ],
        "exercises": [
          "Leg Press (heavy, slow)",
          "Hack Squat",
          "Spanish Squat (isometric)",
          "Step-ups (heavy)"
        ],
        "exercisePlans": [
          {
            "label": "Leg Press (heavy, slow)",
            "sets": "4 x 6 reps, 3-sec up, 4-sec down Heavy slow resistance - gold standard"
          },
          {
            "label": "Hack Squat",
            "sets": "4 x 6 reps, slow tempo Progressive load increase weekly"
          },
          {
            "label": "Spanish Squat (isometric)",
            "sets": "4 x 45 sec Band around fixed point, hip hinge position"
          },
          {
            "label": "Step-ups (heavy)",
            "sets": "3 x 10 reps each High box, controlled eccentric"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Energy Storage & Return to Sport",
        "duration": "Week 8 - 16",
        "goals": [
          "Plyometric tolerance",
          "Sport-specific jumping and landing",
          "Full return to sport"
        ],
        "cautions": [
          "Gradual plyometric loading - volume before intensity",
          "Monitor VISA-P monthly"
        ],
        "progressionMarkers": [
          "VISA-P ≥80",
          "Pain-free with max sport demands",
          "Symmetrical hop tests"
        ],
        "exercises": [
          "Drop Squat",
          "Double-leg Hop",
          "Single-leg Hop Progression"
        ],
        "exercisePlans": [
          {
            "label": "Drop Squat",
            "sets": "3 x 10 reps Fast loading - energy storage introduction"
          },
          {
            "label": "Double-leg Hop",
            "sets": "3 x 10 reps Stick landing, then continuous hops"
          },
          {
            "label": "Single-leg Hop Progression",
            "sets": "3 x 8 reps Forward, lateral, diagonal - pain <3/10 Sport-Specific Jumping / Landing Full drills Jump-specific to sport (volleyball net, basketball layup, etc.) Return to Jumping Sport Progressive sessions 10% volume increase per week"
          }
        ]
      }
    ]
  },
  "mcl_sprain": {
    "sourceTitle": "MCL Sprain (Grade II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce pain and swelling",
          "Protect healing ligament",
          "Maintain quad activation"
        ],
        "cautions": [
          "Valgus stress brace recommended",
          "Avoid valgus loading",
          "Partial weight bearing"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Able to FWB with brace"
        ],
        "exercises": [
          "Quad Sets",
          "SLR (4 planes)",
          "Stationary Bike (pain-free)",
          "Cryotherapy"
        ],
        "exercisePlans": [
          {
            "label": "Quad Sets",
            "sets": "3 x 20 reps Prevent quad atrophy"
          },
          {
            "label": "SLR (4 planes)",
            "sets": "3 x 15 reps Maintain hip and quad strength"
          },
          {
            "label": "Stationary Bike (pain-free)",
            "sets": "15 min High seat, low resistance, reduce swelling"
          },
          {
            "label": "Cryotherapy",
            "sets": "15 min x 3 - 4/day Swelling management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 2 - 6",
        "goals": [
          "Full ROM",
          "Valgus control",
          "FWB without brace",
          "CKC strengthening"
        ],
        "cautions": [
          "Avoid valgus collapse in all exercises",
          "Progress load gradually"
        ],
        "progressionMarkers": [
          "FWB pain-free",
          "No valgus instability with ADL"
        ],
        "exercises": [
          "Mini Squats",
          "Step-ups (forward & lateral)",
          "Hip Abductor Strengthening",
          "TKE (band)",
          "Single-leg Balance"
        ],
        "exercisePlans": [
          {
            "label": "Mini Squats",
            "sets": "3 x 15 reps Knees straight, no valgus collapse"
          },
          {
            "label": "Step-ups (forward & lateral)",
            "sets": "3 x 15 reps Control medial knee position"
          },
          {
            "label": "Hip Abductor Strengthening",
            "sets": "3 x 20 reps Critical to reduce valgus stress on MCL"
          },
          {
            "label": "TKE (band)",
            "sets": "3 x 20 reps Quad activation, controlled alignment"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 30 sec Progress to unstable surface"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 6 - 12",
        "goals": [
          "Full sport return",
          "Cutting and pivoting tolerance",
          "Strength symmetry"
        ],
        "cautions": [
          "Consider functional brace for return to sport if Grade II+"
        ],
        "progressionMarkers": [
          "Hop test LSI >90%",
          "Confidence with valgus-loaded tasks",
          "Clearance from physio and MD"
        ],
        "exercises": [
          "Single-leg Squat",
          "Lateral Bounds",
          "Agility Drills"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Squat",
            "sets": "4 x 12 reps Full control, no valgus"
          },
          {
            "label": "Lateral Bounds",
            "sets": "3 x 10 reps each Controlled landing, medial knee stability"
          },
          {
            "label": "Agility Drills",
            "sets": "4 sets T-drill, shuttle, figure-8 Sport-Specific Training Full sessions Progressive return to full team training"
          }
        ]
      }
    ]
  },
  "total_knee_arthroplasty": {
    "sourceTitle": "Total Knee Arthroplasty (TKA)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Hospital",
        "duration": "Day 0 - 3",
        "goals": [
          "Pain management",
          "Achieve 0 - 90° ROM",
          "Independent mobility",
          "DVT prevention"
        ],
        "cautions": [
          "Monitor for signs of DVT",
          "Weight bearing as tolerated (WBAT)",
          "Follow surgeon precautions"
        ],
        "progressionMarkers": [
          "90° flexion",
          "Independent ambulation with frame",
          "Safe for discharge"
        ],
        "exercises": [
          "Ankle Pumps",
          "Quad Sets",
          "Heel Slides (AAROM)",
          "SLR"
        ],
        "exercisePlans": [
          {
            "label": "Ankle Pumps",
            "sets": "10 reps every hour DVT prevention - start immediately post-op"
          },
          {
            "label": "Quad Sets",
            "sets": "3 x 20 reps Begin day 1 post-op"
          },
          {
            "label": "Heel Slides (AAROM)",
            "sets": "3 x 15 reps Work toward 90° flexion"
          },
          {
            "label": "SLR",
            "sets": "3 x 15 reps When quad sets pain-free Sit-to-Stand 5 x per session Use armrests, controlled movement"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Home / Outpatient",
        "duration": "Week 1 - 6",
        "goals": [
          "0 - 110° ROM",
          "FWB without aid",
          "Stair management",
          "Reduce swelling"
        ],
        "cautions": [
          "Ice post-exercise",
          "Avoid prolonged standing",
          "Take pain medication prior to PT"
        ],
        "progressionMarkers": [
          "0 - 110° ROM",
          "Walking independently on flat",
          "Negotiate stairs safely"
        ],
        "exercises": [
          "Heel Slides",
          "Terminal Knee Extension",
          "Mini Squats (0 - 60°)",
          "Step-ups",
          "Stationary Bike",
          "Calf Raises"
        ],
        "exercisePlans": [
          {
            "label": "Heel Slides",
            "sets": "3 x 20 reps Work toward 110 - 120° daily"
          },
          {
            "label": "Terminal Knee Extension",
            "sets": "3 x 20 reps Achieve full extension - critical goal"
          },
          {
            "label": "Mini Squats (0 - 60°)",
            "sets": "3 x 15 reps Bilateral, progress depth weekly"
          },
          {
            "label": "Step-ups",
            "sets": "3 x 15 reps each Low step initially (5 cm), increase gradually"
          },
          {
            "label": "Stationary Bike",
            "sets": "20 min ROM and cardiovascular - begin week 3 - 4"
          },
          {
            "label": "Calf Raises",
            "sets": "3 x 20 reps Bilateral, progress to single-leg"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Strengthening",
        "duration": "Month 2 - 3",
        "goals": [
          "0 - 120° ROM",
          "Functional strength",
          "Community ambulation",
          "Return to driving"
        ],
        "cautions": [
          "No high-impact sport (running, jumping) - check with surgeon",
          "Swimming and cycling recommended"
        ],
        "progressionMarkers": [
          "Full ROM",
          "Community walking 30+ min",
          "Functional independence"
        ],
        "exercises": [
          "Leg Press",
          "Step-downs",
          "Single-leg Balance",
          "Cycling outdoors",
          "Pool Walking"
        ],
        "exercisePlans": [
          {
            "label": "Leg Press",
            "sets": "3 x 15 reps Progressive load, 60 - 90° range"
          },
          {
            "label": "Step-downs",
            "sets": "3 x 15 reps Eccentric control, good hip-knee alignment"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 45 sec Eyes open then closed"
          },
          {
            "label": "Cycling outdoors",
            "sets": "30 min Low impact, excellent for ROM and strength"
          },
          {
            "label": "Pool Walking",
            "sets": "30 min Offloads joint - excellent for early strengthening"
          }
        ]
      }
    ]
  },
  "pcl_injury": {
    "sourceTitle": "PCL Tear - Conservative",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce effusion",
          "Quad activation",
          "Protect posterior capsule",
          "FWB with brace"
        ],
        "cautions": [
          "PCL brace with 0° extension stop",
          "No posterior tibial stress",
          "Avoid prone knee flexion"
        ],
        "progressionMarkers": [
          "Effusion resolved",
          "Quad activation full",
          "Pain ≤2/10 with activity"
        ],
        "exercises": [
          "Quad Sets",
          "SLR (flexion & extension)",
          "Leg Press (0 - 60° only)",
          "Stationary Bike (low resistance)"
        ],
        "exercisePlans": [
          {
            "label": "Quad Sets",
            "sets": "4 x 20 reps Quad dominance is protective for PCL - critical"
          },
          {
            "label": "SLR (flexion & extension)",
            "sets": "3 x 15 reps No hamstring-loaded SLR"
          },
          {
            "label": "Leg Press (0 - 60° only)",
            "sets": "3 x 15 reps Quad-dominant, avoid 90° - increases PCL stress"
          },
          {
            "label": "Stationary Bike (low resistance)",
            "sets": "20 min High seat, low resistance, quad emphasis"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive",
        "duration": "Week 4 - 12",
        "goals": [
          "Full ROM",
          "Quad strength 80% limb symmetry",
          "Functional gait",
          "Return to light activity"
        ],
        "cautions": [
          "Avoid heavy hamstring loading",
          "No deep squatting in early phase"
        ],
        "progressionMarkers": [
          "Symmetrical quad strength",
          "Normal gait",
          "No instability with daily tasks"
        ],
        "exercises": [
          "Leg Press (progressive range)",
          "Step-ups",
          "Mini Squats",
          "Hip strengthening",
          "Proprioception Training"
        ],
        "exercisePlans": [
          {
            "label": "Leg Press (progressive range)",
            "sets": "4 x 12 reps Increase to 90° gradually after week 8"
          },
          {
            "label": "Step-ups",
            "sets": "3 x 15 reps Quad-driven ascent and descent"
          },
          {
            "label": "Mini Squats",
            "sets": "3 x 20 reps Progress depth and load"
          },
          {
            "label": "Hip strengthening",
            "sets": "3 x 20 reps All planes - reduce knee joint load"
          },
          {
            "label": "Proprioception Training",
            "sets": "3 x 30 sec Single-leg balance, perturbation training"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Month 3 - 6",
        "goals": [
          "Full sport return",
          "Functional hop tests ≥90%",
          "Hamstring-to-quad ratio within normal limits"
        ],
        "cautions": [
          "Monitor for chronic posterior laxity",
          "May need functional brace for high-demand sport"
        ],
        "progressionMarkers": [
          "LSI ≥90%",
          "Pain-free sport participation",
          "Surgeon clearance"
        ],
        "exercises": [
          "Plyometrics"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics",
            "sets": "3 x 10 reps Bilateral first, then unilateral progression Sport-Specific Drills Full sessions Cutting, deceleration, change of direction"
          }
        ]
      }
    ]
  },
  "it_band_syndrome": {
    "sourceTitle": "Iliotibial Band Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Reduce Irritation",
        "duration": "Week 0 - 3",
        "goals": [
          "Reduce lateral knee pain",
          "Modify training load",
          "Address contributing factors"
        ],
        "cautions": [
          "Avoid 30° knee flexion range (impingement zone)",
          "Reduce running mileage 50%",
          "Avoid downhill running"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 with walking",
          "Reduce provocative running"
        ],
        "exercises": [
          "Foam Roll IT Band / Glutes",
          "Hip Abductor Strengthening (standing)",
          "Clamshell (band)"
        ],
        "exercisePlans": [
          {
            "label": "Foam Roll IT Band / Glutes",
            "sets": "2 x 2 min Release TFL and proximal IT band - not directly over knee"
          },
          {
            "label": "Hip Abductor Strengthening (standing)",
            "sets": "3 x 20 reps Key driver - weak glute med increases ITB tension"
          },
          {
            "label": "Clamshell (band)",
            "sets": "3 x 20 reps Hip ER strengthening"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Hip Strengthening",
        "duration": "Week 3 - 8",
        "goals": [
          "Glute strength symmetry",
          "Running tolerance increasing",
          "Biomechanical correction"
        ],
        "cautions": [
          "Monitor symptoms with each running session increase"
        ],
        "progressionMarkers": [
          "Running 30 min pain-free",
          "Single-leg squat controlled"
        ],
        "exercises": [
          "Single-leg Squat",
          "Lateral Band Walk",
          "Hip Thrust (heavy)"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Squat",
            "sets": "4 x 12 reps Control knee tracking - no valgus collapse"
          },
          {
            "label": "Lateral Band Walk",
            "sets": "3 x 20 steps Functional hip abductor loading"
          },
          {
            "label": "Hip Thrust (heavy)",
            "sets": "3 x 15 reps Glute max and med comprehensive loading Running Gait Retraining 5 - 10% cadence increase Reduces lateral knee stress - key intervention"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Running",
        "duration": "Week 8 - 16",
        "goals": [
          "Full training volume",
          "Symptom-free sport participation"
        ],
        "cautions": [
          "10% weekly mileage rule",
          "Maintain hip strengthening permanently"
        ],
        "progressionMarkers": [
          "Full training pain-free",
          "Race participation"
        ],
        "exercises": []
      }
    ]
  },
  "quadriceps_tendinopathy": {
    "sourceTitle": "Quadriceps Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading",
        "duration": "Week 0 - 4",
        "goals": [
          "Pain reduction",
          "Tendon loading via isometrics",
          "Load management"
        ],
        "cautions": [
          "Avoid jumping and plyometrics",
          "Reduce training load",
          "Avoid deep knee flexion"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 during isometrics",
          "VISA-P improving"
        ],
        "exercises": [
          "Isometric Leg Press (70° knee flexion)",
          "Isometric Wall Squat (60°)"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Leg Press (70° knee flexion)",
            "sets": "5 x 45 sec, 80% effort Immediate analgesic effect for quadriceps tendon"
          },
          {
            "label": "Isometric Wall Squat (60°)",
            "sets": "5 x 45 sec Alternative to leg press - same analgesic principle"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Tendon structural adaptation",
          "Quad strength",
          "Return to light activity"
        ],
        "cautions": [
          "No plyometrics until this phase complete",
          "24h pain rule"
        ],
        "progressionMarkers": [
          "VISA-P ≥60",
          "Heavy loading tolerated without spike"
        ],
        "exercises": [
          "Leg Press (heavy, slow)",
          "Hack Squat (slow tempo)",
          "Step-down (eccentric focus)"
        ],
        "exercisePlans": [
          {
            "label": "Leg Press (heavy, slow)",
            "sets": "4 x 6 reps, slow tempo 3-sec concentric, 4-sec eccentric"
          },
          {
            "label": "Hack Squat (slow tempo)",
            "sets": "4 x 6 reps Heavy slow resistance protocol"
          },
          {
            "label": "Step-down (eccentric focus)",
            "sets": "3 x 15 reps Slow eccentric - quad tendon loading"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 10 - 20",
        "goals": [
          "Plyometric tolerance",
          "Sport-specific jumping/landing",
          "Full return"
        ],
        "cautions": [
          "Gradual energy storage loading",
          "Monthly VISA-P monitoring"
        ],
        "progressionMarkers": [
          "VISA-P ≥80",
          "Sport demands met"
        ],
        "exercises": [
          "Drop Squat",
          "Squat Jump (bilateral then unilateral)"
        ],
        "exercisePlans": [
          {
            "label": "Drop Squat",
            "sets": "3 x 10 reps Fast loading - energy storage"
          },
          {
            "label": "Squat Jump (bilateral then unilateral)",
            "sets": "3 x 10 reps Progressive plyometric loading Sport Jumping/Landing Full drills Sport-specific demands - volleyball, basketball, etc."
          }
        ]
      }
    ]
  },
  "bursitis": {
    "sourceTitle": "Pes Anserine Bursitis",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Pes Anserine Bursitis",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "bakers_cyst": {
    "sourceTitle": "Baker's Cyst",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Baker's Cyst",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "tibial_plateau_fracture_rehab": {
    "sourceTitle": "Tibial Plateau Fracture (Post-op)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Tibial Plateau Fracture (Post-op)",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "osteoarthritis_flare": {
    "sourceTitle": "Hip Osteoarthritis (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Management & Education",
        "duration": "Weeks 0 - 8",
        "goals": [
          "Reduce pain and improve quality of life",
          "Comprehensive patient education - OA is manageable, not 'bone on bone inevitable surgery'",
          "Identify and modify pain-provoking activities while maintaining movement",
          "Establish walking and gentle exercise as primary long-term intervention"
        ],
        "cautions": [
          "Avoid high-impact loading (running, jumping) during acute pain flares",
          "Manage patient expectations - OA cannot be 'cured' conservatively but can be well-controlled",
          "Orthopaedic referral if severe pain, radiographic Kellgren-Lawrence Grade III - IV, or loss of function refractory to conservative treatment",
          "NSAIDs, topical diclofenac - appropriate adjunct; not a substitute for exercise"
        ],
        "progressionMarkers": [
          "Pain controlled to ≤4/10 during exercise",
          "Walking 20 min without significant pain increase",
          "Patient engaged with self-management education"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Weeks 8 - 24",
        "goals": [
          "Hip and quadriceps strength improvement - key for pain reduction and function in OA",
          "Improve walking speed, stair function, and community mobility",
          "Reduce pain and improve WOMAC and HOOS scores"
        ],
        "cautions": [
          "Pain should not exceed 5/10 during exercise (tolerable exertion level)",
          "Progress load gradually - OA cartilage has limited tolerance for rapid load increases"
        ],
        "progressionMarkers": [
          "Walking 45 min without limiting pain",
          "Stair use with reciprocal pattern and controlled descent",
          "WOMAC pain sub-score improved ≥30%"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Long-term Maintenance",
        "duration": "Month 6+",
        "goals": [
          "Lifelong self-management - exercise as medicine",
          "Sustain strength and function gains achieved in Phase 2",
          "Delay progression to THA through active lifestyle"
        ],
        "cautions": [
          "Exercise is safe and beneficial for hip OA - do not stop exercising during mild flares, modify intensity instead",
          "Annual review - monitor radiographic and functional progression"
        ],
        "exercises": [
          "Pain ≥7/10 despite"
        ],
        "exercisePlans": [
          {
            "label": "Pain ≥7/10 despite",
            "sets": "6 months optimal conservative management • Significant functional limitation in daily life • Radiographic Grade III - IV OA with clinical correlation • Zhang W et al. (2008). EULAR evidence-based recommendations for the diagnosis and management of hip OA. Ann Rheum Dis. • Fransen M et al. (2014). Exercise for osteoarthritis of the hip. Cochrane Database Syst Rev. • Bennell KL & Hinman RS. (2011). A review of the clinical evidence for exercise in osteoarthritis of the hip and knee. J Sci Med Sport. • National Institute for Health and Care Excellence. (2022). Osteoarthritis: care and management. NICE Guideline NG226."
          }
        ]
      }
    ]
  },
  "osgood_schlatter": {
    "sourceTitle": "Juvenile Osgood-Schlatter",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Management & Symptom Control",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Graduated Return",
        "duration": "Week 4 - 12",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Sport",
        "duration": "Week 12 - 20",
        "goals": [
          "Prevention of recurrence during subsequent growth spurts"
        ],
        "progressionMarkers": [
          "Gholve PA et al. (2007). Osgood-Schlatter syndrome. Curr Opin Pediatr.",
          "Hirano A et al. (2002). Magnetic resonance imaging of Osgood-Schlatter disease. Skeletal Radiol.",
          "Ladenhauf HN et al. (2020). Osgood-Schlatter disease: a 2020 update of a common knee condition in children. Curr Opin Pediatr.",
          "Smith JM & Bhimji SS. (2021). Osgood-Schlatter disease. StatPearls."
        ],
        "exercises": []
      }
    ]
  },
  "meniscectomy_rehab": {
    "sourceTitle": "Meniscectomy (Post-operative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Meniscectomy (Post-operative)",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "rotator_cuff_repair": {
    "sourceTitle": "Rotator Cuff Repair (Post-operative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Passive Motion",
        "duration": "Week 0 - 6",
        "goals": [
          "Protect repair",
          "Prevent stiffness",
          "PROM: 140° flexion, 40° ER",
          "Pain management"
        ],
        "cautions": [
          "Sling at all times except exercise",
          "No AROM",
          "No lifting or pushing",
          "No internal rotation stress"
        ],
        "progressionMarkers": [
          "PROM: 140° flexion, 40° ER at neutral",
          "Pain controlled at rest",
          "Surgeon clearance at 6 weeks"
        ],
        "exercises": [
          "Pendulum (Codman's) Exercises",
          "PROM Shoulder Flexion (supine)",
          "Therapist-assisted, pain-free range PROM ER (0° abduction)",
          "Elbow ROM & grip strength",
          "Scapular Retraction (isometric)"
        ],
        "exercisePlans": [
          {
            "label": "Pendulum (Codman's) Exercises",
            "sets": "3 x 2 min all planes Gravity-assisted distraction - no muscle activation"
          },
          {
            "label": "PROM Shoulder Flexion (supine)",
            "sets": "3 x 15 reps to tolerance"
          },
          {
            "label": "Therapist-assisted, pain-free range PROM ER (0° abduction)",
            "sets": "3 x 15 reps Elbow at side, cane-assisted to 40°"
          },
          {
            "label": "Elbow ROM & grip strength",
            "sets": "3 x 20 reps Maintain distal function while in sling"
          },
          {
            "label": "Scapular Retraction (isometric)",
            "sets": "3 x 10 reps, 5 sec hold Maintain scapular function"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Active Assisted & Early Active",
        "duration": "Week 6 - 12",
        "goals": [
          "AAROM → AROM",
          "Rotator cuff activation",
          "Scapular stabilisation",
          "Progress to 150° flexion"
        ],
        "cautions": [
          "No lifting >1 kg",
          "No reaching behind back",
          "Avoid painful arcs"
        ],
        "progressionMarkers": [
          "AROM: 150° flexion",
          "ER to 60°",
          "No painful arc"
        ],
        "exercises": [
          "Pulleys (AAROM flexion)",
          "Supine Active Flexion",
          "ER with band (light resistance)",
          "Scapular Push-up (wall)",
          "Side-lying ER",
          "Prone Y/T/W"
        ],
        "exercisePlans": [
          {
            "label": "Pulleys (AAROM flexion)",
            "sets": "3 x 20 reps Good arm assists - gradual range increase"
          },
          {
            "label": "Supine Active Flexion",
            "sets": "3 x 15 reps Gravity-eliminated initially, progress to against gravity"
          },
          {
            "label": "ER with band (light resistance)",
            "sets": "3 x 15 reps Elbow at side, slow controlled - infraspinatus/teres minor"
          },
          {
            "label": "Scapular Push-up (wall)",
            "sets": "3 x 15 reps Serratus anterior - critical for scapular upward rotation"
          },
          {
            "label": "Side-lying ER",
            "sets": "3 x 15 reps Light weight, focus on external rotators"
          },
          {
            "label": "Prone Y/T/W",
            "sets": "3 x 12 reps Scapular stabilisers - no weight initially"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Strengthening",
        "duration": "Month 3 - 6",
        "goals": [
          "Full ROM",
          "Rotator cuff strength 80% symmetry",
          "Functional overhead activities"
        ],
        "cautions": [
          "No heavy overhead pressing",
          "Progress load slowly",
          "Monitor for impingement signs"
        ],
        "progressionMarkers": [
          "Full ROM",
          "ER strength >70% uninvolved",
          "Functional overhead reach pain-free"
        ],
        "exercises": [
          "Shoulder Press (light weight)",
          "Lateral Raises",
          "Prone T/Y/W (with weights)",
          "TheraBand ER/IR (progressive)",
          "Push-up (modified → full)",
          "Pull-down (lat pulldown)"
        ],
        "exercisePlans": [
          {
            "label": "Shoulder Press (light weight)",
            "sets": "3 x 15 reps Begin below 90° and progress"
          },
          {
            "label": "Lateral Raises",
            "sets": "3 x 12 reps Thumbs up, scapular plane (30° forward of frontal)"
          },
          {
            "label": "Prone T/Y/W (with weights)",
            "sets": "3 x 12 reps each Progress from 0 kg to 2 - 4 kg"
          },
          {
            "label": "TheraBand ER/IR (progressive)",
            "sets": "3 x 20 reps Eccentric emphasis - tendon loading"
          },
          {
            "label": "Push-up (modified → full)",
            "sets": "3 x 15 reps Controlled, full scapular motion"
          },
          {
            "label": "Pull-down (lat pulldown)",
            "sets": "3 x 12 reps Wide grip, engage lats and posterior cuff"
          }
        ]
      },
      {
        "phaseNumber": 4,
        "label": "Return to Full Activity",
        "duration": "Month 6 - 12",
        "goals": [
          "Full strength symmetry",
          "Return to sport / heavy work",
          "Overhead sport clearance"
        ],
        "cautions": [
          "Throwing athletes: structured return-to-throw program"
        ],
        "progressionMarkers": [
          "Isokinetic strength ≥90% symmetry",
          "No pain with full demand",
          "Surgeon clearance"
        ],
        "exercises": [
          "Progressive Overhead Loading"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Overhead Loading",
            "sets": "4 x 10 reps Sport/work-specific movements Return-to-Throw Program (athletes) Structured stages 30 ft → 60 ft → 90 ft → full throw Sport-Specific Training Full sessions Swimming, throwing, racquet sports - progressive"
          }
        ]
      }
    ]
  },
  "shoulder_impingement": {
    "sourceTitle": "Calcific Tendinitis",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Calcific Tendinitis",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "frozen_shoulder": {
    "sourceTitle": "Frozen Shoulder (Adhesive Capsulitis)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Painful / Freezing",
        "duration": "Month 0 - 9",
        "goals": [
          "Pain management",
          "Maintain available ROM",
          "Prevent further stiffness",
          "Education"
        ],
        "cautions": [
          "Avoid aggressive stretching in painful phase - worsens symptoms",
          "Corticosteroid injection may be indicated"
        ],
        "progressionMarkers": [
          "Pain stability (not pain resolution)",
          "Maintaining available ROM"
        ],
        "exercises": [
          "Pendulums",
          "AAROM Flexion (cane)",
          "ER Stretching (gentle)",
          "Heat before exercise"
        ],
        "exercisePlans": [
          {
            "label": "Pendulums",
            "sets": "3 x 3 min all directions Pain relief and gentle distraction - key exercise"
          },
          {
            "label": "AAROM Flexion (cane)",
            "sets": "3 x 15 reps Good arm assists - go to comfortable range only"
          },
          {
            "label": "ER Stretching (gentle)",
            "sets": "3 x 30 sec Elbow at side, cane-assisted - no forcing"
          },
          {
            "label": "Heat before exercise",
            "sets": "10 min Reduce viscosity of synovial fluid - improve ROM"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Stiffness / Frozen",
        "duration": "Month 3 - 12",
        "goals": [
          "Progressively restore ROM",
          "Pain reducing",
          "Restore function for ADL"
        ],
        "cautions": [
          "Progressive stretching appropriate now pain reducing",
          "Gentle but consistent pressure"
        ],
        "progressionMarkers": [
          "Gaining ROM weekly",
          "Flexion >150°",
          "Functional daily activities improving"
        ],
        "exercises": [
          "Capsular Stretching (ER, IR, flexion)",
          "Sleeper Stretch (posterior capsule)",
          "Cross-body Stretch",
          "Pulleys",
          "Strengthening (pain-free range)"
        ],
        "exercisePlans": [
          {
            "label": "Capsular Stretching (ER, IR, flexion)",
            "sets": "3 x 60 sec each direction End-range hold, gentle over-pressure - consistent daily"
          },
          {
            "label": "Sleeper Stretch (posterior capsule)",
            "sets": "3 x 45 sec Key for posterior capsule tightness"
          },
          {
            "label": "Cross-body Stretch",
            "sets": "3 x 45 sec Horizontal adduction - posterior capsule"
          },
          {
            "label": "Pulleys",
            "sets": "3 x 20 reps Aggressive ROM - daily consistency is key"
          },
          {
            "label": "Strengthening (pain-free range)",
            "sets": "3 x 15 reps Band ER/IR, scapular exercises"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Thawing",
        "duration": "Month 12 - 18+",
        "goals": [
          "Full ROM restoration",
          "Full strength return",
          "Occupational/sport return"
        ],
        "cautions": [
          "ROM may not fully return to pre-injury - educate patient",
          "Continued maintenance stretching"
        ],
        "progressionMarkers": [
          "Full or near-full ROM",
          "Symmetrical strength",
          "Full functional return"
        ],
        "exercises": [
          "Progressive Strengthening",
          "Functional Overhead Training"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Strengthening",
            "sets": "4 x 10 reps All planes, progressive loading"
          },
          {
            "label": "Functional Overhead Training",
            "sets": "3 x 15 reps Work/sport-specific overhead movements"
          }
        ]
      }
    ]
  },
  "glenohumeral_dislocation": {
    "sourceTitle": "Posterior Shoulder Instability",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Posterior Shoulder Instability",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "ac_joint_sprain": {
    "sourceTitle": "AC Joint Sprain (Grade I-II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection",
        "duration": "Week 0 - 2",
        "goals": [
          "Pain control",
          "Protect AC ligaments",
          "Maintain shoulder function"
        ],
        "cautions": [
          "Sling for comfort 1 week",
          "No overhead reaching",
          "No heavy lifting"
        ],
        "progressionMarkers": [
          "Pain settling",
          "ROM recovering",
          "Sling removed"
        ],
        "exercises": [
          "Pendulums",
          "Elbow and wrist ROM"
        ],
        "exercisePlans": [
          {
            "label": "Pendulums",
            "sets": "3 x 2 min Gravity-assisted mobility"
          },
          {
            "label": "Elbow and wrist ROM",
            "sets": "3 x 20 reps Maintain distal function Isometric shoulder muscles (pain-"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "ROM & Early Strength",
        "duration": "Week 2 - 6",
        "goals": [
          "Full ROM",
          "AC joint stability",
          "Return to ADLs"
        ],
        "cautions": [
          "Avoid horizontal adduction (AC stress)",
          "Avoid full ROM quickly"
        ],
        "progressionMarkers": [
          "Full ROM",
          "No painful arc",
          "ADL independence"
        ],
        "exercises": [
          "AROM flexion, abduction (progressive)",
          "Rotator Cuff Strengthening (ER/IR)",
          "Scapular Stabilisation (Y/T/W)"
        ],
        "exercisePlans": [
          {
            "label": "AROM flexion, abduction (progressive)",
            "sets": "3 x 15 reps Pain-free range - increase weekly"
          },
          {
            "label": "Rotator Cuff Strengthening (ER/IR)",
            "sets": "3 x 15 reps Band exercises at elbow"
          },
          {
            "label": "Scapular Stabilisation (Y/T/W)",
            "sets": "3 x 12 reps Lower and mid trapezius priority"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 6 - 12",
        "goals": [
          "Full sport return",
          "Overhead sport tolerance",
          "Contact sport clearance"
        ],
        "cautions": [
          "Padded protection for contact sport",
          "Grade II may have long-term cosmetic bump - educate"
        ],
        "progressionMarkers": [
          "Full sport participation",
          "Strength symmetry ≥90%"
        ],
        "exercises": [
          "Progressive overhead strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Progressive overhead strengthening",
            "sets": "4 x 10 reps Below then above 90° Sport-Specific Upper Body Training Progressive Throwing, swimming, martial arts - gradual return"
          }
        ]
      }
    ]
  },
  "biceps_tendinopathy": {
    "sourceTitle": "Biceps Tendinopathy (Long Head)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Biceps Tendinopathy (Long Head)",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "labrum_tear": {
    "sourceTitle": "SLAP Lesion (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in SLAP Lesion (Conservative)",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "rotator_cuff": {
    "sourceTitle": "Supraspinatus Tear (Partial - Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Protection",
        "goals": [
          "Reduce pain and inflammation in Supraspinatus Tear (Partial - Conservative)",
          "Protect injured structure",
          "Maintain adjacent joint mobility",
          "Patient education"
        ],
        "cautions": [
          "Avoid aggravating movements",
          "Respect tissue healing timeline",
          "Monitor for worsening or red flags"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Activation (primary muscle group)",
          "Adjacent Joint ROM",
          "Gentle Aerobic Conditioning (pain-free mode)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Activation (primary muscle group)",
            "sets": "3 x 10 reps, 5 - 10 sec hold Sub-maximal - maintain activation without loading injured tissue"
          },
          {
            "label": "Adjacent Joint ROM",
            "sets": "3 x 20 reps Maintain mobility in joints proximal and distal to injury"
          },
          {
            "label": "Gentle Aerobic Conditioning (pain-free mode)",
            "sets": "20 min Bike, pool, or arm ergometer - based on injury site"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "20 min x 3 - 4/day Oedema and pain management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Subacute Strengthening",
        "goals": [
          "Progressive tissue loading",
          "Restore strength and ROM",
          "Normalise movement patterns",
          "Functional ADL independence"
        ],
        "cautions": [
          "Monitor 24h pain response",
          "Avoid compensatory movement patterns",
          "Progress load based on symptom response"
        ],
        "progressionMarkers": [
          "Strength ≥75% limb symmetry",
          "Full pain-free ROM",
          "Functional tasks independent"
        ],
        "exercises": [
          "Resistance Training (primary muscles)",
          "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
          "Functional Movement Training",
          "Flexibility / Mobility Work",
          "Cardiovascular Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Resistance Training (primary muscles)",
            "sets": "3 x 15 reps (light to moderate)"
          },
          {
            "label": "Concentric/eccentric loading - progress weekly Neuromuscular Control Exercises",
            "sets": "3 x 20 - 30 sec Balance and proprioception - single-leg or single-arm"
          },
          {
            "label": "Functional Movement Training",
            "sets": "3 x 12 reps Squat, hinge, push, pull - based on injury region"
          },
          {
            "label": "Flexibility / Mobility Work",
            "sets": "3 x 45 sec Address identified mobility deficits contributing to injury"
          },
          {
            "label": "Cardiovascular Conditioning",
            "sets": "30 min Progressively increase intensity toward pre-injury level"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport / Full Activity",
        "goals": [
          "Full strength symmetry ≥90%",
          "Sport/work-specific demands met",
          "Prevention education",
          "Self-management strategies"
        ],
        "cautions": [
          "10% weekly load increase rule",
          "Maintain long-term exercise program",
          "Re-injury risk counselling"
        ],
        "progressionMarkers": [
          "Functional tests ≥90% symmetry",
          "Psychological readiness confirmed",
          "Return to full unrestricted activity",
          "JOSPT Clinical Practice Guidelines - relevant condition-specific edition.",
          "Brukner & Khan Clinical Sports Medicine - 5th Ed (2017). McGraw-Hill.",
          "Magee DJ. Orthopedic Physical Assessment - 6th Ed (2014). Elsevier."
        ],
        "exercises": [
          "Plyometrics / Power Training",
          "Agility & Change of Direction"
        ],
        "exercisePlans": [
          {
            "label": "Plyometrics / Power Training",
            "sets": "3 x 10 reps Bilateral → unilateral progression"
          },
          {
            "label": "Agility & Change of Direction",
            "sets": "4 sets Speed progression - reactive cues added Strength Maintenance Program 2 - 3 x per week Maintain gains to prevent recurrence"
          }
        ]
      }
    ]
  },
  "ankle_sprain": {
    "sourceTitle": "Lateral Ankle Sprain (Grade I-II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "PEACE",
        "duration": "Day 0 - 3",
        "goals": [
          "Reduce swelling and pain",
          "Protect injured ligaments",
          "Begin early weight bearing"
        ],
        "cautions": [
          "PEACE protocol: Protect, Elevate, Avoid anti-inflammatories, Compress, Educate",
          "No passive stretching in first 72h"
        ],
        "progressionMarkers": [
          "Swelling reducing",
          "Pain ≤4/10 with WB",
          "Ready for LOVE phase"
        ],
        "exercises": [
          "Ankle Pumps",
          "Toe Curls / Marble pickups",
          "RICE"
        ],
        "exercisePlans": [
          {
            "label": "Ankle Pumps",
            "sets": "10 reps every hour Reduce swelling - start immediately"
          },
          {
            "label": "Toe Curls / Marble pickups",
            "sets": "3 x 20 reps Intrinsic foot muscle activation"
          },
          {
            "label": "RICE",
            "sets": "20 min every 2h Elevate above heart level Partial Weight Bearing (crutches if needed) As tolerated Pain-free loading is better than rest"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "LOVE & Early Rehab",
        "duration": "Day 3 - Week 4",
        "goals": [
          "FWB pain-free",
          "Restore ROM",
          "Begin proprioception training",
          "Normal gait"
        ],
        "cautions": [
          "Brace or taping for support",
          "Avoid inversion loading",
          "Pain guide"
        ],
        "progressionMarkers": [
          "FWB pain-free",
          "Normal gait",
          "Good balance on involved side"
        ],
        "exercises": [
          "Calf Raises (bilateral)",
          "Resistance Band Eversion",
          "Alphabet Tracing (AROM) 2 x each letter Full ankle ROM in all planes Single-leg Balance",
          "Heel-Toe Walking",
          "Stationary Bike"
        ],
        "exercisePlans": [
          {
            "label": "Calf Raises (bilateral)",
            "sets": "3 x 20 reps Full ROM, slow and controlled"
          },
          {
            "label": "Resistance Band Eversion",
            "sets": "3 x 20 reps Peroneal strengthening - critical for lateral stability"
          },
          {
            "label": "Alphabet Tracing (AROM) 2 x each letter Full ankle ROM in all planes Single-leg Balance",
            "sets": "3 x 30 sec Proprioception - eyes open then closed"
          },
          {
            "label": "Heel-Toe Walking",
            "sets": "3 x 15 m Gait retraining"
          },
          {
            "label": "Stationary Bike",
            "sets": "20 min Cardiovascular conditioning, ROM"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Strength & Sport Return",
        "duration": "Week 4 - 8",
        "goals": [
          "Full strength",
          "Sport-specific agility",
          "Hop tests symmetry",
          "Return to sport"
        ],
        "cautions": [
          "External support for 6 months for sport",
          "Monitor for re-sprain"
        ],
        "progressionMarkers": [
          "Single-leg hop symmetry ≥90%",
          "Balance ≤10% side difference",
          "Confident with sport demands"
        ],
        "exercises": [
          "Single-leg Calf Raises",
          "Plyometric Hopping (bilateral then unilateral)",
          "Lateral Band Walk",
          "Agility Drills",
          "Jump Rope"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises",
            "sets": "4 x 15 reps Full ROM, progressive load - eccentric phase focus"
          },
          {
            "label": "Plyometric Hopping (bilateral then unilateral)",
            "sets": "3 x 10 reps Sagittal then frontal then multi-directional"
          },
          {
            "label": "Lateral Band Walk",
            "sets": "3 x 20 steps each Peroneal strength and functional stability"
          },
          {
            "label": "Agility Drills",
            "sets": "4 sets Shuttle runs, T-drill, figure-8"
          },
          {
            "label": "Jump Rope",
            "sets": "3 x 2 min Bilateral then unilateral - ankle loading Sport-Specific Training Progressive return Cutting, pivoting, sport demands"
          }
        ]
      }
    ]
  },
  "achilles_tendinopathy": {
    "sourceTitle": "Achilles Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading",
        "duration": "Week 0 - 4",
        "goals": [
          "Pain reduction",
          "Tendon loading tolerance",
          "Identify and modify contributing factors"
        ],
        "cautions": [
          "Avoid stretching Achilles in reactive phase",
          "Modify training load",
          "Heel raise in shoe"
        ],
        "progressionMarkers": [
          "Pain ≤4/10 during isometrics",
          "Morning stiffness <10 min",
          "VISA-A improving"
        ],
        "exercises": [
          "Isometric Calf Holds (knee straight)",
          "Isometric Calf Holds (knee bent 30°)",
          "Bike / Swimming"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Calf Holds (knee straight)",
            "sets": "5 x 45 sec, 70 - 80% effort Standing calf raise held - immediate analgesic effect"
          },
          {
            "label": "Isometric Calf Holds (knee bent 30°)",
            "sets": "5 x 45 sec Loads soleus predominantly"
          },
          {
            "label": "Bike / Swimming",
            "sets": "30 min Maintain cardiovascular fitness without Achilles load"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 8",
        "goals": [
          "Tendon structural adaptation",
          "Strength - gastrocnemius and soleus",
          "Eccentric loading"
        ],
        "cautions": [
          "Monitor 24h pain response - guide load",
          "Use pain monitoring model"
        ],
        "progressionMarkers": [
          "VISA-A ≥60",
          "Heavy loading tolerated",
          "Morning stiffness minimal"
        ],
        "exercises": [
          "Double-leg Calf Raises (slow)",
          "Single-leg Eccentric Calf Drops",
          "Single-leg Eccentric Calf Drops (knee bent)",
          "Seated Calf Raise (weight)",
          "Hip and Glute Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Double-leg Calf Raises (slow)",
            "sets": "4 x 6 reps, 3-sec up / 4-sec down Heavy slow resistance - gold standard for tendinopathy"
          },
          {
            "label": "Single-leg Eccentric Calf Drops",
            "sets": "3 x 15 reps - knee straight Gastrocnemius - Alfredson protocol adapted"
          },
          {
            "label": "Single-leg Eccentric Calf Drops (knee bent)",
            "sets": "3 x 15 reps Soleus protocol - critical component"
          },
          {
            "label": "Seated Calf Raise (weight)",
            "sets": "4 x 12 reps Isolate soleus - heavy loading"
          },
          {
            "label": "Hip and Glute Strengthening",
            "sets": "3 x 15 reps Reduce Achilles load via proximal control"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Energy Storage & Return to Run",
        "duration": "Week 8 - 16",
        "goals": [
          "Running tolerance",
          "Plyometric capacity",
          "Return to sport"
        ],
        "cautions": [
          "10% weekly mileage rule",
          "Avoid speed training until volume established"
        ],
        "progressionMarkers": [
          "VISA-A ≥80",
          "Running 30 min pain-free",
          "Sport demands met"
        ],
        "exercises": [
          "Pogo Hops (bilateral)",
          "Single-leg Bounding"
        ],
        "exercisePlans": [
          {
            "label": "Pogo Hops (bilateral)",
            "sets": "3 x 20 reps Rapid energy storage in tendon - fast elastic rebound"
          },
          {
            "label": "Single-leg Bounding",
            "sets": "3 x 10 reps Eccentric + energy storage loading Walk-Jog-Run Progression Stage program Start 1:2 walk:run ratio, progress weekly Sport-Specific Drills Progressive sessions Cutting, jumping, acceleration/deceleration"
          }
        ]
      }
    ]
  },
  "plantar_fasciitis": {
    "sourceTitle": "Plantar Fasciitis",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Pain Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce morning pain",
          "Load management",
          "Intrinsic foot strengthening"
        ],
        "cautions": [
          "Avoid barefoot walking on hard surfaces",
          "Night splint if severe morning pain",
          "Orthotic support"
        ],
        "progressionMarkers": [
          "Morning pain <4/10",
          "First-step pain reducing"
        ],
        "exercises": [
          "Plantar Fascia Stretch (intrinsic)",
          "Calf Stretching (gastrocnemius)",
          "Towel / Marble Scrunches",
          "Short Foot Exercise",
          "Ice Massage"
        ],
        "exercisePlans": [
          {
            "label": "Plantar Fascia Stretch (intrinsic)",
            "sets": "3 x 30 sec each foot Pull toes back before stepping - pre-"
          },
          {
            "label": "Calf Stretching (gastrocnemius)",
            "sets": "3 x 45 sec each Knee straight - reduce tension on fascia"
          },
          {
            "label": "Towel / Marble Scrunches",
            "sets": "3 x 20 reps Intrinsic foot strength - key long-term solution"
          },
          {
            "label": "Short Foot Exercise",
            "sets": "3 x 20 reps, 5 sec hold Arch activation - dome the foot without curling toes"
          },
          {
            "label": "Ice Massage",
            "sets": "10 min Frozen water bottle rolling - post activity"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 4 - 10",
        "goals": [
          "Calf and intrinsic foot strength",
          "Load tolerance for walking",
          "Address contributing factors (hip, knee)"
        ],
        "cautions": [
          "Progress load based on pain response",
          "Avoid barefoot plyometrics"
        ],
        "progressionMarkers": [
          "Walking 30 min pain-free",
          "Calf raise symmetrical"
        ],
        "exercises": [
          "Calf Raises (single-leg, heavy)",
          "Foot Doming",
          "Hip Abductor & Glute Strengthening",
          "Toe Spread & Control",
          "Step-ups"
        ],
        "exercisePlans": [
          {
            "label": "Calf Raises (single-leg, heavy)",
            "sets": "4 x 15 reps - eccentric phase emphasis Slow 4-sec lowering - loads plantar fascia progressively"
          },
          {
            "label": "Foot Doming",
            "sets": "3 x 20 reps, hold 5 sec Short foot - activates plantar intrinsics"
          },
          {
            "label": "Hip Abductor & Glute Strengthening",
            "sets": "3 x 15 reps Reduces excessive pronation stress on fascia"
          },
          {
            "label": "Toe Spread & Control",
            "sets": "3 x 20 reps Hallux and lesser toe control - foot stability"
          },
          {
            "label": "Step-ups",
            "sets": "3 x 15 reps each Functional lower limb loading"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Running",
        "duration": "Week 10 - 20",
        "goals": [
          "Running tolerance",
          "Return to sport",
          "Long-term self-management"
        ],
        "cautions": [
          "No speed work until volume established",
          "Footwear review",
          "Maintain strengthening long-term"
        ],
        "progressionMarkers": [
          "Running 30 min pain-free",
          "Morning pain <2/10",
          "Return to sport"
        ],
        "exercises": [
          "Walk-Run Progression Stage program Start 1:3 walk:run, progress every",
          "Plyometric Hopping"
        ],
        "exercisePlans": [
          {
            "label": "Walk-Run Progression Stage program Start 1:3 walk:run, progress every",
            "sets": "2 weeks"
          },
          {
            "label": "Plyometric Hopping",
            "sets": "3 x 10 reps Bilateral first - monitor plantar fascia response Running Gait Retraining If indicated Increase cadence 5 - 10% to reduce load"
          }
        ]
      }
    ]
  },
  "ankle_fracture_rehab": {
    "sourceTitle": "Ankle Fracture (Post-immobilisation)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Post-Cast Restoration",
        "duration": "Week 0 - 4 post-cast",
        "goals": [
          "Restore ankle ROM",
          "Reduce oedema",
          "Begin WB progression",
          "Gait retraining"
        ],
        "cautions": [
          "Follow surgeon WB status",
          "Monitor wound if ORIF",
          "No inversion loading if fibula fracture"
        ],
        "progressionMarkers": [
          "FWB pain-free",
          "Dorsiflexion improving",
          "No significant oedema"
        ],
        "exercises": [
          "Ankle ROM (AROM all planes)",
          "Ankle Pumps Every hour",
          "Calf Raises (bilateral, seated)",
          "Pool Walking"
        ],
        "exercisePlans": [
          {
            "label": "Ankle ROM (AROM all planes)",
            "sets": "3 x 20 reps each direction Alphabet tracing - restore dorsiflexion priority"
          },
          {
            "label": "Ankle Pumps Every hour",
            "sets": "20 reps Oedema management - elevation between sessions"
          },
          {
            "label": "Calf Raises (bilateral, seated)",
            "sets": "3 x 20 reps Begin gravity-eliminated, progress"
          },
          {
            "label": "Pool Walking",
            "sets": "20 min Offloaded WB - excellent early rehabilitation"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 4 - 10",
        "goals": [
          "Full ROM",
          "Calf and peroneal strength",
          "Normal gait without device",
          "Stairs"
        ],
        "cautions": [
          "No running until full WB and ROM",
          "Monitor hardware comfort (ORIF cases)"
        ],
        "progressionMarkers": [
          "Full ROM",
          "Single-leg calf raises 15 reps",
          "Stairs independently"
        ],
        "exercises": [
          "Calf Raises (standing bilateral)",
          "Peroneal Strengthening (band eversion)",
          "Single-leg Balance",
          "Step-ups and Step-downs",
          "Stationary Bike"
        ],
        "exercisePlans": [
          {
            "label": "Calf Raises (standing bilateral)",
            "sets": "3 x 20 reps Full range - toe raise focus"
          },
          {
            "label": "Peroneal Strengthening (band eversion)",
            "sets": "3 x 20 reps Lateral stability restoration"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 30 sec Proprioception retraining - progress surface"
          },
          {
            "label": "Step-ups and Step-downs",
            "sets": "3 x 15 reps Functional loading - eccentric control"
          },
          {
            "label": "Stationary Bike",
            "sets": "30 min Cardiovascular and ROM"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 10 - 20",
        "goals": [
          "Running",
          "Full sport return",
          "Single-leg hop symmetry"
        ],
        "cautions": [
          "X-ray confirmed healing before high-impact",
          "Footwear support"
        ],
        "progressionMarkers": [
          "Hop test LSI ≥90%",
          "No pain with full activity",
          "Surgeon clearance"
        ],
        "exercises": [
          "Single-leg Calf Raises",
          "Plyometrics",
          "Agility Drills"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises",
            "sets": "4 x 15 reps eccentric Full load - symmetry target Jog-Run Progression Stage program Begin when FWB pain-free and strength >80%"
          },
          {
            "label": "Plyometrics",
            "sets": "3 x 10 reps Bilateral → unilateral, sagittal → multi-"
          },
          {
            "label": "Agility Drills",
            "sets": "3 sets Sport-specific cutting and direction changes"
          }
        ]
      }
    ]
  },
  "peroneal_tendinopathy": {
    "sourceTitle": "Peroneal Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading & Load Reduction",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce lateral ankle and peroneal pain",
          "Tendon loading via isometrics - analgesic effect",
          "Identify and modify provocative activities",
          "Patient education on tendon continuum model"
        ],
        "cautions": [
          "Avoid stretching peroneal tendons in reactive",
          "phase",
          "Reduce running mileage by 50%",
          "Avoid inversion stress loading",
          "Monitor for subluxation (snap over fibula)"
        ],
        "progressionMarkers": [
          "Pain £3/10 during isometrics",
          "Morning stiffness <15 min",
          "VISA-P (adapted) score improving"
        ],
        "exercises": [
          "Isometric Eversion (band, mid-range)",
          "Isometric Plantarflexion (wall)",
          "provoking pain Single-leg Balance (stable surface)",
          "Bike / Swimming"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Eversion (band, mid-range)",
            "sets": "5 x 45 sec, 70 - 80% effort Foot on floor, push outward against fixed"
          },
          {
            "label": "Isometric Plantarflexion (wall)",
            "sets": "5 x 45 sec Maintain tendon activation without"
          },
          {
            "label": "provoking pain Single-leg Balance (stable surface)",
            "sets": "3 x 45 sec Proprioceptive loading with minimal tendon"
          },
          {
            "label": "Bike / Swimming",
            "sets": "30 min Maintain cardiovascular fitness - low peroneal load"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Tendon structural adaptation via progressive",
          "loading",
          "Peroneus longus and brevis strength symmetry",
          "Restore normal ankle biomechanics"
        ],
        "cautions": [
          "Avoid plyometrics and sprinting",
          "Apply 24h pain rule - guide load progression",
          "Monitor for tendon subluxation with loading"
        ],
        "progressionMarkers": [
          "Heavy loading tolerated without 24h pain spike",
          "Eversion strength >75% symmetry",
          "Ready for plyometric introduction"
        ],
        "exercises": [
          "Eversion with Resistance Band (slow tempo)",
          "standard for tendinopathy Single-leg Calf Raises (eversion bias)",
          "Resisted Plantarflexion/Eversion (Theraband)",
          "Step-up with Lateral Load",
          "Single-leg Balance (foam)"
        ],
        "exercisePlans": [
          {
            "label": "Eversion with Resistance Band (slow tempo)",
            "sets": "4 x 12 reps, 3-sec concentric / 4-sec eccentric Heavy slow resistance protocol - gold"
          },
          {
            "label": "standard for tendinopathy Single-leg Calf Raises (eversion bias)",
            "sets": "4 x 12 reps, slow eccentric Roll off the lateral border of foot at top -"
          },
          {
            "label": "Resisted Plantarflexion/Eversion (Theraband)",
            "sets": "3 x 15 reps Combined motion - functional peroneal"
          },
          {
            "label": "Step-up with Lateral Load",
            "sets": "3 x 12 reps each Functional closed chain peroneal activation"
          },
          {
            "label": "Single-leg Balance (foam)",
            "sets": "3 x 45 sec Proprioception progression - unstable surface"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 10 - 20",
        "goals": [
          "Full plyometric and cutting tolerance",
          "Sport-specific ankle loading",
          "Eversion strength symmetry ³90%",
          "Full return to running and sport"
        ],
        "cautions": [
          "10% weekly mileage increase rule",
          "Maintain lateral ankle brace for first 4 - 6 weeks of",
          "sport return",
          "Monitor for recurrence of snap/subluxation"
        ],
        "progressionMarkers": [
          "Hop test LSI ³90%",
          "Running 30 min pain-free",
          "Sport-specific demands met without pain",
          "Dombek MF et al. (2003). Peroneal tendon tears: a retrospective review. J Foot Ankle Surg.",
          "Roster B et al. (2016). Peroneal tendon tears with and without ankle instability. Foot Ankle Int.",
          "Raikin SM et al. (2013). Peroneal tendon injuries. J Bone Joint Surg Am.",
          "Cook JL & Purdam CR. (2009). Is tendon pathology a continuum? BJSM."
        ],
        "exercises": [
          "Lateral Bounds (bilateral → unilateral)",
          "peroneal control Agility Ladder (lateral patterns)"
        ],
        "exercisePlans": [
          {
            "label": "Lateral Bounds (bilateral → unilateral)",
            "sets": "3 x 10 reps each Energy storage loading - land softly with"
          },
          {
            "label": "peroneal control Agility Ladder (lateral patterns)",
            "sets": "3 x 4 sets Reactive ankle loading in multiple planes Walk-Jog-Run Progression Stage program Begin week 10 if strength criteria met - straight then curves Sport-Specific Cutting and Pivoting Progressive sessions Controlled introduction of change-of-direction loads Strength Maintenance Program 2 - 3 x per week Maintain eccentric peroneal strength to prevent recurrence"
          }
        ]
      }
    ]
  },
  "posterior_tibial_tendon_dysfunction": {
    "sourceTitle": "Posterior Tibial Tendon Dysfunction (PTTD)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute / Offloading",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce pain and inflammation along medial",
          "ankle",
          "Support arch via orthotic or CAM boot (Stage II)",
          "Maintain tibialis posterior activation without",
          "overload",
          "Patient education on flatfoot progression"
        ],
        "cautions": [
          "Stage II+: CAM boot or UCBL orthosis for 4 - 6",
          "weeks",
          "Avoid barefoot walking on hard surfaces",
          "No heel raises on affected side in reactive phase",
          "Monitor for worsening arch collapse (too far",
          "lateral heel)"
        ],
        "progressionMarkers": [
          "Pain £3/10 with weight bearing",
          "Swelling resolving",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Isometric Tibialis Posterior (arch doming)",
          "Seated Calf Raises (bilateral)",
          "Ankle Pumps & AROM",
          "Pool Walking / Hydrotherapy"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Tibialis Posterior (arch doming)",
            "sets": "3 x 10 reps, 10 sec hold Short foot exercise - dome arch without"
          },
          {
            "label": "Seated Calf Raises (bilateral)",
            "sets": "3 x 20 reps Low load - avoid full single-leg load in"
          },
          {
            "label": "Ankle Pumps & AROM",
            "sets": "3 x 20 reps each Maintain ankle mobility and reduce oedema"
          },
          {
            "label": "Pool Walking / Hydrotherapy",
            "sets": "20 min Offloaded functional walking - excellent early option"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Restore tibialis posterior strength and endurance",
          "Single-leg heel raise symmetry",
          "Normalise gait mechanics",
          "Reduce arch collapse with functional tasks"
        ],
        "cautions": [
          "Avoid plyometrics and high-impact running",
          "Continue orthotic support during loading",
          "Monitor 24h pain response after each session"
        ],
        "progressionMarkers": [
          "10 single-leg heel raises without pain",
          "Arch maintains height with single-leg stance",
          "Normal gait on flat surfaces"
        ],
        "exercises": [
          "Single-leg Heel Raise (eccentric focus)",
          "PTTD Tibialis Posterior Resistance (band)",
          "TP Short Foot / Arch Doming",
          "Step-up with Arch Control",
          "height Single-leg Balance (arch awareness)",
          "Hip Abductor & Glute Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Heel Raise (eccentric focus)",
            "sets": "4 x 15 reps, slow 4-sec lowering Eccentric tibialis posterior loading - key"
          },
          {
            "label": "PTTD Tibialis Posterior Resistance (band)",
            "sets": "3 x 20 reps Inversion + plantarflexion combined -"
          },
          {
            "label": "TP Short Foot / Arch Doming",
            "sets": "3 x 20 reps, 5 sec hold Activate intrinsic foot muscles - support"
          },
          {
            "label": "Step-up with Arch Control",
            "sets": "3 x 15 reps each Functional loading with cue to maintain arch"
          },
          {
            "label": "height Single-leg Balance (arch awareness)",
            "sets": "3 x 45 sec Maintain arch position - progress to"
          },
          {
            "label": "Hip Abductor & Glute Strengthening",
            "sets": "3 x 15 reps Reduce tibial internal rotation - reduce TP tendon stress"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Full single-leg calf raise symmetry (³25 reps)",
          "Return to running and sport",
          "Long-term arch support and self-management"
        ],
        "cautions": [
          "Continued orthotic use for 12+ months",
          "post-rehab",
          "Avoid barefoot sport on hard surfaces long-term",
          "Re-assess for surgical referral if Stage III - IV",
          "(rigid flatfoot)"
        ],
        "progressionMarkers": [
          "Single-leg heel raise ³25 reps without pain",
          "Running 30 min pain-free",
          "Full sport participation without arch pain",
          "Myerson MS. (1997). Adult acquired flatfoot deformity. J Bone Joint Surg.",
          "Kulig K et al. (2009). Effect of orthotics and midsole hardness on pain and function in PTTD. Foot Ankle Int.",
          "Alvarez RG et al. (2006). Conservative management in posterior tibial tendon dysfunction. Foot Ankle Int.",
          "Ross MH et al. (2017). Exercise for posterior tibial tendon dysfunction: a systematic review. BMC Musculoskelet Disord."
        ],
        "exercises": [
          "Single-leg Calf Raises (progressive load)",
          "Plyometric Hopping (sagittal then frontal)"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises (progressive load)",
            "sets": "4 x 20 reps Add backpack weight when bodyweight tolerated - symmetry goal Walk-Run Progression Stage program, 10% weekly Begin when 20 single-leg raises pain-free"
          },
          {
            "label": "Plyometric Hopping (sagittal then frontal)",
            "sets": "3 x 10 reps Bilateral first - monitor arch and pain response Sport-Specific Drills Progressive sessions Cutting, pivoting - with orthotic support Strength Maintenance 2 - 3 x per week Eccentric heel raises lifelong to prevent recurrence"
          }
        ]
      }
    ]
  },
  "sinus_tarsi_syndrome": {
    "sourceTitle": "Sinus Tarsi Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Protection",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce pain in lateral hindfoot (sinus tarsi region)",
          "Control subtalar joint irritation",
          "Protect ligamentous structures",
          "Patient education - often post-ankle sprain",
          "sequela"
        ],
        "cautions": [
          "Avoid inversion loading and uneven terrain",
          "Lateral wedge orthosis or taping to reduce",
          "subtalar stress",
          "No running until pain £3/10 with walking",
          "Consider corticosteroid injection if conservative",
          "measures fail at 6 weeks"
        ],
        "progressionMarkers": [
          "Pain £3/10 with walking on flat surface",
          "Swelling in sinus tarsi region reducing",
          "Ready for progressive loading"
        ],
        "exercises": [
          "Ankle AROM (pain-free range)",
          "forced inversion Intrinsic Foot Strengthening (towel scrunches)",
          "Single-leg Balance (stable)",
          "Cryotherapy / Compression"
        ],
        "exercisePlans": [
          {
            "label": "Ankle AROM (pain-free range)",
            "sets": "3 x 20 reps each direction Dorsiflex, plantarflex, eversion - avoid"
          },
          {
            "label": "forced inversion Intrinsic Foot Strengthening (towel scrunches)",
            "sets": "3 x 20 reps Maintain foot muscle activation while"
          },
          {
            "label": "Single-leg Balance (stable)",
            "sets": "3 x 30 sec Proprioceptive activation - avoid inversion"
          },
          {
            "label": "Cryotherapy / Compression",
            "sets": "15 min x 3 - 4/day Sinus tarsi oedema and inflammation management"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 4 - 10",
        "goals": [
          "Restore peroneal and tibialis posterior strength",
          "Improve subtalar and midfoot stability",
          "Normalise gait mechanics",
          "Proprioception restoration"
        ],
        "cautions": [
          "Avoid deep inversion stretches",
          "Progress surfaces gradually - monitor subtalar",
          "pain",
          "Use taping/brace for sport activities"
        ],
        "progressionMarkers": [
          "Walking 30 min pain-free",
          "Single-leg balance ³45 sec on foam",
          "Normal gait without pain on stairs"
        ],
        "exercises": [
          "Peroneal Eversion (band)",
          "subtalar control Calf Raises (bilateral then unilateral)",
          "Short Foot / Arch Doming",
          "Single-leg Balance (foam pad)",
          "Step-up and Step-down",
          "Hip and Glute Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Peroneal Eversion (band)",
            "sets": "3 x 20 reps Lateral stabiliser strengthening - key for"
          },
          {
            "label": "subtalar control Calf Raises (bilateral then unilateral)",
            "sets": "3 x 20 reps Full ROM - maintain subtalar neutral"
          },
          {
            "label": "Short Foot / Arch Doming",
            "sets": "3 x 20 reps Intrinsic support for midtarsal stability"
          },
          {
            "label": "Single-leg Balance (foam pad)",
            "sets": "3 x 45 sec Subtalar proprioception - progress to"
          },
          {
            "label": "Step-up and Step-down",
            "sets": "3 x 15 reps each Functional closed chain loading in"
          },
          {
            "label": "Hip and Glute Strengthening",
            "sets": "3 x 15 reps Reduce excessive pronation forces through the subtalar joint"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 10 - 20",
        "goals": [
          "Return to running and sport",
          "Full confidence on uneven terrain",
          "Long-term recurrence prevention"
        ],
        "cautions": [
          "Maintain orthotic support for running long-term",
          "Gradual return to trail/uneven terrain",
          "10% weekly mileage rule"
        ],
        "progressionMarkers": [
          "Running 30 min on flat, pain-free",
          "Hop test LSI ³90%",
          "Return to full sport without lateral hindfoot pain",
          "Pisani G. (1994). Peritalar instability. Chir Organi Mov.",
          "Kuwada GT. (1994). Sinus tarsi syndrome: a review of the literature. J Foot Ankle Surg.",
          "Klein MA & Spreitzer AM. (1993). MR imaging of the tarsal sinus and canal. Radiology.",
          "Lee KB et al. (2008). Subtalar arthroscopy for sinus tarsi syndrome. Arthroscopy."
        ],
        "exercises": [
          "Lateral Agility Drills",
          "sinus tarsi pain Plyometric Hopping (bilateral → unilateral)",
          "Sport-Specific Training Progressive sessions Full sport with ankle support until"
        ],
        "exercisePlans": [
          {
            "label": "Lateral Agility Drills",
            "sets": "3 x 4 sets Controlled direction changes - monitor"
          },
          {
            "label": "sinus tarsi pain Plyometric Hopping (bilateral → unilateral)",
            "sets": "3 x 10 reps Gradual energy storage loading"
          },
          {
            "label": "Sport-Specific Training Progressive sessions Full sport with ankle support until",
            "sets": "6 months post-symptom onset"
          }
        ]
      }
    ]
  },
  "jones_fracture_rehab": {
    "sourceTitle": "5th Metatarsal Fracture (Jones Fracture)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection / Immobilisation",
        "duration": "Week 0 - 6",
        "goals": [
          "Protect zone II fracture healing (poor blood",
          "supply region)",
          "NWB or TTWB per surgeon protocol",
          "Maintain proximal fitness and strength",
          "DVT prevention"
        ],
        "cautions": [
          "NWB mandatory - Jones fracture has high",
          "non-union risk",
          "CAM boot or short-leg cast per surgeon",
          "No inversion or lateral foot loading",
          "Surgical fixation may be indicated in athletes -",
          "follow post-op protocol"
        ],
        "progressionMarkers": [
          "Radiographic evidence of healing (week 6 - 8 X-ray)",
          "Surgeon clearance for weight bearing",
          "Pain £3/10 at rest"
        ],
        "exercises": [
          "upper body weights Stationary Bike (unaffected leg)",
          "Hip Strengthening (side-lying)"
        ],
        "exercisePlans": [
          {
            "label": "upper body weights Stationary Bike (unaffected leg)",
            "sets": "20 min Cardiovascular maintenance - no foot"
          },
          {
            "label": "Hip Strengthening (side-lying)",
            "sets": "3 x 20 reps Prevent deconditioning - maintain proximal strength"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Weight Bearing",
        "duration": "Week 6 - 12",
        "goals": [
          "FWB progression over 2 - 4 weeks",
          "Restore ankle and foot ROM",
          "Calf and peroneal strengthening",
          "Normalise gait pattern"
        ],
        "cautions": [
          "Progress WB based on pain AND radiographic",
          "healing",
          "Avoid barefoot walking until full FWB in shoes",
          "Monitor for refracture - use lateral support",
          "footwear"
        ],
        "progressionMarkers": [
          "FWB in shoe without pain",
          "Full ankle ROM restored",
          "Radiographic healing confirmed"
        ],
        "exercises": [
          "Pool Walking (aquatic WB)",
          "permitted Ankle AROM (all planes)",
          "Bilateral Calf Raises",
          "Peroneal Strengthening (band)",
          "II Single-leg Balance (stable)"
        ],
        "exercisePlans": [
          {
            "label": "Pool Walking (aquatic WB)",
            "sets": "20 min Offloaded weight bearing - begin when"
          },
          {
            "label": "permitted Ankle AROM (all planes)",
            "sets": "3 x 20 reps each Restore dorsiflexion, plantarflexion,"
          },
          {
            "label": "Bilateral Calf Raises",
            "sets": "3 x 20 reps Begin when FWB pain-free - progress"
          },
          {
            "label": "Peroneal Strengthening (band)",
            "sets": "3 x 20 reps Restore lateral foot stabilisers - protect"
          },
          {
            "label": "II Single-leg Balance (stable)",
            "sets": "3 x 30 sec Proprioception restoration - when FWB tolerated"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 12 - 20",
        "goals": [
          "Return to running and sport",
          "Full foot strength symmetry",
          "Hop test symmetry ³90%"
        ],
        "cautions": [
          "No sprint or plyometric loading until 12 weeks",
          "minimum",
          "Athlete return to sport may require 16 - 20 weeks",
          "Consider carbon fibre plate insole for 6 months",
          "post-return"
        ],
        "progressionMarkers": [
          "Hop test LSI ³90%",
          "Running 30 min pain-free",
          "Radiographic union confirmed",
          "Jones R. (1902). Fracture of the base of the fifth metatarsal bone by indirect violence. Ann Surg.",
          "Porter DA et al. (2005). Fifth metatarsal Jones fractures in the athlete. Foot Ankle Int.",
          "Japjec M et al. (2015). Treatment of proximal fifth metatarsal fractures. Injury.",
          "Lareau CR & Hsu AR. (2015). Return to sport after Jones fracture fixation in NFL players. Foot Ankle Int."
        ],
        "exercises": [
          "Single-leg Calf Raises",
          "Lateral Band Walks",
          "refracture zone Plyometric Hopping (bilateral → unilateral)"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises",
            "sets": "4 x 15 reps Full ROM eccentric emphasis - symmetry target before running Walk-Run Progression Stage program Begin week 12 with surgeon clearance -"
          },
          {
            "label": "Lateral Band Walks",
            "sets": "3 x 20 steps Peroneal and lateral foot stability - protect"
          },
          {
            "label": "refracture zone Plyometric Hopping (bilateral → unilateral)",
            "sets": "3 x 10 reps Bilateral first - monitor lateral foot pain response Sport-Specific Drills Progressive sessions Cutting, pivoting - with carbon fibre plate insole support"
          }
        ]
      }
    ]
  },
  "ankle_fracture_orif_rehab": {
    "sourceTitle": "Ankle Fracture ORIF (Post-operative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection",
        "duration": "Week 0 - 6",
        "goals": [
          "Wound healing and oedema management",
          "NWB per surgeon protocol",
          "Prevent DVT",
          "Maintain proximal strength and cardiovascular",
          "fitness"
        ],
        "cautions": [
          "Strict NWB unless surgeon permits TTWB",
          "Monitor wound for signs of infection",
          "No ankle ROM exercises until surgeon clearance",
          "(typically week 2)",
          "Anticoagulation per medical team - DVT risk",
          "high"
        ],
        "progressionMarkers": [
          "Wound healed, sutures removed",
          "Surgeon clearance for PWB/FWB at 6-week review",
          "Pain £3/10 at rest"
        ],
        "exercises": [
          "Ankle Pumps (within boot)",
          "Quad Sets & SLR",
          "maintain fitness Hip Strengthening (unaffected + affected side)"
        ],
        "exercisePlans": [
          {
            "label": "Ankle Pumps (within boot)",
            "sets": "10 reps every hour Immediate post-op - DVT prevention and"
          },
          {
            "label": "Quad Sets & SLR",
            "sets": "3 x 20 reps Maintain lower limb muscle activation while Upper Body Conditioning As tolerated Seated dumbbell work, arm ergometer -"
          },
          {
            "label": "maintain fitness Hip Strengthening (unaffected + affected side)",
            "sets": "3 x 15 reps Prevent proximal deconditioning during NWB phase"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Week 6 - 12",
        "goals": [
          "FWB progression over 2 - 4 weeks",
          "Restore ankle ROM - dorsiflexion priority",
          "Calf and peroneal strength",
          "Normalise gait pattern without assistive device"
        ],
        "cautions": [
          "Follow surgeon WB progression - do not",
          "advance without clearance",
          "No inversion if fibula ORIF - avoid lateral stress",
          "Monitor hardware for discomfort with loading"
        ],
        "progressionMarkers": [
          "FWB without device",
          "Dorsiflexion ³10° (goal ³15°)",
          "Normal gait on flat surface"
        ],
        "exercises": [
          "Ankle AROM - all planes",
          "Pool Walking",
          "FWB on land Bilateral Calf Raises (seated then standing)",
          "FWB pain-free Peroneal Eversion (band)",
          "ORIF Single-leg Balance (stable)",
          "Stationary Bike"
        ],
        "exercisePlans": [
          {
            "label": "Ankle AROM - all planes",
            "sets": "3 x 20 reps each Alphabet tracing - restore dorsiflexion as"
          },
          {
            "label": "Pool Walking",
            "sets": "20 min Offloaded WB - ideal bridge from NWB to"
          },
          {
            "label": "FWB on land Bilateral Calf Raises (seated then standing)",
            "sets": "3 x 20 reps Begin seated, progress to standing when"
          },
          {
            "label": "FWB pain-free Peroneal Eversion (band)",
            "sets": "3 x 20 reps Lateral stabiliser strengthening - critical"
          },
          {
            "label": "ORIF Single-leg Balance (stable)",
            "sets": "3 x 30 sec Begin week 8 - 10 when FWB achieved"
          },
          {
            "label": "Stationary Bike",
            "sets": "20 min ROM and cardiovascular - begin week 6 - 8 when cleared"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Function",
        "duration": "Week 12 - 24",
        "goals": [
          "Full ankle ROM and strength symmetry",
          "Return to running and sport",
          "Single-leg hop tests ³90% LSI"
        ],
        "cautions": [
          "No running until FWB, full ROM, and strength",
          ">80% symmetry",
          "Monitor hardware pain with impact loading",
          "Hardware removal may be required if",
          "symptomatic - discuss with surgeon"
        ],
        "progressionMarkers": [
          "Hop test LSI ³90%",
          "Running 30 min pain-free",
          "Surgeon clearance at 4 - 6 month review",
          "Lin CW et al. (2012). Rehabilitation for ankle fractures in adults. Cochrane Database Syst Rev.",
          "Moseley AM et al. (2009). Exercise for ankle fractures: a systematic review. Physiotherapy.",
          "Dehghan N et al. (2016). Early weightbearing and range of motion vs. delayed in unstable ankle fractures. J Orthop Trauma.",
          "Nilsson G et al. (2013). Functional outcomes after ankle fracture fixation. Injury."
        ],
        "exercises": [
          "Single-leg Calf Raises",
          "Step-ups and Step-downs",
          "Plyometric Hopping",
          "Agility Drills"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises",
            "sets": "4 x 15 reps, eccentric Full ROM, slow 4-sec lowering - symmetry"
          },
          {
            "label": "Step-ups and Step-downs",
            "sets": "3 x 15 reps each Eccentric quadriceps and calf control - functional loading Walk-Run Progression Stage program Begin week 12 - 14 with pain-free FWB and"
          },
          {
            "label": "Plyometric Hopping",
            "sets": "3 x 10 reps Bilateral first - then unilateral when"
          },
          {
            "label": "Agility Drills",
            "sets": "4 sets Shuttle runs, T-drill, lateral cuts - progressive speed Sport-Specific Training Progressive sessions Full sport return with ankle brace for first"
          }
        ]
      }
    ]
  },
  "hallux_valgus_rehab": {
    "sourceTitle": "Hallux Valgus (Post-surgical Rehabilitation)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection",
        "duration": "Week 0 - 6",
        "goals": [
          "Wound healing post-osteotomy",
          "Oedema management",
          "Maintain metatarsophalangeal (MTP) joint",
          "alignment",
          "Protected weight bearing in surgical shoe"
        ],
        "cautions": [
          "NWB or heel WB only in surgical shoe - per",
          "surgeon",
          "No MTP flexion beyond neutral until week 4 - 6",
          "No barefoot walking - maintain alignment with",
          "toe splint",
          "Elevation above heart level for first 2 weeks"
        ],
        "progressionMarkers": [
          "Wound healed",
          "Swelling significantly reduced",
          "Surgeon clearance for progressive WB at 6-week review"
        ],
        "exercises": [
          "Toe Splay (gentle)",
          "Knee and Hip ROM / Strengthening",
          "Cryotherapy and Elevation"
        ],
        "exercisePlans": [
          {
            "label": "Toe Splay (gentle)",
            "sets": "3 x 10 reps Lesser toe intrinsic activation - maintain"
          },
          {
            "label": "Knee and Hip ROM / Strengthening",
            "sets": "3 x 15 reps Maintain proximal strength during protected"
          },
          {
            "label": "Cryotherapy and Elevation",
            "sets": "20 min x 4 - 6/day Oedema control - critical first 2 weeks"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Week 6 - 12",
        "goals": [
          "FWB in normal footwear (wide toe box)",
          "Restore hallux MTP ROM - dorsiflexion priority",
          "Intrinsic foot muscle activation",
          "Normal gait pattern restoration"
        ],
        "cautions": [
          "Avoid narrow footwear for 6 months",
          "No running or high-impact until ROM and",
          "strength restored",
          "Monitor for hallux valgus recurrence (poor",
          "footwear, muscle weakness)"
        ],
        "progressionMarkers": [
          "Hallux MTP DF ³60°",
          "FWB in normal footwear without pain",
          "Normal gait pattern on flat surface"
        ],
        "exercises": [
          "Hallux MTP Passive ROM (dorsiflexion)",
          "Towel Scrunches / Marble Pickups",
          "Short Foot Exercise",
          "Bilateral Calf Raises",
          "Single-leg Balance"
        ],
        "exercisePlans": [
          {
            "label": "Hallux MTP Passive ROM (dorsiflexion)",
            "sets": "3 x 20 reps, gentle Goal ³60° DF for normal gait - critical to"
          },
          {
            "label": "Towel Scrunches / Marble Pickups",
            "sets": "3 x 20 reps Intrinsic foot muscle activation - arch"
          },
          {
            "label": "Short Foot Exercise",
            "sets": "3 x 15 reps, 5 sec hold Arch doming - hallux contributes to"
          },
          {
            "label": "Bilateral Calf Raises",
            "sets": "3 x 20 reps Through hallux loading - progress from"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 30 sec Proprioception and intrinsic loading with hallux in neutral Gait Retraining Walking sessions Heel-toe pattern with push-off through hallux - correct antalgic gait"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Full hallux MTP ROM",
          "Single-leg calf raise symmetry",
          "Return to running and sport",
          "Long-term footwear education"
        ],
        "cautions": [
          "Avoid narrow/pointed footwear permanently",
          "No barefoot running on hard surfaces long-term",
          "Recurrence prevention: maintain intrinsic strength",
          "lifelong"
        ],
        "progressionMarkers": [
          "Hallux MTP DF ³60° full active ROM",
          "20 single-leg calf raises pain-free",
          "Running and sport pain-free",
          "Ferrari J et al. (2004). Interventions for treating hallux valgus. Cochrane Database Syst Rev.",
          "Torkki M et al. (2001). Surgery vs orthosis vs watchful waiting for hallux valgus. JAMA.",
          "Barg A et al. (2018). Hallux valgus correction: a systematic literature review. Foot Ankle Int.",
          "Glasoe WM et al. (2010). First ray hypermobility and hallux valgus deformity. Foot Ankle Int."
        ],
        "exercises": [
          "Single-leg Calf Raises (full ROM through hallux)",
          "forefoot Hallux Strengthening (towel flexion)",
          "Plyometric Hopping"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raises (full ROM through hallux)",
            "sets": "4 x 15 reps Ensure push-off through hallux, not lateral"
          },
          {
            "label": "forefoot Hallux Strengthening (towel flexion)",
            "sets": "3 x 20 reps Flexor hallucis brevis activation - hallux abductor strength Walk-Run Progression Stage program Begin when 20 single-leg calf raises"
          },
          {
            "label": "Plyometric Hopping",
            "sets": "3 x 10 reps bilateral Bilateral first - monitor hallux MTP pain Sport-Specific Drills Progressive sessions Cutting and pivoting with appropriate footwear"
          }
        ]
      }
    ]
  },
  "tibialis_anterior_tendinopathy": {
    "sourceTitle": "Tibialis Anterior Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading & Load Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce anterior ankle pain along tibialis anterior",
          "tendon",
          "Isometric loading for immediate analgesia",
          "Identify and modify training provocations",
          "Footwear assessment - tongue pressure",
          "management"
        ],
        "cautions": [
          "Avoid stretching tibialis anterior in reactive phase",
          "Modify footwear - lace technique to relieve",
          "tongue pressure",
          "Reduce downhill running and stairs loading",
          "Monitor for anterior compartment syndrome if",
          "acute onset with swelling"
        ],
        "progressionMarkers": [
          "Pain £3/10 during isometrics",
          "Morning stiffness <15 min",
          "Footwear modification implemented"
        ],
        "exercises": [
          "Isometric Dorsiflexion (foot against wall)",
          "exercise Isometric Inversion (foot against fixed surface)",
          "Bike / Swimming",
          "TA loading Calf Stretching (gastrocnemius)"
        ],
        "exercisePlans": [
          {
            "label": "Isometric Dorsiflexion (foot against wall)",
            "sets": "5 x 45 sec, 70 - 80% effort Immediate analgesic effect - key first-line"
          },
          {
            "label": "exercise Isometric Inversion (foot against fixed surface)",
            "sets": "5 x 45 sec Combined tibialis anterior function -"
          },
          {
            "label": "Bike / Swimming",
            "sets": "30 min Cardiovascular maintenance with minimal"
          },
          {
            "label": "TA loading Calf Stretching (gastrocnemius)",
            "sets": "3 x 45 sec Improve dorsiflexion range - reduce TA compensatory overload"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Tibialis anterior structural adaptation",
          "Dorsiflexion strength symmetry",
          "Restore normal ankle biomechanics"
        ],
        "cautions": [
          "Monitor 24h pain response after each loading",
          "session",
          "Avoid plyometrics and impact loading",
          "Progress load weekly - do not rush to heavy",
          "resistance"
        ],
        "progressionMarkers": [
          "Dorsiflexion strength >75% symmetry",
          "Heavy loading tolerated without 24h spike",
          "Ready for plyometric introduction"
        ],
        "exercises": [
          "Resisted Dorsiflexion (band, slow tempo)",
          "4-sec eccentric lowering Resisted Inversion (band)",
          "anterior action Heel Walking (forefoot elevated)",
          "progressive distance Step-down (heel control focus)",
          "Single-leg Balance"
        ],
        "exercisePlans": [
          {
            "label": "Resisted Dorsiflexion (band, slow tempo)",
            "sets": "4 x 12 reps, 3-sec up / 4-sec down Heavy slow resistance - 3-sec concentric,"
          },
          {
            "label": "4-sec eccentric lowering Resisted Inversion (band)",
            "sets": "4 x 12 reps, slow tempo Combined function loading - mirrors tibialis"
          },
          {
            "label": "anterior action Heel Walking (forefoot elevated)",
            "sets": "3 x 30 m Functional tibialis anterior loading -"
          },
          {
            "label": "progressive distance Step-down (heel control focus)",
            "sets": "3 x 15 reps Eccentric tibialis anterior activity - controls"
          },
          {
            "label": "Single-leg Balance",
            "sets": "3 x 45 sec Proprioception - dorsiflexion control under load"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 10 - 18",
        "goals": [
          "Full plyometric and running tolerance",
          "Dorsiflexion strength symmetry ³90%",
          "Return to full sport and running"
        ],
        "cautions": [
          "10% weekly mileage increase rule",
          "Maintain footwear modifications long-term",
          "Recurrence prevention - lifelong strength",
          "maintenance"
        ],
        "progressionMarkers": [
          "Running 30 min pain-free",
          "Dorsiflexion strength LSI ³90%",
          "Full sport participation without anterior ankle pain",
          "Mengiardi B et al. (2005). Tibialis anterior tendon abnormalities: MR imaging findings. Radiology.",
          "Dowling LB. (2004). Tibialis anterior tendon rupture. J Am Podiatr Med Assoc.",
          "Cook JL & Purdam CR. (2009). Is tendon pathology a continuum? BJSM.",
          "Rio E et al. (2015). Isometric exercise induces analgesia in tendinopathy. BJSM."
        ],
        "exercises": [
          "Pogo Hops (bilateral)",
          "Agility Ladder (high knee pattern)"
        ],
        "exercisePlans": [
          {
            "label": "Pogo Hops (bilateral)",
            "sets": "3 x 20 reps Dorsiflexion energy storage - fast elastic tibialis anterior loading Walk-Run Progression Stage program, 10% weekly Flat surface first - introduce hills after"
          },
          {
            "label": "Agility Ladder (high knee pattern)",
            "sets": "3 x 4 sets Reactive dorsiflexion loading in functional movement Sport-Specific Drills Progressive sessions Cutting, deceleration - tibialis anterior active in all direction changes Strength Maintenance 2 - 3 x per week Eccentric resisted dorsiflexion - prevent recurrence"
          }
        ]
      }
    ]
  },
  "low_back_pain": {
    "sourceTitle": "Non-specific Low Back Pain (Acute)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Pain Management",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce pain and muscle guarding",
          "Maintain mobility and avoid deconditioning",
          "Patient education - reassurance and",
          "self-management",
          "Identify and address yellow flags (fear-avoidance,",
          "catastrophising)"
        ],
        "cautions": [
          "Screen for red flags: cauda equina, fracture,",
          "malignancy",
          "Avoid prolonged bed rest - stay active within",
          "pain tolerance",
          "No heavy lifting or sustained flexion loading",
          "NSAIDs may be prescribed - not a substitute for",
          "movement"
        ],
        "progressionMarkers": [
          "Pain £4/10 with daily activities",
          "Able to walk 20 min without significant pain increase",
          "Red flags excluded",
          "Ready for progressive strengthening"
        ],
        "exercises": [
          "Walking (paced, flat surface)",
          "normal spinal loading Knee-to-Chest Stretch (lumbar flexion)",
          "symptom-guide Cat-Camel (lumbar flexion/extension)",
          "synovial fluid circulation Prone Lying (extension bias if centralising)",
          "Diaphragmatic Breathing"
        ],
        "exercisePlans": [
          {
            "label": "Walking (paced, flat surface)",
            "sets": "20 min x 2/day Best evidence for acute LBP - maintain"
          },
          {
            "label": "normal spinal loading Knee-to-Chest Stretch (lumbar flexion)",
            "sets": "3 x 30 sec each Gentle lumbar flexion mobilisation -"
          },
          {
            "label": "symptom-guide Cat-Camel (lumbar flexion/extension)",
            "sets": "3 x 10 reps Segmental lumbar mobility - promotes"
          },
          {
            "label": "synovial fluid circulation Prone Lying (extension bias if centralising)",
            "sets": "3 x 5 min McKenzie extension if pain peripheralises"
          },
          {
            "label": "Diaphragmatic Breathing",
            "sets": "5 min x 3/day Reduce sympathetic nervous system activation - pain modulation"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Motor Control & Strengthening",
        "duration": "Week 2 - 8",
        "goals": [
          "Restore lumbopelvic motor control",
          "Core muscle endurance (not just strength)",
          "Normalise movement patterns",
          "Return to full daily activities"
        ],
        "cautions": [
          "Pain should not exceed 4/10 during exercise",
          "Avoid high-load spinal flexion (deadlift) in early",
          "phase",
          "Progress gradually - flare-ups are common and",
          "manageable"
        ],
        "progressionMarkers": [
          "Pain £2/10 with all ADLs",
          "Motor control restored - consistent neutral spine in functional tasks",
          "Full daily activities independent",
          "Ready for return to work / sport loading"
        ],
        "exercises": [
          "Dead Bug (contralateral arm/leg)",
          "Bird Dog",
          "spinal stabilisation Bridge (isometric → dynamic)",
          "activation Side Plank (modified → full)",
          "Prone Plank",
          "Hip Flexor Stretch",
          "Walking Program (progressive)"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug (contralateral arm/leg)",
            "sets": "3 x 10 reps each side Deep abdominal + transversus abdominis"
          },
          {
            "label": "Bird Dog",
            "sets": "3 x 10 reps each side Multifidus + contralateral glute - isometric"
          },
          {
            "label": "spinal stabilisation Bridge (isometric → dynamic)",
            "sets": "3 x 15 reps Glute max + hamstrings - posterior chain"
          },
          {
            "label": "activation Side Plank (modified → full)",
            "sets": "3 x 20 - 30 sec each Lateral core stability - quadratus"
          },
          {
            "label": "Prone Plank",
            "sets": "3 x 20 - 30 sec Global core endurance - neutral lumbar"
          },
          {
            "label": "Hip Flexor Stretch",
            "sets": "3 x 45 sec each Reduce anterior pelvic tilt - reduce lumbar"
          },
          {
            "label": "Walking Program (progressive)",
            "sets": "30 min daily Best evidence intervention for LBP - graded increase"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 8 - 16",
        "goals": [
          "Return to work, sport, and recreational activities",
          "Load tolerance for bending, lifting, and twisting",
          "Long-term recurrence prevention",
          "Self-management independence"
        ],
        "cautions": [
          "Recurrence rate is high (50 - 80% within 1 year)",
          "maintain program",
          "Address occupational risk factors",
          "10% weekly load increase rule for sport return"
        ],
        "progressionMarkers": [
          "Pain-free with full work and recreational demands",
          "Independent home exercise program",
          "Psychological readiness and confidence",
          "Koes BW et al. (2006). Diagnosis and treatment of low back pain. BMJ.",
          "Maher C et al. (2017). Non-specific low back pain. Lancet.",
          "Foster NE et al. (2018). Prevention and treatment of low back pain: evidence, challenges, and promising directions. Lancet.",
          "Airaksinen O et al. (2006). European guidelines for the management of chronic non-specific low back pain. Eur Spine J.",
          "Hayden JA et al. (2005). Exercise therapy for treatment of non-specific low back pain. Cochrane."
        ],
        "exercises": [
          "Romanian Deadlift (hip hinge)",
          "Goblet Squat",
          "Pallof Press (anti-rotation)",
          "Step-ups and Lunges"
        ],
        "exercisePlans": [
          {
            "label": "Romanian Deadlift (hip hinge)",
            "sets": "4 x 10 reps Teach hip-dominant lifting pattern - protect"
          },
          {
            "label": "Goblet Squat",
            "sets": "4 x 12 reps Full squat pattern with anterior load -"
          },
          {
            "label": "Pallof Press (anti-rotation)",
            "sets": "3 x 12 reps each Trunk rotation control - functional sport"
          },
          {
            "label": "Step-ups and Lunges",
            "sets": "3 x 12 reps each Unilateral loading - mirror real-world demands Sport/Work-Specific Training Progressive sessions Return to full demands with graduated loading protocol Self-Management Education Ongoing Exercise is medicine - daily movement as long-term strategy"
          }
        ]
      }
    ]
  },
  "lumbar_disc_herniation": {
    "sourceTitle": "Lumbar Disc Herniation with Radiculopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Radicular Pain Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce radicular pain and neurological",
          "symptoms",
          "Centralisation of symptoms (directional",
          "preference)",
          "Patient education - natural history is favourable",
          "Maintain mobility and prevent deconditioning"
        ],
        "cautions": [
          "URGENT: Cauda equina (bilateral leg weakness,",
          "bowel/bladder dysfunction) - emergency referral",
          "Progressive neurological deficit requires urgent",
          "surgical review",
          "Avoid sustained lumbar flexion - worsens disc",
          "prolapse",
          "NSAIDs + physiotherapy combined are more",
          "effective than either alone"
        ],
        "progressionMarkers": [
          "Symptoms centralising (leg pain reducing, back pain may increase - acceptable)",
          "Pain £4/10 with walking",
          "No progressive neurological deficit"
        ],
        "exercises": [
          "Prone Lying / Press-ups (extension)",
          "symptoms; only if symptoms centralise Walking (short, frequent bouts)",
          "loading best Neural Mobilisation (sciatic nerve slider)"
        ],
        "exercisePlans": [
          {
            "label": "Prone Lying / Press-ups (extension)",
            "sets": "3 x 10 reps / 3 x 5 min McKenzie extension - centralise leg"
          },
          {
            "label": "symptoms; only if symptoms centralise Walking (short, frequent bouts)",
            "sets": "10 min x 3 - 4/day Avoid sustained sitting - intermittent"
          },
          {
            "label": "loading best Neural Mobilisation (sciatic nerve slider)",
            "sets": "3 x 10 reps each Ankle DF/PF with straight leg - gentle nerve gliding, NOT if acute Lumbar Traction (if clinically indicated) Per physiotherapist Intermittent mechanical traction - evidence modest but may help selected patients Sleeping Posture Education Daily cue Side-lying with pillow between knees - reduce disc pressure"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Stabilisation & Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Lumbopelvic stabilisation",
          "Nerve root pain resolved or significantly reduced",
          "Restore full lumbar ROM",
          "Return to full daily activities"
        ],
        "cautions": [
          "Avoid heavy axial spinal loading (heavy deadlifts)",
          "before 12 weeks",
          "Avoid prolonged sitting >30 min without",
          "movement break",
          "Monitor for symptom recurrence with loading"
        ],
        "progressionMarkers": [
          "Radicular pain £2/10",
          "Full lumbar ROM pain-free",
          "Motor control restored with functional tasks"
        ],
        "exercises": [
          "Dead Bug (progression)",
          "co-activation - neutral spine Bird Dog (weighted progression)",
          "Bridge Progressions",
          "Side Plank",
          "Sciatic Nerve Mobilisation (progressive)",
          "Lumbar Rotation Stretches",
          "Walking (progressive duration)"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug (progression)",
            "sets": "3 x 10 reps Transversus abdominis + multifidus"
          },
          {
            "label": "co-activation - neutral spine Bird Dog (weighted progression)",
            "sets": "3 x 10 reps each Add light dumbbell when form mastered"
          },
          {
            "label": "Bridge Progressions",
            "sets": "3 x 15 reps Single-leg bridge when bilateral mastered"
          },
          {
            "label": "Side Plank",
            "sets": "3 x 30 sec each Lateral stabiliser - quadratus lumborum"
          },
          {
            "label": "Sciatic Nerve Mobilisation (progressive)",
            "sets": "3 x 10 reps Seated slump ® standing ® walking neural"
          },
          {
            "label": "Lumbar Rotation Stretches",
            "sets": "3 x 30 sec each Restore rotation ROM - pain-guided"
          },
          {
            "label": "Walking (progressive duration)",
            "sets": "45 min daily Best evidence for radiculopathy recovery"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Return to sport, manual work, and full",
          "recreational activities",
          "Tolerance of bending, lifting, and twisting under",
          "load",
          "Long-term self-management program"
        ],
        "cautions": [
          "Recurrence rate ~25 - 30% within 2 years -",
          "maintain strengthening",
          "Ergonomic assessment for return to manual work",
          "Surgical referral if symptoms persist >12 weeks",
          "with no improvement"
        ],
        "progressionMarkers": [
          "Pain-free with all functional demands",
          "Neurological symptoms fully resolved",
          "Self-managed home program in place",
          "Koes BW et al. (2007). Diagnosis and treatment of sciatica. BMJ.",
          "Kreiner DS et al. (2014). Evidence-based clinical guidelines for the diagnosis and treatment of lumbar disc herniation with",
          "radiculopathy. Spine J.",
          "Lewis RA et al. (2011). Comparative clinical effectiveness of management strategies for sciatica. Health Technol Assess.",
          "Jacobs WC et al. (2011). Surgery versus conservative management of sciatica due to lumbar herniated disc. Eur Spine J.",
          "Deyo RA & Mirza SK. (2016). Herniated lumbar intervertebral disk. NEJM."
        ],
        "exercises": [
          "Romanian Deadlift (progressive load)",
          "Back Squat / Goblet Squat",
          "Pallof Press",
          "Suitcase Carry / Farmers Walk"
        ],
        "exercisePlans": [
          {
            "label": "Romanian Deadlift (progressive load)",
            "sets": "4 x 10 reps Hip-dominant pattern - key for back health"
          },
          {
            "label": "Back Squat / Goblet Squat",
            "sets": "4 x 12 reps Full lower limb and spinal loading -"
          },
          {
            "label": "Pallof Press",
            "sets": "3 x 12 reps Anti-rotation core strength - functional"
          },
          {
            "label": "Suitcase Carry / Farmers Walk",
            "sets": "3 x 20 m each Lateral trunk stability under asymmetric load Sport/Work-Specific Training Progressive sessions Graduated return with technique coaching"
          }
        ]
      }
    ]
  },
  "cervical_disc_herniation": {
    "sourceTitle": "Cervical Radiculopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Nerve Root Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce arm pain and neurological symptoms",
          "Centralise symptoms (neck pain preferred over",
          "arm pain)",
          "Offload neural structures",
          "Patient education - favourable natural history"
        ],
        "cautions": [
          "URGENT: Myelopathy signs (bilateral symptoms,",
          "gait disturbance, hand clumsiness) - surgical",
          "referral",
          "Progressive motor weakness - urgent imaging",
          "No cervical manipulation in acute nerve root",
          "compression",
          "Avoid sustained cervical extension and ipsilateral",
          "lateral flexion"
        ],
        "progressionMarkers": [
          "Arm pain centralising (reduced distal symptoms)",
          "Pain £4/10 with daily activities",
          "No progressive neurological deficit"
        ],
        "exercises": [
          "Cervical Retraction (chin tucks)",
          "cervical retraction; key first exercise Cervical Retraction + Extension (if centralising)",
          "Neural Mobilisation - Median Nerve Slider",
          "movement - gentle nerve gliding Cervical Collar (soft, short-term) Max"
        ],
        "exercisePlans": [
          {
            "label": "Cervical Retraction (chin tucks)",
            "sets": "3 x 15 reps, 5 sec hold Unload neural foramen - McKenzie"
          },
          {
            "label": "cervical retraction; key first exercise Cervical Retraction + Extension (if centralising)",
            "sets": "3 x 10 reps McKenzie extension direction if arm pain"
          },
          {
            "label": "Neural Mobilisation - Median Nerve Slider",
            "sets": "3 x 10 reps each Wrist ext/flex with elbow + shoulder"
          },
          {
            "label": "movement - gentle nerve gliding Cervical Collar (soft, short-term) Max",
            "sets": "2 weeks Offload neural foramen - use sparingly to avoid deconditioning Upper Cervical Traction (manual) Per physiotherapist Opens neural foramen - often immediate symptom relief"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Stabilisation & Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Deep cervical flexor strengthening",
          "Restore full cervical ROM",
          "Scapular stabilisation to offload neural foramen",
          "Return to full daily activities"
        ],
        "cautions": [
          "Avoid heavy overhead loading (>5 kg) until nerve",
          "root pain resolved",
          "Monitor for symptom recurrence with neck",
          "loading",
          "Ergonomic assessment for desk/workstation",
          "setup"
        ],
        "progressionMarkers": [
          "Arm pain £2/10",
          "Full cervical ROM pain-free",
          "Deep cervical flexor endurance improving"
        ],
        "exercises": [
          "Cervical ROM - all planes",
          "Scapular Retraction (seated)",
          "Prone Y/T/W",
          "Neural Mobilisation (progressive)",
          "Thoracic Extension Mobilisation",
          "Shoulder Shrugs + Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Cervical ROM - all planes",
            "sets": "3 x 15 reps Rotation, lateral flexion, flexion, extension"
          },
          {
            "label": "Scapular Retraction (seated)",
            "sets": "3 x 20 reps, 5 sec hold Lower and middle trapezius - reduce"
          },
          {
            "label": "Prone Y/T/W",
            "sets": "3 x 12 reps Scapular stabilisers - reduces cervical"
          },
          {
            "label": "Neural Mobilisation (progressive)",
            "sets": "3 x 10 reps each Progression from sliders to tensioners as"
          },
          {
            "label": "Thoracic Extension Mobilisation",
            "sets": "3 x 10 reps Restore thoracic kyphosis - reduce"
          },
          {
            "label": "Shoulder Shrugs + Strengthening",
            "sets": "3 x 15 reps Upper and lower trapezius balanced loading"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Full upper limb and cervical function",
          "Return to sport, manual work, and recreational",
          "demands",
          "Long-term self-management program"
        ],
        "cautions": [
          "Surgical referral if symptoms persist >12 weeks",
          "with inadequate response",
          "MRI correlation for surgical planning if needed",
          "Maintain ergonomic setup long-term"
        ],
        "progressionMarkers": [
          "Arm pain fully resolved",
          "Neurological signs cleared",
          "Full return to sport/work without restriction",
          "Eubanks JD. (2010). Cervical radiculopathy: nonoperative management of neck pain and radicular symptoms. Am Fam",
          "Physician.",
          "Rhee JM et al. (2007). Nonoperative management of cervical myelopathy and radiculopathy. Instr Course Lect.",
          "Bono CM et al. (2011). An evidence-based clinical guideline for the diagnosis and treatment of cervical radiculopathy. Spine",
          "J.",
          "Gross A et al. (2015). Manipulation and mobilisation for neck pain contrasted against an inactive control. Cochrane.",
          "Ylinen J et al. (2003). Active neck muscle training in the treatment of chronic neck pain among women. JAMA."
        ],
        "exercises": [
          "Deep Neck Flexor Training (progressive load)",
          "endurance improves Overhead Press (light → moderate)",
          "Pull-ups / Lat Pulldown",
          "offloads cervical spine Deadlift (hip hinge pattern)"
        ],
        "exercisePlans": [
          {
            "label": "Deep Neck Flexor Training (progressive load)",
            "sets": "4 x 10 reps Add resistance or longer holds as"
          },
          {
            "label": "endurance improves Overhead Press (light → moderate)",
            "sets": "4 x 10 reps Begin below 90° - progress when arm"
          },
          {
            "label": "Pull-ups / Lat Pulldown",
            "sets": "4 x 10 reps Scapular depression and retraction strength"
          },
          {
            "label": "offloads cervical spine Deadlift (hip hinge pattern)",
            "sets": "4 x 10 reps Full spinal loading - after full symptom resolution Sport-Specific Training Progressive sessions Return to full demands with progressive cervical loading tolerance"
          }
        ]
      }
    ]
  },
  "spondylolisthesis": {
    "sourceTitle": "Spondylolisthesis (Grade I - II, Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Management & Education",
        "duration": "Week 0 - 6",
        "goals": [
          "Reduce lumbar and referred leg pain",
          "Educate patient - Grade I - II rarely requires",
          "surgery",
          "Identify and manage activity-related provocations",
          "Establish neutral spine awareness"
        ],
        "cautions": [
          "Avoid end-range lumbar extension (worsens",
          "spondylolysis/listhesis)",
          "No contact sport or high-impact activity in acute",
          "phase",
          "Monitor for neurological symptoms - cauda",
          "equina is red flag",
          "Lumbar brace may reduce pain in acute phase",
          "(6 - 8 weeks)"
        ],
        "progressionMarkers": [
          "Pain £3/10 with daily activities",
          "Neutral spine position achieved in lying and sitting",
          "No worsening neurological symptoms"
        ],
        "exercises": [
          "Pelvic Tilt (posterior tilt to neutral)",
          "shear force at slip level Dead Bug (modified - knees only)",
          "lumbar extension Bridge (isometric hold)",
          "position Walking (paced, flat surface)",
          "Hip Flexor Stretch"
        ],
        "exercisePlans": [
          {
            "label": "Pelvic Tilt (posterior tilt to neutral)",
            "sets": "3 x 20 reps Reduce lumbar lordosis - reduces anterior"
          },
          {
            "label": "shear force at slip level Dead Bug (modified - knees only)",
            "sets": "3 x 10 reps Maintain neutral pelvis throughout - avoid"
          },
          {
            "label": "lumbar extension Bridge (isometric hold)",
            "sets": "3 x 15 reps, 5 sec hold Posterior chain activation in neutral spine"
          },
          {
            "label": "position Walking (paced, flat surface)",
            "sets": "30 min daily Low-impact loading - maintain fitness"
          },
          {
            "label": "Hip Flexor Stretch",
            "sets": "3 x 45 sec each Tight hip flexors increase anterior pelvic tilt - worsen listhesis stress"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Core Stabilisation",
        "duration": "Week 6 - 16",
        "goals": [
          "Lumbar stabiliser strength and endurance",
          "Restore functional movement patterns in neutral",
          "spine",
          "Return to full daily activities and work",
          "Begin graduated sport/recreational loading"
        ],
        "cautions": [
          "Continue to avoid lumbar end-range extension",
          "loading",
          "No return to extension-loading sport (gymnastics,",
          "cricket fast bowling, swimming butterfly) until",
          "Phase 3",
          "Monitor for increase in slip with heavy loading"
        ],
        "progressionMarkers": [
          "Pain £1/10 with all ADLs",
          "Core endurance: plank ³60 sec, side plank ³45 sec",
          "Full daily function independent"
        ],
        "exercises": [
          "Dead Bug (full progression)",
          "transversus abdominis co-activation Bird Dog (progression to loaded)",
          "Side Plank (progression)",
          "Prone Plank",
          "Hip Strengthening Circuit",
          "Step-ups and Split Squat",
          "Stationary Bike / Pool Walking"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug (full progression)",
            "sets": "3 x 10 reps each Contralateral arm/leg extension -"
          },
          {
            "label": "transversus abdominis co-activation Bird Dog (progression to loaded)",
            "sets": "3 x 10 reps each Maintain neutral lumbar spine - do NOT"
          },
          {
            "label": "Side Plank (progression)",
            "sets": "3 x 30 - 45 sec each Lateral core - reduce rotational and lateral"
          },
          {
            "label": "Prone Plank",
            "sets": "3 x 30 - 45 sec Global core endurance - key for spinal"
          },
          {
            "label": "Hip Strengthening Circuit",
            "sets": "3 x 15 reps each Glute max, glute med, hamstrings - reduce"
          },
          {
            "label": "Step-ups and Split Squat",
            "sets": "3 x 12 reps each Unilateral lower limb loading - neutral"
          },
          {
            "label": "Stationary Bike / Pool Walking",
            "sets": "30 min Cardiovascular conditioning - spine-friendly modalities"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 16 - 24+",
        "goals": [
          "Return to sport and full recreational activities",
          "Sport-specific loading tolerance",
          "Long-term spinal health maintenance"
        ],
        "cautions": [
          "Extension-dominant sports require gradual",
          "graded return",
          "Consider imaging review before contact or",
          "high-impact sport return",
          "Long-term core maintenance program essential",
          "recurrence prevention"
        ],
        "progressionMarkers": [
          "Pain-free with all sport demands",
          "No neurological symptoms with loading",
          "Clinician and surgeon clearance for full return",
          "Weinstein JN et al. (2009). Surgical vs non-operative treatment for lumbar spinal stenosis. NEJM.",
          "Kalichman L & Hunter DJ. (2008). Diagnosis and conservative management of degenerative lumbar spondylolisthesis. Eur",
          "Spine J.",
          "Kreiner DS et al. (2016). An evidence-based clinical guideline for the diagnosis and treatment of adult isthmic",
          "spondylolisthesis. Spine J.",
          "O'Sullivan PB et al. (2003). Specific stabilising exercise for spinal and pelvic pain. A randomised controlled trial. Spine.",
          "Beutler WJ et al. (2003). The natural history of spondylolysis and spondylolisthesis. Spine.",
          "Spine & Upper Limb - Evidence-Based Phased Rehabilitation",
          "Table of Contents"
        ],
        "exercises": [
          "Romanian Deadlift (hip hinge)",
          "Trap Bar Deadlift",
          "Leg Press",
          "Pallof Press (anti-rotation)"
        ],
        "exercisePlans": [
          {
            "label": "Romanian Deadlift (hip hinge)",
            "sets": "4 x 10 reps Hip-dominant loading - maintain neutral"
          },
          {
            "label": "Trap Bar Deadlift",
            "sets": "4 x 10 reps Safer spinal loading than barbell deadlift -"
          },
          {
            "label": "Leg Press",
            "sets": "4 x 12 reps Axial loading in controlled spine-neutral"
          },
          {
            "label": "Pallof Press (anti-rotation)",
            "sets": "3 x 12 reps each Rotational core stability for sport-specific demands Sport-Specific Return Program Progressive stages Gradual return - avoid high-impact until 6 months symptom-free Core Maintenance Program 3 x per week lifelong Prevent deconditioning and recurrence - non-negotiable long-term"
          }
        ]
      }
    ]
  },
  "thoracic_outlet_syndrome": {
    "sourceTitle": "Thoracic Outlet Syndrome (TOS)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Symptom Control & Neural Offloading",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce arm pain, paraesthesia, and neurovascular",
          "symptoms",
          "Identify TOS subtype: neurogenic (95%), venous, or",
          "arterial",
          "Posture correction - address forward head and",
          "rounded shoulders",
          "Patient education on provocative positions"
        ],
        "cautions": [
          "Arterial TOS (limb ischaemia, pallor) - urgent",
          "vascular referral",
          "Venous TOS (Paget-Schroetter: arm swelling,",
          "cyanosis) - urgent thrombosis management",
          "Avoid overhead arm positions in early phase",
          "No cervical manipulation until TOS subtype",
          "confirmed"
        ],
        "progressionMarkers": [
          "Arm symptoms reducing (pain, paraesthesia improving)",
          "Posture correction sustained in sitting",
          "Provocative tests (EAST, Roos) less positive"
        ],
        "exercises": [
          "Cervical Retraction (chin tucks)",
          "scalene tension on brachial plexus Scalene Stretch (lateral cervical flexion + rotation)",
          "Pectoralis Minor Stretch (doorway)",
          "Scapular Retraction + Depression",
          "Diaphragmatic Breathing",
          "Neural Mobilisation - Median/Ulnar Sliders"
        ],
        "exercisePlans": [
          {
            "label": "Cervical Retraction (chin tucks)",
            "sets": "3 x 15 reps, 5 sec hold Correct forward head posture - reduces"
          },
          {
            "label": "scalene tension on brachial plexus Scalene Stretch (lateral cervical flexion + rotation)",
            "sets": "3 x 45 sec each Gentle lengthening of anterior and middle scalene - do not provoke symptoms"
          },
          {
            "label": "Pectoralis Minor Stretch (doorway)",
            "sets": "3 x 45 sec Key restriction in TOS - opens"
          },
          {
            "label": "Scapular Retraction + Depression",
            "sets": "3 x 20 reps, 5 sec hold First rib depression via lower trapezius -"
          },
          {
            "label": "Diaphragmatic Breathing",
            "sets": "5 min x 3/day Scalene muscles are accessory breathers - reduce overuse via diaphragm retraining"
          },
          {
            "label": "Neural Mobilisation - Median/Ulnar Sliders",
            "sets": "3 x 10 reps each Brachial plexus mobilisation - gentle sliders in symptom-free range"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Postural Strengthening & Neural Mobilisation",
        "duration": "Week 4 - 12",
        "goals": [
          "Scapular stabiliser and deep cervical flexor strength",
          "First rib mobility restoration",
          "Full pain-free cervical and upper limb ROM",
          "Restore overhead tolerance"
        ],
        "cautions": [
          "Avoid sustained overhead work until Phase 3",
          "Monitor for symptom increase with loading",
          "Ergonomic workstation modification - keyboard,",
          "monitor height"
        ],
        "progressionMarkers": [
          "Overhead reach to 120° without symptom provocation",
          "EAST test negative or minimally positive",
          "Scapular position corrected at rest"
        ],
        "exercises": [
          "Prone Y/T/W",
          "Serratus Anterior - Wall Slide",
          "First Rib Mobilisation (self)",
          "reduces scalene attachment tension Thoracic Extension (foam roller)",
          "Brachial Plexus Neural Tensioner (progressive)",
          "Shoulder ER/IR Band (below 90°)"
        ],
        "exercisePlans": [
          {
            "label": "Prone Y/T/W",
            "sets": "3 x 12 reps Lower and middle trapezius - scapular"
          },
          {
            "label": "Serratus Anterior - Wall Slide",
            "sets": "3 x 15 reps Upward scapular rotation - opens"
          },
          {
            "label": "First Rib Mobilisation (self)",
            "sets": "3 x 10 reps Posterior depression of first rib via towel -"
          },
          {
            "label": "reduces scalene attachment tension Thoracic Extension (foam roller)",
            "sets": "3 x 10 reps Restore thoracic extension - reduces"
          },
          {
            "label": "Brachial Plexus Neural Tensioner (progressive)",
            "sets": "3 x 10 reps Progress from slider to tensioner as symptoms allow - maintain symptom"
          },
          {
            "label": "Shoulder ER/IR Band (below 90°)",
            "sets": "3 x 20 reps Rotator cuff strength - maintain arm function without provoking TOS"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Full Function & Return to Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Full overhead strength and endurance",
          "Return to sport and occupational demands",
          "Long-term postural maintenance"
        ],
        "cautions": [
          "Surgical referral (first rib resection, scalenectomy) if",
          "no improvement at 3 - 6 months",
          "Avoid sustained overhead occupation without",
          "ergonomic support",
          "Maintain strengthening program long-term -",
          "recurrence common"
        ],
        "progressionMarkers": [
          "Full overhead sport/work demands met without provocation",
          "No arm paraesthesia or vascular symptoms",
          "Self-management program independent",
          "Hooper TL et al. (2010). Thoracic outlet syndrome: a controversial clinical condition. J Man Manip Ther.",
          "Povlsen B et al. (2014). Treatment for thoracic outlet syndrome. Cochrane Database Syst Rev.",
          "Kuhn JE et al. (2015). Thoracic outlet syndrome. J Am Acad Orthop Surg.",
          "Vanti C et al. (2007). Conservative treatment of thoracic outlet syndrome. Eur Med Phys."
        ],
        "exercises": [
          "Overhead Press (progressive)",
          "Pull-ups / Lat Pulldown"
        ],
        "exercisePlans": [
          {
            "label": "Overhead Press (progressive)",
            "sets": "4 x 10 reps Begin below 90° - increase range weekly"
          },
          {
            "label": "Pull-ups / Lat Pulldown",
            "sets": "4 x 10 reps Scapular depression strength - opens thoracic outlet with each rep Sport-Specific Upper Body Loading Progressive sessions Throwing, swimming, racquet sport - graded return program Postural Maintenance Education Daily habit Workstation, sleep position, carrying habits - long-term self-management"
          }
        ]
      }
    ]
  },
  "lumbar_spinal_stenosis": {
    "sourceTitle": "Spinal Stenosis (Lumbar - Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Symptom Management & Flexion-Based Mobility",
        "duration": "Week 0 - 6",
        "goals": [
          "Reduce neurogenic claudication (buttock and leg",
          "pain with walking)",
          "Identify directional preference - lumbar flexion",
          "typically relieves symptoms",
          "Patient education: stenosis is manageable; surgery",
          "not always needed",
          "Improve walking tolerance via symptom-relief",
          "positions"
        ],
        "cautions": [
          "Avoid lumbar extension - narrows spinal canal",
          "further",
          "Monitor for progressive neurological deficit",
          "(weakness, bowel/bladder) - surgical referral",
          "Walking aids (walker, shopping trolley lean) reduce",
          "symptoms - use as needed",
          "Cauda equina symptoms = emergency referral"
        ],
        "progressionMarkers": [
          "Walking tolerance improving (>10 min without stopping)",
          "Pain £4/10 with daily activities",
          "Understanding of symptom-relief positions"
        ],
        "exercises": [
          "Posterior Pelvic Tilt (supine)",
          "Knee-to-Chest Stretch (bilateral)",
          "Seated Lumbar Flexion (slumped)",
          "Stationary Bike (slightly forward lean)",
          "Aquatic Walking (pool)",
          "Abdominal Isometrics (supine)"
        ],
        "exercisePlans": [
          {
            "label": "Posterior Pelvic Tilt (supine)",
            "sets": "3 x 20 reps, 5 sec hold Flatten lumbar lordosis - opens spinal"
          },
          {
            "label": "Knee-to-Chest Stretch (bilateral)",
            "sets": "3 x 45 sec Lumbar flexion - opens posterior canal;"
          },
          {
            "label": "Seated Lumbar Flexion (slumped)",
            "sets": "3 x 20 reps Canal opening position - useful rest position for symptom relief during walking"
          },
          {
            "label": "Stationary Bike (slightly forward lean)",
            "sets": "30 min Flexion-biased cardiovascular conditioning"
          },
          {
            "label": "Aquatic Walking (pool)",
            "sets": "30 min Offloaded walking - allows greater"
          },
          {
            "label": "Abdominal Isometrics (supine)",
            "sets": "3 x 15 reps, 10 sec hold Transversus abdominis - stabilise spine in flexion-neutral position"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Walking Tolerance",
        "duration": "Week 6 - 16",
        "goals": [
          "Core and lower limb strength to support spinal canal",
          "dynamics",
          "Increase walking tolerance progressively",
          "Improve quality of life and functional independence",
          "Reduce fear-avoidance of movement"
        ],
        "cautions": [
          "Avoid lumbar extension exercises (prone press-up,",
          "hyperextension)",
          "Progress walking gradually - use symptom-relief",
          "rest breaks",
          "Monitor for fall risk - foot drop, proprioceptive",
          "deficits common"
        ],
        "progressionMarkers": [
          "Walking ³20 min with adequate rest breaks",
          "Sit-to-stand independent without upper limb assist",
          "Lower limb strength ³75% symmetry"
        ],
        "exercises": [
          "Dead Bug (neutral pelvis)",
          "Side-lying Hip Abduction",
          "and claudication pattern Bridge (progression to single-leg)",
          "Sit-to-Stand Progression",
          "critical for independence Treadmill Walking (slight incline forward lean)",
          "Leg Press (bilateral, 60 - 90°)",
          "extension loading Cycling (recumbent or upright lean forward)"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug (neutral pelvis)",
            "sets": "3 x 10 reps Transversus abdominis + multifidus -"
          },
          {
            "label": "Side-lying Hip Abduction",
            "sets": "3 x 20 reps Glute medius - reduces lateral trunk shift"
          },
          {
            "label": "and claudication pattern Bridge (progression to single-leg)",
            "sets": "3 x 15 reps Posterior chain - glute max activation in"
          },
          {
            "label": "Sit-to-Stand Progression",
            "sets": "3 x 15 reps Functional quad and glute strengthening -"
          },
          {
            "label": "critical for independence Treadmill Walking (slight incline forward lean)",
            "sets": "30 min Reduce lumbar extension moment - increases walking tolerance vs flat treadmill"
          },
          {
            "label": "Leg Press (bilateral, 60 - 90°)",
            "sets": "3 x 15 reps Lower limb strength without spinal"
          },
          {
            "label": "extension loading Cycling (recumbent or upright lean forward)",
            "sets": "30 min Sustained flexion-biased cardio - build tolerance progressively"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Functional Independence & Long-Term Management",
        "duration": "Week 16+",
        "goals": [
          "Maximum walking tolerance for age/fitness level",
          "Community ambulation independence",
          "Long-term self-management and lifestyle",
          "modification"
        ],
        "cautions": [
          "Surgical decompression (laminectomy) if inadequate",
          "response at 6 months",
          "Weight management reduces spinal canal",
          "compression forces",
          "Fall prevention program if proprioceptive or motor",
          "deficits present"
        ],
        "progressionMarkers": [
          "Community ambulation ³30 min with manageable symptoms",
          "Quality of life scores improving (ODI, ZCQ)",
          "Self-managed home program established",
          "Weinstein JN et al. (2008). Surgical vs nonsurgical therapy for lumbar spinal stenosis. NEJM.",
          "Ammendolia C et al. (2013). Nonoperative treatment for lumbar spinal stenosis with neurogenic claudication. Cochrane.",
          "Delitto A et al. (2015). Low back disorders. JOSPT Clinical Practice Guidelines.",
          "Fritz JM et al. (2007). Lumbar spinal stenosis: a review of current concepts in evaluation, management, and outcome",
          "measurements. Arch Phys Med Rehabil."
        ],
        "exercises": [
          "Pool Walking / Swimming (non-freestyle)",
          "plank, dead bug, bridge Balance Training (single-leg, foam)"
        ],
        "exercisePlans": [
          {
            "label": "Pool Walking / Swimming (non-freestyle)",
            "sets": "45 min Sustained pain-free cardiovascular loading - lifelong recommendation Progressive Core Endurance Program 3 x week Maintain canal-opening muscle support -"
          },
          {
            "label": "plank, dead bug, bridge Balance Training (single-leg, foam)",
            "sets": "3 x 45 sec each Fall prevention - common comorbidity in lumbar stenosis Community Walking Program Daily, graded 10% weekly increase - prioritise consistency over intensity"
          }
        ]
      }
    ]
  },
  "lumbar_facet_joint_dysfunction": {
    "sourceTitle": "Facet Joint Dysfunction (Lumbar)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Control & Mobilisation",
        "duration": "Week 0 - 3",
        "goals": [
          "Reduce lumbar facet joint pain (typically worse with",
          "extension, rotation)",
          "Restore segmental lumbar mobility",
          "Identify directional preference and pain-relieving",
          "positions",
          "Patient education - highly treatable with",
          "conservative management"
        ],
        "cautions": [
          "Avoid end-range lumbar extension and ipsilateral",
          "rotation in acute phase",
          "No high-velocity manipulation in acute severe",
          "presentation",
          "Rule out fracture, malignancy, infection (red flags)",
          "Facet pain is often worse in morning - activity",
          "warms up joint"
        ],
        "progressionMarkers": [
          "Pain £3/10 with daily activities",
          "Lumbar ROM improving - especially flexion",
          "Morning stiffness under 30 min"
        ],
        "exercises": [
          "Knee-to-Chest Stretches (single + bilateral)",
          "pain-relief position Lumbar Rotation Stretch (supine hook-lying)",
          "Cat-Camel",
          "improve synovial fluid circulation Posterior Pelvic Tilt (standing, wall)",
          "Walking (paced)"
        ],
        "exercisePlans": [
          {
            "label": "Knee-to-Chest Stretches (single + bilateral)",
            "sets": "3 x 45 sec Flexion unloads facet joint - primary"
          },
          {
            "label": "pain-relief position Lumbar Rotation Stretch (supine hook-lying)",
            "sets": "3 x 30 sec each Gentle facet mobilisation - stop at pain"
          },
          {
            "label": "Cat-Camel",
            "sets": "3 x 10 reps Segmental lumbar flexion/extension mobility"
          },
          {
            "label": "improve synovial fluid circulation Posterior Pelvic Tilt (standing, wall)",
            "sets": "3 x 20 reps Reduce lumbar lordosis - offload posterior"
          },
          {
            "label": "Walking (paced)",
            "sets": "20 min x 2/day Controlled loading - better than rest; use pain as guide"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Stabilisation & Strengthening",
        "duration": "Week 3 - 10",
        "goals": [
          "Lumbar and hip strength to reduce facet joint load",
          "Restore full lumbar ROM",
          "Return to full ADLs and work",
          "Motor control in functional tasks"
        ],
        "cautions": [
          "Avoid heavy extension-loaded exercises",
          "(hyperextensions, good mornings)",
          "Progress loading gradually - pain flares expected",
          "and manageable",
          "Correct hip hinge pattern to reduce lumbar facet",
          "compression"
        ],
        "progressionMarkers": [
          "Pain £1/10 with all ADLs",
          "Full lumbar ROM - especially extension improving",
          "Return to full work duties"
        ],
        "exercises": [
          "Dead Bug (full progression)",
          "Bird Dog",
          "Side Plank",
          "Hip Flexor Stretch (kneeling)",
          "facet compression Glute Strengthening (bridge, hip thrust)",
          "Lumbar Rotation Mobility (standing)",
          "pain allows Walking (progressive duration)"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug (full progression)",
            "sets": "3 x 10 reps each Deep stabiliser activation - maintain"
          },
          {
            "label": "Bird Dog",
            "sets": "3 x 10 reps each Multifidus + contralateral glute - facet joint"
          },
          {
            "label": "Side Plank",
            "sets": "3 x 30 - 45 sec each Lateral core - reduce lateral shear on facet"
          },
          {
            "label": "Hip Flexor Stretch (kneeling)",
            "sets": "3 x 45 sec each Tight psoas increases lumbar lordosis and"
          },
          {
            "label": "facet compression Glute Strengthening (bridge, hip thrust)",
            "sets": "3 x 15 reps Posterior pelvic tilt via glute max - reduces"
          },
          {
            "label": "Lumbar Rotation Mobility (standing)",
            "sets": "3 x 15 reps each Progressive facet joint loading in rotation as"
          },
          {
            "label": "pain allows Walking (progressive duration)",
            "sets": "30 min daily Graded loading - 10% weekly increase"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 10 - 20",
        "goals": [
          "Return to sport and manual labour",
          "Load tolerance for bending, lifting, twisting",
          "Long-term recurrence prevention"
        ],
        "cautions": [
          "Facet joint injections if conservative management",
          "fails at 8 - 12 weeks",
          "Maintain core program long-term - recurrence",
          "common without exercise",
          "10% weekly loading increase rule"
        ],
        "progressionMarkers": [
          "Pain-free with all sport and work demands",
          "Independent maintenance program",
          "No recurrence for 4 weeks",
          "Manchikanti L et al. (2008). Prevalence of facet joint pain in chronic spinal pain of cervical, thoracic, and lumbar regions.",
          "BMC Musculoskelet Disord.",
          "Cohen SP & Raja SN. (2007). Pathogenesis, diagnosis, and treatment of lumbar zygapophysial (facet) joint pain.",
          "Anesthesiology.",
          "van Kleef M et al. (2010). Radiofrequency treatment of facet-related pain. Pain Pract.",
          "Seffinger MA et al. (2004). Reliability of spinal palpation for diagnosis of back and neck pain. Spine."
        ],
        "exercises": [
          "Romanian Deadlift",
          "Goblet Squat",
          "Pallof Press"
        ],
        "exercisePlans": [
          {
            "label": "Romanian Deadlift",
            "sets": "4 x 10 reps Hip hinge - protect lumbar facets via"
          },
          {
            "label": "Goblet Squat",
            "sets": "4 x 12 reps Full squat - progress load as facet"
          },
          {
            "label": "Pallof Press",
            "sets": "3 x 12 reps each Anti-rotation - protect facets from rotational overload in sport Sport-Specific Training Progressive sessions Gradual return with technique coaching - avoid end-range extension under load"
          }
        ]
      }
    ]
  },
  "sacroiliac_joint_dysfunction": {
    "sourceTitle": "Sacroiliac Joint Dysfunction",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Control & Joint Stabilisation",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce SIJ pain (typically posterior iliac, buttock,",
          "may refer to posterior thigh)",
          "SIJ compression via sacral belt - reduce shear",
          "forces",
          "Identify provocative positions and movements (often",
          "unilateral loading)",
          "Patient education - SIJ contributes to 15 - 30% of"
        ],
        "cautions": [
          "Confirm SIJ diagnosis - cluster of 3+ positive",
          "provocation tests (Thigh Thrust, FABER, Gaenslen)",
          "Rule out inflammatory causes (ankylosing",
          "spondylitis, psoriatic arthritis)",
          "Avoid single-leg stance loading in acute phase -",
          "maximises SIJ shear",
          "SIJ belt worn 24h initially - including sleeping"
        ],
        "progressionMarkers": [
          "Pain £3/10 with daily activities",
          "SIJ provocation tests reducing in severity",
          "Able to stand single-leg 10 sec without SIJ pain"
        ],
        "exercises": [
          "Posterior Pelvic Tilt (supine)",
          "Clamshell (band)",
          "posterior oblique sling system Inner Range Quad (SLR in slight flexion)",
          "Side-lying Hip Abduction",
          "activation Walking (short, even surfaces)"
        ],
        "exercisePlans": [
          {
            "label": "Posterior Pelvic Tilt (supine)",
            "sets": "3 x 20 reps Transversus abdominis activation - force closure of SIJ; primary stabilisation exercise"
          },
          {
            "label": "Clamshell (band)",
            "sets": "3 x 20 reps Gluteus medius - reduces SIJ shear via"
          },
          {
            "label": "posterior oblique sling system Inner Range Quad (SLR in slight flexion)",
            "sets": "3 x 15 reps VMO + hip stabiliser activation - reduce"
          },
          {
            "label": "Side-lying Hip Abduction",
            "sets": "3 x 20 reps Anterior oblique and posterior oblique sling"
          },
          {
            "label": "activation Walking (short, even surfaces)",
            "sets": "15 min x 2/day Controlled loading - avoid prolonged single-leg stance phases"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Sling System Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Anterior and posterior oblique sling strength",
          "Lumbopelvic stability restoration",
          "Normalise gait and functional movement patterns",
          "Return to full daily activities"
        ],
        "cautions": [
          "Avoid heavy asymmetric loading until sling strength",
          "restored",
          "No single-leg heavy loading until Phase 3",
          "Monitor SIJ belt weaning - reduce gradually as",
          "strength improves"
        ],
        "progressionMarkers": [
          "Single-leg stance ³30 sec without SIJ pain",
          "Trendelenburg sign negative",
          "Full return to daily activities"
        ],
        "exercises": [
          "force closure maintained throughout Bridge + Hip Abduction (clamshell at top)",
          "contralateral latissimus dorsi Side Plank (progression to abduction at top)",
          "Hip Thrust (heavy)",
          "Pallof Press",
          "Step-up (lateral and forward)",
          "SIJ pain response Walking (progressive)"
        ],
        "exercisePlans": [
          {
            "label": "force closure maintained throughout Bridge + Hip Abduction (clamshell at top)",
            "sets": "3 x 15 reps Posterior oblique sling - glute max +"
          },
          {
            "label": "contralateral latissimus dorsi Side Plank (progression to abduction at top)",
            "sets": "3 x 30 sec each Anterior oblique sling - obliques +"
          },
          {
            "label": "Hip Thrust (heavy)",
            "sets": "3 x 15 reps Glute max loading - key posterior sling"
          },
          {
            "label": "Pallof Press",
            "sets": "3 x 12 reps each Rotational SIJ stability under controlled load"
          },
          {
            "label": "Step-up (lateral and forward)",
            "sets": "3 x 15 reps each Single-leg loading progression - monitor"
          },
          {
            "label": "SIJ pain response Walking (progressive)",
            "sets": "30 min daily Gait normalisation - minimise pelvic drop (Trendelenburg)"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 20",
        "goals": [
          "Return to sport, manual work, running",
          "Full pelvis and lumbopelvic load tolerance",
          "SIJ belt independence"
        ],
        "cautions": [
          "SIJ injection if inadequate response at 3 months",
          "Radiofrequency denervation or prolotherapy for",
          "chronic cases",
          "Maintain sling program long-term - SIJ dysfunction",
          "recurs without exercise"
        ],
        "progressionMarkers": [
          "SIJ belt-free for all activities",
          "Running 20 min pain-free",
          "Full sport/work demands tolerated",
          "Vleeming A et al. (2012). European guidelines for the diagnosis and treatment of pelvic girdle pain. Eur Spine J.",
          "Laslett M. (2008). Evidence-based diagnosis and treatment of the painful sacroiliac joint. J Man Manip Ther.",
          "Simopoulos TT et al. (2012). A systematic evaluation of prevalence and diagnostic accuracy of sacroiliac joint interventions.",
          "Pain Physician.",
          "Prather H. (2003). Sacroiliac joint pain: practical management. Clin J Sport Med."
        ],
        "exercises": [
          "Single-leg Romanian Deadlift",
          "Lateral Lunge"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Romanian Deadlift",
            "sets": "4 x 10 reps Posterior sling under unilateral load -"
          },
          {
            "label": "Lateral Lunge",
            "sets": "4 x 12 reps each Frontal plane hip loading - SIJ compression in adduction Running Progression Stage program Begin when single-leg hop pain-free - straight then curves Sport-Specific Training Progressive sessions Gradual return - continue SIJ belt for first 4 weeks of sport Maintenance Sling Program 3 x per week Lifelong exercise habit - SIJ relies on muscle not ligament for stability"
          }
        ]
      }
    ]
  },
  "sciatica": {
    "sourceTitle": "Piriformis Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Neural Desensitisation",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce deep gluteal pain and sciatic nerve irritation",
          "Identify and modify provocative activities (sitting, running on cambered surfaces, hip IR)",
          "Piriformis and deep external rotator mobility",
          "Patient education - distinguish from true lumbar radiculopathy; often missed diagnosis"
        ],
        "cautions": [
          "Exclude lumbar disc herniation and true sciatica - piriformis syndrome is a diagnosis of exclusion",
          "Aggressive piriformis stretching may irritate sciatic nerve in acute phase - gentle only",
          "Prolonged sitting is primary provocation - modify chair height, add cushion, take movement breaks",
          "Assess for leg length discrepancy, excessive foot pronation - contributing factors"
        ],
        "progressionMarkers": [
          "Deep gluteal pain ≤3/10 with sitting 20+ min",
          "No acute sciatic radiation during daily activities",
          "Piriformis stretch tolerated without nerve pain"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Biomechanical Correction",
        "duration": "Week 4 - 10",
        "goals": [
          "Restore deep external rotator and gluteal strength",
          "Correct contributing biomechanical factors (excessive foot pronation, weak hip abductors)",
          "Return to walking, low-impact sport, and recreational activities"
        ],
        "cautions": [
          "Avoid aggressive neural stretching - piriformis syndrome often involves neural sensitisation",
          "Running on camber continues to be avoided until strength criteria met"
        ],
        "progressionMarkers": [
          "Sitting tolerance ≥45 min without pain",
          "Deep gluteal pain ≤1/10 with all Phase 2 exercises",
          "Hip ER strength ≥80% symmetry"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 10 - 18",
        "goals": [
          "Full return to running and sport",
          "Long-term sitting tolerance without recurrence",
          "Self-management program established"
        ],
        "cautions": [
          "Return to road running: avoid cambered surfaces long-term",
          "Sitting modification strategies maintained permanently at work/desk"
        ],
        "progressionMarkers": [
          "Running 30 min on flat without deep gluteal pain",
          "No sciatic symptoms with sport-specific demands",
          "Hopayian K et al. (2010). The clinical features of the piriformis syndrome: a systematic review. Eur Spine J.",
          "Boyajian-O'Neill LA et al. (2008). Diagnosis and management of piriformis syndrome. J Am Osteopath Assoc.",
          "Fishman LM et al. (2002). Piriformis syndrome: diagnosis, treatment, and outcome - a 10-year study. Arch Phys Med Rehabil."
        ],
        "exercises": []
      }
    ]
  },
  "cervical_facet_joint_pain": {
    "sourceTitle": "Cervical Facet Joint Pain",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Control & Mobility",
        "duration": "Week 0 - 3",
        "goals": [
          "Reduce cervical facet joint pain (typically unilateral",
          "neck/suboccipital, worse with extension and ipsilateral",
          "rotation)",
          "Restore segmental cervical mobility",
          "Correct forward head and rounded shoulder posture",
          "Patient education - highly responsive to",
          "conservative management"
        ],
        "cautions": [
          "Rule out upper cervical instability (C1 - C2 - Down",
          "syndrome, RA, trauma) before mobilisation",
          "Avoid end-range ipsilateral rotation and extension in",
          "acute phase",
          "No high-velocity manipulation if acute nerve root",
          "involvement",
          "Screen for vertebral artery insufficiency before",
          "cervical manipulation"
        ],
        "progressionMarkers": [
          "Pain £3/10 with daily activities",
          "Cervical rotation ³60° bilaterally",
          "Morning stiffness under 20 min"
        ],
        "exercises": [
          "Cervical Retraction (chin tucks)",
          "correction Cervical AROM (rotation, lateral flexion)",
          "ROM progressively Scapular Retraction + Depression",
          "Heat + Soft Tissue Therapy"
        ],
        "exercisePlans": [
          {
            "label": "Cervical Retraction (chin tucks)",
            "sets": "3 x 15 reps, 5 sec hold Reduce cervical lordosis - offloads posterior facet joints; primary postural"
          },
          {
            "label": "correction Cervical AROM (rotation, lateral flexion)",
            "sets": "3 x 15 reps each Pain-guided - move into comfortable"
          },
          {
            "label": "ROM progressively Scapular Retraction + Depression",
            "sets": "3 x 20 reps, 5 sec hold Reduce upper trapezius dominance and"
          },
          {
            "label": "Heat + Soft Tissue Therapy",
            "sets": "15 min pre-exercise Reduce periarticular muscle spasm - improve mobility of treatment session Pillow Adjustment Education Immediate Correct sleeping position - avoid excessive cervical extension or lateral flexion overnight"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Deep Stabiliser Strengthening",
        "duration": "Week 3 - 10",
        "goals": [
          "Deep cervical flexor (DCF) strength and endurance",
          "Scapular stabiliser retraining",
          "Full pain-free cervical ROM",
          "Return to all occupational and daily demands"
        ],
        "cautions": [
          "Avoid heavy overhead pressing with active cervical",
          "facet pain",
          "Ergonomic workstation assessment - monitor,",
          "keyboard, phone use",
          "Cervical manipulation 2 - 3 sessions may accelerate",
          "recovery - combined with exercise"
        ],
        "progressionMarkers": [
          "Full cervical ROM pain-free",
          "DCF endurance improving on pressure biofeedback",
          "Return to occupational demands without pain"
        ],
        "exercises": [
          "Deep Cervical Flexor Training (CCFT)",
          "avoid SCM substitution Cervical Rotation AROM (progressive)",
          "Cervical Lateral Flexion Stretch",
          "Prone Y/T/W",
          "tension Thoracic Extension (foam roller, towel)",
          "Isometric Cervical Strengthening (multi-directional)"
        ],
        "exercisePlans": [
          {
            "label": "Deep Cervical Flexor Training (CCFT)",
            "sets": "3 x 10 reps, 10 sec hold Target 22 - 30 mmHg on pressure biofeedback - longus colli and capitis;"
          },
          {
            "label": "avoid SCM substitution Cervical Rotation AROM (progressive)",
            "sets": "3 x 15 reps each Progress to end-range as symptoms allow"
          },
          {
            "label": "Cervical Lateral Flexion Stretch",
            "sets": "3 x 45 sec each Contralateral scalene and levator scapulae"
          },
          {
            "label": "Prone Y/T/W",
            "sets": "3 x 12 reps Lower and middle trapezius - reduce compensatory upper cervical muscle"
          },
          {
            "label": "tension Thoracic Extension (foam roller, towel)",
            "sets": "3 x 10 reps Restore thoracic mobility - reduces"
          },
          {
            "label": "Isometric Cervical Strengthening (multi-directional)",
            "sets": "3 x 10 reps, 5 sec hold Flexion, extension, rotation resistance - cervical muscle endurance"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 10 - 20",
        "goals": [
          "Return to sport and all physical demands",
          "Cervical strength and endurance symmetry",
          "Long-term self-management"
        ],
        "cautions": [
          "Cervical medial branch block / radiofrequency",
          "neurotomy if conservative management fails >3",
          "months",
          "Maintain cervical strengthening and posture habits",
          "long-term",
          "Contact sport: protective collar assessment if",
          "recurrent"
        ],
        "progressionMarkers": [
          "Pain-free with all sport demands",
          "Full cervical ROM and strength",
          "Self-managed exercise program in place",
          "Manchikanti L et al. (2002). Prevalence of cervical facet joint pain in chronic neck pain. Pain Physician.",
          "Bogduk N & Marsland A. (1988). The cervical zygapophysial joints as a source of neck pain. Spine.",
          "Gross AR et al. (2015). Manipulation and mobilisation for neck pain. Cochrane.",
          "Ylinen J et al. (2003). Active neck muscle training in the treatment of chronic neck pain. JAMA.",
          "Cleland JA et al. (2005). Examination of a clinical prediction rule to identify patients with neck pain likely to benefit from",
          "thoracic spine thrust manipulation. Phys Ther."
        ],
        "exercises": [
          "DCF Training (progressive)",
          "Overhead Press (progressive load)"
        ],
        "exercisePlans": [
          {
            "label": "DCF Training (progressive)",
            "sets": "4 x 10 reps Progress hold duration and resistance -"
          },
          {
            "label": "Overhead Press (progressive load)",
            "sets": "4 x 10 reps Full overhead loading when cervical ROM and strength restored Sport-Specific Cervical Loading Progressive sessions Tackling, heading, combat sport - graduated return with technique review Postural Habit Education Daily Workstation, phone use, driving - lifelong self-management program"
          }
        ]
      }
    ]
  },
  "whiplash_injury": {
    "sourceTitle": "Whiplash Associated Disorder (WAD Grade II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Week 0 - 3",
        "goals": [
          "Reduce acute cervical pain and muscle guarding",
          "Reassurance and positive prognosis messaging",
          "Maintain mobility - avoid collar immobilisation",
          "Screen for yellow flags (catastrophising,",
          "fear-avoidance)"
        ],
        "cautions": [
          "WAD Grade III (neurological deficit) or IV (fracture)",
          "require imaging and specialist referral",
          "Avoid hard cervical collar - worsens outcomes; soft",
          "collar max 72h only",
          "Screen for upper cervical instability post-MVA",
          "Early psychological support for distress significantly",
          "improves prognosis"
        ],
        "progressionMarkers": [
          "Pain £4/10 with daily activities",
          "Cervical ROM recovering - especially rotation",
          "Yellow flags screened and addressed"
        ],
        "exercises": [
          "Cervical AROM - all planes (immediate)",
          "important intervention - prevents chronic Cervical Retraction (chin tucks)",
          "Shoulder Shrugs + Rolls",
          "Heat Application"
        ],
        "exercisePlans": [
          {
            "label": "Cervical AROM - all planes (immediate)",
            "sets": "3 x 10 reps each direction Early movement is the single most"
          },
          {
            "label": "important intervention - prevents chronic Cervical Retraction (chin tucks)",
            "sets": "3 x 15 reps, 5 sec hold Restore natural cervical curve - reduce"
          },
          {
            "label": "Shoulder Shrugs + Rolls",
            "sets": "3 x 15 reps Reduce upper trapezius spasm -"
          },
          {
            "label": "Heat Application",
            "sets": "15 min x 3 - 4/day Reduce paraspinal muscle spasm - improve mobility Graded Activity + Return to Normal Activities Daily Stay active at work and home - prolonged rest increases chronicity risk"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Active Rehabilitation",
        "duration": "Week 3 - 10",
        "goals": [
          "Restore full cervical ROM",
          "Deep cervical flexor strength",
          "Reduce pain sensitisation and fear-avoidance",
          "Return to full work and driving"
        ],
        "cautions": [
          "WAD has high risk of chronicity - address",
          "psychosocial factors early",
          "Avoid passive treatments only - active participation",
          "is essential",
          "Opioid medications contraindicated for chronic WAD",
          "increase sensitisation"
        ],
        "progressionMarkers": [
          "Full cervical ROM pain-free",
          "Return to full work duties",
          "Pain £2/10 with all daily demands"
        ],
        "exercises": [
          "Deep Cervical Flexor Training (CCFT)",
          "Cervical ROM - progressive",
          "Scapular Retraction + Prone Y/T/W",
          "Cervical Isometrics (multi-directional)",
          "Graded Exercise / Aerobic Conditioning"
        ],
        "exercisePlans": [
          {
            "label": "Deep Cervical Flexor Training (CCFT)",
            "sets": "3 x 10 reps, 10 sec hold Restores DCF function - most impaired muscle group in WAD; use pressure"
          },
          {
            "label": "Cervical ROM - progressive",
            "sets": "3 x 15 reps each direction Full range - including combined movements (rotation + extension) as"
          },
          {
            "label": "Scapular Retraction + Prone Y/T/W",
            "sets": "3 x 12 - 15 reps Restore scapular and upper back control -"
          },
          {
            "label": "Cervical Isometrics (multi-directional)",
            "sets": "3 x 10 reps, 5 sec hold Flexion, extension, lateral flexion, rotation"
          },
          {
            "label": "Graded Exercise / Aerobic Conditioning",
            "sets": "30 min Exercise-induced analgesia - highly effective for pain sensitisation in WAD Thoracic Manipulation / Mobilisation Per physiotherapist Strong evidence - reduces cervical pain and improves ROM in WAD"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 10 - 20",
        "goals": [
          "Return to sport and full physical activity",
          "Long-term pain management independence",
          "Recurrence prevention education"
        ],
        "cautions": [
          "Chronic WAD (>3 months): pain neuroscience",
          "education essential",
          "Avoid over-medicalisation - re-imaging rarely",
          "changes management",
          "Multidisciplinary approach for chronic WAD with",
          "psychological comorbidity"
        ],
        "progressionMarkers": [
          "Pain-free with all activity demands",
          "Psychological readiness and confidence",
          "Self-managed without ongoing therapy",
          "Spitzer WO et al. (1995). Scientific monograph of the Quebec Task Force on Whiplash-Associated Disorders. Spine.",
          "Michaleff ZA et al. (2014). Comprehensive physiotherapy exercise programme or advice for chronic whiplash. Lancet.",
          "Lamb SE et al. (2013). Managing Injuries of the Neck Trial (MINT). BMJ.",
          "Sterling M et al. (2011). Cervical musculoskeletal impairment is common in chronic whiplash associated disorder. Man Ther.",
          "Jull G et al. (2007). Retraining cervical joint position sense: the effect of two exercise regimes. J Orthop Res."
        ],
        "exercises": [
          "Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Strengthening",
            "sets": "4 x 10 reps Full range overhead press, rows, deadlift - normalise loading Pain Neuroscience Education Sessions 1 - 3 Explain sensitisation, normal healing - significantly reduces chronicity Sport-Specific Return Program Progressive Contact sport: tackle technique review, protective headgear discussion Self-Management Plan Ongoing Home exercise, activity pacing, sleep hygiene, stress management"
          }
        ]
      }
    ]
  },
  "vertebral_fracture": {
    "sourceTitle": "Osteoporotic Vertebral Fracture (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection & Pain Management",
        "duration": "Week 0 - 6",
        "goals": [
          "Fracture healing via protected activity - avoid",
          "further compression",
          "Acute pain control",
          "Prevent deconditioning and bed-rest complications",
          "Medical management: calcium, vitamin D,",
          "bisphosphonate review"
        ],
        "cautions": [
          "AVOID all spinal flexion exercises - dramatically",
          "increases vertebral fracture risk",
          "No lumbar rotation under load",
          "Thoracic brace (TLSO) may be prescribed - wear",
          "as directed",
          "Monitor neurological status - cord compression is",
          "rare but urgent if present"
        ],
        "progressionMarkers": [
          "Pain £4/10 with walking",
          "Fracture clinically stable at 6-week review",
          "Neurological status intact"
        ],
        "exercises": [
          "Breathing Exercises (diaphragmatic)",
          "Ankle Pumps + Lower Limb AROM",
          "Isometric Gluteal Sets",
          "Hip Extension in Standing (gentle)",
          "maintained; no forward lean Gentle Walking (with brace if prescribed)"
        ],
        "exercisePlans": [
          {
            "label": "Breathing Exercises (diaphragmatic)",
            "sets": "5 min x 4/day Maintain chest expansion - prevents"
          },
          {
            "label": "Ankle Pumps + Lower Limb AROM",
            "sets": "10 reps every hour DVT prevention - critical in acute fracture"
          },
          {
            "label": "Isometric Gluteal Sets",
            "sets": "3 x 20 reps Maintain hip extensor activation without"
          },
          {
            "label": "Hip Extension in Standing (gentle)",
            "sets": "3 x 15 reps Posterior chain activation - neutral spine"
          },
          {
            "label": "maintained; no forward lean Gentle Walking (with brace if prescribed)",
            "sets": "10 min x 2 - 3/day Weight bearing - essential for bone healing; prevents osteoporosis progression"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Extension Strengthening",
        "duration": "Week 6 - 16",
        "goals": [
          "Spinal extensor and paraspinal strength (protects",
          "vertebral body in extension)",
          "Restore functional mobility - avoid flexion-loaded",
          "movements",
          "Reduce kyphosis progression",
          "Fall prevention - critical in osteoporotic population"
        ],
        "cautions": [
          "NO spinal flexion exercises for 12 months",
          "post-fracture minimum",
          "No abdominal crunches, sit-ups, or any trunk flexion",
          "under load - ever",
          "Avoid carrying weight > 5 kg initially",
          "Fall prevention paramount - hip protectors, home",
          "hazard assessment"
        ],
        "progressionMarkers": [
          "Pain £2/10 with walking and daily activities",
          "Spinal extensor strength improving",
          "Balance test improving - Timed Up and Go under 12 sec"
        ],
        "exercises": [
          "Prone Back Extension (isometric, Mackenzie)",
          "spinal extensors protect vertebral body Standing Back Extension (hands behind back)",
          "Scapular Retraction + Posterior Row (band)",
          "kyphosis load on fractured vertebrae Hip Hinge (Romanian Deadlift - spine neutral)",
          "extension during functional tasks Balance Training (static + dynamic)",
          "Walking (progressive)"
        ],
        "exercisePlans": [
          {
            "label": "Prone Back Extension (isometric, Mackenzie)",
            "sets": "3 x 10 reps, 5 sec hold Key exercise for osteoporotic fracture -"
          },
          {
            "label": "spinal extensors protect vertebral body Standing Back Extension (hands behind back)",
            "sets": "3 x 15 reps Functional extension - thoracic kyphosis"
          },
          {
            "label": "Scapular Retraction + Posterior Row (band)",
            "sets": "3 x 20 reps Mid-thoracic extensor activation - reduce"
          },
          {
            "label": "kyphosis load on fractured vertebrae Hip Hinge (Romanian Deadlift - spine neutral)",
            "sets": "3 x 12 reps Posterior chain loading - maintain spine in"
          },
          {
            "label": "extension during functional tasks Balance Training (static + dynamic)",
            "sets": "3 x 45 sec each Fall prevention - most important injury"
          },
          {
            "label": "Walking (progressive)",
            "sets": "45 min daily Weight-bearing - bone loading stimulus; best non-pharmacological osteoporosis intervention Tai Chi or Similar Balance Programme 3 x week Strong evidence for fall reduction in older adults with osteoporosis"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Long-Term Osteoporosis Management",
        "duration": "Month 4+",
        "goals": [
          "Maximise bone density via targeted loading",
          "Reduce fracture recurrence risk",
          "Full functional independence",
          "Long-term fall prevention program"
        ],
        "cautions": [
          "Avoid ALL spinal flexion exercises lifelong",
          "Annual DEXA scan monitoring",
          "Review medications with GP - bisphosphonates,",
          "hormone therapy, calcium/Vit D",
          "Second fracture risk very high - bone protection is",
          "lifelong priority"
        ],
        "progressionMarkers": [
          "Full independence with all activities of daily living",
          "No further fractures",
          "DEXA scan monitoring established",
          "Kanis JA et al. (2013). European guidance for the diagnosis and management of osteoporosis in postmenopausal women.",
          "Osteoporos Int.",
          "Sinaki M et al. (2002). Stronger back muscles reduce the incidence of vertebral fractures. Bone.",
          "Giangregorio LM et al. (2015). Too fit to fracture: exercise recommendations for individuals with osteoporosis or osteoporotic",
          "vertebral fracture. Osteoporos Int.",
          "Sherrington C et al. (2019). Exercise for preventing falls in older people living in the community. Cochrane."
        ],
        "exercises": []
      }
    ]
  },
  "scheuermanns_kyphosis": {
    "sourceTitle": "Scheuermann's Kyphosis (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Postural Awareness & Flexibility",
        "duration": "Week 0 - 6",
        "goals": [
          "Increase thoracic mobility and reduce fixed kyphosis",
          "progression",
          "Strengthen thoracic extensors and scapular",
          "retractors",
          "Patient education - bracing most effective during",
          "growth spurt (Risser grade 3 or less)",
          "Reduce pain (typically interscapular or",
          "thoracolumbar junction)"
        ],
        "cautions": [
          "Milwaukee or Boston-Thoracic brace if curve >45°",
          "and skeletal immaturity - orthopaedic management",
          "Avoid heavy spinal flexion loading (rowing, deadlift",
          "with rounding)",
          "No intensive spinal extension in severe rigid",
          "kyphosis - may cause pain at thoracolumbar junction",
          "Surgery considered for curves >70 - 75° with",
          "neurological deficit or refractory pain"
        ],
        "progressionMarkers": [
          "Thoracic extension mobility improving",
          "Postural awareness in standing and sitting",
          "Pain £2/10 with daily activities"
        ],
        "exercises": [
          "Thoracic Extension (foam roller / towel roll)",
          "key mobilisation exercise Prone Back Extension (passive and active)",
          "Pectoralis Major Stretch (doorway)",
          "Chin Tuck + Cervical Retraction"
        ],
        "exercisePlans": [
          {
            "label": "Thoracic Extension (foam roller / towel roll)",
            "sets": "3 x 10 reps, 5 sec hold Extend over foam roller at apex of kyphosis"
          },
          {
            "label": "key mobilisation exercise Prone Back Extension (passive and active)",
            "sets": "3 x 10 reps Gravity-assisted thoracic extension -"
          },
          {
            "label": "Pectoralis Major Stretch (doorway)",
            "sets": "3 x 45 sec Anterior chest tightness perpetuates"
          },
          {
            "label": "Chin Tuck + Cervical Retraction",
            "sets": "3 x 15 reps Correct compensatory forward head posture - improve sagittal alignment Standing Postural Awareness Hourly cue Wall stand: head, shoulders, hips, heels touching - proprioceptive correction"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Targeted Strengthening",
        "duration": "Week 6 - 20",
        "goals": [
          "Thoracic extensor and scapular retractor strength",
          "Core stability in extension-neutral spine",
          "Reduce kyphotic progression in skeletally immature",
          "patients",
          "Return to full sport and recreational activity"
        ],
        "cautions": [
          "Avoid exercises that increase thoracic flexion under",
          "load (rowing with kyphosis, overhead carry)",
          "Bracing compliance critical in growing patients -",
          "16 - 23h per day for best results",
          "Gymnastics, swimming backstroke, and extension",
          "sports are beneficial"
        ],
        "progressionMarkers": [
          "Prone Y/T/W with 2+ kg without pain",
          "Full sport participation",
          "Postural correction sustained without cueing"
        ],
        "exercises": [
          "Prone Y/T/W (progressive weight)",
          "important strengthening exercise Prone Back Extension (full active)",
          "to resistance band across shoulders Seated Row (cable / band)",
          "lower trapezius priority Dead Bug (spine neutral - NOT kyphotic)",
          "neutral - not flexion-biased Hip Flexor Stretch (Thomas position)",
          "Chin Tuck with Resistance Band"
        ],
        "exercisePlans": [
          {
            "label": "Prone Y/T/W (progressive weight)",
            "sets": "3 x 12 - 15 reps Comprehensive scapular retractor and thoracic extensor program - most"
          },
          {
            "label": "important strengthening exercise Prone Back Extension (full active)",
            "sets": "3 x 15 reps, 3 sec hold Active thoracic extensor loading - progress"
          },
          {
            "label": "to resistance band across shoulders Seated Row (cable / band)",
            "sets": "4 x 15 reps Retract and depress scapulae - mid and"
          },
          {
            "label": "lower trapezius priority Dead Bug (spine neutral - NOT kyphotic)",
            "sets": "3 x 10 reps Core stabilisation maintaining thoracic"
          },
          {
            "label": "neutral - not flexion-biased Hip Flexor Stretch (Thomas position)",
            "sets": "3 x 45 sec each Anterior chain flexibility - prevents anterior pelvic tilt and compensatory lumbar"
          },
          {
            "label": "Chin Tuck with Resistance Band",
            "sets": "3 x 15 reps DCF strengthening - reduce forward head compensatory posture"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Maintenance & Long-Term Management",
        "duration": "Month 5+",
        "goals": [
          "Maintain thoracic extension mobility long-term",
          "Prevent curve progression in skeletally mature",
          "patients",
          "Full sport and occupational independence"
        ],
        "cautions": [
          "Kyphosis stabilises at skeletal maturity - exercise",
          "cannot reverse fixed bony deformity",
          "Maintain upper back strengthening lifelong -",
          "prevents pain recurrence",
          "Ergonomic desk setup critical for sedentary workers"
        ],
        "progressionMarkers": [
          "No pain with daily or sporting activities",
          "Maintenance program independently performed",
          "Orthopaedic review if curve progressing despite compliance",
          "Lowe TG. (1990). Scheuermann disease. J Bone Joint Surg Am.",
          "Palazzo C et al. (2016). Scheuermann's kyphosis: a review of the literature and a current treatment algorithm. Eur Spine J.",
          "Murray PM et al. (1993). The natural history and long-term follow-up of Scheuermann kyphosis. J Bone Joint Surg.",
          "Weiss HR & Turnbull D. (2011). Kyphosis: Physiotherapy and surgical management. Scoliosis."
        ],
        "exercises": [
          "Thoracic Extension Daily Program"
        ],
        "exercisePlans": [
          {
            "label": "Thoracic Extension Daily Program",
            "sets": "10 min daily Foam roller + prone extension + pec stretch - maintain mobility gains Progressive Upper Back Loading 3 x week Increase resistance in Y/T/W, rows, and pull-ups - long-term strength maintenance Swimming (backstroke preferred) 2 x week Thoracic extension loaded sport - highly beneficial for Scheuermann's Postural Habit Program Daily Ergonomic workstation, phone use posture, sleep position education"
          }
        ]
      }
    ]
  },
  "thoracic_disc_herniation": {
    "sourceTitle": "Thoracic Disc Herniation",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce thoracic pain and intercostal / girdle referral",
          "Identify directional preference (extension or flexion",
          "relief)",
          "Neurological monitoring - thoracic disc can cause",
          "myelopathy",
          "Patient education - most resolve with conservative",
          "management"
        ],
        "cautions": [
          "URGENT: Myelopathy signs (bilateral lower limb",
          "weakness/spasticity, gait disturbance, bladder/bowel)",
          "emergency neurosurgical referral",
          "Thoracic disc herniation is rare (0.5% of disc",
          "herniations) - rule out other causes",
          "Avoid thoracic manipulation if significant cord",
          "compromise suspected",
          "MRI is investigation of choice - CT myelogram if",
          "MRI contraindicated"
        ],
        "progressionMarkers": [
          "Pain £4/10 with daily activities",
          "No progressive neurological symptoms",
          "Directional preference identified"
        ],
        "exercises": [
          "directional preference early Prone Lying (passive extension)",
          "spine Neural Mobilisation (intercostal / thoracic)",
          "gentle neural gliding Thoracic Extension (foam roller - mid-thoracic)",
          "Walking (paced)"
        ],
        "exercisePlans": [
          {
            "label": "directional preference early Prone Lying (passive extension)",
            "sets": "3 x 5 min Extension bias if symptoms centralise - McKenzie approach adapted for thoracic"
          },
          {
            "label": "spine Neural Mobilisation (intercostal / thoracic)",
            "sets": "3 x 10 reps Trunk side bend away from painful side -"
          },
          {
            "label": "gentle neural gliding Thoracic Extension (foam roller - mid-thoracic)",
            "sets": "3 x 10 reps Segmental mobilisation at disc level -"
          },
          {
            "label": "Walking (paced)",
            "sets": "20 min x 2/day Controlled axial loading - better than rest; monitor for myelopathic gait change"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Stabilisation & Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Thoracic extensor and core strength",
          "Full thoracic ROM pain-free",
          "Return to full daily activities and work"
        ],
        "cautions": [
          "Avoid heavy axial loading (barbell squat, deadlift)",
          "until 12 weeks",
          "No contact sport until neurological status confirmed",
          "clear",
          "Monitor for symptom recurrence with loading"
        ],
        "progressionMarkers": [
          "Pain £1/10 with all activities",
          "Full thoracic ROM restored",
          "Return to full work duties"
        ],
        "exercises": [
          "Thoracic Extension Strengthening (prone Y/T/W)",
          "Seated Row",
          "kyphosis and disc compression Dead Bug (thoracic neutral)",
          "Thoracic Rotation Mobility (seated)",
          "Hip Flexor Stretch",
          "Walking (progressive)"
        ],
        "exercisePlans": [
          {
            "label": "Thoracic Extension Strengthening (prone Y/T/W)",
            "sets": "3 x 12 reps Thoracic extensor and scapular retractor loading - reduces disc flexion stress"
          },
          {
            "label": "Seated Row",
            "sets": "3 x 15 reps Mid and lower trapezius - reduce thoracic"
          },
          {
            "label": "kyphosis and disc compression Dead Bug (thoracic neutral)",
            "sets": "3 x 10 reps Core stabilisation without thoracic flexion"
          },
          {
            "label": "Thoracic Rotation Mobility (seated)",
            "sets": "3 x 15 reps each Restore thoracic rotation - segment above"
          },
          {
            "label": "Hip Flexor Stretch",
            "sets": "3 x 45 sec each Reduce thoracolumbar junction"
          },
          {
            "label": "Walking (progressive)",
            "sets": "45 min daily Graded axial loading - best general intervention"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Return to sport and manual labour",
          "Full thoracic spine loading tolerance",
          "Long-term recurrence prevention"
        ],
        "cautions": [
          "Surgical referral (discectomy, corpectomy) for",
          "persistent myelopathy or failed conservative",
          "management >6 months",
          "Thoracic disc surgery has higher risk than lumbar -",
          "clarify conservative ceiling",
          "Maintain thoracic extension program lifelong"
        ],
        "progressionMarkers": [
          "Pain-free with all functional demands",
          "No myelopathic signs",
          "Surgeon clearance for full activity",
          "Stillerman CB et al. (1998). Patient management and clinical outcome after thoracoscopic thoracic discectomy.",
          "Neurosurgery.",
          "Wood KB et al. (1997). Magnetic resonance imaging of the thoracic spine. J Bone Joint Surg.",
          "Arce CA & Dohrmann GJ. (1985). Herniated thoracic disks. Neurol Clin.",
          "Bouthors C et al. (2018). Surgical treatment of thoracic disc herniations: a systematic review. Eur Spine J."
        ],
        "exercises": [
          "Overhead Press",
          "Pull-ups / Lat Pulldown"
        ],
        "exercisePlans": [
          {
            "label": "Overhead Press",
            "sets": "4 x 10 reps Thoracic extension maintained throughout"
          },
          {
            "label": "Pull-ups / Lat Pulldown",
            "sets": "4 x 10 reps Thoracic decompression movement - distraction force through disc Sport-Specific Return Progressive sessions Gradual return - contact sport with medical clearance only"
          }
        ]
      }
    ]
  },
  "post_laminectomy_rehab": {
    "sourceTitle": "Post-Laminectomy Rehabilitation",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Immediate Post-operative",
        "duration": "Week 0 - 4",
        "goals": [
          "Wound healing and pain management",
          "Begin controlled ambulation - same day or day 1",
          "post-op",
          "DVT prevention",
          "Patient education: lifting restrictions, posture, activity",
          "modification"
        ],
        "cautions": [
          "No lifting >2 kg for first 4 - 6 weeks",
          "No sustained sitting >30 min initially",
          "No bending, twisting, or heavy exertion during",
          "healing phase",
          "Monitor wound - infection, CSF leak, haematoma",
          "are surgical emergencies"
        ],
        "progressionMarkers": [
          "Independent ambulation on flat with or without device",
          "Wound healed - sutures/staples removed at 10 - 14 days",
          "Pain £4/10 with walking"
        ],
        "exercises": [
          "Ankle Pumps (immediate post-op) 10 x every hour DVT prevention - begin in recovery room Walking (hospital corridors - same day)",
          "Diaphragmatic Breathing",
          "Quad Sets + Ankle Pumps"
        ],
        "exercisePlans": [
          {
            "label": "Ankle Pumps (immediate post-op) 10 x every hour DVT prevention - begin in recovery room Walking (hospital corridors - same day)",
            "sets": "10 min x 3 - 4/day Early mobilisation is safe and improves outcomes - avoid sitting to standing repeatedly Log Roll Technique (bed mobility) Every position change Protect operative site - engage core"
          },
          {
            "label": "Diaphragmatic Breathing",
            "sets": "5 min x 4/day Prevent atelectasis - especially if epidural"
          },
          {
            "label": "Quad Sets + Ankle Pumps",
            "sets": "3 x 20 reps Maintain lower limb activation while mobility limited"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Core Activation & Mobility",
        "duration": "Week 4 - 10",
        "goals": [
          "Gradual lumbar core stabilisation",
          "Restore lumbar ROM - especially flexion",
          "Nerve root pain resolving",
          "Return to light work and ADLs"
        ],
        "cautions": [
          "Avoid heavy lifting until 8 - 12 weeks post-op",
          "No return to manual labour until 12 weeks minimum",
          "Monitor for recurrent disc herniation - foot drop,",
          "saddle anaesthesia are emergencies",
          "Scar tissue management at wound - soft tissue",
          "mobilisation week 4 - 6"
        ],
        "progressionMarkers": [
          "Walking 30 min continuously",
          "Nerve root symptoms (leg pain, pins and needles) resolving",
          "Return to light occupational duties"
        ],
        "exercises": [
          "Posterior Pelvic Tilt",
          "reestablish motor control post-laminectomy Heel Slides (AAROM lumbar flexion)",
          "root symptoms worsen Dead Bug (modified - arms only initially)",
          "Bridge (bilateral)",
          "Walking Program (progressive)",
          "Stationary Bike (week 6+)"
        ],
        "exercisePlans": [
          {
            "label": "Posterior Pelvic Tilt",
            "sets": "3 x 20 reps Transversus abdominis activation -"
          },
          {
            "label": "reestablish motor control post-laminectomy Heel Slides (AAROM lumbar flexion)",
            "sets": "3 x 15 reps Gentle lumbar flexion ROM - avoid if nerve"
          },
          {
            "label": "root symptoms worsen Dead Bug (modified - arms only initially)",
            "sets": "3 x 10 reps Gradual progression of core loading -"
          },
          {
            "label": "Bridge (bilateral)",
            "sets": "3 x 15 reps Posterior chain activation - glute max and"
          },
          {
            "label": "Walking Program (progressive)",
            "sets": "30 min daily Increase by 5 min per week - best"
          },
          {
            "label": "Stationary Bike (week 6+)",
            "sets": "20 min Low-impact cardiovascular - slight forward lean reduces posterior element stress Neural Mobilisation (sciatic slider - if"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Progressive Strengthening & Return to Activity",
        "duration": "Week 10 - 24",
        "goals": [
          "Full lumbar core strength and endurance",
          "Return to manual work, sport, and recreational",
          "activities",
          "Long-term spine health maintenance",
          "Prevent adjacent segment disease"
        ],
        "cautions": [
          "Revision surgery risk is higher than primary -",
          "protect the spine long-term",
          "Avoid heavy spinal loading without adequate core",
          "preparation (minimum 12 weeks)",
          "Ergonomic assessment for return to manual work -",
          "technique coaching essential"
        ],
        "progressionMarkers": [
          "Pain-free with all work and recreational demands",
          "Neurological function fully restored",
          "Core endurance - plank ³60 sec, dead bug full 3 x 10",
          "Surgeon clearance at 3 - 6 month review",
          "Ostelo RW et al. (2003). Rehabilitation after lumbar disc surgery. Cochrane Database Syst Rev.",
          "Kjellby-Wendt G et al. (1998). Early active rehabilitation after surgery for lumbar disc herniation. Spine.",
          "Danielsen JM et al. (2000). Early aggressive exercise for postoperative rehabilitation after discectomy. Spine.",
          "Mannion AF et al. (2007). Active therapy for chronic low back pain. Eur Spine J.",
          "Carragee EJ & Kim DH. (1997). A prospective analysis of magnetic resonance imaging findings in patients with sciatica and",
          "lumbar disc herniation. Spine.",
          "Hip • Elbow & Wrist",
          "Evidence-Based Phased Rehabilitation"
        ],
        "exercises": [
          "Dead Bug - full progression",
          "Bird Dog - weighted progression",
          "paraspinal muscles Side Plank (modified → full)",
          "obliques Romanian Deadlift (hip hinge)",
          "Leg Press (60 - 90°)"
        ],
        "exercisePlans": [
          {
            "label": "Dead Bug - full progression",
            "sets": "3 x 10 reps each Full contralateral arm/leg extension - cornerstone post-laminectomy core"
          },
          {
            "label": "Bird Dog - weighted progression",
            "sets": "3 x 10 reps each Multifidus loading - important post-laminectomy as surgery disrupts"
          },
          {
            "label": "paraspinal muscles Side Plank (modified → full)",
            "sets": "3 x 30 - 45 sec each Lateral core - quadratus lumborum and"
          },
          {
            "label": "obliques Romanian Deadlift (hip hinge)",
            "sets": "4 x 10 reps Posterior chain strength - protect spine via"
          },
          {
            "label": "Leg Press (60 - 90°)",
            "sets": "4 x 12 reps Lower limb strengthening without excessive spinal compressive load Sport-Specific Return Program Progressive stages Return to golf, running, cycling - graded protocol; contact sport after surgeon clearance Ergonomic and Lifting Education Ongoing Correct lifting technique, posture, load management - lifelong spine protection"
          }
        ]
      }
    ]
  },
  "hip_dysplasia_labral_tear": {
    "sourceTitle": "Hip Labral Tear (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Activity Modification",
        "duration": "Week 0 - 6",
        "goals": [
          "Reduce intra-articular pain and inflammation",
          "Identify and eliminate provocative loading positions (end-range flexion, IR)",
          "Restore pain-free range of motion within safe arcs",
          "Patient education - natural history, activity modification, postural correction"
        ],
        "cautions": [
          "Avoid deep hip flexion beyond 90° (provocative for anterior labrum)",
          "No pivoting or cutting - high torsional stress on labrum",
          "Avoid hip external rotation combined with extension (prone lying)",
          "Monitor for clicking, locking or giving way - may indicate displaced labral tear requiring surgical review"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 with daily activities and exercise",
          "No clicking, locking, or giving way with walking",
          "Hip AROM improving in pain-free range"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Stabilisation & Progressive Strengthening",
        "duration": "Week 6 - 16",
        "goals": [
          "Restore hip abductor, extensor, and external rotator strength",
          "Normalise lumbopelvic motor control and gait mechanics",
          "Progressive closed-chain loading within safe range",
          "Return to full ADLs and low-impact recreational activities"
        ],
        "cautions": [
          "Avoid deep squat (>90° hip flexion) until pain-free at 90°",
          "No high-impact loading or pivoting sports yet",
          "Continue to monitor for labral symptoms with load progression"
        ],
        "progressionMarkers": [
          "Hip abductor strength ≥75% symmetry (dynamometry or manual testing)",
          "Single-leg balance ≥45 sec without pelvic drop",
          "Pain ≤2/10 with all phase 2 exercises"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport & Function",
        "duration": "Week 16 - 24+",
        "goals": [
          "Full return to sport, running, and recreational activities",
          "Hip strength symmetry ≥90% (LSI)",
          "Long-term self-management - recurrence prevention"
        ],
        "cautions": [
          "Surgical referral if symptoms persist beyond 3 - 4 months without improvement",
          "Avoid return to pivoting/contact sport before strength and hop tests meet criteria",
          "10% weekly mileage increase rule for running return"
        ],
        "progressionMarkers": [
          "Hop test LSI ≥90%",
          "Running 30 min pain-free",
          "Full sport participation without pain or locking",
          "Groh MM & Herrera J. (2009). A comprehensive review of hip labral tears. Curr Rev Musculoskelet Med.",
          "Enseki KR et al. (2006). The hip joint: arthroscopic procedures and postoperative rehabilitation. J Orthop Sports Phys Ther.",
          "Lewis CL & Sahrmann SA. (2006). Acetabular labral tears. Phys Ther.",
          "Reiman MP & Thorborg K. (2014). Clinical examination and physical assessment of hip joint-related pain in athletes. Int J Sports Phys Ther."
        ],
        "exercises": []
      }
    ]
  },
  "total_hip_arthroplasty": {
    "sourceTitle": "Total Hip Arthroplasty (THA)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Post-operative",
        "duration": "Week 0 - 6",
        "goals": [
          "Safe mobilisation with assistive device - achieve FWB as tolerated",
          "Wound healing and oedema management",
          "DVT prevention - early mobilisation and ankle pumps"
        ],
        "cautions": [
          "■ PRECAUTIONS",
          "POSTERIOR APPROACH: No hip flexion >90°, no IR, no adduction past midline",
          "ANTERIOR APPROACH: No hip extension past neutral, no ER in extended position",
          "Anticoagulation per medical team - DVT risk high post-THA",
          "Monitor wound for haematoma or infection",
          "No pivoting on operative leg - rotate whole body when turning"
        ],
        "progressionMarkers": [
          "FWB with single assistive device (one crutch / stick)",
          "Wound healed - sutures/staples removed",
          "Hip ROM improving within precaution limits"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 6 - 12",
        "goals": [
          "Restore hip abductor and extensor strength - eliminate Trendelenburg gait",
          "Progress to unassisted ambulation on all surfaces",
          "Normalise stair ascent and descent",
          "Begin progressive closed-chain strengthening"
        ],
        "cautions": [
          "THA precautions remain until surgeon formally clears (typically 6 - 12 weeks)",
          "Avoid high-impact loading - no running yet",
          "Monitor for hip pain, clicking, or instability with loading"
        ],
        "progressionMarkers": [
          "Walking independently without assistive device",
          "No Trendelenburg sign at self-selected walking speed",
          "Hip abductor strength ≥70% symmetry"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Function",
        "duration": "Week 12 - 26",
        "goals": [
          "Full lower limb strength symmetry ≥80%",
          "Return to recreational activities: walking, golf, cycling, swimming",
          "Long-term joint preservation - activity modification education"
        ],
        "cautions": [
          "High-impact sport (running, racquet sports, football) generally discouraged long-term - discuss with surgeon",
          "Low-impact activities: golf, swimming, cycling, doubles tennis - generally permitted at 6 months",
          "Maintain healthy weight - each kg excess loads THA components significantly"
        ],
        "progressionMarkers": [
          "Walking 30 min without pain or assistive device",
          "Lower limb strength ≥80% symmetry",
          "Surgeon clearance for recreational activity at 6-month review",
          "Bandholm T & Kehlet H. (2012). Physiotherapy exercise after fast-track total hip and knee arthroplasty. Acta Orthop.",
          "Minns Lowe CJ et al. (2009). Effectiveness of physiotherapy exercise following hip arthroplasty. BMC Musculoskelet Disord.",
          "Westby MD & Backman CL. (2010). Patient and health professional views on rehabilitation practices and outcomes following THA and TKA. Physiother Can.",
          "Artz N et al. (2015). Effectiveness of physiotherapy exercise following THA: systematic review. BMC Musculoskelet Disord."
        ],
        "exercises": []
      }
    ]
  },
  "hamstring_strain": {
    "sourceTitle": "Hamstring Strain (Grade II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Protection & Early Loading",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce pain and haematoma formation",
          "Maintain tissue mobility - prevent excessive scar formation",
          "Early pain-free active range of motion",
          "Patient education - avoid passive stretching in reactive phase"
        ],
        "cautions": [
          "DO NOT aggressively stretch hamstring in first 2 weeks - risk of re-tear and nerve involvement",
          "Crutches if antalgic gait - normalise as soon as tolerated",
          "Monitor for proximal hamstring avulsion (unable to flex knee against gravity)",
          "Grade II involves partial tear - return to sport typically 4 - 8 weeks"
        ],
        "progressionMarkers": [
          "Walking pain-free without antalgic gait",
          "Isometric strength 70% or greater of contralateral side",
          "Pain ≤3/10 during all Phase 1 exercises"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Eccentric Strengthening",
        "duration": "Week 2 - 6",
        "goals": [
          "Progressive hamstring loading using eccentric protocol",
          "Restore full knee extension ROM within pain tolerance",
          "Running preparation - straight-line jogging without pain",
          "Re-establish neuromuscular control and inter-limb symmetry"
        ],
        "cautions": [
          "Apply 24h pain rule to guide load progression",
          "Monitor for biceps femoris proximal pain - may indicate proximal hamstring tendinopathy complication",
          "No high-speed sprinting or kicking until strength criteria met"
        ],
        "progressionMarkers": [
          "Hamstring strength ≥80% symmetry (dynamometry preferred)",
          "Jogging 15 min continuously without pain or limp",
          "Full knee extension ROM - no end-range tightness"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 6 - 10",
        "goals": [
          "Full sprint speed and change-of-direction tolerance",
          "Hamstring strength LSI ≥90%",
          "Return to full training and competition"
        ],
        "cautions": [
          "Recurrence risk is highest at return to sport - do not rush criteria",
          "Continue Nordic hamstring program 2 x per week as permanent maintenance",
          "10% weekly increase in sprint intensity and volume"
        ],
        "progressionMarkers": [
          "Sprint at 100% of maximal velocity without pain or apprehension",
          "Hop test LSI ≥90%",
          "Hamstring strength LSI ≥90% at 60°/sec and 300°/sec isokinetic speeds",
          "Askling CM et al. (2013). Proximal hamstring strains of stretching type in different sports. AJSM.",
          "Petersen J et al. (2011). Preventive effect of eccentric training on acute hamstring injuries in men's soccer. AJSM.",
          "Ekstrand J et al. (2012). Hamstring muscle injuries in professional football: the correlation of MRI findings with return to play. BJSM.",
          "Docking SI et al. (2016). Rehabilitation of hamstring muscle injuries: a literature review. Curr Sports Med Rep."
        ],
        "exercises": []
      }
    ]
  },
  "greater_trochanteric_pain_syndrome": {
    "sourceTitle": "Greater Trochanteric Pain Syndrome (GTPS)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Isometric Loading",
        "duration": "Week 0 - 6",
        "goals": [
          "Reduce lateral hip pain and tenderness over greater trochanter",
          "Identify and modify compressive load provocations (adduction, crossing legs, hip drop)",
          "Isometric loading for analgesia",
          "Patient education - tendon continuum model; avoid stretching into hip adduction"
        ],
        "cautions": [
          "AVOID hip adduction past neutral - sitting cross-legged, lying on side with top leg drooping",
          "AVOID standing hip stretch (pulling foot to opposite shoulder) - compresses gluteal tendons",
          "AVOID running on cambered roads (downhill side leg in adduction)",
          "Corticosteroid injection offers short-term relief but inferior long-term outcomes vs. loading exercise"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 during isometrics",
          "Morning stiffness <20 min",
          "Provocative positions identified and successfully modified"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Tendon Loading",
        "duration": "Week 6 - 14",
        "goals": [
          "Tendon and gluteal muscle structural adaptation via heavy slow resistance",
          "Hip abductor strength symmetry ≥80%",
          "Normalise gait - eliminate hip drop (Trendelenburg) in walking"
        ],
        "cautions": [
          "24h pain rule - soreness allowed during/after exercise, must resolve within 24h",
          "Avoid excessive hip adduction loading (wide step-downs, steep side slopes)",
          "No plyometric loading until end of phase 2"
        ],
        "progressionMarkers": [
          "Hip abductor strength ≥80% symmetry",
          "Single-leg squat with minimal pelvic drop",
          "Walking 30 min pain-free"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Running & Sport",
        "duration": "Week 14 - 24",
        "goals": [
          "Full running and sport tolerance without lateral hip pain",
          "Hip abductor LSI ≥90%",
          "Long-term recurrence prevention - lifelong load management program"
        ],
        "cautions": [
          "10% weekly mileage increase rule",
          "Avoid cambered road running - flat surfaces preferred",
          "Continue compression avoidance strategies permanently (sitting posture, sleep position)"
        ],
        "progressionMarkers": [
          "Running 30 min pain-free on flat surface",
          "Hop test LSI ≥90%",
          "Full sport return without lateral hip pain",
          "Mellor R et al. (2018). Education plus exercise versus corticosteroid injection for greater trochanteric pain syndrome. BMJ.",
          "Fearon AM et al. (2014). Hip abductor muscle volumes in women with greater trochanteric pain syndrome. J Sci Med Sport.",
          "Grimaldi A & Fearon A. (2015). Gluteal tendinopathy: integrating pathomechanics and clinical features in its management. J Orthop Sports Phys Ther.",
          "Cook JL & Purdam CR. (2009). Is tendon pathology a continuum? BJSM."
        ],
        "exercises": []
      }
    ]
  },
  "femoroacetabular_impingement": {
    "sourceTitle": "Femoroacetabular Impingement (FAI) - Conservative",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Movement Optimisation",
        "duration": "Week 0 - 8",
        "goals": [
          "Reduce intra-articular pain and inflammation",
          "Identify and modify impingement-provoking positions (hip flexion + IR + adduction - FADIR)",
          "Restore pain-free ROM within impingement-free arc",
          "Patient education - Cam vs. Pincer morphology, activity modification strategies"
        ],
        "cautions": [
          "Avoid FADIR position: hip flexion >90° + internal rotation + adduction (classic impingement provocateur)",
          "Avoid deep squatting and prolonged sitting with hip flexed beyond 90°",
          "No high-impact sport until pain controlled and movement quality restored",
          "Surgical referral (hip arthroscopy) if conservative treatment fails at 3 - 4 months - discuss early"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 with daily activities",
          "Impingement-provoking activities identified and modified",
          "Hip ROM improving in pain-free range"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Movement Retraining",
        "duration": "Week 8 - 16",
        "goals": [
          "Restore hip abductor, extensor, and ER strength in impingement-free range",
          "Retrain movement patterns to reduce FADIR provocation",
          "Return to low-impact sport and recreational activities"
        ],
        "cautions": [
          "Squat depth: limit to pain-free range - typically 60 - 80° hip flexion",
          "Cue external rotation bias during all closed-chain exercises",
          "Monitor for groin pain with loading - may indicate labral tear component"
        ],
        "progressionMarkers": [
          "Hip abductor strength ≥80% symmetry",
          "Pain ≤2/10 during all phase 2 exercises",
          "Movement quality: no excessive IR or anterior pelvic tilt in squatting and stair tasks"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 16 - 24+",
        "goals": [
          "Full return to sport including cutting and pivoting",
          "Hip strength LSI ≥90%",
          "Long-term activity modification and strength maintenance"
        ],
        "cautions": [
          "If symptoms persist beyond 4 months of conservative treatment - surgical referral warranted",
          "Deep squatting sports (powerlifting, wrestling) may require permanent technique modification",
          "Maintain external rotation bias and core stability as permanent strategy"
        ],
        "progressionMarkers": [
          "Hop test LSI ≥90%",
          "Running and cutting pain-free",
          "Full sport return without groin or anterior hip pain",
          "Ganz R et al. (2003). Femoroacetabular impingement: a cause for osteoarthritis of the hip. Clin Orthop.",
          "Wall PD et al. (2016). Nonoperative treatment for femoroacetabular impingement: a systematic review. AJSM.",
          "Freke MD et al. (2016). Physical impairments in symptomatic femoroacetabular impingement. J Orthop Sports Phys Ther.",
          "Kemp JL et al. (2016). Physiotherapy for people with hip-related pain. BJSM."
        ],
        "exercises": []
      }
    ]
  },
  "hip_flexor_tendinopathy": {
    "sourceTitle": "Hip Flexor Strain (Iliopsoas)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce pain and muscle guarding in anterior hip / groin",
          "Maintain hip ROM without aggravating torn fibres",
          "Early pain-free muscle activation to reduce atrophy",
          "Patient education - mechanism, typical 2 - 6 week recovery for Grade I - II"
        ],
        "cautions": [
          "Avoid passive hip extension stretching in acute phase - risks extending tear",
          "Avoid resisted hip flexion above 90° (provocative position for iliopsoas)",
          "Crutches if antalgic gait - normalise as soon as pain permits",
          "Rule out iliopsoas avulsion (ASIS or lesser trochanter fracture) in adolescents and powerful athletes"
        ],
        "progressionMarkers": [
          "Walking pain-free without antalgic gait",
          "Pain ≤3/10 during isometric hip flexion",
          "No pain at rest"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 2 - 6",
        "goals": [
          "Progressive iliopsoas and hip flexor strengthening",
          "Restore full hip ROM including extension",
          "Return to jogging and linear running"
        ],
        "cautions": [
          "24h pain rule - pain allowed during exercise must resolve within 24h",
          "Introduce hip extension stretching cautiously from week 3 - 4",
          "No sprinting or kicking until strength ≥80% symmetry"
        ],
        "progressionMarkers": [
          "Hip flexor strength ≥80% symmetry",
          "Full pain-free hip extension ROM",
          "Jogging 15 min continuously without pain"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 6 - 10",
        "goals": [
          "Full sprint speed and kicking power",
          "Hip flexor LSI ≥90%",
          "Return to full training and competition"
        ],
        "cautions": [
          "Sprint and kicking progressions must be graduated - 50% → 75% → 100% effort",
          "Recurrence prevention: maintain hip flexor strengthening 2 x per week in-season"
        ],
        "progressionMarkers": [
          "Full sprint at 100% effort without pain or apprehension",
          "Full kicking power without anterior hip pain",
          "Hop test LSI ≥90%",
          "Philippon MJ et al. (2009). Rehabilitation after arthroscopic repair of intra-articular disorders. Clin Sports Med.",
          "Morelli V & Smith V. (2001). Groin injuries in athletes. Am Fam Physician.",
          "Tyler TF et al. (2010). The association of hip strength and flexibility with the incidence of adductor muscle strains in professional ice hockey players. AJSM."
        ],
        "exercises": []
      }
    ]
  },
  "adductor_strain": {
    "sourceTitle": "Adductor / Groin Strain",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Phase & Isometric Loading",
        "duration": "Week 0 - 2",
        "goals": [
          "Reduce medial groin pain and muscle guarding",
          "Early pain-free isometric loading - prevent atrophy",
          "Identify and modify provocative activities",
          "Patient education - groin strain vs. sports hernia vs. osteitis pubis - differentiation"
        ],
        "cautions": [
          "Avoid aggressive passive stretching into hip abduction in reactive phase",
          "Crutches if antalgic gait",
          "Rule out pubic stress fracture, avulsion fracture (ASIS/pubic ramus) in young athletes",
          "Chronic groin pain (>3 months) may require imaging to exclude sports hernia or hip joint pathology"
        ],
        "progressionMarkers": [
          "Walking pain-free without antalgic gait",
          "Isometric adduction strength ≥60% symmetry pain-free"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 2 - 8",
        "goals": [
          "Progressive adductor loading using Copenhagen exercises and closed-chain loading",
          "Restore adductor strength symmetry ≥80%",
          "Return to straight-line jogging"
        ],
        "cautions": [
          "Apply 24h pain rule - guide load progression carefully",
          "Avoid extreme hip abduction (side lunges, wide squats) until strength ≥80% symmetry",
          "No pivoting, cutting or kicking until criteria met"
        ],
        "progressionMarkers": [
          "Adductor strength ≥80% symmetry",
          "Jogging 15 min without medial groin pain",
          "Full pain-free hip abduction ROM"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 8 - 14",
        "goals": [
          "Full sprint speed, kicking, cutting, and pivoting tolerance",
          "Adductor LSI ≥90%",
          "Recurrence prevention program established"
        ],
        "cautions": [
          "Groin strain has highest recurrence rate of all muscle injuries - do not rush return",
          "Copenhagen adduction program must continue in-season 2 x per week"
        ],
        "progressionMarkers": [
          "Full sprint at 100% without groin pain",
          "Full kicking power and cutting tolerance",
          "Hop test LSI ≥90%",
          "Holmich P et al. (1999). Effectiveness of active physical training as treatment for long-standing adductor-related groin pain. Lancet.",
          "Esteve E et al. (2015). Groin injuries in football. Br J Sports Med.",
          "Serner A et al. (2014). Management of acute adductor longus injuries in male football players. BJSM.",
          "Tyler TF et al. (2002). The effectiveness of a preseason exercise program to prevent adductor muscle strains in professional ice hockey players. AJSM."
        ],
        "exercises": []
      }
    ]
  },
  "snapping_hip_syndrome": {
    "sourceTitle": "Snapping Hip Syndrome (Coxa Saltans)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Load Modification",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce pain associated with snapping (internal: iliopsoas; external: IT band; intra-articular: labral tear)",
          "Identify type of snapping - internal (groin snap) vs. external (lateral hip snap) vs. intra-articular (locking/giving way)",
          "Modify provocative activities",
          "Patient education - snapping alone without pain is benign; pain with snapping requires treatment"
        ],
        "cautions": [
          "Intra-articular snapping (with locking or giving way) - urgent orthopaedic review for labral tear",
          "Avoid provocative hip movements (external: hip flexion-IR arc; internal: leg swing in walking)",
          "Reduce repetitive hip flexion activities (hill running, stairs, dance) in acute painful phase"
        ],
        "progressionMarkers": [
          "Painful snapping episodes reduced in frequency",
          "Pain ≤3/10 during daily activities"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Targeted Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "INTERNAL TYPE: Iliopsoas progressive loading to reduce tendon subluxation",
          "EXTERNAL TYPE: IT band tissue loading + gluteus medius strengthening to reduce lateral snap",
          "Restore full hip ROM through snap arc without pain"
        ],
        "cautions": [
          "Snap may persist during rehab - target is pain-free snap, then eventual reduction in snap frequency",
          "External type: avoid direct IT band compression (foam rolling directly on ITB is debated - prefer hip abductor strengthening)"
        ],
        "progressionMarkers": [
          "Pain-free with provocation of snap (snap may still occur)",
          "Hip flexor or abductor strength ≥80% symmetry",
          "Walking and stairs pain-free"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity",
        "duration": "Week 12 - 20",
        "goals": [
          "Return to dance, running, sport with snap frequency reduced",
          "Full functional strength symmetry ≥90%",
          "Long-term self-management program"
        ],
        "cautions": [
          "Surgical referral (iliopsoas lengthening or IT band release) only if symptoms persist >6 months of conservative treatment",
          "Intra-articular causes - arthroscopic debridement or labral repair indicated if conservative management fails"
        ],
        "progressionMarkers": [
          "Running 30 min pain-free (snap may persist - this is acceptable if pain-free)",
          "Full sport and dance tolerance without pain",
          "Polesello GC et al. (2013). Surgical treatment of iliopsoas-related snapping hip. Hip Int.",
          "Winston P et al. (2007). Etiology, diagnosis, and treatment of runners' snapping hip syndrome. Phys Sportsmed.",
          "Provencher MT et al. (2004). Arthroscopic treatment of the snapping iliopsoas tendon. AJSM."
        ],
        "exercises": []
      }
    ]
  },
  "lateral_epicondylitis": {
    "sourceTitle": "Lateral Epicondylalgia (Tennis Elbow)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading & Load Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce lateral elbow pain and tenderness over lateral epicondyle",
          "Isometric wrist extension for immediate analgesia",
          "Identify and modify provocative activities (gripping, lifting, mousing)",
          "Forearm ergonomic assessment - workplace, racquet sports"
        ],
        "cautions": [
          "Avoid stretching wrist flexors in reactive phase - increases tensile load on ECRB",
          "Reduce grip-intensive activity by 50%",
          "Lateral epicondylitis brace (counterforce) may provide symptomatic relief - evidence is modest",
          "Corticosteroid injection provides short-term relief but inferior long-term outcomes vs. exercise"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 during isometrics",
          "Morning stiffness <15 min",
          "Provocative activities identified and modified"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Tendon and ECRB structural adaptation via progressive loading",
          "Wrist extensor strength symmetry ≥80%",
          "Return to grip-intensive activities without pain"
        ],
        "cautions": [
          "24h pain rule - guide load progression",
          "Avoid full repetition of provocative sport (tennis, squash) until Phase 3",
          "Tyler twist / eccentric wrist extension - do not begin too early (use after isometric pain response controlled)"
        ],
        "progressionMarkers": [
          "Wrist extension strength ≥80% symmetry",
          "Heavy loading tolerated without 24h pain spike",
          "Grip strength ≥80% symmetry"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport & Work",
        "duration": "Week 10 - 20",
        "goals": [
          "Full return to racquet sport, manual work, and sport",
          "Wrist extensor strength LSI ≥90%",
          "Technique and equipment modification for recurrence prevention"
        ],
        "cautions": [
          "Racquet: head-heavy, large grip, strung at lower tension - reduce ECRB load",
          "10% weekly increase in sport volume rule",
          "Recurrence rate is high - maintain eccentric program 2 x per week permanently"
        ],
        "progressionMarkers": [
          "Full sport or work duration without pain",
          "Wrist extensor strength LSI ≥90%",
          "Patient Pain-free Patient-Rated Tennis Elbow Evaluation (PRTEE) score ≤10",
          "Coombes BK et al. (2015). Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in lateral epicondylalgia. JAMA.",
          "Raman J et al. (2012). A systematic review comparing the effects of nonoperative treatment options for tennis elbow. Orthop J Sports Med.",
          "Tyler TF et al. (2010). Addition of isolated wrist extensor eccentric exercise to standard treatment for chronic lateral epicondylosis. J Shoulder Elbow Surg.",
          "Cook JL & Purdam CR. (2009). Is tendon pathology a continuum? BJSM."
        ],
        "exercises": []
      }
    ]
  },
  "distal_radius_fracture_rehab": {
    "sourceTitle": "Distal Radius Fracture (Post-immobilisation)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Post-immobilisation Mobilisation",
        "duration": "Week 0 - 4 post-cast removal",
        "goals": [
          "Restore wrist ROM - flexion, extension, pronation, supination",
          "Reduce post-immobilisation oedema and stiffness",
          "Restore grip strength (typically reduced 30 - 50% post-immobilisation)",
          "Patient education - bone healing complete at 6 - 8 weeks; soft tissue recovery takes 3 - 6 months"
        ],
        "cautions": [
          "Avoid aggressive passive wrist stretching for first 4 weeks post-cast removal",
          "Complex Regional Pain Syndrome (CRPS) - monitor for disproportionate pain, allodynia, vasomotor changes",
          "Scaphoid injury or TFCC tear - review imaging; separate protocols may apply",
          "No resistive loading until wrist AROM is 50%+ of contralateral side"
        ],
        "progressionMarkers": [
          "Wrist AROM >50% of contralateral side",
          "Oedema significantly reduced",
          "Grip strength beginning to improve - progressing each session"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Functional Restoration",
        "duration": "Week 4 - 12",
        "goals": [
          "Restore wrist and forearm strength to functional levels",
          "Return to two-handed functional tasks (cooking, writing, driving)",
          "Grip strength ≥70% of contralateral side"
        ],
        "cautions": [
          "Avoid heavy loading (>2 kg) until 8 weeks post-fracture minimum",
          "Monitor for CRPS - any worsening pain, colour changes, or temperature asymmetry requires medical review"
        ],
        "progressionMarkers": [
          "Wrist ROM ≥75% of contralateral side",
          "Grip strength ≥70% symmetry",
          "Pain ≤2/10 with light functional tasks"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 24",
        "goals": [
          "Full wrist ROM and strength symmetry ≥90%",
          "Return to sport, manual work, and all recreational activities",
          "Fall prevention - reduce re-fracture risk, particularly in older adults"
        ],
        "cautions": [
          "High fall-risk activities (sports, wet surfaces) - advise wrist support initially",
          "Osteoporosis assessment if fragility fracture in older adults - DEXA scan and bone health referral"
        ],
        "progressionMarkers": [
          "Wrist ROM ≥90% of contralateral side",
          "Grip strength ≥90% symmetry",
          "Pain-free with all sport and occupational demands",
          "Bruder AM et al. (2017). Effect of early versus delayed mobilisation after distal radius fractures. Cochrane Database Syst Rev.",
          "Valdes K & Marik T. (2010). A systematic review of conservative interventions for osteoarthritis of the hand joint. J Hand Ther.",
          "Smock E et al. (2011). Physiotherapy for distal radius fractures. Physiotherapy.",
          "Wakefield AE & McQueen MM. (2000). The role of physiotherapy and clinical predictors of outcome after fracture of the distal radius. J Bone Joint Surg."
        ],
        "exercises": []
      }
    ]
  },
  "medial_epicondylitis": {
    "sourceTitle": "Medial Epicondylalgia (Golfer's Elbow)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading & Load Management",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce medial elbow pain at common flexor-pronator origin",
          "Isometric wrist flexion and pronation for analgesia",
          "Identify and modify provocative activities (grip, golf swing, throwing)",
          "Assess for UCL sprain component - often coexists with medial epicondylalgia"
        ],
        "cautions": [
          "Assess for ulnar nerve involvement (tingling ring/little finger, Tinel's sign at medial elbow)",
          "Reduce gripping and wrist flexion-loading activities by 50%",
          "Avoid stretching wrist extensors in reactive phase - increases tensile load on medial tendon"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 during isometrics",
          "Morning stiffness <15 min",
          "Ulnar nerve symptoms (if present) reducing"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Flexor-pronator tendon structural adaptation via progressive loading",
          "Wrist flexor and pronator strength symmetry ≥80%",
          "Return to gripping and low-level sport"
        ],
        "cautions": [
          "24h pain rule - guide load progression",
          "Monitor for UCL instability with heavy loading - valgus stress test",
          "No throwing or golf swing mechanics until Phase 3"
        ],
        "progressionMarkers": [
          "Wrist flexion strength ≥80% symmetry",
          "Heavy loading tolerated without 24h pain spike",
          "Grip strength ≥80% symmetry"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 10 - 20",
        "goals": [
          "Full return to golf, throwing, and manual work",
          "Wrist flexor/pronator LSI ≥90%",
          "Sport technique and equipment modification for recurrence prevention"
        ],
        "cautions": [
          "Golf: assess grip pressure and swing mechanics - overgripping is primary provocation",
          "Throwing athletes: progressive return to throw program - velocity monitoring",
          "Maintain eccentric program 2 x per week in-season - recurrence prevention"
        ],
        "progressionMarkers": [
          "Full sport or work duration without medial elbow pain",
          "Wrist flexor strength LSI ≥90%",
          "PRTEE medial equivalent (PRIME) score ≤10",
          "Steunebrink M et al. (2013). Extracorporeal shockwave therapy for medial epicondylalgia in recreational athletes. J Orthop Sports Phys Ther.",
          "Sims SE et al. (2014). Nonoperative treatment of medial epicondyle tendinopathy. Hand Clin.",
          "Vaquero-Picado A et al. (2016). Lateral epicondylitis of the elbow. EFORT Open Rev."
        ],
        "exercises": []
      }
    ]
  },
  "ucl_injury": {
    "sourceTitle": "UCL Sprain - Elbow (Ulnar Collateral Ligament)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Protection & Early Mobilisation",
        "duration": "Week 0 - 4",
        "goals": [
          "Protect medial elbow from valgus stress - ligament healing",
          "Reduce pain and inflammation",
          "Maintain elbow ROM within pain-free range",
          "Patient education - Grade I - II: conservative success rate 75 - 80%; Grade III: Tommy John surgery consideration"
        ],
        "cautions": [
          "ABSOLUTE: No throwing or valgus loading until Phase 3 clearance",
          "Hinged elbow brace may be used in Grade II tears (30 - 90° limit) for 4 - 6 weeks",
          "Monitor for ulnar nerve symptoms (medial elbow tingling/ring-little finger weakness) - cubital tunnel complication",
          "Surgical referral: Grade III tears in overhead athletes - Tommy John (UCL reconstruction) highly successful"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 at rest and with AROM",
          "Full elbow AROM within brace limits (if worn)",
          "No ulnar nerve symptoms"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening",
        "duration": "Week 4 - 12",
        "goals": [
          "Restore flexor-pronator mass strength - dynamic UCL stabilisers",
          "Elbow and forearm strength symmetry ≥80%",
          "Begin graduated throwing preparation program"
        ],
        "cautions": [
          "Avoid valgus-loaded exercises (wide-grip pull-ups, dips with elbows out)",
          "No throwing until Phase 3 criteria and minimum 12 weeks post-injury"
        ],
        "progressionMarkers": [
          "Forearm flexor-pronator strength ≥80% symmetry",
          "Valgus stress test pain-free (Grade I - II cases)",
          "Shoulder and scapular strength ≥80% symmetry"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Throwing",
        "duration": "Week 12 - 26",
        "goals": [
          "Full return to throwing sport at pre-injury velocity and duration",
          "UCL stress tolerance with progressive velocity program",
          "Sport-specific mechanics optimised to reduce UCL load"
        ],
        "cautions": [
          "Return to throw program must be strictly progressive - no skipping stages based on symptoms",
          "Mechanics: late arm cocking, trunk rotation deficits, poor hip-shoulder separation - major UCL load contributors",
          "Year-round arm care program essential - UCL accumulates microtrauma over seasons"
        ],
        "progressionMarkers": [
          "Full-intensity throwing without medial elbow pain",
          "ITP completed without symptoms at each stage",
          "Valgus stress test pain-free at full velocity",
          "Wilk KE et al. (2009). Rehabilitation after ulnar collateral ligament reconstruction of the elbow in overhead throwing athletes. J Orthop Sports Phys Ther.",
          "Dines JS et al. (2009). Treatment of grade III elbow medial UCL injuries in throwers with and without ulnar nerve rerouting. J Sports Med.",
          "Vitale MA & Ahmad CS. (2008). The outcome of elbow ulnar collateral ligament reconstruction in overhead athletes. AJSM."
        ],
        "exercises": []
      }
    ]
  },
  "carpal_tunnel_syndrome": {
    "sourceTitle": "Carpal Tunnel Syndrome (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Neural Desensitisation & Symptom Control",
        "duration": "Week 0 - 6",
        "goals": [
          "Reduce median nerve compression symptoms - numbness, tingling, night pain",
          "Wrist splinting in neutral - primary conservative intervention",
          "Identify and modify provocative postures (wrist flexion/extension extremes, sustained gripping)",
          "Patient education - CTS pathophysiology, activity modification, sleep positioning"
        ],
        "cautions": [
          "Urgent surgical referral: thenar muscle atrophy, constant numbness with motor weakness, failed 3 - 6 months conservative",
          "Splint must hold wrist in neutral (0°) - NOT in extension (common error)",
          "Avoid prolonged wrist flexion (cycling, sleeping curled position, driving)",
          "Diabetes, hypothyroidism, pregnancy - treat underlying condition alongside physiotherapy"
        ],
        "progressionMarkers": [
          "Night symptoms improving - better sleep quality",
          "Daytime numbness/tingling reducing with splint and modification",
          "No progression of thenar weakness"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Function Restoration",
        "duration": "Week 6 - 16",
        "goals": [
          "Restore grip and pinch strength",
          "Return to full occupational and recreational hand use",
          "Maintain symptom control with activity modification strategies"
        ],
        "cautions": [
          "Continue night splinting until symptom-free - typically 3 - 6 months",
          "If symptoms worsen with strengthening - return to Phase 1 and reassess for surgical candidacy"
        ],
        "progressionMarkers": [
          "Grip strength ≥85% of contralateral side",
          "Symptom-free at 3 - 6 months with splint weaning",
          "Full return to occupational and recreational hand demands",
          "Page MJ et al. (2012). Splinting for carpal tunnel syndrome. Cochrane Database Syst Rev.",
          "Huisstede BM et al. (2010). Carpal tunnel syndrome: effectiveness of physical therapy. Arch Phys Med Rehabil.",
          "Fernández-de-las-Peñas C et al. (2015). Nerve-conduction studies in carpal tunnel syndrome. Man Ther.",
          "Padua L et al. (2016). Carpal tunnel syndrome: updated evidence and new questions. Lancet Neurol."
        ],
        "exercises": []
      }
    ]
  },
  "de_quervain_tenosynovitis": {
    "sourceTitle": "De Quervain's Tenosynovitis",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Isometric Loading",
        "duration": "Week 0 - 4",
        "goals": [
          "Reduce radial wrist and thumb pain at first dorsal compartment",
          "Isometric thumb abduction/extension for analgesia",
          "Identify and modify provocative activities (pinching, lifting baby, scrolling, gaming)",
          "Thumb spica splint - immobilise CMC and MCP joints of thumb"
        ],
        "cautions": [
          "AVOID Finkelstein's test position (ulnar wrist deviation with thumb in fist) as exercise in reactive phase",
          "Thumb spica splint: wear during provocative activities; nightly; typically 4 - 6 weeks",
          "Corticosteroid injection: highly effective short-term (75% response) - first-line with physiotherapy for new mothers or acute onset",
          "Postpartum mothers: hormonal laxity + infant lifting = major risk; modify lifting technique"
        ],
        "progressionMarkers": [
          "Pain ≤3/10 during isometrics",
          "Morning stiffness <15 min",
          "Finkelstein's sign reducing in intensity"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 10",
        "goals": [
          "Tendon structural adaptation via progressive loading",
          "Thumb abductor and extensor strength symmetry ≥80%",
          "Return to lifting, typing, and sport without pain"
        ],
        "cautions": [
          "24h pain rule - guide load progression",
          "Continue splint during high-load activities until Phase 3"
        ],
        "progressionMarkers": [
          "Thumb abductor/extensor strength ≥80% symmetry",
          "Heavy loading tolerated without 24h spike",
          "Lifting everyday items (>1 kg) pain-free"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 10 - 18",
        "goals": [
          "Full return to sport, work, infant care, and recreational activities",
          "Thumb and wrist strength LSI ≥90%",
          "Self-management program for recurrence prevention"
        ],
        "cautions": [
          "New mothers: teach correct lifting technique (underarm grip, avoid thumb-dominant pinch under baby's axilla)",
          "Maintain splint for provocative activities until fully symptom-free"
        ],
        "progressionMarkers": [
          "Full functional demands without pain",
          "Finkelstein's test pain-free",
          "LSI ≥90% for thumb strength",
          "Huisstede BM et al. (2010). Incidence and prevalence of upper-extremity musculoskeletal disorders. Occup Environ Med.",
          "Backstrom KM. (2002). Mobilization with movement as an adjunct intervention in a patient with complicated De Quervain's tenosynovitis. J Orthop Sports Phys Ther.",
          "Ilyas AM. (2009). Nonsurgical treatment for De Quervain's disease. J Hand Surg Am."
        ],
        "exercises": []
      }
    ]
  },
  "scaphoid_fracture": {
    "sourceTitle": "Scaphoid Fracture (Post-immobilisation)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Post-cast Mobilisation",
        "duration": "Week 0 - 4 post-cast removal",
        "goals": [
          "Restore wrist ROM - flexion, extension, radial/ulnar deviation, forearm rotation",
          "Reduce post-immobilisation stiffness and oedema",
          "Begin grip and pinch strengthening",
          "Patient education - scaphoid healing: waist fracture takes 10 - 12 weeks+; proximal pole may require 6 months; AVN risk"
        ],
        "cautions": [
          "Confirm radiographic (CT preferred) union before progressing - scaphoid non-union is serious (AVN risk)",
          "Proximal pole fractures: higher non-union risk, longer immobilisation - up to 16 weeks in cast",
          "NEVER progress to resistive loading without confirmed healing on imaging",
          "Surgical fixation (screw) allows earlier rehab - follow post-op protocol timeline"
        ],
        "progressionMarkers": [
          "CT confirmation of union",
          "Wrist AROM >50% of contralateral side",
          "Grip beginning to improve"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 4 - 16",
        "goals": [
          "Restore wrist and forearm strength ≥70% symmetry",
          "Return to light functional tasks (cooking, writing, lifting <2 kg)",
          "Wrist ROM ≥75% of contralateral side"
        ],
        "cautions": [
          "Load progression depends on imaging union - do not rush based on pain alone",
          "Avoid axial loading (weight-bearing through wrist) until confirmed healed - no push-ups until Phase 3"
        ],
        "progressionMarkers": [
          "Wrist ROM ≥75% of contralateral",
          "Grip strength ≥70% symmetry",
          "Light ADLs pain-free"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 16 - 26",
        "goals": [
          "Full wrist ROM and strength symmetry ≥90%",
          "Return to sport, heavy manual work, and all recreational activities",
          "Long-term bone health strategies"
        ],
        "cautions": [
          "Contact sport: wrist brace/tape for 6 months post-union - re-fracture risk",
          "Non-union detected at follow-up imaging: surgical referral for bone grafting or screw fixation"
        ],
        "progressionMarkers": [
          "Wrist ROM ≥90% of contralateral side",
          "Grip strength ≥90% symmetry",
          "Pain-free sport and occupational demands",
          "Suh N et al. (2010). Scaphoid fractures. Plast Reconstr Surg.",
          "Dias JJ & Wildin CJ. (2001). Outcome of conservative treatment of acute scaphoid fractures. J Bone Joint Surg.",
          "Haisman JM et al. (2004). Acute central band scaphoid fractures. J Hand Surg Am.",
          "Forward DP et al. (2009). Cast immobilisation versus surgical fixation of acute scaphoid fractures. J Bone Joint Surg."
        ],
        "exercises": []
      }
    ]
  },
  "wrist_instability_tfcc": {
    "sourceTitle": "TFCC Injury - Triangular Fibrocartilage Complex (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection & Pain Reduction",
        "duration": "Week 0 - 6",
        "goals": [
          "Protect TFCC from provocative loading (rotation under load, ulnar deviation under load)",
          "Reduce ulnar wrist pain and swelling",
          "Maintain wrist and forearm ROM within pain-free range",
          "Patient education - TFCC classification: peripheral tears (better healing capacity) vs. central tears (avascular)"
        ],
        "cautions": [
          "Ulnar-sided wrist brace (long or short opponens) - worn during all activities for 6 weeks",
          "Avoid forearm rotation under load (carrying, twisting) - primary TFCC loading mechanism",
          "MRI or wrist arthroscopy may be needed to classify tear - important for surgical planning if conservative fails",
          "Peripheral TFCC tears (vascular zone) have high conservative healing success (~80%); central tears may require debridement"
        ],
        "progressionMarkers": [
          "Ulnar wrist pain ≤3/10 with daily activities",
          "AROM improving in pain-free range",
          "No clicking or clunking with gentle rotation"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 6 - 16",
        "goals": [
          "Restore forearm rotation strength - pronation and supination",
          "DRUJ stability - dynamic stabiliser strengthening (pronator quadratus, ECU)",
          "Grip strength ≥75% symmetry",
          "Return to light two-handed functional tasks"
        ],
        "cautions": [
          "Progress forearm rotation loading gradually - 24h pain rule applies",
          "Avoid heavy axial loading through wrist (push-ups) until rotation is pain-free"
        ],
        "progressionMarkers": [
          "Forearm rotation pain-free with resistance",
          "Grip strength ≥75% symmetry",
          "Ulnar wrist pain ≤1/10 with all phase 2 tasks"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 16 - 24+",
        "goals": [
          "Full forearm rotation strength and pain-free loading",
          "Return to sport, manual work, and recreational activities",
          "Wrist and forearm strength LSI ≥90%"
        ],
        "cautions": [
          "Surgical referral (arthroscopic debridement or repair) if symptoms persist beyond 4 - 6 months",
          "Gymnasts and racquet sport athletes: wrist tape/bracing for return to training"
        ],
        "progressionMarkers": [
          "Pain-free with all sport and occupational demands",
          "Forearm rotation LSI ≥90%",
          "Grip strength ≥90% symmetry",
          "Atzei A & Luchetti R. (2011). Foveal TFCC tear as a cause of distal radioulnar joint instability. Tech Hand Up Extrem Surg.",
          "Tsai PC et al. (2009). A meta-analysis of suggestions for the treatment of triangular fibrocartilage complex injury. Hand.",
          "Nakamura R et al. (2000). The ulnocarpal and distal radioulnar joint. J Bone Joint Surg.",
          "Lindau T. (2016). Arthroscopic evaluation of associated bone and soft tissue injuries in distal radius fractures. Hand Clin.",
          "Upper Limb & Sports - Evidence-Based Phased Rehabilitation",
          "Table of Contents"
        ],
        "exercises": []
      }
    ]
  },
  "cubital_tunnel_syndrome": {
    "sourceTitle": "Cubital Tunnel Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Conservative Management & Nerve Protection",
        "duration": "Week 0 - 6",
        "cautions": [
          "Reduce ulnar nerve irritation at the cubital tunnel • Avoid sustained elbow flexion - limits nerve excursion",
          "Avoid provocative postures (sustained elbow flexion >90°) • No resting elbow on hard surfaces",
          "Patient education on nerve compression mechanisms • Nighttime elbow extension splint (0 - 30° flexion) - key",
          "intervention",
          "Reduce intrinsic hand muscle weakness and sensory",
          "symptoms",
          "Refer if progressive motor weakness, intrinsic wasting, or",
          "EMG severity warrants surgical review"
        ],
        "progressionMarkers": [
          "3 Tingling symptoms reducing in ring and small fingers",
          "3 Elbow flexion provocation test negative or improving",
          "3 Nighttime splinting tolerated",
          "3 Ready for progressive neural loading"
        ],
        "exercises": [
          "Nerve Gliding - Ulnar Nerve Slider",
          "Cervical ROM & Neural Tension Check",
          "Intrinsic Hand Strengthening (putty)"
        ],
        "exercisePlans": [
          {
            "label": "Nerve Gliding - Ulnar Nerve Slider",
            "sets": "3 x 10 reps each arm Shoulder abduction + elbow extension with wrist flexion - gentle excursion, NOT if acute"
          },
          {
            "label": "Cervical ROM & Neural Tension Check",
            "sets": "3 x 15 reps each direction Rule out double crush - cervical C8/T1 contribution to"
          },
          {
            "label": "Intrinsic Hand Strengthening (putty)",
            "sets": "3 x 20 reps, light resistance Maintain hand strength - finger abduction, adduction, pinch Posture Education & Ergonomic Modification Ongoing Avoid elbow flexion >90° at desk/phone - foam padding over medial elbow"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Neural Mobilisation & Strengthening",
        "duration": "Week 6 - 12",
        "cautions": [
          "Progressive ulnar nerve mobilisation • Do not perform neural tensioners if acute paresthesia",
          "worsens",
          "Restore full elbow ROM without symptom provocation • Avoid heavy carrying with elbow flexed",
          "Forearm and intrinsic hand muscle strength • Monitor for grip weakness progression",
          "Return to full daily activities"
        ],
        "progressionMarkers": [
          "3 Paresthesia £ mild with full daily activity",
          "3 Elbow flexion test negative at 60 seconds",
          "3 Grip strength >75% of uninvolved side",
          "3 Ready for return to full upper limb loading"
        ],
        "exercises": [
          "Ulnar Nerve Slider (progression)",
          "Elbow Flexion/Extension AROM",
          "Wrist Flexor/Extensor Strengthening",
          "Grip Strengthening (dynamometer/putty)",
          "Scapular Stabilisation"
        ],
        "exercisePlans": [
          {
            "label": "Ulnar Nerve Slider (progression)",
            "sets": "3 x 15 reps each Wrist extension + elbow extension + shoulder abduction"
          },
          {
            "label": "Elbow Flexion/Extension AROM",
            "sets": "3 x 20 reps full range Restore full elbow ROM - symptom-guided pace"
          },
          {
            "label": "Wrist Flexor/Extensor Strengthening",
            "sets": "3 x 15 reps, light resistance Restore forearm muscle balance - reduce nerve"
          },
          {
            "label": "Grip Strengthening (dynamometer/putty)",
            "sets": "3 x 20 reps Restore grip strength - monitor for fatigue asymmetry Finger Abduction Resistance (paper"
          },
          {
            "label": "Scapular Stabilisation",
            "sets": "3 x 15 reps Reduce thoracic outlet contribution - lower trapezius and serratus anterior"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 12 - 20",
        "cautions": [
          "Full grip and pinch strength symmetry • Surgical referral (anterior transposition) if symptoms",
          "persist >6 months with conservative treatment",
          "Return to sport and manual work demands • Avoid repetitive elbow flexion-extension occupational",
          "tasks without rest breaks",
          "Long-term nerve health self-management • Continue ergonomic modifications lifelong",
          "Prevent recurrence"
        ],
        "progressionMarkers": [
          "3 Grip strength ³90% of uninvolved side",
          "3 No provoked paresthesia with full upper limb loading",
          "3 Return to sport and work without restriction",
          "Bartels RH et al. (2009). Surgical treatment of ulnar nerve compression at the elbow. Cochrane Database Syst Rev.",
          "Caliandro P et al. (2012). Conservative interventions for treating ulnar neuropathy at the elbow. Cochrane.",
          "Svernlov B et al. (2009). Conservative treatment of the cubital tunnel syndrome. J Hand Surg Eur.",
          "Dellon AL. (1989). Review of treatment results for ulnar nerve entrapment at the elbow. J Hand Surg Am."
        ],
        "exercises": [
          "Grip and Pinch Dynamometer Training"
        ],
        "exercisePlans": [
          {
            "label": "Grip and Pinch Dynamometer Training",
            "sets": "4 x 20 reps Symmetry target >90% - document progress with objective measures Sport-Specific Upper Limb Loading Progressive sessions Throwing, racquet sport, manual work - graduated return Ergonomic Reassessment Ongoing Workstation height, phone use, elbow padding - permanent modification"
          }
        ]
      }
    ]
  },
  "radial_tunnel_syndrome": {
    "sourceTitle": "Radial Tunnel Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Pain Management",
        "duration": "Week 0 - 4",
        "cautions": [
          "Reduce radial nerve irritation in the radial tunnel • Avoid resistive supination and radial deviation in acute",
          "phase",
          "Differentiate from lateral epicondylalgia (tenderness 4 - 5",
          "cm distal to lateral epicondyle)",
          "No forceful gripping with wrist in flexion and forearm in",
          "pronation",
          "Identify and modify provocative activities (forearm",
          "pronation, wrist flexion)",
          "Monitor for PIN palsy (posterior interosseous nerve) -",
          "finger drop is surgical emergency",
          "Patient education on nerve vs tendon pathology • NSAIDs may assist in acute nerve irritation phase"
        ],
        "progressionMarkers": [
          "3 Pain £3/10 with resisted supination",
          "3 Provocative activities modified",
          "3 No signs of PIN palsy",
          "3 Ready for progressive loading"
        ],
        "exercises": [
          "Rest from Provocative Activities Relative rest",
          "Radial Nerve Slider",
          "Wrist Extensor Stretching (gentle)",
          "Cryotherapy"
        ],
        "exercisePlans": [
          {
            "label": "Rest from Provocative Activities Relative rest",
            "sets": "4 weeks Identify top 3 provocative tasks - modify or eliminate"
          },
          {
            "label": "Radial Nerve Slider",
            "sets": "3 x 10 reps Elbow extension + wrist flexion + ulnar deviation -"
          },
          {
            "label": "Wrist Extensor Stretching (gentle)",
            "sets": "3 x 30 sec each Reduce muscle belly compression on PIN - symptom-guided Cervical Screen (C5 - C6 contribution) Clinical assessment Rule out cervical radiculopathy contributing to lateral arm"
          },
          {
            "label": "Cryotherapy",
            "sets": "15 min x 3 - 4/day Reduce local nerve irritation - lateral proximal forearm"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 4 - 10",
        "cautions": [
          "Restore forearm supinator and wrist extensor strength • Avoid heavy resistive supination until pain <3/10",
          "Progressive radial nerve mobilisation • Monitor for symptom radiation into posterior forearm with",
          "loading",
          "Normalise upper limb biomechanics • Progress gradually - 24h pain rule applies",
          "Return to full daily activities"
        ],
        "progressionMarkers": [
          "3 Resisted supination pain-free or £2/10",
          "3 Wrist extension strength >75% symmetry",
          "3 No forearm radiation with loading",
          "3 Ready for sport/work-specific loading"
        ],
        "exercises": [
          "hammer/dumbbell Wrist Extension (eccentric focus)",
          "Radial Nerve Slider (progression)",
          "Forearm Pronation/Supination (dumbbell)",
          "Grip Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "hammer/dumbbell Wrist Extension (eccentric focus)",
            "sets": "3 x 15 reps, 4-sec eccentric ECRB/ECRL loading - progressive resistance band"
          },
          {
            "label": "Radial Nerve Slider (progression)",
            "sets": "3 x 15 reps Add shoulder depression and contralateral cervical"
          },
          {
            "label": "Forearm Pronation/Supination (dumbbell)",
            "sets": "3 x 20 reps, slow tempo Full ROM forearm rotation - restore normal mechanics"
          },
          {
            "label": "Grip Strengthening",
            "sets": "3 x 20 reps Restore grip symmetry - functional radial tunnel loading"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Activity",
        "duration": "Week 10 - 20",
        "cautions": [
          "Full forearm strength and endurance symmetry • Surgical decompression if no response at 6 months",
          "Return to sport, manual work, and repetitive upper limb",
          "tasks",
          "Avoid sustained forearm pronation with wrist flexion in",
          "occupational settings",
          "Long-term recurrence prevention • Gradual return to repetitive upper limb sports (tennis, golf)"
        ],
        "progressionMarkers": [
          "3 Strength symmetry ³90% supination and wrist extension",
          "3 Return to full sport and work without lateral forearm pain",
          "3 No radial nerve provocation with functional tasks",
          "Lister GD et al. (1979). The radial tunnel syndrome. J Hand Surg Am.",
          "Naam NH & Nemani S. (2012). Radial tunnel syndrome. Orthop Clin North Am.",
          "Huisstede BM et al. (2008). Incidence and prevalence of upper extremity musculoskeletal disorders. BMC Musculoskelet Disord.",
          "Rinker B. (2004). The posterior interosseous nerve compression test. J Hand Surg Am."
        ],
        "exercises": [
          "Progressive Forearm Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Forearm Strengthening",
            "sets": "4 x 12 reps, progressive load Supination, pronation, wrist extension - symmetry target ³90% Sport-Specific Loading (racquet, tools) Progressive sessions Graduated return - technique modification to reduce radial tunnel stress Ergonomic and Technique Coaching Ongoing Keyboard, power tools, sport technique - prevent recurrence"
          }
        ]
      }
    ]
  },
  "trigger_finger": {
    "sourceTitle": "Trigger Finger (Post-injection / Post-op)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Oedema Control & Early Mobilisation",
        "duration": "Week 0 - 3",
        "cautions": [
          "Reduce post-procedural oedema and pain • Post-injection: avoid heavy gripping for 2 - 3 weeks",
          "Restore initial tendon glide through A1 pulley • Post-op: wound care and suture protection - no",
          "submersion until healed",
          "Prevent adhesion formation • Avoid resisted finger flexion against resistance in first 2",
          "weeks",
          "Patient education on tendon care post-procedure • Buddy taping not required unless adjacent digit instability"
        ],
        "progressionMarkers": [
          "3 Triggering absent or significantly reduced",
          "3 Active finger flexion: full composite fist forming",
          "3 Wound healed (post-op)",
          "3 Ready for progressive loading"
        ],
        "exercises": [
          "Retrograde Massage Continuous",
          "Cryotherapy (palm, not wound)"
        ],
        "exercisePlans": [
          {
            "label": "Retrograde Massage Continuous",
            "sets": "5 min x 3/day Elevate hand above heart - retrograde massage from fingertip to palm Intrinsic Stretching (MCP flexion, IP"
          },
          {
            "label": "Cryotherapy (palm, not wound)",
            "sets": "10 min x 4/day Reduce post-procedural swelling - avoid direct ice over incision"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 3 - 8",
        "cautions": [
          "Restore full finger flexion and extension ROM • Avoid heavy pinch and power grip until week 6",
          "Restore grip strength and dexterity • Monitor for triggering recurrence - report to surgeon if",
          "returns",
          "Resume light daily activities • Scar management post-op from week 3 once healed"
        ],
        "progressionMarkers": [
          "3 Full composite fist - fingertip to distal palmar crease",
          "3 Grip strength >75% of uninvolved hand",
          "3 No triggering with full flexion",
          "3 Ready for return to full activity"
        ],
        "exercises": [
          "Tendon Gliding (progressive resistance)",
          "flexor tendon load capacity Putty Squeeze (cylindrical grip)",
          "strength Pinch Strengthening (lateral + pulp)",
          "Scar Massage (post-op)",
          "healed - prevent scar tethering Dexterity Tasks (pegs, coins, writing)"
        ],
        "exercisePlans": [
          {
            "label": "Tendon Gliding (progressive resistance)",
            "sets": "4 x 15 reps Add light resistance putty to glide sequence - build"
          },
          {
            "label": "flexor tendon load capacity Putty Squeeze (cylindrical grip)",
            "sets": "3 x 20 reps, light then medium Restore flexor digitorum superficialis and profundus"
          },
          {
            "label": "strength Pinch Strengthening (lateral + pulp)",
            "sets": "3 x 20 reps Restore functional pinch for daily tasks - use pinch"
          },
          {
            "label": "Scar Massage (post-op)",
            "sets": "5 min x 3/day Silicone gel or massage - begin when wound fully"
          },
          {
            "label": "healed - prevent scar tethering Dexterity Tasks (pegs, coins, writing)",
            "sets": "10 min x 2/day Functional restoration - simulates daily task demands"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Function",
        "duration": "Week 8 - 16",
        "cautions": [
          "Full grip and pinch strength symmetry • Avoid sustained forceful gripping without rest breaks",
          "Return to sport, manual work, and fine motor tasks • Vibrating tool use - may provoke recurrence in stenosing",
          "tenosynovitis",
          "Long-term recurrence prevention • Surgical referral if triggering recurs despite injection x 2"
        ],
        "progressionMarkers": [
          "3 Grip strength ³90% of uninvolved hand",
          "3 Full active ROM - no triggering",
          "3 Return to full occupational and recreational function",
          "Nimigan AS et al. (2006). Steroid injections in the management of trigger fingers. Am J Phys Med Rehabil.",
          "Sato ES et al. (2012). Treatment of trigger finger: randomised clinical trial comparing corticosteroid injection and NSAID. J Hand Surg Eur.",
          "Dierks R et al. (2012). Percutaneous trigger finger release. J Hand Surg Eur.",
          "Kolind-Sorensen V. (1970). Treatment of trigger fingers. Acta Orthop Scand."
        ],
        "exercises": [],
        "exercisePlans": [
          {
            "label": "grippers)",
            "sets": "4 x 20 reps Advance to firm putty and commercial grip trainers - symmetry goal Sport/Work-Specific Grip Tasks Progressive sessions Racquet sport, climbing, keyboard - graduated exposure Strengthening Maintenance Program 2 - 3 x per week Lifelong - prevent tendon sheath thickening recurrence"
          }
        ]
      }
    ]
  },
  "mallet_finger": {
    "sourceTitle": "Mallet Finger",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Immobilisation",
        "duration": "Week 0 - 8",
        "cautions": [
          "Continuous DIP joint extension splinting for tendon or",
          "bone healing",
          "DIP joint must NOT be allowed to flex - even",
          "momentarily - during splint changes",
          "Prevent extensor lag development • Stack splint or thermoplastic splint in 0° or slight",
          "hyperextension",
          "Educate patient on strict splint compliance • If bony mallet >33% articular surface or volar subluxation",
          "surgical referral",
          "Monitor for skin complications under splint • Check skin integrity under splint at every session -",
          "pressure sores risk"
        ],
        "progressionMarkers": [
          "3 8 weeks continuous immobilisation completed",
          "3 No extensor lag at DIP joint",
          "3 Skin integrity maintained",
          "3 Ready for graduated flexion introduction"
        ],
        "exercises": [
          "DIP Extension Splinting (continuous)",
          "PIP Joint AROM (uninvolved joints)",
          "retrograde massage) Continuous",
          "Skin & Splint Check Every"
        ],
        "exercisePlans": [
          {
            "label": "DIP Extension Splinting (continuous)",
            "sets": "24 hours/day x 8 weeks Zero flexion tolerance - patient must maintain extension with one hand while changing splint"
          },
          {
            "label": "PIP Joint AROM (uninvolved joints)",
            "sets": "5 x 10 reps, hourly Maintain PIP and MCP mobility while DIP immobilised Oedema Management (elevation,"
          },
          {
            "label": "retrograde massage) Continuous",
            "sets": "5 min x 4/day Reduce swelling - facilitates splint compliance and"
          },
          {
            "label": "Skin & Splint Check Every",
            "sets": "3 days Check for maceration, pressure necrosis - adjust splint as needed"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Graduated Mobilisation",
        "duration": "Week 8 - 12",
        "cautions": [
          "Restore DIP flexion without lag recurrence • If extensor lag returns - resume continuous splinting",
          "immediately",
          "Maintain full DIP extension • Night splinting for further 6 weeks after day weaning",
          "Restore tendon glide and finger dexterity • No heavy gripping or resisted DIP flexion until week 12",
          "Bony mallet: await radiographic healing confirmation"
        ],
        "progressionMarkers": [
          "3 Full active DIP extension - zero lag",
          "3 DIP flexion ³60°",
          "3 No tendon re-rupture signs",
          "3 Ready for progressive strengthening"
        ],
        "exercises": [
          "Active DIP Flexion (protected range)",
          "Passive DIP Flexion (gentle)",
          "Putty Grip (light)"
        ],
        "exercisePlans": [
          {
            "label": "Active DIP Flexion (protected range)",
            "sets": "5 x 10 reps, hourly Begin 25° flexion - increase 10°/week guided by lag"
          },
          {
            "label": "Passive DIP Flexion (gentle)",
            "sets": "3 x 20 reps Restore joint mobility - do NOT force beyond comfort Active DIP Extension (tendon"
          },
          {
            "label": "Putty Grip (light)",
            "sets": "3 x 15 reps Begin light tendon loading when lag <10°"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Function",
        "duration": "Week 12 - 20",
        "cautions": [
          "Full DIP ROM - extension 0° and flexion ³80° • Sport return: buddy tape DIP for contact sport 6 months",
          "Restore grip and pinch strength symmetry • Residual lag <10° is functionally acceptable in non-manual",
          "workers",
          "Return to sport and work • Monitor for swan-neck deformity - PIP hyperextension",
          "compensating for DIP lag"
        ],
        "progressionMarkers": [
          "3 DIP extension 0° - no lag",
          "3 DIP flexion ³80°",
          "3 Grip strength ³90% of uninvolved hand",
          "3 Return to full sport and work",
          "Smit JM et al. (2010). Mallet finger: conservative versus operative treatment. J Hand Surg Eur.",
          "Handoll HH & Vaghela MV. (2004). Interventions for treating mallet finger injuries. Cochrane Database Syst Rev.",
          "Stack HG. (1969). A modified splint for mallet finger. J Hand Surg.",
          "Alla SR et al. (2014). Current practice in the management of acute mallet finger injuries. Hand."
        ],
        "exercises": [
          "Composite Fist and Tendon Gliding",
          "Grip and Pinch Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Composite Fist and Tendon Gliding",
            "sets": "4 x 15 reps Full 4-position tendon glide - restore full FDP excursion"
          },
          {
            "label": "Grip and Pinch Strengthening",
            "sets": "4 x 20 reps Progressive putty and spring grippers - symmetry target ³90% Sport/Work-Specific Tasks Progressive sessions Ball catching, keyboard, tools - sport-specific DIP loading"
          }
        ]
      }
    ]
  },
  "boutonniere_deformity": {
    "sourceTitle": "Boutonniere Deformity",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "PIP Extension Splinting",
        "duration": "Week 0 - 6",
        "cautions": [
          "Restore central slip integrity via PIP joint extension • PIP joint must be held in full extension 0° - continuous",
          "splinting",
          "Allow lateral bands to migrate dorsally • DIP joint must be left FREE and actively flexed - critical",
          "to treatment",
          "Prevent fixed boutonniere deformity • Acute traumatic boutonniere: 6 weeks continuous PIP",
          "splinting",
          "DIP flexion exercises to passively stretch retinacular",
          "ligament",
          "Surgical referral if fixed deformity >30° or failed",
          "conservative management"
        ],
        "progressionMarkers": [
          "3 6 weeks PIP extension splinting completed",
          "3 Passive PIP extension 0° achieved",
          "3 No fixed flexion contracture development",
          "3 Ready for graduated PIP mobilisation"
        ],
        "exercises": [
          "PIP Extension Splinting (continuous) 0°",
          "approximation Active DIP Flexion (splint on)",
          "MCP and uninvolved finger AROM",
          "Continuous"
        ],
        "exercisePlans": [
          {
            "label": "PIP Extension Splinting (continuous) 0°",
            "sets": "24 hours/day x 6 weeks Cylinder or gutter splint - maintain central slip"
          },
          {
            "label": "approximation Active DIP Flexion (splint on)",
            "sets": "5 x 10 reps, hourly Passively glides lateral bands dorsally - essential"
          },
          {
            "label": "MCP and uninvolved finger AROM",
            "sets": "5 x 10 reps, hourly Prevent proximal joint stiffness during immobilisation Oedema control - elevation and"
          },
          {
            "label": "Continuous",
            "sets": "5 min x 4/day Reduce PIP joint swelling - facilitates splint compliance"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Graduated PIP Mobilisation",
        "duration": "Week 6 - 10",
        "cautions": [
          "Restore PIP flexion without deformity recurrence • Night splint PIP in extension for 6 further weeks",
          "Maintain full PIP extension - no lag • If boutonniere recurs - resume full-time splinting",
          "Restore extensor mechanism balance • Do not rush PIP flexion - central slip failure risk"
        ],
        "progressionMarkers": [
          "3 PIP extension 0° - no lag",
          "3 PIP flexion ³90°",
          "3 No boutonniere pattern during active motion",
          "3 Ready for progressive strengthening"
        ],
        "exercises": [
          "Active PIP Flexion (graduated)",
          "Active PIP Extension re-education",
          "DIP Active Flexion (continuation)",
          "Tendon Gliding - Modified Protocol"
        ],
        "exercisePlans": [
          {
            "label": "Active PIP Flexion (graduated)",
            "sets": "5 x 10 reps, hourly Week 6: 30° flexion; week 7: 45°; week 8: 60° - guided"
          },
          {
            "label": "Active PIP Extension re-education",
            "sets": "3 x 20 reps Central slip activation - ensure full active extension"
          },
          {
            "label": "DIP Active Flexion (continuation)",
            "sets": "3 x 20 reps Continue lateral band mobilisation through phase 2"
          },
          {
            "label": "Tendon Gliding - Modified Protocol",
            "sets": "3 x 15 reps Adapted glide sequence maintaining PIP extension at end of each rep"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Strengthening & Return to Function",
        "duration": "Week 10 - 16",
        "cautions": [
          "Full PIP and DIP ROM • Buddy tape PIP for contact sport for 3 - 6 months",
          "Restore grip and pinch strength • Residual PIP flexion contracture <30° - acceptable if",
          "functional",
          "Return to sport and work • Surgical referral for fixed deformity not responding to",
          "splinting",
          "Prevent deformity recurrence"
        ],
        "progressionMarkers": [
          "3 PIP extension 0°, flexion ³100°",
          "3 Grip strength ³90% of uninvolved hand",
          "3 No deformity recurrence with full loading",
          "Wehbe MA & Schneider LH. (1984). Mallet and boutonniere deformities. Clin Orthop Relat Res.",
          "Svens B & Lee T. (2003). Conservative management of boutonniere deformity. J Hand Ther.",
          "Elson RA. (1986). Rupture of the central slip of the extensor hood of the finger. J Bone Joint Surg Br.",
          "Souter WA. (1967). The boutonniere deformity. J Bone Joint Surg Br."
        ],
        "exercises": [
          "Composite Fist Tendon Gliding",
          "Grip and Pinch Strengthening (putty)"
        ],
        "exercisePlans": [
          {
            "label": "Composite Fist Tendon Gliding",
            "sets": "4 x 15 reps Full tendon glide protocol - restore FDS, FDP, and"
          },
          {
            "label": "Grip and Pinch Strengthening (putty)",
            "sets": "4 x 20 reps Progressive resistance - symmetry target ³90% Sport/Work-Specific Tasks Progressive sessions Sport return with buddy tape, keyboard, manual work"
          }
        ]
      }
    ]
  },
  "flexor_tendon_repair_zone_ii": {
    "sourceTitle": "Flexor Tendon Repair (Zone II)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Early Protected Mobilisation",
        "duration": "Week 0 - 4",
        "cautions": [
          "Prevent adhesion formation in critical Zone II ('no man's",
          "land')",
          "Dorsal blocking splint: wrist 20° flexion, MCP 60 - 70°",
          "flexion, IPs extended",
          "Early tendon gliding within dorsal blocking splint • No active finger flexion beyond dorsal blocking splint",
          "boundaries",
          "Wound healing and oedema control • No resisted gripping - repair rupture risk highest first 4",
          "weeks",
          "Protect repair from gap formation or rupture • Immediate referral if tendon re-rupture suspected (sudden",
          "extension regain with loss of flexion)"
        ],
        "progressionMarkers": [
          "3 No signs of tendon rupture (sudden pain or snap with exercise)",
          "3 Wound healing progressing",
          "3 Passive composite fist achieved",
          "3 Ready for early active motion (surgeon clearance at 4 weeks)"
        ],
        "exercises": [
          "(Kleinert)",
          "Place-and-Hold (modified Duran)",
          "Tendon Glide (passive - all joints)",
          "retrograde massage) Continuous"
        ],
        "exercisePlans": [
          {
            "label": "(Kleinert)",
            "sets": "5 x 10 reps, every 2 hours Rubber band traction flexes finger - patient actively"
          },
          {
            "label": "Place-and-Hold (modified Duran)",
            "sets": "5 x 10 reps, every 2 hours Passively position finger in flexion - patient holds"
          },
          {
            "label": "Tendon Glide (passive - all joints)",
            "sets": "5 x 10 reps, every 2 hours Passive flexion through full composite fist - FDS and FDP differential glide Oedema Management (elevation +"
          },
          {
            "label": "retrograde massage) Continuous",
            "sets": "5 min x 4/day Proximal to distal - reduce oedema to facilitate tendon excursion"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Early Active Motion",
        "duration": "Week 4 - 8",
        "cautions": [
          "Active FDS and FDP tendon glide • Begin active flexion only with surgeon clearance at week 4",
          "Differential gliding exercises to reduce adhesion formation • Avoid heavy resisted gripping until week 8",
          "Restore functional grip and dexterity • Monitor for adhesion signs: reduced active vs passive",
          "ROM difference",
          "Buddy tape if adjacent digit at risk"
        ],
        "progressionMarkers": [
          "3 Active composite fist ³75% total active motion (TAM)",
          "3 No extensor lag",
          "3 Grip strength >50% of uninvolved hand",
          "3 Ready for progressive resistance"
        ],
        "exercises": [
          "Active Composite Fist",
          "Hook Fist (isolated FDP)",
          "Straight Fist (isolated FDS)",
          "Zone II Differential Tendon Gliding",
          "protocol Grip Strengthening (light putty)"
        ],
        "exercisePlans": [
          {
            "label": "Active Composite Fist",
            "sets": "5 x 10 reps, hourly FDP and FDS active flexion - ensure full DIP and PIP"
          },
          {
            "label": "Hook Fist (isolated FDP)",
            "sets": "5 x 10 reps, hourly DIP flexion with PIP extended - maximise FDP"
          },
          {
            "label": "Straight Fist (isolated FDS)",
            "sets": "5 x 10 reps, hourly PIP flexion, DIP straight - maximise FDS excursion, key"
          },
          {
            "label": "Zone II Differential Tendon Gliding",
            "sets": "4 x 15 reps, 4 positions Tabletop ® hook ® straight ® full fist - 4-position"
          },
          {
            "label": "protocol Grip Strengthening (light putty)",
            "sets": "3 x 20 reps from week 6 Begin light resistance - prevent atrophy without repair overload"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Progressive Strengthening & Return to Function",
        "duration": "Week 8 - 16",
        "cautions": [
          "Full TAM - total active motion symmetry • Avoid full power grip before week 10 - 12",
          "Restore grip and pinch strength ³90% • Tenolysis may be required if significant adhesions limit",
          "TAM at 3 months",
          "Return to sport, manual work, and high-demand tasks • Contact sport: buddy tape for 6 months post-repair"
        ],
        "progressionMarkers": [
          "3 TAM ³90% of uninvolved hand",
          "3 Grip strength ³90% of uninvolved hand",
          "3 Return to full occupational and sport demands",
          "Strickland JW. (2005). Development of flexor tendon surgery. J Hand Surg Am.",
          "Chesney A et al. (2011). Systematic review of flexor tendon rehabilitation protocols in zone II. Plast Reconstr Surg.",
          "Tang JB. (2007). Indications, methods, postoperative motion and outcome evaluation of primary flexor tendon repairs in Zone 2. J Hand",
          "Surg Eur.",
          "Starr HM et al. (2013). Flexor tendon repair rehabilitation protocols. J Hand Surg Am."
        ],
        "exercises": [
          "Progressive Putty Gripping",
          "Resisted Finger Curls (dumbbell)",
          "Dexterity and Fine Motor Tasks"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Putty Gripping",
            "sets": "4 x 20 reps, progressive resistance Light ® medium ® firm - symmetry target ³90%"
          },
          {
            "label": "Resisted Finger Curls (dumbbell)",
            "sets": "4 x 12 reps Full ROM flexion against resistance - FDP and FDS"
          },
          {
            "label": "Dexterity and Fine Motor Tasks",
            "sets": "10 min x 2/day Pegs, coins, typing, tools - functional TAM restoration Sport/Work-Specific Loading Progressive sessions Climbing, racquet sport, manual work - progressive grip demands"
          }
        ]
      }
    ]
  },
  "extensor_tendon_repair": {
    "sourceTitle": "Extensor Tendon Repair",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Immobilisation / Early Mobilisation by Zone",
        "duration": "Week 0 - 4",
        "cautions": [
          "Protect extensor tendon repair per zone-specific protocol • Zone I - II (mallet): DIP splint 0° extension x 8 weeks (see",
          "Mallet Finger protocol)",
          "Prevent repair rupture and lag formation • Zone III - IV (boutonniere): PIP splint 0° x 6 weeks (see",
          "Boutonniere protocol)",
          "Control oedema and wound healing • Zone V - VIII (dorsal hand/wrist): Dynamic extension splint",
          "or static wrist 40 - 45° extension",
          "Educate patient on zone-specific precautions • No resisted finger/wrist flexion in first 4 weeks - repair",
          "rupture risk"
        ],
        "progressionMarkers": [
          "3 Wound healed and sutures removed",
          "3 No extensor lag development",
          "3 Passive composite flexion maintained",
          "3 Surgeon clearance for active mobilisation at 4 - 5 weeks"
        ],
        "exercises": [
          "flexion/active extension Passive MCP Flexion (within splint)",
          "Active MCP Extension (gentle)",
          "Oedema management Elevation + retrograde massage x"
        ],
        "exercisePlans": [
          {
            "label": "flexion/active extension Passive MCP Flexion (within splint)",
            "sets": "5 x 10 reps, every 2 hours Dynamic outrigger protocol - elastic traction returns"
          },
          {
            "label": "Active MCP Extension (gentle)",
            "sets": "5 x 10 reps, every 2 hours Within splint boundary - prevents adhesion formation Intrinsic Plus Position Maintenance Positioning throughout MCP flexed, IPs extended - protects extensor repair length"
          },
          {
            "label": "Oedema management Elevation + retrograde massage x",
            "sets": "5 min, 4/day Reduce dorsal hand oedema - direct effect on extensor tendon excursion"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Active Motion & Strengthening",
        "duration": "Week 4 - 8",
        "cautions": [
          "Active extensor tendon glide - prevent adhesion",
          "formation",
          "Monitor for extensor lag with each session - lag = return",
          "to splint",
          "Restore full finger and wrist ROM • No resisted wrist flexion until week 8",
          "Resume light functional activities • Avoid heavy gripping until tendon repair matures (week",
          "8 - 10)"
        ],
        "progressionMarkers": [
          "3 No extensor lag at any joint",
          "3 Composite fist ³70% total active motion",
          "3 Wrist extension ³45°",
          "3 Ready for progressive resistance"
        ],
        "exercises": [
          "Active Composite Flexion/Extension",
          "Isolated MCP Extension",
          "Wrist Extension AROM",
          "Differential Tendon Gliding",
          "Light Grip (putty)"
        ],
        "exercisePlans": [
          {
            "label": "Active Composite Flexion/Extension",
            "sets": "5 x 10 reps, hourly Full active ROM - monitor for lag at MCP, PIP, DIP at"
          },
          {
            "label": "Isolated MCP Extension",
            "sets": "4 x 15 reps EDC re-activation - ensure MCP reaches full extension"
          },
          {
            "label": "Wrist Extension AROM",
            "sets": "3 x 20 reps Zone VI - VIII repair - restore wrist extensor tendon"
          },
          {
            "label": "Differential Tendon Gliding",
            "sets": "4 x 15 reps Tendon glide sequence - coordinate intrinsic and"
          },
          {
            "label": "Light Grip (putty)",
            "sets": "3 x 20 reps from week 6 Balanced flexor-extensor loading - monitor for lag"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Progressive Loading & Return to Function",
        "duration": "Week 8 - 16",
        "cautions": [
          "Full active ROM symmetry • Tenolysis if significant adhesion-limited ROM at 3 - 4",
          "months",
          "Restore grip and extension strength ³90% • Buddy tape for contact sport 6 months post-repair",
          "Return to sport and occupational demands • Monitor for late extensor lag in first 6 months"
        ],
        "progressionMarkers": [
          "3 Full active ROM - lag-free",
          "3 Grip strength ³90% of uninvolved hand",
          "3 Return to full sport and work without restriction",
          "Hooper G & McMahon J. (2009). Management of extensor tendon injuries in the hand. Curr Orthop.",
          "Rockwell WB et al. (2000). Extensor tendon: anatomy, injury, and reconstruction. Plast Reconstr Surg.",
          "Newport ML & Williams CD. (1992). Biomechanical characteristics of extensor tendons. J Hand Surg Am.",
          "Sameem M et al. (2011). A systematic review of rehabilitation protocols after surgical repair of the extensor tendons in zones V - VIII of the",
          "hand. J Hand Ther."
        ],
        "exercises": [
          "Resisted Wrist and Finger Extension",
          "Grip and Pinch Progressive Strengthening",
          "Functional and Dexterity Tasks"
        ],
        "exercisePlans": [
          {
            "label": "Resisted Wrist and Finger Extension",
            "sets": "4 x 12 reps, progressive load Band resistance - full ROM through repair zone"
          },
          {
            "label": "Grip and Pinch Progressive Strengthening",
            "sets": "4 x 20 reps Putty and grip trainers - symmetry target ³90%"
          },
          {
            "label": "Functional and Dexterity Tasks",
            "sets": "10 min x 2/day Typing, tools, sport - graduated return Sport/Work-Specific Loading Progressive sessions Graduated manual and sport demands with monitoring"
          }
        ]
      }
    ]
  },
  "dupuytrens_contracture": {
    "sourceTitle": "Dupuytren's Contracture (Post-surgical)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Wound Healing & Oedema Control",
        "duration": "Week 0 - 4",
        "cautions": [
          "Wound healing post-fasciectomy or needle aponeurotomy • Extension splinting at night - begin day 1 post-op",
          "Oedema management and haematoma prevention • Monitor for complex regional pain syndrome (CRPS) -",
          "burning, allodynia, trophic changes",
          "Maintain MCP and PIP extension gains achieved",
          "surgically",
          "No forceful gripping or pinching until wound fully healed",
          "Serial splinting to prevent contracture recurrence • Skin graft patients: immobilise graft site per surgeon -",
          "5 - 7 days"
        ],
        "progressionMarkers": [
          "3 Wound healed and sutures/clips removed",
          "3 Oedema significantly reduced",
          "3 MCP extension deficit £10° maintained",
          "3 PIP extension progressing"
        ],
        "exercises": [
          "Active Finger Flexion/Extension",
          "Scar Massage (week 3+)"
        ],
        "exercisePlans": [
          {
            "label": "Active Finger Flexion/Extension",
            "sets": "5 x 10 reps, every 2 hours Begin day 1 - 2 post-op - prevent stiffness while respecting wound Intrinsic Plus Position Maintenance Positioning throughout day Avoid sustained MCP extension with PIP flexion - tension on repair Oedema Control - Elevation + Compression Glove Continuous elevation + glove during day Reduce dorsal hand oedema - direct effect on finger"
          },
          {
            "label": "Scar Massage (week 3+)",
            "sets": "5 min x 3/day when wound closed Silicone gel or cream - begin as soon as wound closed - reduce scar contracture"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive ROM & Strengthening",
        "duration": "Week 4 - 10",
        "cautions": [
          "Restore full MCP extension • PIP contracture: serial static progressive PIP extension",
          "splinting may be required",
          "Progressive PIP extension - often harder to restore • Avoid heavy gripping until 8 weeks",
          "Restore functional grip and dexterity • Monitor for Dupuytren's recurrence - cord re-formation in",
          "first 12 months",
          "Scar maturation and softening"
        ],
        "progressionMarkers": [
          "3 MCP extension deficit £5°",
          "3 PIP extension deficit £20° (goal £10°)",
          "3 Grip strength >70% of uninvolved hand",
          "3 Scar softening and flattening"
        ],
        "exercises": [
          "Tendon Gliding - 4 Position Protocol",
          "MCP and PIP Extension Stretch",
          "goniometric progress Grip Strengthening (putty, progressive)",
          "stress Scar Management (massage + silicone)"
        ],
        "exercisePlans": [
          {
            "label": "Tendon Gliding - 4 Position Protocol",
            "sets": "5 x 10 reps, every 2 hours Tabletop ® hook ® straight ® composite fist - full"
          },
          {
            "label": "MCP and PIP Extension Stretch",
            "sets": "3 x 60 sec holds Low-load prolonged stretch - most effective for connective tissue remodelling Serial Splinting - PIP (if contracture >30°) Progressive static progressive splint Advance extension 5 - 10° per week - document"
          },
          {
            "label": "goniometric progress Grip Strengthening (putty, progressive)",
            "sets": "3 x 20 reps, light to medium Begin week 6 - restore flexor strength without wound"
          },
          {
            "label": "stress Scar Management (massage + silicone)",
            "sets": "5 min x 3/day Soften cord scar - reduce recurrence risk"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Function & Maintenance",
        "duration": "Week 10 - 24",
        "cautions": [
          "Maximum extension recovery - accept biological limits • Recurrence rate: fasciectomy 50 - 70% at 5 years;",
          "collagenase 50 - 60% at 2 years",
          "Full grip and pinch strength • Night splinting compliance is critical - reduces recurrence",
          "risk significantly",
          "Return to work and sport • Re-operation if functionally limiting recurrence with MCP",
          ">30° contracture",
          "Night splinting compliance - 6 - 12 months to prevent",
          "recurrence"
        ],
        "progressionMarkers": [
          "3 Maximum extension achieved (biological limit respected)",
          "3 Grip strength ³90% of uninvolved hand",
          "3 Return to full occupational and sport function",
          "3 Night splinting compliance established as habit",
          "Dias J et al. (2013). The outcome of surgery for dupuytren's disease. J Hand Surg Eur.",
          "Becker GW et al. (2012). A systematic review of dynamic splinting in the postoperative management of dupuytren's disease. J Hand Ther.",
          "Huisstede BM et al. (2010). Dupuytren disease: an overview of evidence-based treatment. Arch Phys Med Rehabil.",
          "Kan HJ et al. (2016). Recurrence of Dupuytren's contracture: a consensus-based definition. Plast Reconstr Surg."
        ],
        "exercises": [
          "Progressive Grip and Pinch Strengthening",
          "Functional and Dexterity Tasks"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Grip and Pinch Strengthening",
            "sets": "4 x 20 reps Firm putty and grip trainers - symmetry target ³90%"
          },
          {
            "label": "Functional and Dexterity Tasks",
            "sets": "10 min x 2/day Restore ADL independence - fine motor tasks Night Splinting (ongoing) Every night for 6 - 12 months Non-negotiable for recurrence prevention Sport/Work-Specific Loading Progressive sessions Manual work, sport - graduated return with monitoring"
          }
        ]
      }
    ]
  },
  "thumb_collateral_ligament": {
    "sourceTitle": "Thumb UCL Sprain (Skier's Thumb)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Immobilisation & Protection",
        "duration": "Week 0 - 4",
        "cautions": [
          "Protect UCL healing - prevent Stener lesion from",
          "displacement",
          "Complete rupture (>30° valgus instability under stress",
          "X-ray) ® surgical repair",
          "Reduce MCP joint pain and oedema • Stener lesion (adductor aponeurosis interposed) ®",
          "surgical - do NOT attempt conservative management",
          "Maintain IP and digital ROM • Thumb spica splint: MCP in 0 - 20° flexion, wrist neutral, IP",
          "free",
          "Screen for complete rupture or Stener lesion requiring",
          "surgical referral",
          "No radial deviation or valgus stress at MCP"
        ],
        "progressionMarkers": [
          "3 Pain £3/10 with daily splinted activities",
          "3 Oedema resolving at MCP joint",
          "3 Radiographic confirmation - no avulsion fracture displacement",
          "3 Grade I - II ligament - ready for active mobilisation"
        ],
        "exercises": [
          "Thumb Spica Splinting (removable)",
          "Continuous + retrograde massage"
        ],
        "exercisePlans": [
          {
            "label": "Thumb Spica Splinting (removable)",
            "sets": "22 hours/day x 4 - 6 weeks Custom thermoplastic - immobilise MCP; leave IP and wrist free IP Flexion/Extension AROM (uninvolved"
          },
          {
            "label": "Continuous + retrograde massage",
            "sets": "5 min x 3/day Reduce MCP joint swelling - affects splint fit and compliance"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Mobilisation",
        "duration": "Week 4 - 8",
        "cautions": [
          "Restore thumb MCP ROM • Avoid valgus stress (radial deviation) at MCP for 8 - 12",
          "weeks",
          "Pinch and grip strength restoration • Continue splint for sport and high-demand activities to",
          "week 12",
          "Functional hand use for daily tasks • No full power pinch until week 8 - 10"
        ],
        "progressionMarkers": [
          "3 MCP flexion ³ 50° and full extension",
          "3 Pinch strength >75% of uninvolved hand",
          "3 No valgus instability on clinical testing",
          "3 Ready for sport-specific loading"
        ],
        "exercises": [
          "Thumb MCP Active Flexion/Extension",
          "Palmar Abduction / Opposition",
          "opponens loading Tip-to-tip Pinch (light resistance)",
          "resistance week 5 - 6 Key Pinch (lateral pinch)",
          "Grip Strengthening (putty)"
        ],
        "exercisePlans": [
          {
            "label": "Thumb MCP Active Flexion/Extension",
            "sets": "5 x 10 reps, hourly Restore MCP ROM - symptom-guided; avoid end-range"
          },
          {
            "label": "Palmar Abduction / Opposition",
            "sets": "3 x 20 reps Restore full thumb mobility - abductor pollicis and"
          },
          {
            "label": "opponens loading Tip-to-tip Pinch (light resistance)",
            "sets": "3 x 20 reps Restore functional pinch strength - begin light"
          },
          {
            "label": "resistance week 5 - 6 Key Pinch (lateral pinch)",
            "sets": "3 x 20 reps Lateral pinch - adductor pollicis activation within UCL"
          },
          {
            "label": "Grip Strengthening (putty)",
            "sets": "3 x 20 reps Restore composite grip - begin light week 5"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport & Work",
        "duration": "Week 8 - 16",
        "cautions": [
          "Full grip and pinch strength symmetry • Ski return: thumb guard integrated into glove for full",
          "season post-injury",
          "Return to skiing, ball sports, and manual work • Contact sport: neoprene thumb MCP brace for 3 - 6",
          "months",
          "Functional UCL stability confirmed • Surgical referral if instability persists or strength not",
          "recovering"
        ],
        "progressionMarkers": [
          "3 Pinch strength ³90% of uninvolved hand",
          "3 Valgus stress test negative",
          "3 Full return to sport with protective thumb guard",
          "Stener B. (1962). Displacement of the ruptured ulnar collateral ligament of the MCP joint of the thumb. J Bone Joint Surg Br.",
          "Heyman P. (1997). Injuries to the ulnar collateral ligament of the thumb. J Am Acad Orthop Surg.",
          "Edelstein DM et al. (2008). Ligamentous injuries to the thumb MCP joint. J Hand Surg Am.",
          "Patel S et al. (2017). Skier's thumb - UCL repair outcomes. J Hand Surg Eur."
        ],
        "exercises": [
          "Progressive Pinch and Grip Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "Progressive Pinch and Grip Strengthening",
            "sets": "4 x 20 reps Pinch dynamometer - symmetry target ³90% Sport-Specific Loading (ski poles, racquets, ball handling) Progressive sessions Graduated exposure - functional UCL stress in controlled environment Thumb Stability Exercises (resistance"
          }
        ]
      }
    ]
  },
  "humeral_head_fracture": {
    "sourceTitle": "Proximal Humerus Fracture (Non-operative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection & Pendular Exercises",
        "duration": "Week 0 - 3",
        "cautions": [
          "Fracture protection via sling immobilisation • Sling immobilisation x 2 - 4 weeks (fracture type",
          "dependent - 2-part minimal displacement vs 3-part)",
          "Reduce pain and muscle spasm • No active shoulder abduction or external rotation in first 3",
          "weeks",
          "Prevent shoulder stiffness with early pendular motion • Vascular injury: axillary artery - assess radial pulse and",
          "forearm perfusion",
          "Elbow, wrist, and hand ROM maintenance • Nerve injury: axillary nerve (deltoid) - assess lateral",
          "shoulder sensation"
        ],
        "progressionMarkers": [
          "3 Pain £4/10 at rest",
          "3 Fracture site not tender to direct palpation (clinical healing signs)",
          "3 Radiographic evidence of early callus or fracture stability at 4 - 6 week X-ray",
          "3 Ready for active-assisted shoulder motion"
        ],
        "exercises": [
          "Pendular (Codman) Exercises",
          "Elbow Flexion/Extension AROM",
          "Wrist and Hand AROM + Grip",
          "Cervical ROM",
          "Ice and Pain Management"
        ],
        "exercisePlans": [
          {
            "label": "Pendular (Codman) Exercises",
            "sets": "3 x 5 min, 3 - 4 x /day Gravity-assisted - lean forward, arm hangs, small circles and pendular motion - passive glenohumeral"
          },
          {
            "label": "Elbow Flexion/Extension AROM",
            "sets": "3 x 20 reps Prevent elbow stiffness - remove sling, support arm"
          },
          {
            "label": "Wrist and Hand AROM + Grip",
            "sets": "3 x 20 reps Prevent distal stiffness and oedema"
          },
          {
            "label": "Cervical ROM",
            "sets": "3 x 15 reps each direction Reduce secondary cervical muscle guarding -"
          },
          {
            "label": "Ice and Pain Management",
            "sets": "15 min x 4 - 6/day Reduce regional pain and muscle spasm - facilitates pendular motion compliance"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Active-Assisted & Active ROM",
        "duration": "Week 3 - 8",
        "cautions": [
          "Restore glenohumeral and scapulothoracic ROM • No lifting >1 kg until radiographic union confirmed",
          "(typically week 6 - 8)",
          "Begin rotator cuff and scapular stabiliser activation • Avoid aggressive passive stretching - non-union risk in",
          "poor bone quality (elderly)",
          "Progress from gravity-eliminated to gravity-resisted motion • AROM to pain-free range only - not into impingement arc"
        ],
        "progressionMarkers": [
          "3 Shoulder flexion ³120° active",
          "3 ER ³ 30° active (fracture pattern dependent)",
          "3 Radiographic union confirmed",
          "3 Ready for progressive resistive strengthening"
        ],
        "exercises": [
          "Supine Active Shoulder Flexion",
          "Scapular Retraction and Depression",
          "Isometric Rotator Cuff (sub-maximal)"
        ],
        "exercisePlans": [
          {
            "label": "Supine Active Shoulder Flexion",
            "sets": "3 x 15 reps Gravity-eliminated progression - build deltoid and"
          },
          {
            "label": "Scapular Retraction and Depression",
            "sets": "3 x 20 reps Lower/middle trapezius - restore scapular motor control"
          },
          {
            "label": "Isometric Rotator Cuff (sub-maximal)",
            "sets": "3 x 10 reps, 5 sec hold IR, ER, abduction isometrics - begin week 4 - 6 when tolerated"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Progressive Strengthening & Return to Function",
        "duration": "Week 8 - 20",
        "cautions": [
          "Full glenohumeral ROM restoration • Avascular necrosis (AVN) of humeral head - risk",
          "increases with 4-part fractures or displaced 3-part: monitor",
          "for pain on loading and refer for imaging",
          "Rotator cuff and deltoid strength ³90% symmetry • Elderly population: realistic ROM goals - 90° functional",
          "ROM acceptable for ADL independence",
          "Return to overhead activities, sport, and work • No ballistic or overhead sport until 16 - 20 weeks minimum"
        ],
        "progressionMarkers": [
          "3 Shoulder flexion ³160°, ER ³60°",
          "3 Strength ³90% symmetry - rotator cuff and deltoid",
          "3 Return to full overhead sport and occupational demands",
          "Neer CS 2nd. (1970). Displaced proximal humeral fractures. J Bone Joint Surg Am.",
          "Handoll HH et al. (2015). Interventions for treating proximal humeral fractures in adults. Cochrane Database Syst Rev.",
          "Slobogean GP et al. (2015). Surgical fixation vs non-operative management of displaced proximal humerus fractures. J Bone Joint Surg Am.",
          "Hodgson SA et al. (2003). The natural history of the proximal humerus fracture. J Bone Joint Surg Br."
        ],
        "exercises": [
          "Rotator Cuff Strengthening (band)",
          "Shoulder Press (seated, DB)",
          "Lateral Raise and Scaption",
          "PNF Diagonal Patterns"
        ],
        "exercisePlans": [
          {
            "label": "Rotator Cuff Strengthening (band)",
            "sets": "4 x 15 reps, progressive load IR, ER, scaption - begin sub-maximal and progress"
          },
          {
            "label": "Shoulder Press (seated, DB)",
            "sets": "4 x 12 reps Begin below 90° - progress to full overhead as ROM"
          },
          {
            "label": "Lateral Raise and Scaption",
            "sets": "3 x 15 reps Deltoid and supraspinatus strengthening - scapular"
          },
          {
            "label": "PNF Diagonal Patterns",
            "sets": "3 x 10 reps each Functional overhead movement patterns - sport and ADL preparation Sport/Work-Specific Training Progressive sessions Throwing, reaching, lifting - graduated with technique coaching"
          }
        ]
      }
    ]
  },
  "quadriceps_strain": {
    "sourceTitle": "Rectus Femoris Strain",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Day 0 - 7",
        "cautions": [
          "Reduce pain and haematoma at proximal rectus femoris",
          "musculotendinous junction",
          "Proximal avulsion (AIIS) - consider radiograph; surgical",
          "referral if significantly displaced",
          "Protect partial tear - avoid aggressive hip flexion loading • No aggressive passive hip extension stretch in first 5 days",
          "Maintain fitness with non-provocative exercise • No kicking or explosive hip flexion",
          "Educate on common mechanisms - kicking sports,",
          "sprinting",
          "PRICE protocol x 48 - 72 hours"
        ],
        "progressionMarkers": [
          "3 Walking pain-free without hip flexor guarding",
          "3 Hip flexion ³90° without pain",
          "3 Ready for progressive quadriceps loading"
        ],
        "exercises": [
          "PRICE Protocol Ice",
          "Isometric Quad Set (mid-range)",
          "pain-free only Stationary Bike (low resistance)",
          "Hip Abductor and Glute Strengthening"
        ],
        "exercisePlans": [
          {
            "label": "PRICE Protocol Ice",
            "sets": "15 min x 4 - 6/day, compression, elevation Reduce haematoma and inflammation at proximal MTJ"
          },
          {
            "label": "Isometric Quad Set (mid-range)",
            "sets": "3 x 20 reps, sub-maximal Activate without stressing proximal attachment -"
          },
          {
            "label": "pain-free only Stationary Bike (low resistance)",
            "sets": "20 min from day 3 - 5 Cardiovascular maintenance - hip flexion within"
          },
          {
            "label": "Hip Abductor and Glute Strengthening",
            "sets": "3 x 15 reps Maintain hip girdle strength without rectus loading"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Week 1 - 5",
        "cautions": [
          "Progressive rectus femoris loading - eccentric focus • 24-hour pain rule - guide load progression",
          "Restore hip flexion and knee extension ROM • Avoid kicking and sprint until criteria met",
          "Normalise gait and begin straight-line running • Rectus femoris crosses hip and knee - address both",
          "joints"
        ],
        "progressionMarkers": [
          "3 Full hip flexion and knee extension ROM",
          "3 Quadriceps strength >80% symmetry",
          "3 Jogging pain-free - flat surface",
          "3 Ready for sprint and kicking loads"
        ],
        "exercises": [
          "Leg Press (bilateral → unilateral)",
          "Nordic Curl Progression + Reverse Nordic",
          "Prone Quad Stretch (pain-guided)",
          "Kneeling Hip Flexor Stretch"
        ],
        "exercisePlans": [
          {
            "label": "Leg Press (bilateral → unilateral)",
            "sets": "4 x 12 reps, progressive Closed chain loading - avoid posterior pelvic tilt"
          },
          {
            "label": "Nordic Curl Progression + Reverse Nordic",
            "sets": "3 x 8 reps Eccentric quadriceps load - reverse Nordic specifically"
          },
          {
            "label": "Prone Quad Stretch (pain-guided)",
            "sets": "3 x 30 sec Combined hip extension and knee flexion - addresses"
          },
          {
            "label": "Kneeling Hip Flexor Stretch",
            "sets": "3 x 45 sec each Restore hip extension mobility - reduces proximal rectus tension Jogging (straight line) Progressive distance from week 3 - 4 Begin when hip flexion strength >75% and full ROM"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 5 - 12",
        "cautions": [
          "Full quadriceps strength and power symmetry • Kicking rehabilitation: graduated ball velocity and",
          "technique coaching",
          "Return to kicking, sprinting, and change-of-direction • High recurrence rate - biarticular nature makes rectus",
          "vulnerable in combined hip extension/knee flexion",
          "Full return to training and match play • Graduated sprint return before contact return"
        ],
        "progressionMarkers": [
          "3 Quadriceps strength LSI ³90%",
          "3 Single-leg hop test LSI ³90%",
          "3 Full sprint and kicking without pain",
          "3 Return to full training cleared by sports physician",
          "Heiderscheit BC et al. (2010). Hamstring strain injuries: recommendations for diagnosis, rehabilitation, and injury prevention. J Orthop",
          "Sports Phys Ther.",
          "Mendiguchia J et al. (2013). Rectus femoris muscle injuries in football. J Orthop Sports Phys Ther.",
          "Valle X et al. (2017). Muscle injuries in sports - new insights on diagnosis and management. Muscles Ligaments Tendons J.",
          "Kassarjian A et al. (2008). Injury patterns in professional soccer players. AJR Am J Roentgenol."
        ],
        "exercises": [
          "Reverse Nordic Curl (progressive)",
          "Agility and Change-of-Direction"
        ],
        "exercisePlans": [
          {
            "label": "Reverse Nordic Curl (progressive)",
            "sets": "4 x 10 reps Gold standard eccentric rectus femoris load - key prevention exercise Sprint Progression (60% ® 100%) Progressive sessions Week 5: 70% ® week 6: 85% ® week 7: full sprint Graduated Kicking Program Progressive velocity and distance Short passing ® long kick ® power kick - technical"
          },
          {
            "label": "Agility and Change-of-Direction",
            "sets": "4 sets Reactive lower limb loading - sport-specific Eccentric Maintenance Program 2 - 3 x per week Reverse Nordic lifelong - prevent recurrence"
          }
        ]
      }
    ]
  },
  "calf_strain": {
    "sourceTitle": "Calf Strain (Gastrocnemius)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Day 0 - 5",
        "cautions": [
          "Reduce haematoma formation and pain • Avoid aggressive stretching in first 48 - 72 hours -",
          "prevents haematoma extension",
          "Protect medial gastrocnemius tear from extension • Heel raise in shoe (1 - 2 cm) - reduces gastrocnemius",
          "tension",
          "Maintain ankle and knee mobility within pain tolerance • Crutches if FWB painful",
          "Cardiovascular fitness maintenance • DVT risk in extensive calf strain - monitor for calf",
          "hardness, warmth, Homan's sign"
        ],
        "progressionMarkers": [
          "3 Walking pain-free without heel raise",
          "3 Palpation tenderness reducing - medial gastrocnemius",
          "3 Single-leg heel raise beginning to be attempted",
          "3 Ready for progressive loading"
        ],
        "exercises": [
          "PRICE Protocol Ice",
          "Ankle Pumps (AROM)",
          "Sub-maximal Isometric Plantarflexion",
          "pain-free only Stationary Bike (if tolerated)"
        ],
        "exercisePlans": [
          {
            "label": "PRICE Protocol Ice",
            "sets": "15 min x 4 - 6/day, compression, elevation Reduce haematoma - compression bandage from"
          },
          {
            "label": "Ankle Pumps (AROM)",
            "sets": "10 reps x every hour Maintain ankle mobility - DVT prophylaxis"
          },
          {
            "label": "Sub-maximal Isometric Plantarflexion",
            "sets": "3 x 20 reps, minimal effort Prevent complete atrophy without stressing tear -"
          },
          {
            "label": "pain-free only Stationary Bike (if tolerated)",
            "sets": "20 min, day 3 - 5 Low resistance - minimal plantarflexion force"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Day 5 - Week 4",
        "cautions": [
          "Restore full plantarflexion ROM and strength • 24-hour pain rule - guide load progression",
          "Heavy slow resistance calf loading - tendon and muscle",
          "remodelling",
          "Avoid full sprint and jumping until strength criteria met",
          "Normal gait mechanics - eliminate antalgic limping • Eccentric loading preferred over concentric in early",
          "loading",
          "Return to jogging"
        ],
        "progressionMarkers": [
          "3 20 single-leg calf raises pain-free",
          "3 Plantarflexion strength >80% symmetry",
          "3 Jogging pain-free - flat surface",
          "3 Ready for plyometric and sprint loading"
        ],
        "exercises": [
          "Single-leg Calf Raise (progressive)",
          "grade II until week 3 Knee Bent Calf Raises (soleus)"
        ],
        "exercisePlans": [
          {
            "label": "Single-leg Calf Raise (progressive)",
            "sets": "4 x 15 reps, slow eccentric Key exercise - grade by reps and added load; measure symmetry Standing Gastrocnemius Stretch"
          },
          {
            "label": "grade II until week 3 Knee Bent Calf Raises (soleus)",
            "sets": "3 x 20 reps Differentiate soleus loading - isolate deeper component Straight-line Jogging Progressive distance from week 3 Begin when 20 single-leg heel raises pain-free"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 4 - 10",
        "cautions": [
          "Full calf strength and power symmetry • High recurrence rate (20%) - prophylactic eccentric calf",
          "program mandatory",
          "Sprint, jump, and change-of-direction capacity • Graduated sprint return - avoid maximal effort before",
          "week 6",
          "Full return to training and competition • Hill running and plyometrics - introduce last"
        ],
        "progressionMarkers": [
          "3 Single-leg heel raise ³25 reps and strength LSI ³90%",
          "3 Hop test LSI ³90%",
          "3 Full sprint and sport without pain",
          "3 Psychological readiness for competition",
          "Orchard J & Best TM. (2002). The management of muscle strain injuries. Clin J Sport Med.",
          "Alfredson H et al. (1998). Heavy-load eccentric calf muscle training for the treatment of chronic Achilles tendinosis. Am J Sports Med.",
          "Bayer ML et al. (2017). Calf muscle strain injuries in sport. Scand J Med Sci Sports.",
          "Green B et al. (2020). Gastrocnemius strain grading and return to sport. Br J Sports Med."
        ],
        "exercises": [
          "Pogo Hops and Skipping",
          "Agility and Change-of-Direction Drills"
        ],
        "exercisePlans": [
          {
            "label": "Pogo Hops and Skipping",
            "sets": "3 x 20 reps bilateral ® unilateral Elastic energy storage - gastrocnemius plyometric loading Sprint Progression (60% ® 100%) Progressive sessions Straight ® curves ® acceleration/deceleration ® full"
          },
          {
            "label": "Agility and Change-of-Direction Drills",
            "sets": "4 sets Reactive calf loading - sport-specific patterns Maintenance Eccentric Program 2 - 3 x per week Lifelong - eccentric calf strength is primary recurrence prevention strategy"
          }
        ]
      }
    ]
  },
  "glute_strain": {
    "sourceTitle": "Gluteal Muscle Strain",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management",
        "duration": "Day 0 - 7",
        "cautions": [
          "Reduce pain and haematoma in gluteal muscle belly • Avulsion of ischial tuberosity (proximal hamstring / gluteal)",
          "radiograph required; surgical referral if displaced",
          "Identify specific muscle involved (maximus, medius,",
          "minimus) - determines loading strategy",
          "Grade II+: avoid active hip extension and abduction",
          "loading in first 5 days",
          "Protect tear from extension • Rule out piriformis involvement - sciatic nerve irritation",
          "possible",
          "Maintain cardiovascular fitness • PRICE protocol x 48 - 72 hours"
        ],
        "progressionMarkers": [
          "3 Pain £3/10 with walking",
          "3 Gluteal palpation tenderness reducing",
          "3 Hip extension and abduction pain-free at sub-maximal",
          "3 Ready for progressive strengthening"
        ],
        "exercises": [
          "PRICE Protocol Ice",
          "Isometric Gluteal Squeeze",
          "Isometric Hip Abduction (side-lying)",
          "Stationary Bike (seated, low resistance)"
        ],
        "exercisePlans": [
          {
            "label": "PRICE Protocol Ice",
            "sets": "15 min x 4 - 6/day, compression Reduce haematoma - compression shorts for deep"
          },
          {
            "label": "Isometric Gluteal Squeeze",
            "sets": "3 x 20 reps, sub-maximal Low-intensity glute max activation - prevent atrophy"
          },
          {
            "label": "Isometric Hip Abduction (side-lying)",
            "sets": "3 x 20 reps, sub-maximal Glute medius activation - pain-free only"
          },
          {
            "label": "Stationary Bike (seated, low resistance)",
            "sets": "20 min from day 3 - 5 Cardiovascular maintenance - minimal gluteal eccentric load"
          }
        ]
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 1 - 5",
        "cautions": [
          "Progressive gluteal loading - closed chain and open",
          "chain",
          "Avoid deep hip flexion stretch if proximal hamstring/glute",
          "attachment involved",
          "Restore hip extension and abduction strength • Monitor for piriformis syndrome - seated pain and sciatic",
          "radiation",
          "Normalise gait mechanics • 24-hour pain rule - guide load progression",
          "Return to jogging"
        ],
        "progressionMarkers": [
          "3 Hip extension and abduction strength >80% symmetry",
          "3 Single-leg bridge x 20 without pain",
          "3 Jogging pain-free - flat surface",
          "3 Ready for sport-specific loading"
        ],
        "exercises": [
          "Glute Bridge (bilateral → single-leg)",
          "Side-lying Hip Abduction (progressive)",
          "pain-free Clamshell (resistance band)",
          "component Romanian Deadlift (bilateral → unilateral)",
          "Step-ups and Reverse Lunges"
        ],
        "exercisePlans": [
          {
            "label": "Glute Bridge (bilateral → single-leg)",
            "sets": "4 x 15 reps Glute max loading in extension - progress to single-leg"
          },
          {
            "label": "Side-lying Hip Abduction (progressive)",
            "sets": "4 x 20 reps Glute medius - add resistance band when bodyweight"
          },
          {
            "label": "pain-free Clamshell (resistance band)",
            "sets": "3 x 20 reps Glute medius and minimus activation - external rotation"
          },
          {
            "label": "component Romanian Deadlift (bilateral → unilateral)",
            "sets": "4 x 12 reps Hip hinge loading - glute max at length; key eccentric"
          },
          {
            "label": "Step-ups and Reverse Lunges",
            "sets": "3 x 12 reps each Functional gluteal loading - progress height and load Jogging (straight line) Progressive distance from week 3 - 4 Begin when hip extension strength >75% symmetry"
          }
        ]
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 5 - 12",
        "cautions": [
          "Full gluteal strength and power symmetry • High recurrence risk - prophylactic gluteal program",
          "essential",
          "Sprint, jump, and change-of-direction capacity • Graduated sprint and agility return",
          "Return to full training and competition • Monitor for proximal hamstring tendinopathy as secondary",
          "sequela"
        ],
        "progressionMarkers": [
          "3 Hip extension and abduction strength LSI ³90%",
          "3 Single-leg hop test LSI ³90%",
          "3 Full sprint and sport demands without pain",
          "3 Return to full training cleared by team physician",
          "Lempainen L et al. (2009). Proximal hamstring tendinopathy: results of surgical management and histopathological findings. Am J Sports",
          "Med.",
          "Domb BG et al. (2010). Gluteal muscle injuries in athletes. J Am Acad Orthop Surg.",
          "Philippon MJ et al. (2012). Hip pathology in the athletic population. J Bone Joint Surg Am.",
          "Crow JF et al. (2012). Low load exercises targeting the gluteal muscle group. J Strength Cond Res."
        ],
        "exercises": [
          "Hip Thrust (barbell, progressive load)",
          "Nordic Hamstring Curl",
          "Sprint Progression (60% → 100%) Progressive sessions Week 5: 70% → full sprint by week 7 - 8 Lateral and Multidirectional Agility Drills"
        ],
        "exercisePlans": [
          {
            "label": "Hip Thrust (barbell, progressive load)",
            "sets": "4 x 10 reps Peak glute max force producer - symmetry target ³90%"
          },
          {
            "label": "Nordic Hamstring Curl",
            "sets": "3 x 8 - 10 reps Posterior chain eccentric strengthening - recurrence prevention"
          },
          {
            "label": "Sprint Progression (60% → 100%) Progressive sessions Week 5: 70% → full sprint by week 7 - 8 Lateral and Multidirectional Agility Drills",
            "sets": "4 sets Glute medius reactive loading - change of direction demands Maintenance Strengthening Program 2 - 3 x per week Hip thrust and RDL program lifelong - injury prevention"
          }
        ]
      }
    ]
  },
  "stress_fracture": {
    "sourceTitle": "Stress Reaction (Femoral Neck)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protected Weight Bearing & Bone Protection",
        "duration": "Week 0 - 8",
        "progressionMarkers": [
          "No groin pain with gentle hip ROM"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Weight Bearing & Strengthening",
        "duration": "Week 8 - 16",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Running & Sport",
        "duration": "Week 16 - 26",
        "progressionMarkers": [
          "Behrens SB et al. (2013). Stress fractures of the pelvis and legs in athletes. Sports Health.",
          "Nattiv A et al. (2008). American College of Sports Medicine position stand: the female athlete triad. Med Sci Sports Exerc.",
          "Mountjoy M et al. (2014). The IOC consensus statement: beyond the Female Athlete Triad - Relative Energy Deficiency in Sport (RED-S). BJSM.",
          "Robertson GA & Wood AM. (2017). Femoral neck stress fractures in sport: a current concepts review. Sports Med Int Open.",
          "Fredericson M & Jennings F. (2006). Femoral stress fractures. Clin J Sport Med."
        ],
        "exercises": []
      }
    ]
  },
  "shin_splints": {
    "sourceTitle": "Medial Tibial Stress Syndrome (Shin Splints)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Bone Stress Protection",
        "duration": "Week 0 - 4",
        "progressionMarkers": [
          "Ready for graduated return-to-run protocol"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Graduated Return to Running",
        "duration": "Week 4 - 12",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Sport & Recurrence Prevention",
        "duration": "Week 12 - 20",
        "progressionMarkers": [
          "Galbraith RM & Lavallee ME. (2009). Medial tibial stress syndrome: conservative treatment options. Curr Rev Musculoskelet Med.",
          "Moen MH et al. (2012). Medial tibial stress syndrome: a systematic review. Sports Med.",
          "Winters M et al. (2013). The diagnosis and treatment of medial tibial stress syndrome. J Orthop Sports Phys Ther.",
          "Reinking MF. (2016). Exercise-related leg pain in female collegiate athletes. J Athl Train.",
          "Hamstra-Wright KL et al. (2015). Risk factors for medial tibial stress syndrome in physically active individuals. BJSM."
        ],
        "exercises": []
      }
    ]
  },
  "pectoral_strain": {
    "sourceTitle": "Pectoralis Major Tear (Conservative)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection & Pain Management",
        "duration": "Week 0 - 6",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 6 - 16",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Sport",
        "duration": "Week 16 - 24",
        "goals": [
          "Full bench press and pressing movements tolerated • Sport-specific upper limb loading capacity • Long-term strength maintenance to prevent re-tear"
        ],
        "progressionMarkers": [
          "Bak K et al. (2000). Results of surgical treatment of acute and chronic ruptures of the pectoralis major muscle. Scand J Med Sci Sports.",
          "ElMaraghy AW & Devereaux MW. (2012). A systematic review and comprehensive classification of pectoralis major tears. J Shoulder Elbow Surg.",
          "Schepsis AA et al. (2000). Rupture of the pectoralis major muscle. Outcome after repair of acute and chronic injuries. Am J Sports Med.",
          "Antosh IJ et al. (2017). Pectoralis major injuries: evaluation and treatment. JBJS Rev."
        ],
        "exercises": []
      }
    ]
  },
  "distal_biceps_rupture_rehab": {
    "sourceTitle": "Biceps Rupture - Distal (Post-op)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Protection & Wound Healing",
        "duration": "Week 0 - 6",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Loading",
        "duration": "Week 6 - 16",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Function",
        "duration": "Week 16 - 24",
        "goals": [
          "Long-term recurrence prevention through strength maintenance"
        ],
        "progressionMarkers": [
          "Chavan PR et al. (2008). Reattachment of the distal biceps tendon. Am J Sports Med.",
          "Greenberg JA. (2012). Endobutton repair of distal biceps tendon ruptures. J Shoulder Elbow Surg.",
          "Sarda P et al. (2013). Distal biceps tendon rupture. J Orthop Surg.",
          "Nesterenko S et al. (2010). Elbow strength and endurance in patients with a ruptured distal biceps tendon. J Shoulder Elbow Surg.",
          "Hetsroni I et al. (2010). Surgical repair of distal biceps tendon rupture in athletes. Knee Surg Sports Traumatol Arthrosc."
        ],
        "exercises": []
      }
    ]
  },
  "triceps_tendinopathy": {
    "sourceTitle": "Triceps Tendinopathy",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Isometric Loading & Load Management",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Heavy Slow Resistance",
        "duration": "Week 4 - 12",
        "goals": [
          "Triceps tendon structural adaptation via progressive loading • Elbow extension strength symmetry restoration • Restore full elbow ROM • Return to daily activities and general training"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Sport",
        "duration": "Week 12 - 20",
        "cautions": [
          "10% weekly volume increase for throwing athletes • Monitor posterior elbow pain with maximal effort activities • Maintain strength training 2 - 3 x per week throughout season • Biomechanical assessment for throwers - elbow valgus load assessment"
        ],
        "progressionMarkers": [
          "Childress MA & Beutler A. (2013). Management of chronic tendon injuries. Am Fam Physician.",
          "Vidal AF et al. (2006). Triceps tendon ruptures. Am J Sports Med.",
          "Cook JL & Purdam CR. (2009). Is tendon pathology a continuum? BJSM.",
          "Rio E et al. (2015). Isometric exercise induces analgesia and reduces inhibition in patellar tendinopathy. BJSM.",
          "Alfredson H & Cook J. (2007). A treatment algorithm for managing Achilles tendinopathy: new treatment options. BJSM."
        ],
        "exercises": []
      }
    ]
  },
  "severs_disease": {
    "sourceTitle": "Sever's Disease (Calcaneal Apophysitis)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Management & Pain Reduction",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Graduated Return",
        "duration": "Week 4 - 10",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Full Sport Return & Prevention",
        "duration": "Week 10 - 16",
        "goals": [
          "Long-term self-management skills for patient and family • Recurrence prevention through load awareness"
        ],
        "progressionMarkers": [
          "Scharfbillig RW et al. (2008). Sever's disease: a systematic review. J Am Podiatr Med Assoc.",
          "Rachel JN et al. (2009). Is Sever disease the same as calcaneal apophysitis? Pediatr Orthop.",
          "James AM et al. (2013). Heel pain in children: a practical approach. Paediatrics.",
          "Perhamre S et al. (2013). Sever's injury: a clinical diagnosis and outcomes with Gibney ankle strapping. Scand J Med Sci Sports."
        ],
        "exercises": []
      }
    ]
  },
  "little_leaguers_shoulder": {
    "sourceTitle": "Little Leaguer's Shoulder (Proximal Humeral Epiphysiolysis)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Rest & Physeal Protection",
        "duration": "Week 0 - 8",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Shoulder Strengthening & Mechanics",
        "duration": "Week 8 - 16",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Throwing & Pitching",
        "duration": "Week 16 - 24",
        "goals": [
          "Mechanics-based prevention program implemented"
        ],
        "progressionMarkers": [
          "Dotter WE. (1953). Little Leaguer's shoulder. Guthrie Clin Bull.",
          "Kocher MS & Waters PM. (2002). Physeal injuries of the proximal humerus. J Pediatr Orthop.",
          "Lyman S et al. (2001). Longitudinal study of elbow and shoulder pain in youth baseball pitchers. Med Sci Sports Exerc.",
          "Pitch Smart - USA Baseball / MLB. (2022). Official pitch count guidelines for youth baseball.",
          "Fleisig GS et al. (2011). Risk of serious injury for young baseball pitchers. Am J Sports Med."
        ],
        "exercises": []
      }
    ]
  },
  "sinding_larsen_johansson": {
    "sourceTitle": "Sinding-Larsen-Johansson Syndrome",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Load Reduction & Protection",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Strengthening",
        "duration": "Week 4 - 10",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Sport",
        "duration": "Week 10 - 18",
        "cautions": [
          "Maintain daily quadriceps stretching as standard in-season practice • Educate coach regarding appropriate training load for skeletally immature athletes"
        ],
        "progressionMarkers": [
          "Sinding-Larsen C. (1921). A hitherto unknown affection of the patella in children. Acta Radiol.",
          "Johansson S. (1922). En förut icke beskriven sjukdom i patella. Hygiea.",
          "Gholve PA et al. (2007). Osgood Schlatter syndrome. Curr Opin Pediatr.",
          "Dupuis CS et al. (2009). Injuries and conditions of the extensor mechanism of the paediatric knee. Radiographics."
        ],
        "exercises": []
      }
    ]
  },
  "perthes_disease": {
    "sourceTitle": "Perthes Disease (Rehabilitation)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Phase - Pain Management & Containment",
        "duration": "Week 0 - 12",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Revascularisation Phase - Strengthening",
        "duration": "Month 3 - 12",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Activity & Long-Term Monitoring",
        "duration": "Month 12 - 24+",
        "goals": [
          "Lifetime monitoring for residual deformity and hip OA"
        ],
        "progressionMarkers": [
          "Herring JA et al. (2004). Legg-Calvé-Perthes disease: a comprehensive classification. J Bone Joint Surg Am.",
          "Kim HK. (2012). Legg-Calvé-Perthes disease. J Am Acad Orthop Surg.",
          "Westhoff B et al. (2013). Perthes disease: conservative treatment. Orthopade.",
          "Price CT et al. (2012). Legg-Calvé-Perthes disease. J Am Acad Orthop Surg.",
          "Joseph B. (2015). Management of Perthes disease. Indian J Orthop."
        ],
        "exercises": []
      }
    ]
  },
  "peroneal_nerve_palsy": {
    "sourceTitle": "Peripheral Nerve Injury (Peroneal Nerve Palsy)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Nerve Protection & Functional Maintenance",
        "duration": "Week 0 - 6",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Motor Re-education & Progressive Strengthening",
        "duration": "Week 6 - 16",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Functional Recovery & Return to Activity",
        "duration": "Week 16 - 52",
        "progressionMarkers": [
          "Aprile I et al. (2005). Peroneal mononeuropathy: predisposing factors, and clinical and neurophysiological relationships. Neurol Sci.",
          "Thakkar RS et al. (2014). The foot drop. Semin Musculoskelet Radiol.",
          "Mont MA et al. (1996). Peroneal nerve palsy after total knee arthroplasty. Clin Orthop Relat Res.",
          "Katirji MB & Wilbourn AJ. (1994). Common peroneal mononeuropathy: a clinical and electrophysiologic study of 116 lesions. Neurology."
        ],
        "exercises": []
      }
    ]
  },
  "crps_type_i": {
    "sourceTitle": "Complex Regional Pain Syndrome (CRPS Type I)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Desensitisation & Gentle Activation",
        "duration": "Week 0 - 8",
        "progressionMarkers": [
          "Engagement with psychological support • Ready for mirror therapy and movement exposure progression"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Progressive Movement Exposure",
        "duration": "Week 8 - 20",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Functional Restoration & Self-Management",
        "duration": "Week 20+",
        "progressionMarkers": [
          "Harden RN et al. (2010). Validation of proposed diagnostic criteria (the Budapest Criteria) for complex regional pain syndrome. Pain.",
          "Moseley GL. (2004). Graded motor imagery is effective for long-standing complex regional pain syndrome. Pain.",
          "Lagueux E et al. (2018). Pain neurophysiology education: systematic review. J Pain Res.",
          "Smart KM et al. (2016). Mechanisms-based classifications of musculoskeletal pain. Man Ther.",
          "O'Connell NE et al. (2013). Interventions for treating pain and disability in adults with complex regional pain syndrome. Cochrane."
        ],
        "exercises": []
      }
    ]
  },
  "brachial_plexus_neuropraxia": {
    "sourceTitle": "Brachial Plexus Neuropraxia (Burner/Stinger)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Acute Management & Symptom Resolution",
        "duration": "Day 0 - Week 2",
        "progressionMarkers": [
          "Cervical spine injury excluded clinically"
        ],
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Cervical & Shoulder Strengthening",
        "duration": "Week 2 - 6",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Return to Full Contact Sport",
        "duration": "Week 6 - 12",
        "progressionMarkers": [
          "Charbonneau RM et al. (2012). Cervical and brachial plexus injuries in athletes. Phys Med Rehabil Clin N Am.",
          "Torg JS et al. (1996). Neuropraxia of the cervical spinal cord with transient quadriplegia. J Bone Joint Surg Am.",
          "Weinberg J et al. (1998). Burners: a preventable injury in contact sports. Am J Sports Med.",
          "Feinberg JH. (2000). Burners and stingers. Phys Med Rehabil Clin N Am."
        ],
        "exercises": []
      }
    ]
  },
  "thoracic_hyperkyphosis": {
    "sourceTitle": "Thoracic Hyperkyphosis (Postural)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Postural Education & Mobility",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Strengthening & Postural Control",
        "duration": "Week 4 - 12",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Long-Term Maintenance & Prevention",
        "duration": "Week 12 - 24+",
        "progressionMarkers": [
          "Sinaki M et al. (2002). Significant reduction in risk of falls and back pain in osteoporotic-kyphotic women through a spinal proprioceptive extension exercise dynamic program. Mayo Clin Proc.",
          "Diebo BG et al. (2015). Sagittal alignment of the spine: what do you need to know? Clin Neurol Neurosurg.",
          "Greendale GA et al. (2002). Exercise to reduce hyperkyphosis in older women. Am J Public Health.",
          "Murray PM et al. (1993). Postural correction for thoracic kyphosis in older adults. Arch Phys Med Rehabil."
        ],
        "exercises": []
      }
    ]
  },
  "tmj_disorder": {
    "sourceTitle": "Temporomandibular Joint Dysfunction (TMJ)",
    "phases": [
      {
        "phaseNumber": 1,
        "label": "Pain Reduction & Joint Protection",
        "duration": "Week 0 - 4",
        "exercises": []
      },
      {
        "phaseNumber": 2,
        "label": "Jaw Mobility & Muscle Re-education",
        "duration": "Week 4 - 10",
        "exercises": []
      },
      {
        "phaseNumber": 3,
        "label": "Long-Term Self-Management & Prevention",
        "duration": "Week 10 - 24",
        "progressionMarkers": [
          "Dworkin SF & LeResche L. (1992). Research diagnostic criteria for temporomandibular disorders. J Craniomandib Disord.",
          "Gauer RL & Semidey MJ. (2015). Diagnosis and treatment of temporomandibular disorders. Am Fam Physician.",
          "List T & Axelsson S. (2010). Management of TMD: evidence from systematic reviews and meta-analyses. J Oral Rehabil.",
          "Armijo-Olivo S et al. (2016). Effectiveness of manual therapy and therapeutic exercise for temporomandibular disorders. Phys Ther.",
          "Fernández-de-las-Peñas C & Svensson P. (2016). Myofascial temporomandibular disorder. Curr Rheumatol Rev."
        ],
        "exercises": []
      }
    ]
  }
};
