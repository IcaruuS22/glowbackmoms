export const workoutsData = [
  {
    id: "core_recovery_starter",
    name: "Core Recovery Starter",
    duration_min: 7,
    level: "Beginner",
    focus: ["core", "posture"],
    kcal: "50-70",
    exercises: [
      {
        name: "Diaphragmatic breathing",
        time_s: 60,
        reps: null,
        modification: "Can be done lying down or seated"
      },
      {
        name: "Pelvic tilt",
        time_s: null,
        reps: "10-12",
        modification: "Slow and controlled movements"
      },
      {
        name: "Modified plank",
        time_s: 30,
        reps: null,
        modification: "Support knees on the floor if needed"
      },
      {
        name: "Wall squat",
        time_s: 45,
        reps: null,
        modification: "Go down only as far as comfortable"
      }
    ],
    rounds: 2,
    rest_s: 60,
    mods: ["No impact", "C-section modifications", "Breath focus"],
    warnings: ["Stop if you feel pain", "Avoid breath-holding", "Slow controlled movements"]
  },
  {
    id: "gentle_mobility",
    name: "Gentle Mobility Flow",
    duration_min: 10,
    level: "Beginner",
    focus: ["mobility", "flexibility"],
    kcal: "40-60",
    exercises: [
      {
        name: "Neck rotation",
        time_s: 30,
        reps: null,
        modification: "Very slow movements"
      },
      {
        name: "Arm circles",
        time_s: 30,
        reps: null,
        modification: "Reduced range of motion if needed"
      },
      {
        name: "Cat-cow",
        time_s: null,
        reps: "8-10",
        modification: "Can be done seated on a chair"
      },
      {
        name: "Gentle spinal twist",
        time_s: 45,
        reps: null,
        modification: "Seated or standing, whichever is comfortable"
      },
      {
        name: "Quadriceps stretch",
        time_s: 30,
        reps: null,
        modification: "Use support for balance"
      }
    ],
    rounds: 2,
    rest_s: 30,
    mods: ["Low impact", "Adaptable for any level", "Can be done seated"],
    warnings: ["Do not force stretches", "Stop if you feel sharp pain"]
  },
  {
    id: "posture_reset",
    name: "Posture Reset",
    duration_min: 8,
    level: "Beginner",
    focus: ["posture", "strengthening"],
    kcal: "55-75",
    exercises: [
      {
        name: "Scapular retractions",
        time_s: null,
        reps: "12-15",
        modification: "Can be done seated"
      },
      {
        name: "Wall arm lifts",
        time_s: null,
        reps: "10-12",
        modification: "Use the wall as support"
      },
      {
        name: "Modified bird dog",
        time_s: 20,
        reps: null,
        modification: "Support knees on the floor, lift only one limb at a time"
      },
      {
        name: "Glute bridge",
        time_s: null,
        reps: "12-15",
        modification: "Can hold for less time"
      }
    ],
    rounds: 3,
    rest_s: 45,
    mods: ["No impact", "Alignment focus", "Diastasis-safe"],
    warnings: ["Keep neutral spine", "Do not force movements"]
  },
  {
    id: "energy_booster",
    name: "Energy Booster",
    duration_min: 12,
    level: "Beginner/Intermediate",
    focus: ["low-impact cardio", "energy"],
    kcal: "80-120",
    exercises: [
      {
        name: "March in place",
        time_s: 60,
        reps: null,
        modification: "Intensity according to energy"
      },
      {
        name: "Alternating knee raises",
        time_s: 30,
        reps: null,
        modification: "Can be done without raising knees too high"
      },
      {
        name: "Squat with arms",
        time_s: null,
        reps: "10-15",
        modification: "Partial squat if needed"
      },
      {
        name: "Wall push-up",
        time_s: null,
        reps: "8-12",
        modification: "Adjust distance from wall according to strength"
      },
      {
        name: "Dynamic arm stretch",
        time_s: 30,
        reps: null,
        modification: "Broad but controlled movements"
      }
    ],
    rounds: 3,
    rest_s: 60,
    mods: ["Low impact", "Adjustable intensity", "Energizing but safe"],
    warnings: ["Stay hydrated", "Stop if dizzy"]
  },
  {
    id: "strength_builder",
    name: "Strength Builder",
    duration_min: 15,
    level: "Intermediate",
    focus: ["strength", "endurance"],
    kcal: "120-180",
    exercises: [
      {
        name: "Full squat",
        time_s: null,
        reps: "15-20",
        modification: "Use a chair for support if needed"
      },
      {
        name: "Modified plank",
        time_s: 45,
        reps: null,
        modification: "Knees supported or inclined plank"
      },
      {
        name: "Alternating lunge",
        time_s: null,
        reps: "12-16 (each leg)",
        modification: "Hold on to support for balance"
      },
      {
        name: "Incline push-up",
        time_s: null,
        reps: "8-15",
        modification: "Use stairs or a bench for inclination"
      },
      {
        name: "Single-leg bridge",
        time_s: null,
        reps: "8-10 (each leg)",
        modification: "Keep both legs supported if too difficult"
      }
    ],
    rounds: 3,
    rest_s: 90,
    mods: ["Gradual progression", "Can use mini band", "Adaptable to equipment"],
    warnings: ["Do not push through discomfort", "Maintain form even when tired"]
  },
  {
    id: "full_body_flow",
    name: "Full Body Flow",
    duration_min: 12,
    level: "Beginner/Intermediate",
    focus: ["full body", "flow"],
    kcal: "90-130",
    exercises: [
      {
        name: "Joint warm-up",
        time_s: 60,
        reps: null,
        modification: "Smooth and complete movements"
      },
      {
        name: "Squat-stand-arm sequence",
        time_s: null,
        reps: "12-15",
        modification: "Coordinated and fluid movements"
      },
      {
        name: "Lateral walk with arms",
        time_s: 45,
        reps: null,
        modification: "Small steps, focus on coordination"
      },
      {
        name: "Torso rotation with arms",
        time_s: 30,
        reps: null,
        modification: "Keep hips stable"
      },
      {
        name: "Integrative stretch",
        time_s: 60,
        reps: null,
        modification: "Deep breathing during stretches"
      }
    ],
    rounds: 2,
    rest_s: 60,
    mods: ["Continuous flow", "Low impact", "Integrative"],
    warnings: ["Keep movements fluid", "Do not rush the pace"]
  },
  {
    id: "celebration_circuit",
    name: "Celebration Circuit",
    duration_min: 10,
    level: "All Levels",
    focus: ["celebration", "positive energy"],
    kcal: "70-100",
    exercises: [
      {
        name: "Free dance",
        time_s: 60,
        reps: null,
        modification: "Move as feels good!"
      },
      {
        name: "Soft jumps (or march)",
        time_s: 30,
        reps: null,
        modification: "Energetic marching if jumps are not appropriate"
      },
      {
        name: "Victory arms",
        time_s: 30,
        reps: null,
        modification: "Celebrate every movement!"
      },
      {
        name: "Squat with celebration",
        time_s: null,
        reps: "10-15",
        modification: "Smile and be proud of each repetition"
      }
    ],
    rounds: 3,
    rest_s: 30,
    mods: ["Fun and light", "Joy focus", "Adaptable to mood"],
    warnings: ["Have fun", "Play upbeat music"]
  },
  {
    id: "metabolism_boost",
    name: "Metabolism Boost",
    duration_min: 15,
    level: "Intermediate",
    focus: ["metabolism", "calorie burn"],
    kcal: "140-200",
    exercises: [
      {
        name: "Modified burpee",
        time_s: null,
        reps: "8-12",
        modification: "No jump, controlled movements"
      },
      {
        name: "Slow mountain climbers",
        time_s: 30,
        reps: null,
        modification: "Controlled pace, focus on form"
      },
      {
        name: "Squat with drive",
        time_s: null,
        reps: "15-20",
        modification: "No jump if not appropriate"
      },
      {
        name: "Plank with shoulder tap",
        time_s: 30,
        reps: null,
        modification: "Knees supported if needed"
      },
      {
        name: "Cardio recovery",
        time_s: 45,
        reps: null,
        modification: "March or light movement"
      }
    ],
    rounds: 3,
    rest_s: 90,
    mods: ["Moderate intensity", "Adaptable", "Metabolic focus"],
    warnings: ["Stay hydrated", "Stop if short of breath"]
  },
  {
    id: "stress_relief",
    name: "Stress Relief Flow",
    duration_min: 10,
    level: "Beginner",
    focus: ["stress relief", "active relaxation"],
    kcal: "50-70",
    exercises: [
      {
        name: "4-7-8 breathing",
        time_s: 120,
        reps: null,
        modification: "Inhale 4s, hold 7s, exhale 8s"
      },
      {
        name: "Neck and shoulder stretch",
        time_s: 60,
        reps: null,
        modification: "Very slow and mindful movements"
      },
      {
        name: "Gentle spinal rotation",
        time_s: 45,
        reps: null,
        modification: "Feel each vertebra moving"
      },
      {
        name: "Modified child's pose",
        time_s: 60,
        reps: null,
        modification: "Can be done seated, arms relaxed"
      },
      {
        name: "Moving meditation",
        time_s: 90,
        reps: null,
        modification: "Mindful walking or gentle swaying"
      }
    ],
    rounds: 1,
    rest_s: 0,
    mods: ["Very gentle", "Relaxation focus", "Mindful"],
    warnings: ["This workout is for relaxing", "No performance goals"]
  },
  {
    id: "cardio_sculpt",
    name: "Cardio Sculpt",
    duration_min: 15,
    level: "Intermediate",
    focus: ["cardio", "toning"],
    kcal: "130-190",
    exercises: [
      {
        name: "Squat + arms combo",
        time_s: null,
        reps: "15-20",
        modification: "Use light dumbbells or water bottles"
      },
      {
        name: "Alternating step-up",
        time_s: 45,
        reps: null,
        modification: "Use stairs or a low step"
      },
      {
        name: "Push-up + rotation",
        time_s: null,
        reps: "10-15",
        modification: "Wall push-up + trunk rotation"
      },
      {
        name: "Lateral lunge with arms",
        time_s: null,
        reps: "12-16",
        modification: "Gentle lateral squat"
      },
      {
        name: "Cardio recovery dance",
        time_s: 60,
        reps: null,
        modification: "Free movement to catch your breath"
      }
    ],
    rounds: 3,
    rest_s: 75,
    mods: ["Can use light weights", "Moderate-high intensity", "Fun"],
    warnings: ["Hydrate during workout", "Adjust intensity by energy"]
  }
];
