// Run: npm test. No app screen is shown twice on the site, and every picture says what it shows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";

const names = Object.keys(JSON.parse(readFileSync("lib/shots.json", "utf8")));
const screen = (name) => name.replace(/-[lrfu]$/, ""); // the tilt at the end doesn't make it another screen
const code = globSync("{app,components}/**/*.tsx").map((f) => readFileSync(f, "utf8")).join("\n");

test("every app screen is used exactly once", () => {
  assert.equal(new Set(names.map(screen)).size, names.length, "two tilts of the same screen");
  for (const name of names) assert.equal(code.split(`"${name}"`).length - 1, 1, name);
});

test("every app screen has its own description", () => {
  const stage = readFileSync("components/stage.tsx", "utf8");
  const alts = names.map((n) => stage.match(new RegExp(`^  "?${screen(n)}"?: "(.+)",$`, "m"))?.[1]);
  assert.ok(alts.every(Boolean), String(names[alts.findIndex((a) => !a)]));
  assert.equal(new Set(alts).size, alts.length);
});
