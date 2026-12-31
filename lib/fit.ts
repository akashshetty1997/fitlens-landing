// Copy for /fit. Every string is from the approved preview; lib/fit.test.mjs checks the copy rules.

export const FIT_PATH = "/fit";
export const FIT_UPDATED = "2026-12-31";
export const CTA = "Get started for free";
export const FIT_TITLE = "FIT: Streaks, Milestones and Recaps";
export const FIT_DESCRIPTION =
  "FIT turns everyday logging into streaks, milestones and recaps, and shows trainers which clients are on a roll. Free for clients, on Android now.";

export const HERO = {
  eyebrow: "FIT · Fitness Intelligence & Trends",
  lines: ["Every effort counts.", "Every milestone matters."] as [string, string],
  lead: "FIT is how FitLens AI turns everyday effort into progress you can see. For clients building a habit, and the trainers cheering them on.",
};

export const WHY: { kicker: string; heading: string; sub: string; points: string[] } = {
  kicker: "Why we built FIT",
  heading: "Numbers alone don't keep anyone going.",
  sub: "Most fitness apps show calories, weight and steps. FIT helps clients see their progress and keep going when motivation dips.",
  points: [
    "Small efforts get noticed.",
    "A missed day isn't a failure.",
    "Progress is more than the scale.",
  ],
};

export const BENEFITS: {
  id: "streak" | "freeze" | "journey" | "recap";
  body: string;
}[] = [
  {
    id: "streak",
    body: "One logged meal is enough to keep the streak going. It sits right on the calendar, the first thing clients see.",
  },
  {
    id: "freeze",
    body: "Miss a day, and Streak Freeze can save your streak automatically, for free. It covers one missed day, then resets after a week. A snowflake marks the day.",
  },
  {
    id: "journey",
    body: "A first workout. A new best lift. A steps record. Every milestone comes from activity you actually recorded, and it stays in your Journey.",
  },
  {
    id: "recap",
    body: "Weekly and monthly recaps are built from what clients logged, and they show what went well.",
  },
];

export const TRAINERS: {
  eyebrow: string;
  heading: [string, string];
  sub: string;
  cards: { title: string; body: string }[];
} = {
  eyebrow: "For trainers",
  heading: ["Better support,", "for every client."],
  sub: "FIT shows you which clients are on a roll, so your congrats lands at the right moment.",
  cards: [
    { title: "Every client's streak", body: "See who's showing up, right on their page." },
    { title: "Congrats in one tap", body: "New milestones show up with a Congrats button." },
    { title: "Your coaching, recapped", body: "A monthly look back at your clients' progress." },
  ],
};

export const TIMELINE: { heading: [string, string]; sub: string; steps: { when: string; title: string; body: string }[] } = {
  heading: ["The more you log,", "the more it shows."],
  sub: "It starts with your first logged meal. The longer you use FitLens AI, the more FIT has to show.",
  steps: [
    { when: "Day 1", title: "The streak starts", body: "With the first logged meal." },
    { when: "First days", title: "Milestones land", body: "Like a 3-day streak or a first workout." },
    { when: "Each week", title: "A weekly recap", body: "What you did, at a glance." },
    { when: "Each month", title: "A monthly recap", body: "And a Journey full of wins." },
  ],
};

export const VISION: {
  label: string;
  heading: string;
  sub: string;
  cards: { tag: "Coming soon" | "Future" | "Research"; title: string; body?: string; points?: string[] }[];
} = {
  label: "Future directions · Not in the app yet",
  heading: "Where FIT is heading.",
  sub: "What we're working toward. None of this is available today.",
  cards: [
    {
      tag: "Coming soon",
      title: "Journey Photos.",
      body: "Look back at how far you've come. Your photos stay on your phone, and only you can see them.",
    },
    {
      tag: "Future",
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
      title: "Progress that connects.",
      body: "The scale barely moved, but workouts got stronger and days got more active. We want FIT to help clients see that bigger picture, and give trainers context for the next check-in.",
    },
    {
      tag: "Research",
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
  sub: "Free for clients. Trainers coach up to 5 clients free.",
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

export const DEMO_NOTE = "Screens are from a FitLens AI demo account.";

// Homepage: the link to /fit
export const TEASER = {
  link: "See how FIT works",
};
