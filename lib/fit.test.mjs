// Run: npm test (node --test, Node 24 strips the TypeScript types)
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fit from "./fit.ts";

const current = JSON.stringify([fit.HERO, fit.WHY, fit.BENEFITS, fit.TRAINERS, fit.TIMELINE, fit.AVAILABILITY, fit.FAQS, fit.FINAL]).toLowerCase();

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
