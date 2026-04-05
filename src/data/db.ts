
export interface User {
  id: string;
  email: string;
  name: string;
  verified: boolean;
  role: 'user' | 'admin' | 'trainer';
}

export interface Exercise {
  name: string;
  durationOrReps: string;
  description: string;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  category: 'Strength' | 'Cardio' | 'Yoga' | 'HIIT';
  duration: number; // in mins
  calories: number;
  image: string;
  exercises: Exercise[];
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
}

export const workouts: Workout[] = [
  {
    id: '1',
    title: 'Full Body Inferno',
    description: 'A high-intensity full body workout to burn fat and build muscle.',
    category: 'HIIT',
    duration: 45,
    calories: 500,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    exercises: [
      { name: "Burpees", durationOrReps: "45 seconds", description: "Full body plyometric movement starting from a standing position, dropping into a pushup, and explosively jumping up." },
      { name: "Mountain Climbers", durationOrReps: "60 seconds", description: "High tempo knee drives from a plank position to target the core and cardiovascular system." },
      { name: "Kettlebell Swings", durationOrReps: "20 reps", description: "Explosive hip hinge movement focusing on the posterior chain." },
      { name: "Box Jumps", durationOrReps: "15 reps", description: "Explosive jump onto a 20-24 inch box, landing softly and stepping down." }
    ]
  },
  {
    id: '2',
    title: 'Zen Yoga Flow',
    description: 'Connect your mind and body with this relaxing yoga sequence.',
    category: 'Yoga',
    duration: 60,
    calories: 200,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    exercises: [
      { name: "Downward Dog", durationOrReps: "2 mins", description: "Inverted V-shape pose stretching the hamstrings, calves, and shoulders." },
      { name: "Warrior II", durationOrReps: "1 min per side", description: "Standing lunge pose opening the hips and strengthening the legs." },
      { name: "Child's Pose", durationOrReps: "3 mins", description: "Resting pose kneeling on the floor, stretching the lower back and shoulders." }
    ]
  },
  {
    id: '3',
    title: 'Power Lifting basics',
    description: 'Master the fundamental lifts: Squat, Bench, and Deadlift.',
    category: 'Strength',
    duration: 50,
    calories: 350,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    exercises: [
      { name: "Barbell Back Squat", durationOrReps: "5 sets of 5 reps", description: "Compound lower body exercise placing the barbell across the upper back and descending until hips are below knees." },
      { name: "Bench Press", durationOrReps: "5 sets of 5 reps", description: "Upper body pressing movement performed lying on a bench, lowering the barbell to the chest." },
      { name: "Deadlift", durationOrReps: "5 sets of 3 reps", description: "Pulling a loaded barbell off the floor utilizing the hips, hamstrings, and lower back." }
    ]
  },
  {
    id: '4',
    title: 'Mountain Trail Run',
    description: 'Endurance focused cardio session simulating mountain terrain.',
    category: 'Cardio',
    duration: 30,
    calories: 450,
    image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?w=800&q=80',
    exercises: [
      { name: "Incline Jog", durationOrReps: "10 mins", description: "Warm-up jog on a 5-8% incline to simulate uphill climbing." },
      { name: "Hill Sprints", durationOrReps: "10 x 30s sprints", description: "Max effort sprints followed by 60 seconds of walking recovery." },
      { name: "Decline Walk", durationOrReps: "5 mins", description: "Cool-down walk on a slight decline to flush lactic acid." }
    ]
  },
  {
    id: '5',
    title: 'Core Crusher',
    description: 'Target your abs and obliques with this specialized circuit.',
    category: 'HIIT',
    duration: 20,
    calories: 150,
    image: 'https://images.unsplash.com/photo-1571019613454-1eb2f9072b53?w=800&q=80',
    exercises: [
      { name: "Russian Twists", durationOrReps: "40 reps", description: "Seated core rotation utilizing a medicine ball." },
      { name: "Hollow Body Hold", durationOrReps: "60 seconds", description: "Static core hold keeping shoulders and legs slightly elevated off the floor." },
      { name: "Plank to Pushup", durationOrReps: "15 reps", description: "Dynamic core exercise moving from elbow plank to full pushup position." }
    ]
  },
  {
    id: '6',
    title: 'Functional Strength',
    description: 'Build strength that translates to everyday movements including carries, squats, and presses.',
    category: 'Strength',
    duration: 55,
    calories: 400,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80',
    exercises: [
      { name: "Farmer's Walk", durationOrReps: "4 x 50 meters", description: "Carrying heavy kettlebells or dumbbells to build grip and core stability." },
      { name: "Goblet Squats", durationOrReps: "4 sets of 12 reps", description: "Front-loaded squat holding a single kettlebell at chest height." },
      { name: "Overhead Press", durationOrReps: "4 sets of 8 reps", description: "Standing shoulder press focusing on core bracing and vertical pushing strength." }
    ]
  },
  {
    id: '7',
    title: 'Swimming Endurance',
    description: 'Master your technique and build lung capacity with this structured pool session.',
    category: 'Cardio',
    duration: 45,
    calories: 600,
    image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&q=80',
    exercises: [
      { name: "Freestyle Warmup", durationOrReps: "400 meters", description: "Easy conversational pace freestyle stroke to loosen up the shoulders." },
      { name: "Sprint Intervals", durationOrReps: "8 x 50 meters", description: "Max effort sprints with 20 seconds rest between sets." },
      { name: "Kickboard Drills", durationOrReps: "200 meters", description: "Isolating the legs to build lower body endurance in the water." }
    ]
  },
  {
    id: '8',
    title: 'Boxing 101',
    description: 'Learn the fundamentals of boxing: jabs, crosses, and hooks while getting a killer cardio workout.',
    category: 'HIIT',
    duration: 40,
    calories: 550,
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&q=80',
    exercises: [
      { name: "Shadow Boxing", durationOrReps: "3 x 3 minute rounds", description: "Practicing combination punches and footwork without resistance." },
      { name: "Heavy Bag Work", durationOrReps: "5 x 3 minute rounds", description: "Power punching combinations on the heavy bag for anaerobic conditioning." },
      { name: "Jump Rope", durationOrReps: "10 mins", description: "Continuous skipping to build calf endurance and timing." }
    ]
  },
  {
    id: '9',
    title: 'Pilates Core Flow',
    description: 'Focus on your powerhouse with controlled movements that sculpt and lengthen your core.',
    category: 'Yoga',
    duration: 50,
    calories: 250,
    image: 'https://images.unsplash.com/photo-1518611012118-2969c3a30ecb?w=800&q=80',
    exercises: [
      { name: "The Hundred", durationOrReps: "100 arm pumps", description: "Classic Pilates core warm-up breathing exercise." },
      { name: "Criss-Cross", durationOrReps: "20 reps per side", description: "Bicycle-style crunch emphasizing the obliques." },
      { name: "Teaser", durationOrReps: "5 reps", description: "Advanced V-sit balancing pose to challenge deep core stabilizers." }
    ]
  }
];

export const trainers: Trainer[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    specialty: 'Bodybuilding & Nutrition',
    bio: 'Professional athlete with 10+ years of experience in transformation and macro-tracking.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?w=400&q=80',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    specialty: 'Yoga & Mindfulness',
    bio: 'Helping you find balance through movement, breathwork, and meditation practices.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    specialty: 'HIIT & Athletics',
    bio: 'Energy, passion, and results-driven coaching for professional athletes and beginners alike.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    id: '4',
    name: 'Elena Rodriguez',
    specialty: 'CrossFit & Strength',
    bio: 'A powerhouse of knowledge in functional movement and high-load performance training.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?w=400&q=80',
  }
];

export interface ScheduleItem {
  id: string;
  time: string;
  workoutId: string;
  trainerId: string;
  day: string;
}

export const schedule: ScheduleItem[] = [
  { id: '1', time: '08:00 AM', workoutId: '1', trainerId: '1', day: 'Mon' },
  { id: '2', time: '10:30 AM', workoutId: '2', trainerId: '2', day: 'Mon' },
  { id: '3', time: '05:00 PM', workoutId: '5', trainerId: '3', day: 'Tue' },
  { id: '4', time: '07:30 AM', workoutId: '8', trainerId: '4', day: 'Wed' },
  { id: '5', time: '06:00 PM', workoutId: '3', trainerId: '1', day: 'Thu' },
  { id: '6', time: '09:00 AM', workoutId: '4', trainerId: '3', day: 'Fri' },
];

export const analyticsData = [
  { name: 'Mon', calories: 450, minutes: 45 },
  { name: 'Tue', calories: 300, minutes: 30 },
  { name: 'Wed', calories: 600, minutes: 60 },
  { name: 'Thu', calories: 400, minutes: 40 },
  { name: 'Fri', calories: 500, minutes: 55 },
  { name: 'Sat', calories: 800, minutes: 90 },
  { name: 'Sun', calories: 200, minutes: 20 },
];

export const profileData = {
  name: 'Alex Rivera',
  email: 'alex@fitnessheaven.com',
  level: 'Intermediate',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80',
  preferences: {
    notifications: true,
    darkMode: true,
    weeklyGoal: 5,
  }
};
