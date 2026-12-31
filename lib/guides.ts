// Guides shown on /guides, in the sitemap and in "related guides".
export type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string; // ISO date
  updated?: string; // ISO date of the last content change, if after publishing
  readMinutes: number;
};

export const GUIDES: Guide[] = [
  {
    slug: "client-check-in-questions",
    title: "Weekly Client Check-In Questions for Personal Trainers",
    description:
      "Ten weekly check-in questions to copy, a three-question version for busy weeks, and how to read the answers so you know what to change next.",
    published: "2026-12-31",
    readMinutes: 4,
  },
  {
    slug: "personal-trainer-client-tracker",
    title: "Free Personal Trainer Client Tracker (Excel and Google Sheets)",
    description:
      "A free spreadsheet for clients, macro targets, weekly check-ins and key lifts, with a list of who needs you. Works in Excel and Google Sheets, no sign-up.",
    published: "2026-12-10",
    readMinutes: 5,
  },
  {
    slug: "track-client-nutrition",
    title: "How to Track Your Clients' Nutrition as a Personal Trainer",
    description:
      "Which method to use, what to measure, how to review it each week without burning out, and how to give feedback that sticks. A system you can start today.",
    published: "2026-10-04",
    updated: "2026-12-10",
    readMinutes: 7,
  },
  {
    slug: "ai-calorie-counter-accuracy",
    title: "How Accurate Are AI Calorie Counters From Photos?",
    description:
      "How photo-based calorie estimation works, where it is reliable, where it struggles (oils, sauces, portions), and simple habits that make estimates much better.",
    published: "2026-10-04",
    updated: "2026-11-13",
    readMinutes: 6,
  },
  {
    slug: "food-diary-vs-photo-logging",
    title: "Food Diaries vs. Photo Logging: What Works Better for Clients?",
    description:
      "Written diaries, calorie-counting apps and photo logs compared on effort, accuracy and trainer workload, with what the research says and when to use each.",
    published: "2026-10-04",
    updated: "2026-12-10",
    readMinutes: 8,
  },
];

export function getGuide(slug: string) {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}
