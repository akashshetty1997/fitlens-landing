// Daily calories and macros, with the app's own formula and limits (Mifflin-St Jeor). Used by /macro-calculator.

export type Sex = "female" | "male" | "other";
export type Goal = "lose" | "maintain" | "gain";
export type Person = { age: number; sex: Sex; cm: number; kg: number; activity: number; goal: Goal };

/** The formula's last number. "other" is halfway between the two */
export const LAST: Record<Sex, number> = { female: -161, male: 5, other: -78 };
export const CHANGE: Record<Goal, number> = { lose: -500, maintain: 0, gain: 300 };
/** Share of the calories: protein, carbs, fat */
export const SPLIT: Record<Goal, [number, number, number]> = { lose: [35, 35, 30], maintain: [30, 40, 30], gain: [30, 45, 25] };
export const MIN_CALORIES = 1200;

// The app rounds a half to the even number (Python)
const round = (x: number) => {
  const floor = Math.floor(x);
  return x - floor === 0.5 ? floor + (floor % 2) : Math.round(x);
};

/** `planned` is before the minimum; `kcal` never goes below 1,200 or what the body burns at rest */
export function macros({ age, sex, cm, kg, activity, goal }: Person) {
  const rest = round(10 * kg + 6.25 * cm - 5 * age + LAST[sex]);
  const active = round(rest * activity);
  const planned = active + CHANGE[goal];
  const kcal = Math.max(planned, MIN_CALORIES, rest);
  return { rest, active, planned, kcal, grams: SPLIT[goal].map((share, i) => round((kcal * (share / 100)) / [4, 4, 9][i])) };
}

export type Field = "age" | "weight" | "height";
const within = (x: number, low: number, high: number) => x >= low && x <= high; // false for NaN

/** The fields without a usable number. Adults only, like the app */
export function problems({ age, cm, kg }: Pick<Person, "age" | "cm" | "kg">): Field[] {
  const ok = { age: within(age, 18, 100), weight: within(kg, 30, 300), height: within(cm, 120, 230) };
  return (Object.keys(ok) as Field[]).filter((field) => !ok[field]);
}
