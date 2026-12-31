import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { mealPlanScenes } from "@/components/page-scenes";
import { pageOpenGraph } from "@/lib/cards";
import { SITE_URL } from "@/lib/site";
import { FAQS, answerId } from "@/lib/faqs";

const path = "/meal-plan-app-for-personal-trainers";
const title = "Meal Plan App for Personal Trainers and Coaches";
const description =
  "Write a meal plan once and share it with every client it suits. One meal, a day or a week, with calories and macros on each meal. Free for up to 5 clients.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

const faqs = FAQS["/meal-plan-app-for-personal-trainers"];

export default function MealPlanAppPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <PageShell
      path={path}
      title={title}
      description={description}
      updated="2026-12-31"
      crumbs={[
        { name: "For trainers", path: "/for-trainers" },
        { name: "Meal plan app", path },
      ]}
      placement="meal-plans"
      scenes={mealPlanScenes}
      end={{
        lines: ["Write it tonight.", "They cook tomorrow."],
        body: "Your first plan can be one dinner. It costs you and your client nothing.",
      }}
      open={{
        look: "on-paper",
        left: ["A meal", "plan app"],
        right: ["for personal", "trainers."],
        phone: "t-plans-u",
        kind: "Meal plans for your clients",
        lead: "Write a plan once. Share it with every client it suits. Free for up to 5 clients.",
      }}
      intro={
        <p>
          FitLens AI is a meal plan app for personal trainers and online coaches. You write anything from a single meal to a
          whole week, with calories, protein, carbs and fat on every meal. Your client opens it on their phone and logs what
          they really ate, so you can see the plan and the plate in one place.
        </p>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <h2>How to make a meal plan for a client</h2>
      <ol>
        <li>
          <strong>Set their targets.</strong> Calories, protein, carbs and fat for this client. You can type them, or let
          FitLens AI work them out from their height, weight, age and goal.
        </li>
        <li>
          <strong>Pick the size.</strong> A day holds one to six meals.
        </li>
        <li>
          <strong>Add the meals.</strong> Give each one its name, calories and macros. In a week plan, copy a day you like
          to the other days.
        </li>
        <li>
          <strong>Share it.</strong> Send it to one client or to all of them. It opens in their app, ready to follow.
        </li>
      </ol>

      <h2>What a plan can hold</h2>
      <ul>
        <li>
          <strong>Macros that add up.</strong> Every meal shows its calories, protein, carbs and fat, and so does the plan.
        </li>
        <li>
          <strong>Recipes and photos.</strong> Write your own, or let AI write the recipe and make a picture for each meal.
        </li>
        <li>
          <strong>A cover and a note.</strong> Add your own photo and tell the client what matters this week.
        </li>
        <li>
          <strong>Your library.</strong> Every plan stays in one list, so next month&apos;s client starts from a plan you
          already trust.
        </li>
      </ul>

      <h2>Start from a draft, or from a PDF</h2>
      <p>
        Not in the mood for a blank page? Ask the{" "}
        <Link href="/ai-for-personal-trainers">FitLens AI assistant for trainers</Link> to write a first version. It
        works from the client&apos;s targets and avoids the allergies you have listed. You change what you like. Nothing
        reaches the client until you share it.
      </p>
      <p>
        Already have plans in PDFs? Attach one, up to 20 pages, and it becomes a plan you can edit and use again.
      </p>

      <h2>A PDF, a spreadsheet or an app?</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>PDF</th>
            <th>Spreadsheet</th>
            <th>FitLens AI</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Change one meal</strong></td>
            <td>Edit the file and send it again</td>
            <td>Edit the cell, then tell the client</td>
            <td>Edit the plan, and it changes in their app</td>
          </tr>
          <tr>
            <td><strong>Use it for someone else</strong></td>
            <td>Copy the file</td>
            <td>Copy the sheet</td>
            <td>Tick their name</td>
          </tr>
          <tr>
            <td><strong>See what they ate</strong></td>
            <td>Ask for photos</td>
            <td>They type it in</td>
            <td>They tap a meal or take a photo</td>
          </tr>
          <tr>
            <td><strong>Works without an app</strong></td>
            <td>Yes</td>
            <td>Yes</td>
            <td>No, the client needs the free app</td>
          </tr>
        </tbody>
      </table>
      <p>
        If your clients are happy with a file, a file is fine. Our free{" "}
        <Link href="/guides/personal-trainer-client-tracker">client tracker spreadsheet</Link> has a tab for calorie and
        macro targets.
      </p>

      <h2>Can personal trainers give meal plans?</h2>
      <p>
        It depends on where you work and what you are certified for. Many trainers share general healthy eating advice and
        example meals. A plan to treat or manage a medical condition is a job for a registered dietitian or a doctor.
        Some states and countries have their own rules, so check yours, your certification and your insurance.
      </p>
      <p>
        If a client is pregnant, under 18, has an eating disorder or takes medicine that affects food, send them to a
        professional first. FitLens AI gives estimates for general wellness, not medical advice.
      </p>

      <h2>After the plan: see what they ate</h2>
      <p>
        A plan only helps if someone follows it. When a client logs a meal, it lands with you, next to their targets. You
        can check it, fix a number or leave a note. Read{" "}
        <Link href="/guides/track-client-nutrition">how to track your clients&apos; nutrition</Link>, or see{" "}
        <Link href="/for-trainers">nutrition tracking for personal trainers</Link>. Training plans work the same way: see{" "}
        <Link href="/workout-plans">workout plans</Link>.
      </p>

      <h2>Common questions</h2>
      {faqs.map(({ q, a }) => (
        <div key={q}>
          <h3 id={answerId(q)} className="scroll-mt-28">{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </PageShell>
  );
}
