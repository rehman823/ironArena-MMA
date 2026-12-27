// Demonstration content. Edit prices and programmes here; the database syncs on start.
export const programs = [
  { slug: "strength-training", name: "Strength Training", image: "barbell", level: "Beginner to Advanced", duration: "12 weeks · 60 min sessions", description: "Build real strength on the squat, bench, deadlift and overhead press with a structured progression plan.", benefits: ["Coached barbell technique", "Progressive overload plan", "Better posture and joint control"] },
  { slug: "bodybuilding", name: "Bodybuilding", image: "shirtless", level: "Intermediate", duration: "16 weeks · 75 min sessions", description: "Hypertrophy-focused splits for size, symmetry and conditioning, with training volume you can track.", benefits: ["Muscle-group splits", "Posing and symmetry guidance", "Volume and recovery tracking"] },
  { slug: "weight-loss", name: "Weight Loss", image: "ropes", level: "All levels", duration: "12 weeks · 50 min sessions", description: "A sustainable mix of strength work and conditioning, paired with practical everyday habit coaching.", benefits: ["Strength plus conditioning", "Habit coaching", "Regular progress reviews"] },
  { slug: "functional-training", name: "Functional Training", image: "squat", level: "All levels", duration: "8 weeks · 45 min sessions", description: "Train the movements you use every day: squat, hinge, push, pull, carry and rotate.", benefits: ["Mobility and stability", "Core strength", "Lower injury risk through better movement"] },
  { slug: "cross-training", name: "Cross Training", image: "ropeWoman", level: "Intermediate", duration: "10 weeks · 60 min sessions", description: "Mixed-modal workouts combining lifting, gymnastics basics and engine work.", benefits: ["All-round fitness", "Varied weekly workouts", "Group motivation"] },
  { slug: "hiit", name: "HIIT", image: "womanWeights", level: "Intermediate to Advanced", duration: "6 weeks · 30 min sessions", description: "Short, hard intervals that raise your work capacity and fit into a busy week.", benefits: ["Time efficient", "Improved stamina", "Scalable intensity"] },
  { slug: "personal-training", name: "Personal Training", image: "coachDumbbell", level: "All levels", duration: "Flexible · 60 min sessions", description: "One-to-one coaching built around your goal, schedule and training history.", benefits: ["Individual programme", "Form correction every rep", "Accountability check-ins"] },
  { slug: "cardio-fitness", name: "Cardio Fitness", image: "womanBar", level: "Beginner", duration: "8 weeks · 40 min sessions", description: "Build an aerobic base with guided machine work and low-impact circuits.", benefits: ["Heart and lung fitness", "Low-impact options", "Easy entry point"] },
];

export const combatPrograms = [
  { slug: "professional-boxing", name: "Professional Boxing", image: "sparring", level: "Intermediate to Advanced", text: "Footwork, combinations, defence, pad rounds and supervised sparring." },
  { slug: "mma-training", name: "MMA Training", image: "cage", level: "Beginner to Advanced", text: "Striking, wrestling and submission grappling brought together in one system." },
  { slug: "kickboxing", name: "Kickboxing", image: "striker", level: "All levels", text: "Punch and kick combinations on pads and bags with serious conditioning." },
  { slug: "muay-thai", name: "Muay Thai", image: "martial", level: "All levels", text: "The art of eight limbs: punches, kicks, knees, elbows and clinch work." },
  { slug: "self-defence", name: "Self-Defence", image: "redGloves", level: "Beginner", text: "Awareness, distance, escapes and simple responses you can remember under stress." },
  { slug: "beginner-combat", name: "Beginner Combat Training", image: "gloves", level: "Beginner", text: "No experience needed. Stance, guard and fundamentals with no forced sparring." },
  { slug: "fighter-conditioning", name: "Advanced Fighter Conditioning", image: "boxers", level: "Advanced", text: "Fight-camp style rounds, strength endurance and recovery planning." },
];

export const plans = [
  { slug: "monthly", name: "Monthly", price: 1499, months: 1, popular: false, ptSessions: 0, combat: "Add-on", guestPasses: 0, freeze: false },
  { slug: "quarterly", name: "Quarterly", price: 3999, months: 3, popular: false, ptSessions: 1, combat: "2 classes / week", guestPasses: 1, freeze: false },
  { slug: "half-yearly", name: "Half-Yearly", price: 6999, months: 6, popular: true, ptSessions: 3, combat: "4 classes / week", guestPasses: 3, freeze: true },
  { slug: "annual", name: "Annual", price: 11999, months: 12, popular: false, ptSessions: 6, combat: "Unlimited", guestPasses: 6, freeze: true },
];

export const ptPackages = [
  { name: "Starter", sessions: 8, price: 4999 },
  { name: "Progress", sessions: 12, price: 6999 },
  { name: "Transform", sessions: 24, price: 12999 },
];

export const specialisations = ["Strength", "Boxing", "MMA", "Kickboxing", "Yoga", "HIIT"];

// Fictional demonstration profiles. Replace with your real team before launch.
export const trainers = [
  { name: "Arjun Reddy", image: "hoodie", specialisation: "Strength", categories: ["Strength", "HIIT"], experience: "8 years (sample)", certification: "Strength & conditioning certificate (placeholder)", bio: "Patient, technique-first coaching for lifters at every stage." },
  { name: "Imran Khan", image: "redGloves", specialisation: "Boxing", categories: ["Boxing"], experience: "10 years (sample)", certification: "Boxing coaching certificate (placeholder)", bio: "Sharp footwork, tight defence and honest pad rounds." },
  { name: "Vikram Singh", image: "striker", specialisation: "MMA", categories: ["MMA", "Kickboxing"], experience: "9 years (sample)", certification: "MMA instructor certificate (placeholder)", bio: "Connects striking and grappling so beginners see the whole game." },
  { name: "Sneha Rao", image: "womanWeights", specialisation: "HIIT", categories: ["HIIT", "Strength"], experience: "6 years (sample)", certification: "Fitness instructor certificate (placeholder)", bio: "High-energy classes with scaled options so nobody is left behind." },
  { name: "Priya Nair", image: "womanBar", specialisation: "Yoga", categories: ["Yoga"], experience: "7 years (sample)", certification: "Yoga teacher certificate (placeholder)", bio: "Mobility and breath work that helps hard training feel better." },
  { name: "Karan Mehta", image: "monochrome", specialisation: "Kickboxing", categories: ["Kickboxing", "Boxing"], experience: "5 years (sample)", certification: "Kickboxing coaching certificate (placeholder)", bio: "Builds clean combinations and the conditioning to repeat them." },
];

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const activities = ["Gym Training", "Boxing", "MMA", "Kickboxing", "Yoga", "HIIT"];
export const periods = ["Morning", "Afternoon", "Evening"];

const coach = { "Gym Training": "Arjun Reddy", Boxing: "Imran Khan", MMA: "Vikram Singh", Kickboxing: "Karan Mehta", Yoga: "Priya Nair", HIIT: "Sneha Rao" };
const week = {
  Monday: ["Gym Training", "HIIT", "Boxing"],
  Tuesday: ["Yoga", "Gym Training", "MMA"],
  Wednesday: ["HIIT", "Boxing", "Kickboxing"],
  Thursday: ["Gym Training", "Yoga", "MMA"],
  Friday: ["Boxing", "Gym Training", "HIIT"],
  Saturday: ["MMA", "Kickboxing", "Boxing"],
  Sunday: ["Yoga", "Gym Training", "Kickboxing"],
};
const times = { Morning: "6:30 AM", Afternoon: "1:00 PM", Evening: "7:00 PM" };
const sundayTimes = { Morning: "7:30 AM", Afternoon: "12:00 PM", Evening: "" };

export const sessions = days.flatMap((day, d) =>
  week[day]
    .map((activity, p) => ({
      id: `${day}-${periods[p]}`,
      day,
      period: periods[p],
      activity,
      time: day === "Sunday" ? sundayTimes[periods[p]] : times[periods[p]],
      duration: activity === "HIIT" ? 45 : activity === "MMA" ? 90 : 60,
      trainer: coach[activity],
      slots: (d * 5 + p * 7) % 13,
    }))
    .filter((s) => s.time),
);

export const faqs = [
  ["Is there a free trial?", "Yes. Send a free trial enquiry and the team will confirm a suitable slot with you."],
  ["Are combat sports included?", "Access depends on the plan. Monthly members can add combat classes; longer plans include them."],
  ["Can I pay online?", "No online payment is taken on this website. Send an enquiry and pay at the club after confirming your plan."],
  ["Do I need experience?", "No. Every discipline has a beginner route and coaches scale the work to you."],
  ["Can I pause my membership?", "Half-Yearly and Annual plans include a freeze option. Ask the team for the exact terms."],
  ["Are these final prices?", "These are demonstration prices. Please confirm current fees, taxes and terms with the club."],
];
