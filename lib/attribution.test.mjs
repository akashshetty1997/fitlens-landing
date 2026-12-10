// Run: npm test (node --test, Node 24 strips the TypeScript types)
import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, withAttribution, safePath } from "./attribution.ts";

const HOST = "usefitlens.com";
const site = (path) => `https://${HOST}${path}`;
const channel = (ref, landing = site("/")) => classify(ref, landing, HOST).channel;

test("channels", () => {
  assert.equal(channel("https://www.google.com/"), "google-organic");
  assert.equal(channel("https://www.google.co.uk/"), "google-organic");
  assert.equal(channel("android-app://com.google.android.googlequicksearchbox/"), "google-organic");
  assert.equal(channel("https://gemini.google.com/"), "ai-assistant");
  assert.equal(channel("", site("/?utm_source=chatgpt.com")), "ai-assistant");
  assert.equal(channel("https://www.bing.com/"), "bing-organic");
  assert.equal(channel("https://duckduckgo.com/"), "other-search");
  assert.equal(channel("https://l.instagram.com/"), "social");
  assert.equal(channel("https://www.producthunt.com/"), "referral");
  assert.equal(channel("https://www.google.com/", site("/?utm_source=linkedin&utm_medium=social")), "campaign");
  assert.equal(channel("https://www.google.com/", site("/?gclid=abc")), "google-ads");
  // Never Google organic without a Google referrer
  assert.equal(channel(""), "direct");
  assert.equal(channel("not a url"), "direct");
  assert.equal(channel(site("/guides")), "unknown");
  assert.equal(channel("https://notgoogle.com/"), "referral");
  assert.equal(channel("https://google.evil.com/"), "referral");
  assert.equal(channel("https://www.google.com.au/"), "google-organic");
  assert.equal(channel("https://www.google.de/"), "google-organic");
});

test("landing page and own referrer", () => {
  const a = classify(site("/for-trainers"), site("/guides/x?utm_source=a"), HOST);
  assert.equal(a.landing, "/guides/x");
  assert.equal(a.referrer, "");
});

test("Play referrer keeps the button, adds the source, encodes once per level", () => {
  const base =
    "https://play.google.com/store/apps/details?id=app.fitlens.mobile&referrer=" +
    encodeURIComponent("utm_source=usefitlens.com&utm_medium=website&utm_campaign=home-hero");
  const a = classify("https://www.google.com/", site("/guides/food-diary?utm_campaign=x&y=1"), HOST);
  const href = withAttribution(base, a);
  const url = new URL(href);
  assert.equal(url.searchParams.get("id"), "app.fitlens.mobile");
  // What the app gets from Play: the referrer decoded once
  const ref = new URLSearchParams(url.searchParams.get("referrer"));
  assert.equal(ref.get("utm_source"), "usefitlens.com");
  assert.equal(ref.get("utm_medium"), "website");
  assert.equal(ref.get("utm_campaign"), "home-hero");
  assert.equal(ref.get("utm_term"), "campaign");
  assert.equal(ref.get("utm_content"), "/guides/food-diary");
  assert.equal(ref.get("ref"), "www.google.com");
  assert.equal(ref.get("orig_campaign"), "x");
  assert.equal(ref.has("y"), false);
  // No raw & or = leaks into the outer URL
  assert.equal(href.split("&").length, 2);
  // Idempotent on a second click
  assert.equal(withAttribution(href, a), href);
});

test("nothing sensitive is forwarded", () => {
  const a = classify(
    "https://user:pass@mail.example.com/inbox?token=abc",
    site("/reset/9f8e7d6c5b4a39281706f5e4d3c2b1a0?email=jo%40x.com&utm_source=jo%40x.com&utm_medium=Email&utm_campaign=Spring%20Sale&utm_content=secret&access_token=zzz"),
    HOST,
  );
  assert.equal(a.landing, "/other");
  assert.equal(a.referrer, "mail.example.com");
  assert.deepEqual(a.utm, { utm_medium: "email" });
  const base = "https://play.google.com/store/apps/details?id=app.fitlens.mobile&referrer=" +
    encodeURIComponent("utm_source=usefitlens.com&utm_medium=website&utm_campaign=footer");
  const href = withAttribution(base, a);
  for (const bad of ["jo", "token", "secret", "zzz", "pass", "9f8e7d", "inbox", "sale"]) {
    assert.equal(decodeURIComponent(decodeURIComponent(href)).toLowerCase().includes(bad), false, bad);
  }
});

test("safePath", () => {
  assert.equal(safePath("/"), "/");
  assert.equal(safePath("/guides/track-client-nutrition"), "/guides/track-client-nutrition");
  assert.equal(safePath("/Guides/X"), "/other");
  assert.equal(safePath("/a/b/c/d"), "/other");
  assert.equal(safePath("/order/1234567"), "/other");
  assert.equal(safePath("/x@y.com"), "/other");
  assert.equal(safePath("/guides/how-to-write-a-meal-plan-for-a-personal-training-client"), "/guides/how-to-write-a-meal-plan-for-a-personal-training-client");
  assert.equal(safePath("/r/abcdef0123abcdef0123abcdef"), "/other");
});
