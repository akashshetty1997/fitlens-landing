import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { AiStory } from "@/components/page-stories";
import { Phone } from "@/components/phone";
import { StoreBadges } from "@/components/store-badges";
import { pageOpenGraph } from "@/lib/site";

const path = "/ai-for-personal-trainers";
const title = "AI Assistant for Personal Trainers";
const description =
  "Ask the FitLens AI assistant how a client's week went, draft workout and meal plans, and turn PDF plans into editable ones. You review every draft before a client sees it.";
const updated = "2026-12-10";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

// Real Android screens with the sample client Maya Chen
const screens = [
  {
    src: "/screens/ai-assistant.webp",
    alt: "FitLens AI answering how a sample client's calories went this week, with a 7-day chart against her target",
    caption: "Ask about a client",
  },
  {
    src: "/screens/ai-charts.webp",
    alt: "A sample client's 7-day calories and macros and 30-day weight trend, drawn by the assistant",
    caption: "Her numbers, charted",
  },
  {
    src: "/screens/ai-chat.webp",
    alt: "A 3-day dumbbell workout plan drafted by the assistant for a sample client, ready to edit",
    caption: "A plan draft to edit",
  },
];

export default function AiForPersonalTrainersPage() {
  return (
    <PageShell
      story={<AiStory />}
      path={path}
      title={title}
      description={description}
      crumbs={[{ name: "AI assistant", path }]}
      eyebrow="FitLens AI assistant for personal trainers and coaches"
      heading={
        <>
          An AI assistant for the work{" "}
          <em className="not-italic text-accent-text">between sessions.</em>
        </>
      }
      intro={
        <>
          <p>
            The FitLens AI assistant reads the data your clients already log in
            FitLens AI: meals, targets, weight, workouts, and steps and sleep
            when they share them. Ask it a question and it answers with that
            client&apos;s numbers. Ask for a plan and it writes a draft for you
            to edit. Nothing reaches a client until you assign it.
          </p>
          <p className="mt-4">
            Part of FitLens AI for every trainer in the free pilot. On iPhone and Android.
          </p>
          <StoreBadges placement="ai-page" className="mt-5 justify-start!" />
        </>
      }
      updated={updated}
    >
      <div className="not-prose grid grid-cols-3 gap-3 sm:gap-6">
        {screens.map((screen) => (
          <figure key={screen.src} className="m-0">
            <div className="aspect-[1320/2868]">
              <Phone screen={screen} />
            </div>
            <figcaption className="mt-3 text-center text-sm text-ink-2">
              {screen.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-sm">Screens from the Android app with a sample client.</p>

      <h2>Check on a client without opening five screens</h2>
      <p>
        Before a session or a weekly check-in, ask &ldquo;How did Maya&apos;s
        week go?&rdquo; The assistant pulls her calories and protein against the
        targets you set, with a 7-day chart, her 30-day weight trend, the
        workouts she did or skipped, lifts that have stalled, and her steps and
        sleep if she shares them. Answers about food cite the logged meals they
        used, so you can open them and check.
      </p>
      <ul>
        <li>
          <strong>&ldquo;Who needs me today?&rdquo;</strong> A summary on request:
          clients who have gone quiet, who are under or over their targets,
          whose progress has stalled, and meals waiting for your review.
        </li>
        <li>
          <strong>&ldquo;What did she say about her knee?&rdquo;</strong> It
          searches your chat with that client over the last 12 months.
        </li>
        <li>
          <strong>&ldquo;Is she hitting protein?&rdquo;</strong> Daily calories,
          protein, carbs, fat and water for up to 14 days, against her targets.
        </li>
      </ul>

      <h2>Start a plan from a draft instead of a blank page</h2>
      <p>
        Ask for a workout plan and the assistant drafts one from the
        client&apos;s goal, equipment and injuries and the training days you ask for, using
        exercises from the FitLens AI library or your own. Ask for a meal plan
        and it drafts one meal, a day or a week that fits the client&apos;s
        calorie and macro targets and avoids their listed allergies. Change
        exercises, sets or meals by asking, or edit the plan yourself.
      </p>
      <p>
        The assistant proposes. You assign. If you change a draft after it was
        proposed, you review it again before it goes to the client. Meal plan
        numbers are estimates, and the assistant says so.
      </p>

      <h2>Bring the plans you already have</h2>
      <p>
        Attach a PDF of a workout program or a meal plan you already use (up to
        20 pages) and the assistant turns it into an editable plan in FitLens
        AI. Exercises it can&apos;t match to the library become your own custom
        exercises. The PDF is deleted once it has been read. This is the
        quickest way to move clients from PDFs and spreadsheets into the app.
      </p>

      <h2>What it won&apos;t do</h2>
      <ul>
        <li>
          Message your clients or change their plans, targets or meals on its
          own. Anything that reaches a client goes through you.
        </li>
        <li>
          Give medical advice. It doesn&apos;t diagnose or suggest medication
          doses, and points you to a physician or physiotherapist when
          something sounds medical. It takes extra care with very low calorie
          targets, signs of disordered eating, under-18s and pregnancy.
        </li>
        <li>
          Read data from clients who haven&apos;t agreed to it.
        </li>
      </ul>

      <h2>Your clients&apos; data</h2>
      <p>
        Each client chooses whether the assistant can use their data with you
        as their coach, and can switch it off in their settings at any time.
        The assistant runs on Anthropic&apos;s Claude API. Client data is not
        used to train AI models. Details are in the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>Where it fits in FitLens AI</h2>
      <p>
        The assistant works on top of the rest of the app: clients log meals
        with a photo and{" "}
        <Link href="/for-trainers">you check the nutrition numbers</Link>, follow
        the <Link href="/workout-plans">workout plans</Link> you assign, and
        chat with you. The more your clients log, the more useful its answers
        get. Coming from Trainerize? Read the{" "}
        <Link href="/compare/trainerize-alternative">
          FitLens AI and Trainerize comparison
        </Link>
        .
      </p>

      <h2>Common questions</h2>
      <h3>Will AI replace personal trainers?</h3>
      <p>
        Not this one. It finds numbers, summarises them and writes first drafts.
        Deciding what a client needs, and keeping them motivated, stays with you.
      </p>
      <h3>Can it change anything without my approval?</h3>
      <p>
        No. It can read your clients&apos; data and write drafts. Assigning a plan
        to a client always waits for you to confirm it, and it doesn&apos;t message
        clients.
      </p>
      <h3>Does the AI assistant cost extra?</h3>
      <p>
        No. During the pilot it&apos;s part of FitLens AI for every trainer, with
        up to 20 messages a day. Trainers in the pilot get up to 10 clients free
        and keep those 10 free clients after launch. Clients always use FitLens
        AI for free.
      </p>
      <h3>How is it different from ChatGPT?</h3>
      <p>
        A general chatbot only knows what you paste into it. The FitLens AI
        assistant reads what your clients have logged in FitLens AI, with their
        consent, and its drafts become plans in the app that you can assign.
      </p>
      <h3>Is it an AI coach for my clients?</h3>
      <p>
        No. This assistant works for you, the trainer. Your clients keep
        talking to you. Only people who use FitLens AI without a trainer get a
        separate helper for their own logs.
      </p>
      <h3>What if it gets something wrong?</h3>
      <p>
        Answers about food link to the meals they came from, so you can check
        them, and every plan is a draft you edit before assigning. Calorie and
        macro figures are estimates.
      </p>
      <h3>Is it on iPhone?</h3>
      <p>
        Yes. FitLens AI is on the App Store for iPhone and on Google Play for
        Android.
      </p>
    </PageShell>
  );
}
