// Run: npm test. Google Play has two store pages: trainer pages open the trainer one, everything else the main one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { isTrainerPage, playUrl } from "./site.ts";

const pages = globSync("app/**/page.tsx").filter((f) => !/admin/.test(f)).map((f) => ({ path: `/${f.replace(/^app\/?|\/?page\.tsx$/g, "")}`, code: readFileSync(f, "utf8") }));

test("the trainer link and the main link differ only by the listing", () => {
  assert.match(playUrl("x", true), /[?&]listing=trainers(&|$)/);
  assert.doesNotMatch(playUrl("x"), /listing=/);
});

test("every page's shell and buttons match who the page is for", () => {
  for (const { path, code } of pages) {
    if (path === "/") continue; // has both, one per side of its switch
    if (/<(PageShell|GuideLayout)\b/.test(code)) assert.ok(isTrainerPage(path), `${path} is a trainer page, add it to TRAINER_PATHS`);
    if (/<AppPage\b/.test(code) || path === "/fit") assert.ok(!isTrainerPage(path), path);
    for (const [button] of code.matchAll(/<StoreBadges[^>]*>/g)) assert.equal(/\btrainers\b/.test(button), isTrainerPage(path), `${path}: ${button}`);
  }
});

test("every page is in the sitemap and in llms.txt", () => {
  const sitemap = readFileSync("app/sitemap.ts", "utf8") + readFileSync("lib/guides.ts", "utf8") + readFileSync("lib/site.ts", "utf8");
  const llms = readFileSync("public/llms.txt", "utf8");
  for (const { path } of pages) {
    if (path === "/") continue;
    assert.ok(sitemap.includes(`"${path.replace("/guides/", "")}"`), `sitemap: ${path}`);
    if (!["/guides", "/delete-account"].includes(path)) assert.ok(llms.includes(`usefitlens.com${path})`), `llms.txt: ${path}`);
  }
});

test("every page has its own share card, and no phone or headline is used twice", () => {
  const code = readFileSync("lib/cards.ts", "utf8");
  for (const { path } of pages) assert.ok(code.includes(`"${path}": {`), `lib/cards.ts: ${path}`);
  for (const found of [code.matchAll(/phone: "([^"]+)"/g), code.matchAll(/lines: (\[[^\]]+\])/g)]) {
    const all = [...found].map((m) => m[1]);
    assert.equal(new Set(all).size, all.length);
  }
});

test("the name is always FitLens AI, never shortened", () => {
  for (const f of globSync("{app,components,lib,public}/**/*.{ts,tsx,txt}", { withFileTypes: true }).filter((e) => e.isFile()).map((e) => `${e.parentPath}/${e.name}`)) {
    const text = readFileSync(f, "utf8").replace(/^\s*(\/\/|\/?\*|\{\/\*).*$/gm, "").replace(/\s+/g, " ");
    assert.doesNotMatch(text, /\bfit ?lens\b(?! AI|[-./_@])(?<!use.*fitlens(?=\.com))/i, f);
  }
});

test("\"Start free\" always lands on store buttons", () => {
  const nav = readFileSync("components/site-nav.tsx", "utf8");
  for (const { path, code } of pages) {
    const hasButtons = /<(PageShell|GuideLayout|AppPage|Ending|Finale)\b/.test(code);
    assert.equal(nav.match(/NO_BUTTONS = \[(.*?)\]/)[1].includes(`"${path}"`), !hasButtons, path);
  }
});
