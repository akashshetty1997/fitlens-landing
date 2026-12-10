// Where a visitor came from, carried into the Google Play install referrer so the app can
// tell which channel, landing page and button led to an install.
// Kept in memory only (no cookies or storage, like the rest of the site's analytics): it
// survives navigation between pages through next/link, and a full reload starts again.

export type Attribution = {
  channel: string; // google-organic, bing-organic, other-search, ai-assistant, social, referral, campaign, google-ads, direct, unknown
  referrer: string; // referring host, "" when the browser sent none
  landing: string; // first page path on this site
  utm: Record<string, string>; // utm_* on the landing URL, if any
};

const AI_HOSTS = [
  "chatgpt.com", "chat.openai.com", "perplexity.ai", "gemini.google.com", "bard.google.com",
  "copilot.microsoft.com", "claude.ai", "you.com", "phind.com", "meta.ai", "chat.deepseek.com",
];
const SEARCH_HOSTS = [
  "duckduckgo.com", "search.yahoo.com", "yahoo.com", "ecosia.org", "search.brave.com",
  "startpage.com", "qwant.com", "baidu.com", "yandex.ru", "yandex.com", "naver.com",
];
const SOCIAL_HOSTS = [
  "facebook.com", "fb.com", "instagram.com", "linkedin.com", "lnkd.in", "t.co", "x.com",
  "twitter.com", "reddit.com", "tiktok.com", "youtube.com", "youtu.be", "threads.net",
  "threads.com", "pinterest.com",
];
// google.com, google.de, google.co.uk, google.com.au (not google.example.com)
const GOOGLE = /(^|\.)google\.([a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})$/;
// Only these campaign tags are kept, and only if each value is a short slug: anything
// else (an email address, a token, free text) is dropped, never forwarded.
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
const SLUG = /^[a-z0-9][a-z0-9._-]{0,49}$/;
const HOST = /^[a-z0-9.-]{1,100}$/;

// The landing page as a plain site path, or "/other" if it doesn't look like one of
// ours (long numbers, long tokens, odd characters): no query string ever leaves.
export function safePath(pathname: string): string {
  const segs = pathname.split("/").filter(Boolean);
  const ok =
    segs.length <= 3 &&
    segs.every((s) => /^[a-z0-9-]{1,60}$/.test(s) && !/\d{6,}/.test(s) && !/[a-z0-9]{24,}/.test(s));
  return ok ? `/${segs.join("/")}` : "/other";
}

const matches = (host: string, list: string[]) =>
  list.some((h) => host === h || host.endsWith(`.${h}`));

// Pure, so it can be tested: referrer URL, landing URL, this site's host.
export function classify(referrerUrl: string, landingUrl: string, ownHost: string): Attribution {
  const landing = new URL(landingUrl);
  const params = landing.searchParams;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k)?.trim().toLowerCase();
    if (v && SLUG.test(v)) utm[k] = v;
  }

  let referrer = "";
  try {
    // Android's Google app sends android-app://com.google.android.googlequicksearchbox/
    referrer = referrerUrl ? new URL(referrerUrl).hostname.toLowerCase() : "";
    if (!HOST.test(referrer)) referrer = "";
  } catch {
    referrer = "";
  }
  const own = referrer === ownHost || referrer.endsWith(`.${ownHost}`);

  let channel: string;
  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid")) channel = "google-ads";
  else if (matches(referrer, AI_HOSTS) || matches((utm.utm_source ?? "").toLowerCase(), AI_HOSTS)) channel = "ai-assistant";
  else if (utm.utm_source || utm.utm_medium || utm.utm_campaign) channel = "campaign";
  else if (!referrer) channel = "direct"; // typed, bookmarked, an app that hides the referrer: not search
  else if (own) channel = "unknown"; // a full reload inside the site: the first page's source is gone
  else if (GOOGLE.test(referrer) || referrer === "com.google.android.googlequicksearchbox") channel = "google-organic";
  else if (matches(referrer, ["bing.com"])) channel = "bing-organic";
  else if (matches(referrer, SEARCH_HOSTS)) channel = "other-search";
  else if (matches(referrer, SOCIAL_HOSTS)) channel = "social";
  else channel = "referral";

  return { channel, referrer: own ? "" : referrer, landing: safePath(landing.pathname), utm };
}

// Adds the visit's source to a Play link that already carries a `referrer` (see playUrl).
// The existing utm_source/utm_medium/utm_campaign stay as they are so Play Console still
// counts installs per button; utm_term = channel, utm_content = landing page, and the
// landing URL's own UTM tags go in orig_* keys that the app reads from the referrer.
export function withAttribution(playHref: string, a: Attribution): string {
  const url = new URL(playHref);
  const ref = new URLSearchParams(url.searchParams.get("referrer") ?? "");
  ref.set("utm_term", a.channel);
  ref.set("utm_content", a.landing);
  if (a.referrer) ref.set("ref", a.referrer);
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    if (a.utm[k]) ref.set(`orig_${k.slice(4)}`, a.utm[k]);
  }
  // URLSearchParams encodes each value, and setting it as a param encodes the whole
  // string once more: the app gets the string back decoded once, then parses it.
  url.searchParams.set("referrer", ref.toString());
  return url.toString();
}

let current: Attribution | null = null;

// Called once, on the first page load (instrumentation-client.ts), before any navigation.
export function captureFirstTouch() {
  if (!current) current = classify(document.referrer, location.href, location.host);
}

export function getAttribution(): Attribution | null {
  return current;
}
