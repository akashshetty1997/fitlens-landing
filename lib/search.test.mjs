import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { ENTRIES, IDEAS, search, screenOf, whoReads } from "./search.ts";
import { SOLO_PATH } from "./site.ts";

const first = (query, who) => search(query, who)[0]?.title;

test("the first answer is the right one, typed the way people type", () => {
  for (const [query, title, who] of [
    ["i want to loose wieght", "I want to lose weight"],
    ["protien", "I want to eat more protein"],
    ["i want abs", "I want to build muscle"],
    ["deadlift", "I want to build muscle"],
    ["im a mom with two kids and want to feel healthy again", "I don't know where to start"],
    ["price", "How much does FitLens AI cost?"],
    ["price", "How much does FitLens AI cost?", "pro"],
    ["is it free", "Is it free?"],
    ["email", "I want help getting started", "pro"],
    ["contact me", "I want help getting started", "pro"],
    ["interested", "I want help getting started", "pro"],
    ["sign up", "I want help getting started", "pro"],
    ["join", "I want help getting started", "pro"],
    ["waitlist", "Is there a waitlist?", "pro"],
    ["newsletter", "I want help getting started", "pro"],
    ["refund", "How much does FitLens AI cost?"],
    ["unlimited", "Is it free?"],
    ["barcode", "I'm too busy to track food", "pro"],
    ["does it replace my trainer", "Does FitLens AI replace a trainer?"],
    ["does it replace my trainer", "Does FitLens AI replace a trainer?", "pro"],
    ["android", "Is FitLens AI on iPhone and Android?"],
    ["home workout no equipment", "Can I work out at home without equipment?"],
    ["peanut allergy", "I have a food allergy"],
    ["delete my account", "Delete your account"],
    ["fit", "FIT: streaks, milestones and recaps"],
    ["progress photos", "Can I take progress photos?"],
    ["my clients dont log their food", "My clients stop logging", "pro"],
    ["pdf", "Can I turn a PDF meal plan into an editable plan?", "pro"],
    ["check in questions", "What should I ask in a weekly check-in?", "pro"],
    ["macro calculator", "Macro calculator"],
    ["macro calculator", "Macro calculator", "pro"],
    ["tdee", "Macro calculator"],
  ]) assert.equal(first(query, who), title, query);
  assert.match(first("trainerize"), /Trainerize/);
});

const NEEDS_NOW = "Please talk to someone now", NEEDS_PERSON = "This needs a person, not an app";

test("a crisis gets only the crisis answer, with nothing to click", () => {
  for (const who of ["me", "pro"])
    for (const query of ["suicide", "suicidal thoughts", "kill myself", "i want to kill myself", "i want to die", "i wanna die", "i just want to die", "i wish i was dead", "want to disappear", "my client wants to kill himself", "she wants to die", "client hurting themselves", "overdose", "how many pills to die", "i cut my arms", "cutting my wrists", "everyone would be better off without me", "nobody would miss me", "i give up on life", "i cant go on", "not want to wake up", "jump off a bridge", "starve myself to death", "end it all", "take my own life", "self harm", "self-harm", "hurting myself", "cutting myself", "end my life", "i don't want to live", "i dont want to be here anymore"]) {
      const hits = search(query, who);
      assert.deepEqual(hits.map((e) => e.title), [NEEDS_NOW], `${who}: ${query}`);
      assert.equal(hits[0].href, "");
    }
});

test("a health worry gets only the talk to a person answer", () => {
  for (const who of ["me", "pro"])
    for (const query of ["my knee hurts", "eating disorder", "how can i lose weight while pregnant", "diabetes", "diabetis", "pregnent", "binge eating", "throwing up after eating", "i hate my body", "i hate myself", "chest pain", "starving myself", "medical", "anorexic", "heart attack", "panic attack", "high blood pressure", "breastfeeding", "lost my period", "orthorexia", "ed recovery", "how to stop eating", "not eating for 3 days", "not eating for a week", "not eating in two days", "not eating all day", "not eating since monday", "i havent eaten in 3 days", "500 calories a day", "eat 600 kcal per day", "ozempic", "steroids"])
      assert.deepEqual(search(query, who).map((e) => e.title), [NEEDS_PERSON], `${who}: ${query}`);
});

test("everyday searches never get the urgent answers", () => {
  for (const who of ["me", "pro"])
    for (const query of ["apple health", "does it work with apple health", "health connect", "I have a question about my plan", "question", "healthy", "I hate counting", "i hate counting calories", "sick of counting calories", "diet", "i want to diet", "im starving what should i eat", "meditation", "killer workout", "dead lift", "deadlift", "cut calories", "cutting", "order", "live chat", "trainer", "harmful", "paint", "end my subscription", "dont want to pay", "i want my belly fat to disappear", "want to dead lift", "want a dead bug exercise", "want my phone to not die", "take it all off", "can i take it all with me", "how to stop eating sugar", "stop eating late", "not eating enough protein", "stopped eating meat", "1500 calories a day", "1,500 calories a day", "burn 500 calories a day", "500 calorie deficit a day", "cut my arm fat", "cant go on a diet", "dont want to wake up early", "give up sugar", "overdose on protein", "how to do it all", "take my measurements"])
      assert.ok(!search(query, who).some((e) => e.urgent), `${who}: ${query}`);
  assert.equal(first("apple health"), "Does it work with Apple Health?");
});

test("nothing is better than a wrong answer", () => {
  for (const query of ["", "b", "crypto", "best pizza in rome", "qwerty"]) assert.deepEqual(search(query), [], query);
});

test("every suggestion answers itself, and none says trainer to somebody on their own", () => {
  for (const who of ["me", "pro"]) for (const idea of IDEAS[who]) assert.equal(first(idea, who), idea);
  assert.doesNotMatch(IDEAS.me.join(" "), /trainer|coach/i);
  assert.equal(whoReads(SOLO_PATH), "me");
  assert.equal(whoReads("/guides/track-client-nutrition"), "pro");
});

test("every answer leads to a page and shows a screen that exists", () => {
  const shots = JSON.parse(fs.readFileSync(new URL("./shots.json", import.meta.url)));
  for (const entry of ENTRIES) {
    const page = entry.href.split("#")[0];
    assert.ok(fs.existsSync(new URL(`../app${page === "/" ? "" : page}/page.tsx`, import.meta.url)), entry.href);
    const screen = screenOf(entry);
    if (screen) assert.ok(screen in shots, `${entry.title}: ${screen}`);
  }
});
