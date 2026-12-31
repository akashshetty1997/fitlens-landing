import Image from "next/image";
import SHOTS from "@/lib/shots.json";

// The phones. Every one is a real FitLens AI 1.2.3 screenshot in a straight frame
// (public/screens/3d), shown one at a time.

export type ShotName = keyof typeof SHOTS;

// What each screen shows. "-u" at the end of a name means the straight picture
const ALT: Record<string, string> = {
  "photos-hint2": "Journey Photos, coming soon: two photos of the same cartoon person, side by side",
  "all-plans": "Ready-made workout plans: at home, dumbbells, first gym, push pull legs and stretch",
  "t-exercises": "Exercise library for a workout plan, filtered by equipment and muscle",
  "t-share": "Choosing which clients get a workout plan, with four of them ticked",
  "t-analytics": "Client analytics for a trainer: 86% of the plan followed in the last 30 days",
  "t-check": "A client's salmon and avocado dinner, 425 calories, with a Looks right button",
  "t-plan": "A week of meals for four clients: 1,759 calories and 136 g protein a day",
  "my-trainer": "FitLens AI trainer profile a client sees, with a button to message their trainer",
  "plan-day": "FitLens AI workout plan with Day 1 ready to start",
  home: "FitLens AI Summary: today's calories, protein, water, carbs and fat, and a 63-day streak",
  meal: "Calories in a grilled chicken salad from one photo: 420 kcal, 45 g protein",
  "bench-press": "Workout player on set 1 of a barbell bench press: 120 lb for 8 reps",
  sleep: "Sleep page: 7 hours 42 minutes asleep last night, with each sleep stage",
  ai: "FitLens AI planning a high-protein day without peanuts: four meals with their calories",
  profile: "A FitLens AI profile with a 63-day streak and three medals",
  "t-dash": "Trainer Summary: which clients need you today, who logged and adherence for the week",
  calories: "Calorie counter: 1,420 calories today, shown as a ring of four meals",
  "scan-barcode": "Scan the barcode on a packet to log food",
  timeline: "A day in order: sleep, weigh-in and every meal with its calories and protein",
  "weigh-in": "Weight tracker: 168 lb today and the trend since December 4",
  "ask-protein": "FitLens AI answering Am I eating enough protein? with a 7-day chart",
  "dinner-idea": "FitLens AI suggesting a 10-minute dinner with 465 calories",
  "my-streak": "A 63-day logging streak, medals and the goal weight",
  "squad-feed": "A trainer's squad feed with a client's protein pancakes",
  calendar: "A client's day: next workout, planned meals and a session with their trainer",
  "type-a-meal": "Logging a meal by typing two eggs, toast with butter and a black coffee",
  protein: "Protein today: 109 g, with how much each meal gave",
  "workout-log": "A finished lower body workout: 55 minutes, 16 sets and 14,850 lb lifted",
  chat: "Chat between a client and their trainer, Jordan Reed",
  leaderboard: "Squad leaderboard for the week, counted in logged meals",
  "t-clients": "Client list for a personal trainer: a quick check-in and adherence for each client",
  "log-a-meal": "Four ways to log a meal: photo, typing, a usual meal or a barcode",
  "t-note": "A client's meal food by food, with a note from the trainer",
  "t-meals": "A trainer checking a client's meals: 1,420 of 1,750 calories and 2 meals to check",
  "t-jobs": "AI assistant for trainers with a message ready for a client who went quiet",
  "t-ai": "FitLens AI answering how a client's week was: 1,475 calories a day, all 7 days logged",
  "t-targets": "Setting calorie, protein, carbs and fat targets for a client",
  "t-health": "A client's steps and sleep over the last week",
  "t-build": "Workout builder with sets, reps and weight for each exercise",
  "t-kwork": "A client's workout plan from their trainer: today is Pull, five exercises",
  "set-list": "Bench press sets with the first one ticked off",
  "rest-timer": "Rest timer between sets with the next set's weight and reps",
  "t-training": "A client's training for a trainer: 3 workouts in 7 days and their best lifts",
  "t-review": "A client's grilled chicken salad, checked by the trainer: 420 calories, food by food",
  "t-client": "A client's page for a trainer: 90% of the plan followed this week",
  "fit-intro": "FIT, Fitness Intelligence and Trends, in the FitLens AI app",
  week: "A week of logged days, each with a ring, and a 63-day streak",
  journey: "Journey: a 63-day streak, medals for new records and Streak Freeze ready",
  awards: "Awards: streak medals from 3 to 365 days, six earned",
  recap: "Weekly recap: 11 medals earned",
  "t-recap": "Monthly recap for a trainer: the medals each client earned",
  goblet: "Goblet squat with the start and end position and the muscles it works",
  steps: "Steps page: 9,240 steps today against a usual day of 9,504",
  water: "Water tracker: 64 of 80 oz today, shown as a filling bottle",
  "t-video": "A trainer's demo video playing on an exercise in the client's workout",
  "t-plans": "A trainer's meal plans: Lean Week, Easy Lunches, Lift Day, Big Breakfasts and Meat-free Monday",
  "t-new-plan": "A new meal plan for a client: one meal, a day or a week",
  "client-meals": "A client's meal plan for the day, with a Log button on every meal",
  recipe: "Recipe for salmon and avocado: ingredients in grams, 552 calories and 49 g protein",
};
const altOf = (name: string) => ALT[name] ?? ALT[name.replace(/-u$/, "")] ?? "";

export function Shot({ name, sizes = "340px", eager = false, className = "", alt }: { name: ShotName; sizes?: string; eager?: boolean; className?: string; alt?: string }) {
  const [width, height] = SHOTS[name];
  return (
    <Image
      src={`/screens/3d/${name}.webp`}
      alt={alt ?? altOf(name)}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      className={`h-auto w-full ${className}`}
    />
  );
}
