"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SectionHeading, container, section } from "@/components/plain";
import { CHANGE, LAST, MIN_CALORIES, SPLIT, macros, problems, type Field, type Goal, type Sex } from "@/lib/macros";

// The calculator and its math, for the same person. Everything stays in the visitor's browser.

const KG_PER_LB = 0.45359237;
const number = (text: string) => (text.trim() === "" ? NaN : Number(text));
const show = (x: number, digits = 0) => x.toLocaleString("en-US", { maximumFractionDigits: digits });
const signed = (x: number) => `${x < 0 ? "\u2212" : "+"} ${Math.abs(x)}`;

const ACTIVITIES = [
  ["1.2", "Mostly sitting, little exercise"],
  ["1.375", "Exercise 1 to 3 days a week"],
  ["1.55", "Exercise 3 to 5 days a week"],
  ["1.725", "Exercise 6 to 7 days a week"],
  ["1.9", "Hard training every day"],
];
const WHY: Record<Goal, string> = {
  lose: "Eating less than the day burns is what brings weight down.",
  maintain: "Eating what the day burns keeps weight steady.",
  gain: "A little extra each day helps weight go up slowly.",
};
const START = { units: "us", sex: "female" as Sex, goal: "lose" as Goal, activity: "1.375", age: "30", weight: "150", feet: "5", inches: "5", cm: "165" };

export function MacroCalculator() {
  const [form, setForm] = useState(START);
  const [complained, setComplained] = useState<Field[]>([]); // only once the visitor has left a field
  const [copied, setCopied] = useState<"no" | "yes" | "blocked">("no");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const us = form.units === "us";
  const inches = form.inches.trim() === "" ? 0 : Number(form.inches);
  const person = {
    sex: form.sex,
    goal: form.goal,
    activity: Number(form.activity),
    age: number(form.age),
    kg: number(form.weight) * (us ? KG_PER_LB : 1),
    // 5 ft 14 is a typing mistake, not 6 ft 2
    cm: us ? (inches >= 0 && inches < 12 ? (number(form.feet) * 12 + inches) * 2.54 : NaN) : number(form.cm),
  };
  const bad = problems(person);
  const result = bad.length ? null : macros(person);
  const split = SPLIT[form.goal];
  const change = CHANGE[form.goal];
  const held = result && result.kcal > result.planned;
  const notes = result
    ? [
        form.goal === "lose" && person.kg / (person.cm / 100) ** 2 < 18.5 && "This weight is already low for this height. Talk to a doctor before losing more.",
        held && `Stopped at ${result.kcal === MIN_CALORIES ? "1,200, the lowest this calculator goes" : `${show(result.kcal)}, what the body burns at rest`}.`,
      ].filter(Boolean)
    : [];
  const errors: Record<Field, string> = {
    age: person.age < 18 ? "For adults, 18 and over." : "Enter an age from 18 to 100.",
    weight: us ? "Enter 67 to 661 lb." : "Enter 30 to 300 kg.",
    height: us ? "Enter 4 ft to 7 ft 6, with inches under 12." : "Enter 120 to 230 cm.",
  };
  const errorOf = (field: Field) => (bad.includes(field) && complained.includes(field) ? errors[field] : undefined);
  const message = result
    ? `Your daily targets\n\nCalories: ${show(result.kcal)}\nProtein: ${result.grams[0]} g\nCarbs: ${result.grams[1]} g\nFat: ${result.grams[2]} g\n\nThis is a starting point. We can adjust it as your weight changes.`
    : "";

  function update(next: Partial<typeof START>) {
    setForm((now) => ({ ...now, ...next }));
    setCopied("no");
  }
  function changeUnits(units: string) {
    const text = (x: number) => (Number.isFinite(x) ? String(x) : "");
    const weight = number(form.weight);
    if (units === "us") {
      const total = Math.round(number(form.cm) / 2.54);
      update({ units, weight: text(Math.round(weight / KG_PER_LB)), feet: text(Math.floor(total / 12)), inches: text(total % 12) });
    } else update({ units, weight: text(Math.round(weight * KG_PER_LB * 10) / 10), cm: text(Math.round(person.cm)) });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied((now) => (now === "yes" ? "no" : now)), 2500);
    } catch {
      setCopied("blocked");
    }
  }

  const input = (name: "age" | "weight" | "feet" | "inches" | "cm", unit: string, field: Field, label?: string) => (
    <span className="calc-number">
      <input
        id={`calc-${name}`}
        type="number"
        inputMode="decimal"
        step="any"
        autoComplete="off"
        value={form[name]}
        onChange={(e) => update({ [name]: e.target.value })}
        aria-label={label}
        aria-invalid={!!errorOf(field)}
        aria-describedby={`calc-${field}-error`}
      />
      <span>{unit}</span>
    </span>
  );
  const error = (field: Field) => <p id={`calc-${field}-error`} role="alert" className="calc-error">{errorOf(field)}</p>;

  return (
    <>
      <div className={`${container} calc`}>
        <form onSubmit={(e) => e.preventDefault()} onBlur={() => setComplained(bad)}>
          <Switch name="units" legend="Units" value={form.units} onChange={changeUnits} options={[["us", "Pounds, feet"], ["metric", "Kilos, cm"]]} />
          <Switch name="sex" legend="Sex" value={form.sex} onChange={(sex) => update({ sex })} options={[["female", "Female"], ["male", "Male"], ["other", "Other"]]} />
          <div className="calc-pair">
            <div><label htmlFor="calc-age">Age</label>{input("age", "years", "age")}{error("age")}</div>
            <div><label htmlFor="calc-weight">Weight</label>{input("weight", us ? "lb" : "kg", "weight")}{error("weight")}</div>
          </div>
          <fieldset>
            <legend>Height</legend>
            {us ? <div className="calc-pair">{input("feet", "ft", "height", "Feet")}{input("inches", "in", "height", "Inches")}</div> : input("cm", "cm", "height", "Centimeters")}
            {error("height")}
          </fieldset>
          <div>
            <label htmlFor="calc-activity">Activity</label>
            <select id="calc-activity" value={form.activity} onChange={(e) => update({ activity: e.target.value })}>
              {ACTIVITIES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <Switch name="goal" legend="Weight goal" value={form.goal} onChange={(goal) => update({ goal })} options={[["lose", "Lose"], ["maintain", "Stay"], ["gain", "Gain"]]} />
        </form>

        <div className="calc-out">
          <h2>Calories a day</h2>
          <p className="calc-kcal">{result ? show(result.kcal) : "\u2013"}</p>
          <div className="calc-bar" aria-hidden>
            {split.map((share, i) => <i key={MACROS[i].name} style={{ flexGrow: share, background: MACROS[i].color }} />)}
          </div>
          <dl>
            {MACROS.map(({ name, color }, i) => (
              <div key={name}>
                <dt>{name} <span>{split[i]}%</span></dt>
                <dd style={{ color }}>{result ? `${result.grams[i]} g` : "\u2013"}</dd>
              </div>
            ))}
          </dl>
          {notes.length > 0 && <p className="calc-note">{notes.join(" ")}</p>}
          <button type="button" onClick={copy} disabled={!result} className="btn-main bg-accent text-on-accent">
            {copied === "yes" ? "Copied. Paste it to your client" : "Copy for client"}
          </button>
          {copied === "blocked" && (
            <textarea readOnly aria-label="Message for your client" value={message} ref={(box) => { box?.focus(); box?.select(); }} />
          )}
          <p role="status" className="sr-only">
            {copied === "yes" ? "Copied" : copied === "blocked" ? "Your browser blocked copying. The message is selected, so you can copy it yourself." : ""}
          </p>
        </div>
      </div>

      <section className={section}>
        <div className={container}>
          <SectionHeading title="The math, with these numbers" />
          <ol className="calc-math plain-list mt-12">
            <Step title="At rest" total={result?.rest} sum={result && `10 × ${show(person.kg, 1)} kg + 6.25 × ${show(person.cm, 1)} cm − 5 × ${show(person.age)} years ${signed(LAST[form.sex])}`}>
              What the body burns in a day of lying still. The formula is called Mifflin-St Jeor, and it comes from{" "}
              <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener noreferrer">a 1990 study of 498 adults</a>.
            </Step>
            <Step title="With activity" total={result?.active} sum={result && `${show(result.rest)} × ${form.activity}`}>
              Moving and training add to it. The more active the week, the bigger the multiplier.
            </Step>
            <Step
              title="For the goal"
              total={result?.kcal}
              sum={result && [change ? `${show(result.active)} ${signed(change)}${held ? ` = ${show(result.planned)}` : ""}` : held ? show(result.active) : "No change", held && `raised to ${show(result.kcal)}`].filter(Boolean).join(", ")}
            >
              {WHY[form.goal]}
            </Step>
            <Step title="Into macros" sum={`${split[0]}% protein, ${split[1]}% carbs, ${split[2]}% fat`}>
              Protein and carbs have 4 calories a gram, and fat has 9. That turns each share into grams.
            </Step>
          </ol>
        </div>
      </section>
    </>
  );
}

const MACROS = [
  { name: "Protein", color: "var(--protein)" },
  { name: "Carbs", color: "var(--carbs)" },
  { name: "Fat", color: "var(--fat)" },
];

function Switch<T extends string>({ name, legend, value, options, onChange }: { name: string; legend: string; value: T; options: [T, string][]; onChange: (value: T) => void }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="calc-switch">
        {options.map(([option, label]) => (
          <label key={option}>
            <input type="radio" name={`calc-${name}`} value={option} checked={value === option} onChange={() => onChange(option)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** `sum` is null while a field is missing */
function Step({ title, sum, total, children }: { title: string; sum: string | null; total?: number; children: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      <div>
        <p className="calc-sum">{sum ?? "Fill in the details above first."}</p>
        <p>{children}</p>
      </div>
      {total !== undefined && <b>{show(total)}</b>}
    </li>
  );
}
