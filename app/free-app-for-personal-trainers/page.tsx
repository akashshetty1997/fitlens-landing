import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { StoreBadges } from "@/components/store-badges";
import { SITE_URL, SUPPORT_EMAIL, pageOpenGraph } from "@/lib/site";

const path = "/free-app-for-personal-trainers";
const title = "Free App for Personal Trainers: Meals and Workouts, 10 Clients";
const description =
  "Coach up to 10 clients free with FitLens AI: client meal tracking and workout plans in one app. See how it compares with five other free plans for trainers.";
const updated = "2026-12-30";
const checked = "December 30, 2026";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

// Other apps: only what each maker's own page says (checked on `checked`).
// Recheck every row before changing that date.
const plans = [
  {
    name: "FitLens AI",
    clients: "10 during the pilot, kept after launch",
    food: "Included. Photo or typed description, with AI estimates of calories, protein, carbs and fat",
    workouts: "Included. Weekly or rotating plans, logged set by set",
    platforms: "iPhone and Android",
  },
  {
    name: "QuickCoach",
    href: "https://quickcoach.fit/",
    clients: "20",
    food: "Paid. Food search and meal photos are on the Pro plan",
    workouts: "Included. Unlimited programs",
    platforms: "Mobile and web",
  },
  {
    name: "FitPros.io",
    href: "https://fitpros.io/",
    clients: "Unlimited",
    food: "Not listed",
    workouts: "Included. Full program builder",
    platforms: "iPhone, Android and web",
  },
  {
    name: "IronLinked",
    href: "https://www.ironlinked.com/pricing",
    clients: "10",
    food: "Not stated. AI diet plans are listed",
    workouts: "Included. AI workout plans",
    platforms: "Not stated",
  },
  {
    name: "ABC Trainerize",
    href: "https://www.trainerize.com/pricing/",
    clients: "1",
    food: "Included. Basic meal and macro tracking",
    workouts: "Included",
    platforms: "iPhone, Android and web",
  },
  {
    name: "My PT Hub",
    href: "https://www.mypthub.net/pricing/",
    clients: "1",
    food: "Not stated. 10 nutrition plans are listed",
    workouts: "Up to 10 workouts",
    platforms: "iPhone and Android client app",
  },
];

const faqs = [
  {
    q: "Is there a free app for personal trainers to track client meals and workouts?",
    a: "Yes. FitLens AI is free for trainers coaching up to 10 clients during the trainer pilot. Clients log meals with a photo or a typed description and follow your workout plans set by set. It runs on iPhone and Android.",
  },
  {
    q: "Will my 10 clients stay free?",
    a: "Yes, if you join during the pilot. Pilot trainers keep up to 10 free clients after launch. Pricing for trainers who join after the pilot hasn't been set yet.",
  },
  {
    q: "Do my clients pay?",
    a: "No. Clients always use FitLens AI for free.",
  },
  {
    q: "What if I coach more than 10 clients?",
    a: `Email ${SUPPORT_EMAIL} and we'll add room for more during the pilot. If you already coach more than 10 and need a published price today, another app on this page may suit you better.`,
  },
  {
    q: "Is there a waitlist?",
    a: "No. Download FitLens AI from the App Store or Google Play, create a trainer account and share your trainer code with your clients.",
  },
];

export default function FreeAppForPersonalTrainersPage() {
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
      crumbs={[
        { name: "For trainers", path: "/for-trainers" },
        { name: "Free app for personal trainers", path },
      ]}
      eyebrow="Free plans for personal trainers compared"
      updated={updated}
      heading={
        <>
          A free app for personal trainers with{" "}
          <em className="not-italic text-accent-text">up to 10 clients.</em>
        </>
      }
      intro={
        <>
          <p>
            <strong>The short answer:</strong> FitLens AI is free for trainers
            coaching up to 10 clients during the trainer pilot, and pilot
            trainers keep those 10 free clients after launch. Clients log meals
            with a photo or a typed description, follow your workout plans set
            by set, and never pay. It runs on iPhone and Android.
          </p>
          <StoreBadges placement="free-app" className="mt-5 justify-start!" />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h2>What you get for free</h2>
      <ul>
        <li>
          <strong>Client meal tracking.</strong> Clients snap a photo or type
          what they ate. FitLens AI estimates calories, protein, carbs and fat,
          and you can <Link href="/for-trainers">correct and verify each meal</Link>.
        </li>
        <li>
          <strong>Workout plans.</strong> Build weekly or rotating plans from
          650+ exercises or your own, and{" "}
          <Link href="/workout-plans">see every session set by set</Link>.
        </li>
        <li>
          <strong>A daily list of who needs you.</strong> Clients who stopped
          logging or missed their targets come first.
        </li>
        <li>
          <strong>Targets, weight, tasks and chat</strong> for each client, in
          the same app.
        </li>
        <li>
          <strong>An AI assistant for the trainer.</strong>{" "}
          <Link href="/ai-for-personal-trainers">Ask how a client&apos;s week went</Link>,
          with up to 20 messages a day.
        </li>
      </ul>

      <h2>Free plans for personal trainers compared</h2>
      <p className="text-sm">
        We make FitLens AI. The details for every other app come from its
        maker&apos;s own page, checked on {checked} and linked in the table.
        &ldquo;Not listed&rdquo; and &ldquo;not stated&rdquo; mean that page
        doesn&apos;t say. We left out free plans we couldn&apos;t confirm.
        Plans change, so check before you decide.
      </p>
      <table>
        <thead>
          <tr>
            <th>App</th>
            <th>Free clients</th>
            <th>Client food logging on the free plan</th>
            <th>Workout plans on the free plan</th>
            <th>Runs on</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.name}>
              <td>
                <strong>
                  {p.href ? (
                    <a href={p.href} rel="nofollow noopener" target="_blank">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </strong>
              </td>
              <td>{p.clients}</td>
              <td>{p.food}</td>
              <td>{p.workouts}</td>
              <td>{p.platforms}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Which one fits you</h2>
      <ul>
        <li>
          <strong>Up to 10 clients, meals and workouts together:</strong>{" "}
          FitLens AI.
        </li>
        <li>
          <strong>11 to 20 clients, mostly workouts:</strong> QuickCoach gives
          you more free clients. Food logging is on its paid plan.
        </li>
        <li>
          <strong>More than 20 clients, no food logging:</strong> FitPros.io
          lists unlimited clients on its free plan.
        </li>
        <li>
          <strong>You plan at a desk:</strong> choose an app with a web version.
          FitLens AI doesn&apos;t have a web dashboard.
        </li>
      </ul>

      <h2>Limits to know about</h2>
      <ul>
        <li>The 10 free clients are pilot terms. Later pricing hasn&apos;t been set.</li>
        <li>No web dashboard, client payments or booking.</li>
        <li>
          Calories and macros from a photo are estimates.{" "}
          <Link href="/guides/ai-calorie-counter-accuracy">
            See where photo estimates go wrong
          </Link>
          .
        </li>
        <li>FitLens AI is new and has no public reviews yet.</li>
      </ul>

      <h2>Start in three steps</h2>
      <ol>
        <li>Download FitLens AI and create a trainer account.</li>
        <li>Share your trainer code. Try it with one or two clients first.</li>
        <li>Set their targets and assign a workout plan.</li>
      </ol>
      <p>
        Not ready for an app? Use our{" "}
        <Link href="/guides/personal-trainer-client-tracker">
          free client tracker spreadsheet
        </Link>
        . Moving from Trainerize? Read the{" "}
        <Link href="/compare/trainerize-alternative">full comparison</Link>.
      </p>

      <h2>Common questions</h2>
      {faqs.map(({ q, a }) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </PageShell>
  );
}
