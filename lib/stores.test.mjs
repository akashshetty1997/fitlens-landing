import test from "node:test";
import assert from "node:assert/strict";
import { appleComments, appleRating, playComments, playRating, ratingFor, shorten, top } from "./stores.ts";

// Invented store answers, in the shape the stores use
const page = (rating) => `<b aria-label="Rated 4.3 stars">Other app</b><script type="application/ld+json" nonce="x">${JSON.stringify({
  "@type": "SoftwareApplication", url: "https://play.google.com/store/apps/details/X?id=app.fitlens.mobile", ...(rating && { aggregateRating: rating }),
})}</script>`;
const said = (rows) => `)]}'\n\n${JSON.stringify([["wrb.fr", "UsvDTd", JSON.stringify([rows.map(([name, stars, text, at, likes = 0], i) => [`id-${i}`, [name], stars, null, text, [at], likes])]), null]])}\n`;
const feed = (entry) => JSON.stringify({ feed: { entry } });
const apple = (name, stars, text, date, likes) => ({ id: { label: name }, "im:voteSum": { label: likes }, author: { name: { label: name } }, "im:rating": { label: stars }, content: { label: text }, updated: { label: `${date}T08:00:00-07:00` } });

test("Google Play: only our own rating counts, and none stays none", () => {
  assert.deepEqual(playRating(page({ ratingValue: "4.6", ratingCount: "12" }), "IN"), { store: "google", value: 4.6, count: 12, country: "IN" });
  assert.equal(playRating(page(), "US"), null);
});

test("a changed or broken store page is an error, not a number", () => {
  assert.throws(() => playRating("<html>Rated 4.3 stars</html>", "US"));
  assert.throws(() => playRating(page({ ratingValue: "47", ratingCount: "2" }), "US"));
  assert.throws(() => playComments("sorry"));
  assert.throws(() => appleRating("{}", "US"));
  assert.throws(() => appleComments("{}"));
});

test("App Store: not sold, not rated, rated", () => {
  assert.equal(appleRating('{"resultCount":0,"results":[]}', "DE"), "not sold");
  assert.equal(appleRating('{"results":[{"averageUserRating":0,"userRatingCount":0}]}', "US"), null);
  assert.deepEqual(appleRating('{"results":[{"averageUserRating":3.5,"userRatingCount":2}]}', "US"), { store: "apple", value: 3.5, count: 2, country: "US" });
  assert.deepEqual(appleComments(feed(undefined)), []);
  assert.deepEqual(appleComments(feed(apple("Ana B", "2", "Too slow", "2027-01-02", "3")))[0], { store: "apple", id: "Ana B", stars: 2, text: "Too slow", name: "Ana", at: "2027-01-02T15:00:00.000Z", likes: 3 });
});

test("comments: first name only, low stars stay, text stays text", () => {
  const long = "word ".repeat(400).trim();
  const [a, b, c] = playComments(said([["Priya Example", 1, "Crashed twice.\nPlease fix <script>alert(1)</script> & thanks \u{1F64F}", 1766000000], ["", 5, long, 1766100000], ["X Y", 3, "", 1766100000], ["Li Wei", 4, "\u5f88\u597d", 1766200000]]));
  assert.deepEqual(a, { store: "google", id: "id-0", stars: 1, text: "Crashed twice. Please fix <script>alert(1)</script> & thanks \u{1F64F}", name: "Priya", at: "2025-12-17T19:33:20.000Z", likes: 0 });
  assert.equal(b.name, "Someone");
  assert.equal(b.text, long);
  assert.equal(c.name, "Li"); // the one without words is left out
});

test("the visitor's country first, then the one with the most ratings", () => {
  const r = (country, count) => ({ store: "google", value: 5, count, country });
  assert.equal(ratingFor(r("GB", 1), [r("IN", 9)]).country, "GB");
  assert.equal(ratingFor(null, [null, r("US", 2), r("IN", 9)]).country, "IN");
  assert.equal(ratingFor(null, [null]), null);
});

test("long comments are cut between words, or at the limit when there are no spaces", () => {
  assert.equal(shorten("Short one."), null);
  const words = shorten("word ".repeat(100));
  assert.ok(words.endsWith("word\u2026") && words.length < 180);
  assert.equal([...shorten("\u5f88".repeat(400))].length, 171);
  assert.equal([...shorten("\u{1F64F}".repeat(400))].length, 171); // no half emoji
});

test("three comments: most liked, then newest, whatever the stars or the store", () => {
  const c = (id, likes, at, stars = 5, store = "google") => ({ id, likes, at, stars, store });
  const morning = "2026-12-16T08:00:00.000Z", noon = "2026-12-16T12:00:00.000Z", older = "2026-12-03T08:00:00.000Z";
  const ids = (list) => top(list).map((x) => x.id);
  assert.deepEqual(ids([c("old", 0, older), c("morning", 0, morning), c("noon", 0, noon), c("older", 0, "2026-11-01T00:00:00.000Z")]), ["noon", "morning", "old"]);
  assert.deepEqual(ids([c("noon", 0, noon), c("liked", 9, older, 1), c("apple", 4, older, 3, "apple"), c("morning", 0, morning)]), ["liked", "apple", "noon"]);
  // the same comment comes in both of Google's lists
  assert.deepEqual(ids([c("one", 2, noon), c("one", 2, noon), c("one", 0, noon, 5, "apple")]), ["one", "one"]);
  assert.deepEqual(top([]), []);
});
