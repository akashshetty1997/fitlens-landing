// Public site details used for metadata, sitemap and structured data.
// Set NEXT_PUBLIC_SITE_URL when the site moves to a custom domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://usefitlens.com"
).replace(/\/$/, "");

export const SITE_NAME = "FitLens AI";

export const SITE_TITLE =
  "FitLens AI: All-in-One Fitness App";

export const SITE_DESCRIPTION =
  "Fitness, simplified: your meals, workouts, steps, sleep and weight in one app. Use FitLens AI on your own or with your personal trainer. Free on iPhone and Android.";

// The page for people using FitLens AI on their own (no trainer)
export const SOLO_PATH = "/ai-calorie-counter";

export const SUPPORT_EMAIL = "contact@usefitlens.com";

// The Android app on Google Play (live since Nov 2026)
export const PLAY_URL = "https://play.google.com/store/apps/details?id=app.fitlens.mobile";

// The iPhone app on the App Store (live since Dec 2026); /app/ opens the visitor's own storefront
export const APP_STORE_URL = "https://apps.apple.com/app/fitlens-ai/id6758564411";

// Pages written for personal trainers. Their Google Play buttons open the trainer store page.
const TRAINER_PATHS = [
  "/for-trainers",
  "/free-app-for-personal-trainers",
  "/ai-for-personal-trainers",
  "/workout-plans",
  "/compare/",
  "/guides",
];
export const isTrainerPage = (path: string) => TRAINER_PATHS.some((p) => path.startsWith(p));

// Play link for a button on the site. `trainers` opens "FitLens AI for Trainers" instead of the main store page. Play hands `referrer` to the app on install and
// reports installs by utm_source and utm_campaign, so each button is counted separately.
// Structured data and llms.txt keep the plain PLAY_URL.
export function playUrl(placement: string, trainers = false) {
  const referrer = `utm_source=usefitlens.com&utm_medium=website&utm_campaign=${placement}`;
  return `${PLAY_URL}${trainers ? "&listing=trainers" : ""}&referrer=${encodeURIComponent(referrer)}`;
}

// A page that sets its own openGraph replaces the layout's (Next doesn't merge them),
// so every page builds it here to keep the preview image, site name and locale.
export function pageOpenGraph(page: {
  url: string;
  title: string;
  description: string;
  type?: "website" | "article";
}) {
  return {
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FitLens AI. Fitness, simplified: meals, workouts, steps and sleep in one app",
      },
    ],
    ...page,
    type: page.type ?? "website",
  };
}

// FitLens AI's social accounts: the Follow band above the footer and the Organization schema's sameAs
export const SOCIAL_LINKS = [
  { network: "instagram", label: "Instagram", handle: "@fitlens_ai", href: "https://www.instagram.com/fitlens_ai/" },
  { network: "tiktok", label: "TikTok", handle: "@fitlens_ai", href: "https://www.tiktok.com/@fitlens_ai" },
  { network: "threads", label: "Threads", handle: "@fitlens_ai", href: "https://www.threads.com/@fitlens_ai" },
  { network: "youtube", label: "YouTube", handle: "@usefitlens", href: "https://www.youtube.com/@usefitlens" },
  { network: "facebook", label: "Facebook", handle: "FitLensAI", href: "https://www.facebook.com/FitLensAI/" },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["network"];
