// The expected numbers come from the app's own calculation, so the page and the app agree
import { test } from "node:test";
import assert from "node:assert/strict";
import { macros, problems } from "./macros.ts";

test("the numbers are the app's numbers", () => {
  for (const [sex, age, cm, kg, activity, goal, rest, active, planned, kcal, grams] of [
    ["female", 30, 165, 68, 1.375, "lose", 1400, 1925, 1425, 1425, [125, 125, 48]], // the home page's example
    ["male", 45, 180, 90, 1.55, "maintain", 1805, 2798, 2798, 2798, [210, 280, 93]],
    ["other", 25, 170, 60, 1.9, "gain", 1460, 2774, 3074, 3074, [231, 346, 85]],
    ["female", 60, 160, 45, 1.2, "lose", 989, 1187, 687, 1200, [105, 105, 40]], // stops at 1,200
    ["female", 65, 160, 95, 1.2, "lose", 1464, 1757, 1257, 1464, [128, 128, 49]], // stops at rest
    ["female", 80, 140, 40, 1.2, "maintain", 714, 857, 857, 1200, [90, 120, 40]],
    ["male", 18, 140, 110, 1.725, "lose", 1890, 3260, 2760, 2760, [241, 241, 92]],
    ["male", 30, 178, 80, 1.2, "maintain", 1768, 2122, 2122, 2122, [159, 212, 71]], // 1,767.5 rounds to the even number
    ["male", 30, 174, 80, 1.2, "maintain", 1742, 2090, 2090, 2090, [157, 209, 70]], // so does 1,742.5
  ]) assert.deepEqual(macros({ sex, age, cm, kg, activity, goal }), { rest, active, planned, kcal, grams }, `${sex} ${age} ${goal}`);
});

test("only adults and sizes that make sense get numbers", () => {
  const good = { age: 30, cm: 165, kg: 68 };
  assert.deepEqual(problems(good), []);
  for (const edge of [{ age: 18 }, { age: 100 }, { cm: 120 }, { cm: 230 }, { kg: 30 }, { kg: 300 }]) assert.deepEqual(problems({ ...good, ...edge }), []);
  for (const [bad, field] of [[{ age: 17 }, "age"], [{ age: 101 }, "age"], [{ age: NaN }, "age"], [{ cm: 119 }, "height"], [{ cm: NaN }, "height"], [{ kg: 29 }, "weight"], [{ kg: 301 }, "weight"], [{ kg: NaN }, "weight"]])
    assert.deepEqual(problems({ ...good, ...bad }), [field]);
});
