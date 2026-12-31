// Ratings and comments as the two stores give them. These functions only read an answer;
// app/api/reviews/route.ts fetches it. Each one throws when the answer isn't what we know,
// so a change at a store shows nothing new instead of something wrong.

export type Store = "google" | "apple";
export type Rating = { store: Store; value: number; count: number; country: string };
/** `at`: the full time, several can come on one day */
export type Comment = { store: Store; id: string; stars: number; text: string; name: string; at: string; likes: number };
export type Reviews = { ratings: Rating[]; comments: Comment[] };

const stars = (value: unknown) => {
  const n = Number(value);
  if (!(n >= 1 && n <= 5)) throw new Error("not a star rating");
  return n;
};
const firstName = (name: unknown) => String(name ?? "").trim().split(/\s+/)[0].slice(0, 24) || "Someone";
const clean = (text: unknown) => String(text ?? "").replace(/\s+/g, " ").trim();

/** Google Play's page: only the block about our app counts, other apps' stars are on the page too */
export function playRating(html: string, country: string): Rating | null {
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const app = JSON.parse(json);
    if (app["@type"] !== "SoftwareApplication" || !String(app.url).includes("app.fitlens.mobile")) continue;
    const count = Number(app.aggregateRating?.ratingCount ?? 0);
    return count > 0 ? { store: "google", value: stars(app.aggregateRating.ratingValue), count, country } : null;
  }
  throw new Error("our app is not on the page");
}

/** The answer Google Play's own page gets when it loads comments. Unofficial, so it can change */
export function playComments(answer: string): Comment[] {
  const line = answer.split("\n").find((l) => l.startsWith("[["));
  const inner = line && JSON.parse(line).find((part: unknown[]) => part[1] === "UsvDTd")?.[2];
  if (!inner) throw new Error("no comments in the answer");
  return (JSON.parse(inner)?.[0] ?? []).map((r: unknown[]) => ({
    store: "google" as const,
    id: String(r[0]),
    stars: stars(r[2]),
    text: clean(r[4]),
    name: firstName((r[1] as unknown[])?.[0]),
    at: new Date((r[5] as number[])[0] * 1000).toISOString(),
    likes: Number(r[6]) || 0,
  })).filter((c: Comment) => c.text);
}

/** Null when nobody has rated it in that country yet */
export function appleRating(answer: string, country: string): Rating | null | "not sold" {
  const { results } = JSON.parse(answer);
  if (!Array.isArray(results)) throw new Error("no results in the answer");
  if (!results.length) return "not sold";
  const count = Number(results[0].userRatingCount ?? 0);
  return count > 0 ? { store: "apple", value: stars(results[0].averageUserRating), count, country } : null;
}

export function appleComments(answer: string): Comment[] {
  const { feed } = JSON.parse(answer);
  if (!feed) throw new Error("no feed in the answer");
  // One comment comes alone, several as a list
  return [feed.entry ?? []].flat().filter((e) => e["im:rating"]).map((e) => ({
    store: "apple" as const,
    id: String(e.id?.label),
    stars: stars(e["im:rating"].label),
    text: clean(e.content?.label),
    name: firstName(e.author?.name?.label),
    at: new Date(e.updated?.label).toISOString(),
    likes: Number(e["im:voteSum"]?.label) || 0,
  })).filter((c) => c.text);
}

/** The visitor's country first, or else the country with the most ratings */
export const ratingFor = (own: Rating | null, elsewhere: (Rating | null)[]) =>
  own ?? elsewhere.filter((r) => r !== null).sort((a, b) => b.count - a.count)[0] ?? null;

/** The start of a long comment, cut between words where there are spaces */
export function shorten(text: string, most = 190): string | null {
  const letters = [...text];
  if (letters.length <= most) return null;
  const start = letters.slice(0, most - 20).join(""), space = start.lastIndexOf(" ");
  return `${space > start.length / 2 ? start.slice(0, space) : start}\u2026`;
}

/** Most liked first, then newest. Stars don't matter: a liked comment with one star shows too */
export function top(comments: Comment[], most = 3): Comment[] {
  const each = new Map(comments.map((c) => [`${c.store} ${c.id}`, c]));
  return [...each.values()].sort((a, b) => b.likes - a.likes || b.at.localeCompare(a.at)).slice(0, most);
}
