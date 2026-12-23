// Copy for /fit. Every string is from the approved preview; lib/fit.test.mjs checks the copy rules.

export const FIT_PATH = "/fit";
export const FIT_UPDATED = "2026-12-17";
export const CTA = "Get started for free";
export const FIT_TITLE = "FIT: Streaks, Milestones and Recaps";
export const FIT_DESCRIPTION =
  "FIT turns everyday logging into streaks, milestones and recaps, and shows trainers which clients are on a roll. Free for clients, on Android now.";

export type FitScreen = { src: string; alt: string; width: number; height: number };

const full = (file: string, alt: string): FitScreen => ({ src: `/screens/fit/${file}.webp`, alt, width: 720, height: 1600 });

export const SCREENS = {
  celebration: full("celebration", "FitLens AI celebration: 21 day logging streak"),
  journey: full("journey", "FitLens AI Journey: streak ring, recent highlights and recaps"),
  recap: full("recap", "FitLens AI weekly recap: days logged, workouts, steps, sleep and achievements earned"),
  coachClient: full("coach-client", "Trainer view of a client: needs you, this week and meal logging streak"),
  homeStreak: { src: "/screens/fit/home-streak.webp", alt: "FitLens AI Home calendar with a 14 days streak badge", width: 960, height: 410 },
  homeFreeze: { src: "/screens/fit/home-freeze.webp", alt: "FitLens AI week calendar with a snowflake on a protected day", width: 550, height: 290 },
  coachStreak: { src: "/screens/fit/coach-streak.webp", alt: "Trainer view: a client's meal logging streak for the week", width: 960, height: 390 },
  coachCongrats: { src: "/screens/fit/coach-congrats.webp", alt: "Trainer view: recent achievement, 21-day logging streak, with a Congrats button", width: 960, height: 250 },
  coachJourney: { src: "/screens/fit/coach-journey.webp", alt: "Trainer Summary: Coaching Journey, November recap", width: 952, height: 160 },
} satisfies Record<string, FitScreen>;

export const ICONS = {
  flame: "/images/fit/streak-flame.webp",
  freeze: "/images/fit/freeze.webp",
  trophy: "/images/fit/personal-record.webp",
  workout: "/images/fit/workout.webp",
  nutrition: "/images/fit/nutrition.webp",
};

type Icon = keyof typeof ICONS;
type ScreenKey = keyof typeof SCREENS;

export const HERO = {
  eyebrow: "FIT · Fitness Intelligence & Trends",
  lines: ["Every effort counts.", "Every milestone matters."] as [string, string],
  lead: "FIT is how FitLens AI turns everyday effort into progress you can see. For clients building a habit, and the trainers cheering them on.",
};

export const WHY: { kicker: string; heading: string; sub: string; points: { icon: Icon; text: string }[] } = {
  kicker: "Why we built FIT",
  heading: "Numbers alone don't keep anyone going.",
  sub: "Most fitness apps show calories, weight and steps. FIT helps clients see their progress and keep going when motivation dips.",
  points: [
    { icon: "flame", text: "Small efforts get noticed." },
    { icon: "freeze", text: "A missed day isn't a failure." },
    { icon: "trophy", text: "Progress is more than the scale." },
  ],
};

export const BENEFITS: {
  id: "streak" | "freeze" | "journey" | "recap";
  icon: Icon;
  lead: string;
  accent: string;
  body: string;
  screen: ScreenKey;
  frame: "panel" | "phone";
}[] = [
  {
    id: "streak",
    icon: "flame",
    lead: "Small efforts",
    accent: "count.",
    body: "One logged meal is enough to keep the streak going. It sits right on the calendar, the first thing clients see.",
    screen: "homeStreak",
    frame: "panel",
  },
  {
    id: "freeze",
    icon: "freeze",
    lead: "A missed day doesn't erase your",
    accent: "progress.",
    body: "Miss a day, and Streak Freeze can save your streak automatically, for free. It covers one missed day, then resets after a week. A snowflake marks the day.",
    screen: "homeFreeze",
    frame: "panel",
  },
  {
    id: "journey",
    icon: "trophy",
    lead: "See your journey.",
    accent: "Celebrate it.",
    body: "A first workout. A new best lift. A steps record. Every milestone comes from activity you actually recorded, and it stays in your Journey.",
    screen: "journey",
    frame: "phone",
  },
  {
    id: "recap",
    icon: "workout",
    lead: "The week, at a",
    accent: "glance.",
    body: "Weekly and monthly recaps are built from what clients logged, and they show what went well.",
    screen: "recap",
    frame: "phone",
  },
];

export const TRAINERS: {
  eyebrow: string;
  heading: [string, string];
  sub: string;
  cards: { title: string; body: string; screen: ScreenKey }[];
  phone: ScreenKey;
} = {
  eyebrow: "For trainers",
  heading: ["Better support,", "for every client."],
  sub: "FIT shows you which clients are on a roll, so your congrats lands at the right moment.",
  cards: [
    { title: "Every client's streak", body: "See who's showing up, right on their page.", screen: "coachStreak" },
    { title: "Congrats in one tap", body: "New milestones show up with a Congrats button.", screen: "coachCongrats" },
    { title: "Your coaching, recapped", body: "A monthly look back at your clients' progress.", screen: "coachJourney" },
  ],
  phone: "coachClient",
};

export const TIMELINE: { heading: [string, string]; sub: string; steps: { icon: Icon; when: string; title: string; body: string }[] } = {
  heading: ["The more you log,", "the more it shows."],
  sub: "It starts with your first logged meal. The longer you use FitLens AI, the more FIT has to show.",
  steps: [
    { icon: "nutrition", when: "Day 1", title: "The streak starts", body: "With the first logged meal." },
    { icon: "flame", when: "First days", title: "Milestones land", body: "Like a 3-day streak or a first workout." },
    { icon: "workout", when: "Each week", title: "A weekly recap", body: "What you did, at a glance." },
    { icon: "trophy", when: "Each month", title: "A monthly recap", body: "And a Journey full of wins." },
  ],
};

export const VISION: {
  label: string;
  heading: string;
  sub: string;
  cards: { tag: "Future" | "Research"; icon: "bell" | "connect" | "moon"; title: string; body?: string; points?: string[] }[];
} = {
  label: "Future directions · Not in the app yet",
  heading: "Where FIT is heading.",
  sub: "What we're working toward. None of this is available today.",
  cards: [
    {
      tag: "Future",
      icon: "bell",
      title: "Reminders that respect your day.",
      points: [
        "Fewer reminders for things you've already done.",
        "Timed around your own habits.",
        "A warm welcome back, never guilt.",
        "Quiet hours, respected.",
      ],
    },
    {
      tag: "Future",
      icon: "connect",
      title: "Progress that connects.",
      body: "The scale barely moved, but workouts got stronger and days got more active. We want FIT to help clients see that bigger picture, and give trainers context for the next check-in.",
    },
    {
      tag: "Research",
      icon: "moon",
      title: "Rest and recovery.",
      body: "We're researching how activity, rest and recovery fit together. Early research, not a promise.",
    },
  ],
};

export const PRINCIPLES: { heading: string; items: [string, string][] } = {
  heading: "A healthier way to stay consistent.",
  items: [
    ["Consistency", "over perfection."],
    ["Encouragement", "over guilt."],
    ["Real progress", "over single numbers."],
    ["Helpful reminders", "over noise."],
    ["Your journey", "over one size fits all."],
    ["Lasting habits", "over quick streaks."],
  ],
};

export const AVAILABILITY = {
  heading: "FIT comes with FitLens AI.",
  sub: "Free for clients. Trainers in the pilot coach up to 10 clients free.",
  platforms: [
    { name: "Android", status: "On Google Play now" },
    { name: "iPhone", status: "In the next update" },
  ],
};

export const FAQS: { q: string; a: string }[] = [
  { q: "Does FIT cost extra?", a: "No. FIT is part of FitLens AI." },
  { q: "Do clients need a trainer to use FIT?", a: "No. Clients without a trainer get their own streaks, milestones and recaps." },
  {
    q: "What happens if a client misses a day?",
    a: "Streak Freeze covers one missed day automatically, then resets after a week. Missing two days in a row starts the streak over.",
  },
  { q: "What can trainers see?", a: "Streaks and milestones for their current clients. Steps and sleep only when the client chooses to share them." },
  {
    q: "Does FIT need Apple Health or Health Connect?",
    a: "No. Streaks, milestones and recaps come from the meals and workouts clients log. Connecting health data adds steps records.",
  },
  {
    q: "Will FIT add a lot of notifications?",
    a: "FIT is designed to celebrate milestones, not to add noise. Its milestone notifications take the place of the old streak reminder.",
  },
  {
    q: "Where do milestones and recaps come from?",
    a: "From activity clients record: meals, workouts and, if they connect it, health data like steps. FIT counts what happened. It doesn't guess.",
  },
  { q: "Is it on iPhone?", a: "FitLens AI is on the App Store now. FIT comes to iPhone in the next update." },
];

export const FINAL = { heading: "Start building the habit." };

export const DEMO_NOTE = "Screens are from a FitLens AI demo account.";

// Homepage teaser: a glimpse of FIT that links to /fit. Titles get their full stop from CheckList.
export const TEASER = {
  items: [
    ["Small efforts count", "One logged meal is enough to keep the streak going."],
    ["A missed day doesn't erase your progress", "Streak Freeze covers one missed day automatically, then resets after a week."],
    ["Congrats in one tap", "New milestones show up with a Congrats button."],
  ],
  link: "See how FIT works",
};
