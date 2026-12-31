import { unstable_cache } from "next/cache";
import { appleComments, appleRating, playComments, playRating, ratingFor, top, type Comment, type Rating, type Reviews } from "@/lib/stores";

// Our ratings and comments, read from both stores at most once a day per country.
// The visitor's browser only ever talks to us. Their country comes from Vercel with the
// request, picks the answer, and is not kept.

const PLAY_ID = "app.fitlens.mobile", APPLE_ID = "6758564411";
// Where to look when the visitor's own country has no rating yet
const ELSEWHERE = ["IN", "US", "GB", "CA", "AU", "AE", "SG", "NZ"];
const DAY = 60 * 60 * 24;
// After a store fails, leave it alone for a while. The whole answer never takes longer than LIMIT
const REST = 10 * 60 * 1000, LIMIT = 8000;
const failed = new Map<string, number>();

async function read<T>(url: string, understand: (answer: string) => T, init?: RequestInit): Promise<T> {
  if (Date.now() - (failed.get(url) ?? 0) < REST) throw new Error("resting");
  try {
    const answer = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!answer.ok) throw new Error(`${new URL(url).host} said ${answer.status}`);
    const result = understand(await answer.text());
    failed.delete(url);
    return result;
  } catch (error) {
    failed.set(url, Date.now());
    console.error("reviews:", error instanceof Error ? error.message : error);
    throw error;
  }
}

// These throw when a store can't be read. The cache then keeps the last good answer
const google = unstable_cache(
  (country: string) => read(`https://play.google.com/store/apps/details?id=${PLAY_ID}&hl=en&gl=${country}`, (answer) => playRating(answer, country)),
  ["play-rating"], { revalidate: DAY },
);
// 1: Google's most relevant, where an old and much-liked comment is. 2: the newest
const googleComments = unstable_cache((sort: 1 | 2) => {
  const ask = JSON.stringify([[["UsvDTd", JSON.stringify([null, null, [2, sort, [100, null, null], null, []], [PLAY_ID, 7]]), null, "generic"]]]);
  return read("https://play.google.com/_/PlayStoreUi/data/batchexecute?rpcids=UsvDTd&hl=en&gl=US&sort=" + sort, playComments, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: new URLSearchParams({ "f.req": ask }),
  });
}, ["play-liked-comments"], { revalidate: DAY });
const apple = unstable_cache(
  (country: string) => read(`https://itunes.apple.com/lookup?id=${APPLE_ID}&country=${country}`, (answer) => appleRating(answer, country)),
  ["apple-rating"], { revalidate: DAY },
);
const appleSaid = unstable_cache(
  (country: string) => read(`https://itunes.apple.com/${country.toLowerCase()}/rss/customerreviews/id=${APPLE_ID}/sortBy=mostRecent/json`, appleComments),
  ["apple-liked-comments"], { revalidate: DAY },
);

type Found = Rating | null | "not sold";
const rated = (found: Found) => (found === "not sold" ? null : found);

/** Own country, or else the best of the others */
async function best(rate: (country: string) => Promise<Found>, own: Found, country: string) {
  if (own === "not sold") return null;
  return own ?? ratingFor(null, await Promise.all(ELSEWHERE.filter((c) => c !== country).map((c) => rate(c).then(rated, () => null))));
}

export async function GET(request: Request) {
  const asked = process.env.NODE_ENV === "development" ? new URL(request.url).searchParams.get("country") : null;
  const from = asked ?? request.headers.get("x-vercel-ip-country") ?? "";
  const country = /^[A-Z]{2}$/.test(from) ? from : "US";

  let whole = true, timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, stop) => { timer = setTimeout(() => stop(new Error("too slow")), LIMIT); });
  /** A store that can't be read, or not in time, is left out */
  const or = <T,>(work: Promise<T>, otherwise: T) => Promise.race([work, late]).catch(() => { whole = false; return otherwise; });

  const [play, store, relevant, newest] = await Promise.all([
    or(google(country).catch(() => null).then((own) => best(google, own, country)), null),
    // Can't tell if the App Store has us there? Then nothing from it: the visitor may not be able to get the app
    or(apple(country).then(async (own) => ({
      rating: await best(apple, own, country),
      comments: own === "not sold" ? [] : (await Promise.all([...new Set([country, "US"])].map((c) => appleSaid(c).catch(() => [])))).flat(),
    })), { rating: null, comments: [] as Comment[] }),
    or(googleComments(1), [] as Comment[]),
    or(googleComments(2), [] as Comment[]),
  ]);
  clearTimeout(timer);

  const comments = top([...relevant, ...newest, ...store.comments]);
  const body: Reviews = { ratings: [play, store.rating].filter((r) => r !== null), comments };
  return Response.json(body, { headers: { "Cache-Control": whole ? "private, max-age=3600" : "no-store" } });
}
