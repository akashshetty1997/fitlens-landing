import type { Scene } from "@/components/circle-film";
import { BENEFITS, TRAINERS } from "@/lib/fit";

// The scenes on the inner pages: one sentence split around one phone, with small real
// pieces of the app next to it. Every screen is used once on the whole site (lib/shots.test.mjs).

export const trainerScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["They log"],
    right: ["in seconds."],
    phone: "log-a-meal-u",
    text: "They have four ways to log, so there is always a quick one: a photo, a sentence, a usual meal or a barcode.",
    bits: [["plate", "One photo", "and the macros are there"], ["checks", "Their week,", "day by day"]],
  },
  {
    look: "on-graphite",
    left: ["AI breaks"],
    right: ["it down."],
    phone: "t-note-u",
    text: "You see what is in it, down to the dressing, and how sure the AI is.",
    bits: [["counted", "The whole meal,", "and how much of their day it was"]],
  },
  {
    look: "on-green",
    left: ["You check."],
    right: ["Then coach."],
    phone: "t-meals-u",
    text: "Every meal of the day in one list, against the targets you set. Tap Looks right, or fix a number.",
    bits: [["waiting", "Nothing slips past.", "Meals to check wait for you"]],
    link: { href: "/meal-plan-app-for-personal-trainers", text: "See meal plans for your clients" },
  },
];

export const aiScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["\u201cPlan her"],
    right: ["a week.\u201d"],
    phone: "t-plan-u",
    text: "FitLens AI drafts a meal, a day or a week around the calories and protein you set. You edit it, then choose who gets it.",
    bits: [["profile-notes", "What you know about them.", "Only you see it"]],
  },
  {
    look: "on-graphite",
    left: ["Change", "a target."],
    right: ["Two taps."],
    phone: "t-targets-u",
    text: "Protein needs to go up? Set calories, protein, carbs and fat for each client, and their app follows.",
    bits: [["tasks", "Small habits,", "ticked off every day"]],
  },
  {
    look: "on-night",
    left: ["How did", "they sleep?"],
    right: ["Now you", "know."],
    phone: "t-health-u",
    text: "When a client shares their steps and sleep, you see how they walked and slept next to the week before.",
    bits: [["day-by-day", "The plan,", "day by day"]],
  },
];

export const workoutScenes: Scene[] = [
  {
    look: "on-orange",
    left: ["Today\u2019s"],
    right: ["workout."],
    phone: "t-kwork-u",
    text: "It waits in the client\u2019s app, with one tap to start. Then one set at a time: the weight and reps to do, what they lifted last time, and a rest timer in between.",
    bits: [["split", "Finished a day?", "It gets a tick"]],
  },
  {
    look: "on-black",
    left: ["Show", "them"],
    right: ["how."],
    phone: "t-video-u",
    text: "Your own video, on your own exercise. They tap it in the middle of a set and see how you do it.",
    bits: [["day1", "Sets, weight and rest,", "ready to follow"]],
  },
  {
    look: "on-green",
    left: ["They train."],
    right: ["You see it."],
    phone: "t-training-u",
    text: "Workouts done, the last session and their best lifts, next to what they eat.",
    bits: [["both", "Training and food,", "side by side"]],
  },
];

const fit = Object.fromEntries(BENEFITS.map((b) => [b.id, b.body]));

export const fitScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["Small", "efforts"],
    right: ["count."],
    phone: "awards-u",
    text: fit.streak,
    bits: [["calendar", "Your streak,", "on your calendar"]],
  },
  {
    look: "on-night",
    left: ["Miss a", "day."],
    right: ["Keep your", "streak."],
    phone: "journey-u",
    text: fit.freeze,
    bits: [["ticks", "Your week,", "still in one piece"]],
  },
  {
    look: "on-black",
    left: ["See your", "journey."],
    right: ["Celebrate", "it."],
    phone: "my-streak-u",
    text: fit.journey,
    bits: [["goal", "Your goal,", "and how close you are"]],
  },
  {
    look: "on-graphite",
    left: ["The week,"],
    right: ["at a", "glance."],
    phone: "recap-u",
    text: fit.recap,
    bits: [["clicking", "Getting stronger?", "FIT tells you"]],
  },
  {
    look: "on-green",
    left: ["Better", "support,"],
    right: ["for every", "client."],
    phone: "t-recap-u",
    text: TRAINERS.sub,
    bits: [],
    link: { href: "/for-trainers", text: "FitLens AI for Trainers" },
  },
];

export const clientScenes: Scene[] = [
  {
    look: "on-black",
    left: ["Today,"],
    right: ["planned."],
    phone: "calendar-u",
    text: "Your next workout, the meals in your plan and the session with your trainer, on one page.",
    bits: [["lean-week", "The plan", "your trainer made"], ["breakfast", "Ate it?", "One tap to log"]],
  },
  {
    look: "on-orange",
    left: ["Lunch,"],
    right: ["in one", "line."],
    phone: "type-a-meal-u",
    text: "Type what you ate, the way you\u2019d text it. No kitchen scale and no long food lists.",
    bits: [["snap", "Or just", "take a photo"]],
  },
  {
    look: "on-graphite",
    left: ["Which meal"],
    right: ["did it?"],
    phone: "protein-u",
    text: "Tap protein and see what every meal gave you. Your trainer can check the numbers and leave you a note.",
    bits: [["explains", "It explains", "what the numbers mean"]],
  },
  {
    look: "on-paper",
    left: ["Beat your"],
    right: ["last lift."],
    phone: "workout-log-u",
    text: "The weight and reps of every set, how long it took and how much you lifted in all.",
    bits: [["bench", "What you lifted", "last time"]],
  },
  {
    look: "on-night",
    left: ["Ask your", "trainer."],
    right: ["Right", "here."],
    phone: "chat-u",
    text: "Message your trainer in the app. They see your meals and workouts, so their replies fit your actual week.",
    bits: [["certified", "Know who", "is helping you"]],
  },
  {
    look: "on-green",
    left: ["You\u2019re not"],
    right: ["alone."],
    phone: "leaderboard-u",
    text: "See how your squad is doing this week. Every day you log also builds your own streak.",
    bits: [["kai", "Cheer on", "your squad"]],
  },
];

// Copy rule for the two pages below: never say "trainer"; FitLens AI is not a replacement for one
export const soloScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["Snap it.", "Say it."],
    right: ["Scan it."],
    phone: "scan-barcode-u",
    text: "Take a photo of your plate, type one line, or scan the barcode on a packet. FitLens AI does the counting.",
    bits: [["toast", "Type it", "like you\u2019d say it"]],
  },
  {
    look: "on-graphite",
    left: ["Your day,"],
    right: ["counted."],
    phone: "timeline-u",
    text: "Every meal lands on your day with its calories and protein, next to your sleep, your steps and your water.",
    bits: [["day-rings", "Rings that fill up", "as you eat"]],
  },
  {
    look: "on-night",
    left: ["Targets"],
    right: ["made for", "you."],
    phone: "weigh-in-u",
    text: "Tell FitLens AI your goal and it sets your calories, protein, carbs and fat. Then watch the trend, not one weigh-in.",
    bits: [["trio", "Protein, carbs and fat,", "side by side"]],
  },
  {
    look: "on-orange",
    left: ["Ask it"],
    right: ["anything."],
    phone: "ask-protein-u",
    text: "\u201cAm I eating enough protein?\u201d \u201cWhat should I eat tonight?\u201d It reads your own meals and targets, answers with your numbers, and shows a chart when that helps.",
    bits: [["quieter", "It notices things,", "and tells you"]],
  },
  {
    look: "on-green",
    left: ["A plan"],
    right: ["you\u2019ll eat."],
    phone: "dinner-idea-u",
    text: "Ask for tonight or for the whole week. It follows your diet, allergies and the foods you avoid, and it only becomes your plan when you start it.",
    bits: [["diet", "Tell it once.", "It remembers"]],
  },
  {
    look: "on-black",
    left: ["Water"],
    right: ["counts too."],
    phone: "water-u",
    text: "Track your water with a tap. Every logged day builds your streak, and Streak Freeze can save it when you miss one. Milestones and recaps land in your Journey.",
    bits: [["streak-medals", "Medals", "for 3, 7, 14 days and more"]],
    link: { href: "/fit", text: "How streaks work" },
  },
];

export const soloWorkoutScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["Every set,"],
    right: ["ticked."],
    phone: "set-list-u",
    text: "You see the weight, the reps and what you lifted last time. Do the set, tap it, move on.",
    bits: [["hip", "Your last workout", "is always there"]],
  },
  {
    look: "on-orange",
    left: ["Rest."],
    right: ["Then go."],
    phone: "rest-timer-u",
    text: "The countdown starts by itself and tells you what comes next. Need longer? Add 15 seconds.",
    bits: [["swap-row", "Machine taken?", "Swap the exercise"]],
  },
  {
    look: "on-night",
    left: ["Rest day?"],
    right: ["Walk it."],
    phone: "steps-u",
    text: "Your steps come in from Apple Health or Health Connect, and you see them next to your usual day.",
    bits: [["glasses", "Water counts too.", "One tap a glass"]],
  },
];

export const mealPlanScenes: Scene[] = [
  {
    look: "on-graphite",
    left: ["One dinner"],
    right: ["or a week."],
    phone: "t-new-plan-u",
    text: "Type the meals, add the numbers, and copy a day you like to the rest of the week.",
    bits: [["plan-macros", "The whole plan,", "added up"]],
  },
  {
    look: "on-orange",
    left: ["On their"],
    right: ["phone."],
    phone: "client-meals-u",
    text: "Today\u2019s meals are the first thing they see on their Plan tab, and one tap logs what they ate.",
    bits: [["ticked", "One client", "or all of them"]],
  },
  {
    look: "on-green",
    left: ["Not just", "a number."],
    right: ["A dinner."],
    phone: "recipe-u",
    text: "A meal can come with a recipe: what goes in, how much, and the steps to cook it.",
    bits: [["write-ai", "No recipe yet?", "Let AI write it"]],
  },
];
