// Public site details used for metadata, sitemap and structured data.
// Set NEXT_PUBLIC_SITE_URL when the site moves to a custom domain.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://usefitlens.com"
).replace(/\/$/, "");

export const SITE_NAME = "FitLens AI";

export const SITE_TITLE =
  "FitLens AI: Personal Trainer App to Coach More Clients";

export const SITE_DESCRIPTION =
  "Take on more clients without the chasing: AI meal tracking, workout plans clients follow set by set, and a daily list of who needs you, in one app.";

export const SUPPORT_EMAIL = "contact@usefitlens.com";

// The Android app on Google Play (live since Nov 2026)
export const PLAY_URL = "https://play.google.com/store/apps/details?id=app.fitlens.mobile";

// FitLens AI's social accounts: the Follow band above the footer and the Organization schema's sameAs
export const SOCIAL_LINKS = [
  { network: "instagram", label: "Instagram", handle: "@fitlens_ai", href: "https://www.instagram.com/fitlens_ai/" },
  { network: "tiktok", label: "TikTok", handle: "@fitlens_ai", href: "https://www.tiktok.com/@fitlens_ai" },
  { network: "threads", label: "Threads", handle: "@fitlens_ai", href: "https://www.threads.com/@fitlens_ai" },
  { network: "youtube", label: "YouTube", handle: "@usefitlens", href: "https://www.youtube.com/@usefitlens" },
  { network: "facebook", label: "Facebook", handle: "FitLensAI", href: "https://www.facebook.com/FitLensAI/" },
] as const;

export type SocialNetwork = (typeof SOCIAL_LINKS)[number]["network"];
