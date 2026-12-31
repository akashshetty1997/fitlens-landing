import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { TrainersStory } from "@/components/page-stories";
import { Phone } from "@/components/phone";
import { StoreBadges } from "@/components/store-badges";

const path = "/for-trainers";
const title = "Nutrition Tracking App for Personal Trainers and Coaches";
const description =
  "A nutrition tracking app for personal trainers and online coaches. Clients photograph their meals, AI estimates calories and macros, and you check and correct the numbers. Free for up to 5 clients.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

// iPhone dark-mode screens (1206 x 2622); the scroll story above shows the meal log and the Summary
const ios = (file: string, alt: string, caption: string) => ({ src: `/screens/ios/${file}.webp`, alt, caption, width: 1206, height: 2622 });
const screens = [
  ios("client-detail", "Client page with meals to review, adherence, meals logged and weight change this week", "Client snapshot"),
  ios("meal-review", "Trainer's meal review: the client's meal photo with calories, protein, carbs and fat to check and edit", "Check and correct"),
  ios("ai-assistant", "FitLens AI assistant answering how a client's week went, with training, nutrition and weight", "FitLens AI assistant"),
  ios("meal-plans", "Meal plan library with full-day plans shared with clients", "Meal plans"),
];

export default function ForTrainersPage() {
  return (
    <PageShell
      story={<TrainersStory />}
      path={path}
      title={title}
      description={description}
      crumbs={[{ name: "For trainers", path }]}
      eyebrow="For personal trainers and online coaches"
      heading={
        <>
          Nutrition tracking for{" "}
          <em className="not-italic text-accent-text">personal trainers and coaches.</em>
        </>
      }
      intro={
        <>
          <p>
            FitLens AI is a nutrition tracking app for personal trainers and
            online coaches that shows you what your clients actually eat.
            Clients snap a photo of each meal or type a one-line description,
            FitLens AI estimates the calories, protein, carbs and fat, and you
            check the numbers. Every meal lands on your dashboard with a daily
            list of the clients who need you most.
          </p>
          <p className="mt-4">
            Free for up to 5 clients. On iPhone and Android.
          </p>
          <StoreBadges trainers placement="for-trainers" className="mt-5 justify-start!" />
        </>
      }
    >
      {/* Phones: a swipeable row of full-size phones. sm and up: four in a row. */}
      <div className="not-prose -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0">
        {screens.map((screen) => (
          <figure key={screen.src} className="m-0 w-[62vw] max-w-[250px] shrink-0 snap-center sm:w-auto sm:max-w-none">
            <Phone screen={screen} sizes="(min-width: 640px) 200px, 62vw" />
            <figcaption className="mt-3 text-center text-sm text-ink-2">
              {screen.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <h2>The problem: you coach nutrition blind</h2>
      <p>
        Workouts happen in front of you. Meals happen everywhere else. Most
        trainers piece nutrition together from food diaries, screenshots of
        calorie apps and messages like &ldquo;ate pretty well this week&rdquo;.
        It&apos;s slow to review, easy for clients to stop doing, and you
        usually find out a client has drifted weeks after it started.
      </p>
      <p>
        FitLens AI fixes the two things that break nutrition coaching:{" "}
        <strong>clients stop logging</strong> because it&apos;s tedious, and{" "}
        <strong>trainers can&apos;t see the data</strong> without chasing it.
        Instead of opening each client&apos;s chat to ask what they ate, you
        open one list of the clients who need a message today.
      </p>

      <h2>How it works</h2>
      <ol>
        <li>
          <strong>Clients log in seconds.</strong> A photo of the plate, a short
          text description, or both. No weighing, no database searches.
        </li>
        <li>
          <strong>AI breaks the meal down.</strong> FitLens AI estimates calories,
          protein, carbs and fat ingredient by ingredient and gives each
          estimate a confidence score.
        </li>
        <li>
          <strong>You check it and coach from it.</strong> Every client&apos;s
          meals, targets and adherence in one place, plus a prioritised list of
          who needs attention today. Correct any estimate the AI got wrong.
        </li>
      </ol>

      <h2>AI nutrition tracking you can correct</h2>
      <p>
        An AI estimate is a starting point, so the final numbers are yours.
        Open any meal from a client&apos;s profile to see the photo, the
        calories and macros FitLens AI counted, and how confident it was. If
        the portion looks bigger than the AI thought, edit the calories,
        protein, carbs or fat, add a note for your client, and mark the meal
        verified. Meals still waiting for your review show up in your
        attention queue, so none slip past.
      </p>

      <h2>Ask the FitLens AI assistant about a client</h2>
      <p>
        Ask how a client&apos;s week went and get their calories and protein
        against the targets you set, with a 7-day chart, plus their weight
        trend and the workouts they did or skipped. The assistant also drafts
        meal plans and workout plans from the client&apos;s profile, and turns
        a PDF of a plan you already use into an editable plan. You edit every
        draft, and nothing reaches a client until you assign it.
      </p>
      <p>
        Clients choose whether the assistant can use their data, and can
        switch it off in their settings at any time. See{" "}
        <Link href="/ai-for-personal-trainers">
          what the AI assistant does for personal trainers
        </Link>
        .
      </p>

      <h2>A meal plan app for trainers</h2>
      <p>
        Write a meal plan once and use it for every client it suits. Build a
        single meal or a full day, set the calories, protein, carbs and fat,
        and share it with as many clients as you like. Clients see your plan in
        their app, follow it, and log what they actually ate with a photo, so
        you can compare the plan with the plate without asking for screenshots.
      </p>
      <ul>
        <li>
          <strong>Reusable plans.</strong> One plan library for all your
          clients, instead of rewriting the same PDF for each one.
        </li>
        <li>
          <strong>Macros on every meal.</strong> Each meal and each day shows
          its calories and macros, so a plan matches the targets you set.
        </li>
        <li>
          <strong>Plan and reality side by side.</strong> Logged meals land on
          your dashboard next to the client&apos;s targets.
        </li>
      </ul>

      <h2>What you get as the trainer</h2>
      <ul>
        <li>
          <strong>Daily attention queue.</strong> Clients who have stopped
          logging, keep missing protein or are well over target rise to the top,
          so you spend your time where it matters.
        </li>
        <li>
          <strong>Client snapshots.</strong> 7-day adherence, weight trend,
          targets, notes and meals awaiting your review on one screen.
        </li>
        <li>
          <strong>Meal review.</strong> See each logged meal with its photo,
          macros and AI confidence, correct the numbers, and mark it verified.
        </li>
        <li>
          <strong>Workout plans.</strong> Build weekly or rotating plans from
          more than 650 exercises (or your own), with sets, reps, weight, rest
          and your own demo video on any exercise. Share a plan with any
          client and see every session they log, set by set.{" "}
          <Link href="/workout-plans">How workout plans work</Link>.
        </li>
        <li>
          <strong>Shared tasks.</strong> Habits and to-dos that you or your
          client can add, like a daily step goal or &ldquo;check my squat
          form&rdquo;, ticked off in the app or right in chat.
        </li>
        <li>
          <strong>Targets per client.</strong> Set calorie and macro targets
          that FitLens AI tracks against every day.
        </li>
        <li>
          <strong>Your own squad and chat.</strong> A private group feed for
          your clients, plus direct messages. Report and block are built in.
        </li>
        <li>
          <strong>Easy onboarding.</strong> Clients join your roster with your
          trainer code.
        </li>
      </ul>

      <h2>What your clients get</h2>
      <ul>
        <li>The fastest way to log a meal: a photo or a sentence.</li>
        <li>
          A daily ring for calories, macros and water, so they always know where
          they stand.
        </li>
        <li>Meal plans from you, ready to follow.</li>
        <li>
          Your workout plans, one set at a time, with a rest timer and their
          weights and reps logged as they go.
        </li>
        <li>Weight tracking with trends, not just daily numbers.</li>
        <li>A squad that keeps them accountable, and a direct line to you.</li>
      </ul>
      <p>
        Clients always use FitLens AI for free. The easier logging is, the more of
        their week you actually see. To pick a method, compare{" "}
        <Link href="/guides/food-diary-vs-photo-logging">
          food diaries and photo logging
        </Link>
        ; for a coaching routine built around it, read{" "}
        <Link href="/guides/track-client-nutrition">
          how to track your clients&apos; nutrition
        </Link>
        .
      </p>

      <h2>What AI meal photos cost on other coaching apps</h2>
      <p>
        Several coaching platforms now offer AI calorie and macro estimates
        from a meal photo. How you pay for it differs:
      </p>
      <table>
        <thead>
          <tr>
            <th>App</th>
            <th>AI estimates from a meal photo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>FitLens AI</td>
            <td>
              Included. Free for up to 5 clients, and clients always
              use it free.
            </td>
          </tr>
          <tr>
            <td>ABC Trainerize</td>
            <td>
              Part of the{" "}
              <a href="https://www.trainerize.com/fitmetrics/" rel="nofollow noopener" target="_blank">
                FitMetrics add-on
              </a>
              : $149 a month plus $0.10 per AI action (analysing a meal photo
              is one), added to a paid plan.
            </td>
          </tr>
          <tr>
            <td>Everfit</td>
            <td>
              <a href="https://help.everfit.io/en/articles/13557020-enable-macrosnap-for-your-clients" rel="nofollow noopener" target="_blank">
                MacroSnap
              </a>
              : the coach buys a licence per client (price not published), or
              the client pays $7.99 a month or $29.99 a year.
            </td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm">
        Checked on December 10, 2026 on each company&apos;s own pages. Prices
        change, so check the links before you decide. Both are larger
        platforms with features FitLens AI doesn&apos;t have, such as
        payments. See the full{" "}
        <Link href="/compare/trainerize-alternative">FitLens AI and Trainerize comparison</Link>.
      </p>

      <h2>Is FitLens AI right for you?</h2>
      <table>
        <thead>
          <tr>
            <th>FitLens AI is a good fit if…</th>
            <th>Consider another tool if…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>You coach nutrition and training together</td>
            <td>You need advanced periodisation and program-design tools</td>
          </tr>
          <tr>
            <td>
              Your clients won&apos;t stick with weighing and searching foods
            </td>
            <td>
              Clients need gram-precise tracking for a medical or competition
              reason
            </td>
          </tr>
          <tr>
            <td>You want to see meals without chasing screenshots</td>
            <td>
              You want one platform that also runs payments and scheduling
            </td>
          </tr>
          <tr>
            <td>You coach in person, online, or both</td>
            <td>
              You need the app branded with your own logo and colours
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Not ready to move clients to an app? Start with the free{" "}
        <Link href="/guides/personal-trainer-client-tracker">
          client tracker spreadsheet
        </Link>{" "}
        for Excel or Google Sheets.
      </p>
      <h2>A note on accuracy</h2>
      <p>
        Photo-based nutrition estimates are best at everyday plated meals and at
        showing trends over a week. They are less reliable for hidden oils,
        sauces and mixed dishes, which is why FitLens AI shows clients every
        ingredient it counted, lets them add a short note, and lets you
        correct the numbers. FitLens AI provides estimates
        for coaching and general wellness, not medical advice. More detail in{" "}
        <Link href="/guides/ai-calorie-counter-accuracy">
          how accurate AI calorie counters are
        </Link>
        .
      </p>

      <h2>Works however you coach</h2>
      <ul>
        <li>
          <strong>In-person trainers:</strong> see what clients ate between sessions, and open each session knowing
          whether last week&apos;s nutrition supported the training.
        </li>
        <li>
          <strong>Online coaches:</strong> replace weekly food-diary check-ins with a dashboard that updates as clients
          eat, and message clients the same day something slips.
        </li>
        <li>
          <strong>Trainers who also coach nutrition:</strong> one app for training and nutrition, instead of a
          workout app plus a separate food tracker your clients have to keep up with.
        </li>
        <li>
          <strong>Hybrid coaches:</strong> keep one view of every client&apos;s nutrition, whether you see them weekly or
          monthly.
        </li>
      </ul>

      <h2>Get started in three steps</h2>
      <ol>
        <li>
          <strong>Download FitLens AI</strong> and create a trainer account. That puts you in the free pilot.
        </li>
        <li>
          <strong>Share your trainer code.</strong> Clients download FitLens AI, enter the code, and appear in your roster
          and your squad.
        </li>
        <li>
          <strong>Set targets and share a meal plan.</strong> Give each client a calorie and protein target, share a
          plan if you use one, and their meals start arriving on your dashboard.
        </li>
      </ol>

      <h2>Common questions</h2>
      <h3>Do my clients need to pay?</h3>
      <p>No. Clients always use FitLens AI for free.</p>
      <h3>Can clients log without a photo?</h3>
      <p>
        Yes. A short text description (&ldquo;two eggs, toast with butter, black coffee&rdquo;) works too, and adding a
        note to a photo improves the estimate.
      </p>
      <h3>Can I review or correct what the AI estimated?</h3>
      <p>
        Yes. Each meal shows you the photo, the AI&apos;s calories and macros and its confidence score. Edit calories,
        protein, carbs or fat, add a note for your client, and mark the meal verified.
      </p>
      <h3>Does the AI assistant cost extra?</h3>
      <p>
        No. During the pilot the FitLens AI assistant is part of the app for every trainer, with a daily message limit.
      </p>
      <h3>Is FitLens AI on iPhone?</h3>
      <p>
        Yes. FitLens AI is on the App Store for iPhone and on Google Play for Android, for trainers and clients.
      </p>
      <h3>Is my clients&apos; data private?</h3>
      <p>
        Client data is never sold, used for advertising or used to train AI models, and clients can delete their account
        at any time. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>Pricing</h2>
      <p>
        Trainers coach <strong>up to 5 clients free</strong>, and clients always
        use it for free. Early trainers who were given 10 free clients keep them.
        Paid plans haven&apos;t been announced yet. Coaching more than 5? Email contact@usefitlens.com and
        we&apos;ll add room for more. See how this{" "}
        <Link href="/free-app-for-personal-trainers">
          compares with other free apps for personal trainers
        </Link>
        .
      </p>
      <StoreBadges trainers placement="for-trainers-pricing" className="justify-start!" />
    </PageShell>
  );
}
