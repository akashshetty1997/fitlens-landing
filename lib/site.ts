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
