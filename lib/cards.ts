import { SITE_NAME } from "@/lib/site";

// The picture people see when a page's link is shared (WhatsApp, iMessage, LinkedIn, X...).
// One per page: its own words, colour and phone. Drawn by app/cards/[card]/route.tsx.
// `phone` is a file in assets/cards; pages without one show the FitLens AI logo.
export type Look = "paper" | "black" | "graphite" | "green" | "orange";
export type Card = { look: Look; lines: string[]; sub: string; phone?: string };

export const CARDS: Record<string, Card> = {
  "/": { look: "orange", lines: ["Fitness,", "simplified."], sub: "Meals, workouts, steps, sleep and weight in one app.", phone: "home" },
  "/for-trainers": { look: "black", lines: ["See what", "clients eat."], sub: "Nutrition tracking for personal trainers and coaches.", phone: "t-clients" },
  "/for-clients": { look: "paper", lines: ["Your trainer,", "in your", "pocket."], sub: "Meals, workouts and chat in one app. Free for clients.", phone: "squad-feed" },
  "/ai-calorie-counter": { look: "black", lines: ["Snap a meal.", "Know what\u2019s", "in it."], sub: "Calories and protein from one photo. Free.", phone: "meal" },
  "/workout-app": { look: "graphite", lines: ["Pick a plan.", "Press start."], sub: "Free workouts for home, dumbbells or the gym.", phone: "goblet" },
  "/fit": { look: "green", lines: ["Every effort", "counts."], sub: "FIT: streaks, milestones and recaps from what you log.", phone: "journey" },
  "/ai-for-personal-trainers": { look: "orange", lines: ["An assistant", "for trainers."], sub: "It drafts the plan. You approve it.", phone: "t-jobs" },
  "/workout-plans": { look: "graphite", lines: ["Workout plans", "clients follow."], sub: "Build with 650+ exercises and see every set.", phone: "t-build" },
  "/meal-plan-app-for-personal-trainers": { look: "paper", lines: ["Write a meal", "plan once."], sub: "Share it with every client it suits.", phone: "t-plans" },
  "/free-app-for-personal-trainers": { look: "paper", lines: ["Coach five", "clients free."], sub: "Meals and workouts in one app for personal trainers.", phone: "t-client" },
  "/compare/trainerize-alternative": { look: "black", lines: ["A Trainerize", "alternative."], sub: "Two apps for trainers, side by side.", phone: "t-analytics" },
  "/macro-calculator": { look: "graphite", lines: ["Macros for", "your clients."], sub: "Calories, protein, carbs and fat. Free, no sign-up." },
  "/guides": { look: "green", lines: ["Guides for", "trainers."], sub: "Client nutrition, calorie counting and check-ins.", phone: "t-dash" },
  "/guides/client-check-in-questions": { look: "orange", lines: ["Ten check-in", "questions", "to copy."], sub: "A weekly check-in for personal trainers.", phone: "chat" },
  "/guides/personal-trainer-client-tracker": { look: "green", lines: ["A free client", "tracker."], sub: "A spreadsheet for Excel and Google Sheets. No sign-up." },
  "/guides/track-client-nutrition": { look: "graphite", lines: ["How to track", "client", "nutrition."], sub: "A weekly system for personal trainers.", phone: "t-meals" },
  "/guides/ai-calorie-counter-accuracy": { look: "paper", lines: ["How accurate", "is a photo?"], sub: "Where AI calorie counting works, and where it struggles.", phone: "calories" },
  "/guides/food-diary-vs-photo-logging": { look: "black", lines: ["Food diary", "or photo?"], sub: "Effort, accuracy and trainer time, compared.", phone: "timeline" },
  "/support": { look: "paper", lines: ["How can", "we help?"], sub: "Write to the FitLens AI team." },
  "/privacy-policy": { look: "black", lines: ["Privacy", "Policy"], sub: "What FitLens AI keeps, and why." },
  "/terms": { look: "graphite", lines: ["Terms of", "Service"], sub: "The terms for using FitLens AI." },
  "/delete-account": { look: "paper", lines: ["Delete your", "account"], sub: "In the FitLens AI app or by email." },
};

export const cardName = (path: string) => `${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`;
export const cardUrl = (path: string) => `/cards/${cardName(path)}`;
export const cardAlt = ({ lines, sub }: Card) => `${SITE_NAME}. ${lines.join(" ")} ${sub}`;

// A page that sets its own openGraph replaces the layout's (Next doesn't merge them),
// so every page builds it here to get its own card, the site name and the locale.
export function pageOpenGraph(page: {
  url: string;
  title: string;
  description: string;
  type?: "website" | "article";
}) {
  return {
    siteName: SITE_NAME,
    locale: "en_US",
    images: [{ url: cardUrl(page.url), width: 1200, height: 630, alt: cardAlt(CARDS[page.url]) }],
    ...page,
    type: page.type ?? "website",
  };
}
