// Run: npm test (node --test, Node 24 strips the TypeScript types)
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import * as fit from "./fit.ts";

const current = JSON.stringify([fit.HERO, fit.WHY, fit.BENEFITS, fit.TRAINERS, fit.TIMELINE, fit.AVAILABILITY, fit.FAQS, fit.FINAL, fit.TEASER]).toLowerCase();

test("current sections name only released features", () => {
  for (const word of ["insight", "medal", "unlock", "day one", "v2", "v3", "roadmap", "release date", "2027", "machine learning", "python", "engine"])
    assert.ok(!current.includes(word), word);
});

test("future directions are labelled", () => {
  assert.equal(fit.VISION.label, "Future directions · Not in the app yet");
  assert.equal(fit.VISION.cards.length, 3);
  for (const c of fit.VISION.cards) assert.ok(["Future", "Research"].includes(c.tag));
});

test("streak freeze copy matches the app", () => {
  const freeze = fit.BENEFITS.find((b) => b.id === "freeze").body;
  assert.match(freeze, /one missed day/);
  assert.match(freeze, /resets after a week/);
  assert.match(fit.FAQS.find((f) => /misses a day/.test(f.q)).a, /two days in a row/);
});

test("milestones and recaps are grounded in recorded activity", () => {
  assert.match(fit.BENEFITS.find((b) => b.id === "journey").body, /actually recorded/);
  assert.ok(fit.FAQS.some((f) => /doesn't guess/.test(f.a)));
});

test("cta and description", () => {
  assert.equal(fit.CTA, "Get started for free");
  assert.ok(fit.FIT_DESCRIPTION.length <= 160);
});

test("every screenshot and icon exists with real alt text and size", () => {
  for (const s of Object.values(fit.SCREENS)) {
    assert.ok(existsSync(`public${s.src}`), s.src);
    assert.ok(s.alt.length > 20, s.src);
    assert.ok(s.width > 0 && s.height > 0, s.src);
  }
  for (const src of Object.values(fit.ICONS)) assert.ok(existsSync(`public${src}`), src);
});

test("sitemap lists /fit", () => {
  assert.match(readFileSync("app/sitemap.ts", "utf8"), /path: "\/fit", updated: "\d{4}-\d{2}-\d{2}"/);
});

test("llms.txt lists /fit and robots stays open to AI input", () => {
  assert.match(readFileSync("public/llms.txt", "utf8"), /\(https:\/\/usefitlens\.com\/fit\)/);
  assert.match(readFileSync("app/robots.txt/route.ts", "utf8"), /ai-input=yes/);
});

test("page labels the screenshots as a demo account", () => {
  assert.equal(fit.DEMO_NOTE, "Screens are from a FitLens AI demo account.");
  assert.match(readFileSync("app/fit/page.tsx", "utf8"), /\{DEMO_NOTE\}/);
});

test("principles text meets AA contrast on the dark band", () => {
  // white at 45% on #09090b is 4.49:1, just under AA; 50% is 5.32:1
  assert.ok(!readFileSync("app/fit/page.tsx", "utf8").includes("text-white/45"));
});

test("header nav links to /fit", () => {
  assert.match(readFileSync("components/site-nav.tsx", "utf8"), /\{ href: "\/fit", label: "FIT" \}/);
});

test("homepage shows a FIT teaser that links to /fit", () => {
  const home = readFileSync("app/page.tsx", "utf8");
  assert.match(home, /<FitTeaser \/>/);
  assert.match(home, /href=\{FIT_PATH\}/);
});
