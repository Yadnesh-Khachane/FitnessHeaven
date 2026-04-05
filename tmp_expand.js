const fs = require('fs');

let dbContent = fs.readFileSync('/home/origin/Documents/FitnessHeaven/src/data/db.ts', 'utf8');

const additionalExercises = [
  '{ name: "Jumping Jacks", durationOrReps: "1 min", description: "Classic cardiovascular warm-up involving jumping returning to a standing position." }',
  '{ name: "Alternating Lunges", durationOrReps: "20 reps", description: "Lower body strength and balance exercise targeting quads and glutes." }',
  '{ name: "Bicycle Crunches", durationOrReps: "30 reps", description: "Core rotational endurance focusing on the obliques." }',
  '{ name: "Push-ups", durationOrReps: "15 reps", description: "Upper body pushing power to activate chest, shoulders, and triceps." }',
  '{ name: "High Knees", durationOrReps: "45 seconds", description: "Explosive cardio burst to elevate heart rate quickly." }',
  '{ name: "Plank Hold", durationOrReps: "1 min", description: "Static core stability keeping the body in a straight line." }',
  '{ name: "Squat Jumps", durationOrReps: "15 reps", description: "Plyometric lower body power transitioning from a squat into a vertical jump." }',
  '{ name: "Tricep Dips", durationOrReps: "12 reps", description: "Arm isolation bodyweight movement using a chair or bench." }',
  '{ name: "Wall Sit", durationOrReps: "60 seconds", description: "Isometric quad contraction against a vertical surface." }'
];

dbContent = dbContent.replace(/exercises: \[\s*([\s\S]*?)\s*\]/g, (match, p1) => {
  return `exercises: [\n      ${p1.trim()},\n      ${additionalExercises.join(',\n      ')}\n    ]`;
});

dbContent = dbContent.replace(/role: 'user' \| 'admin';/, "role: 'user' | 'admin' | 'trainer';");

fs.writeFileSync('/home/origin/Documents/FitnessHeaven/src/data/db.ts', dbContent);
console.log("Updated db.ts");
