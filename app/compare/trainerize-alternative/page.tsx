import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph, SITE_URL } from "@/lib/site";
import { PageShell } from "@/components/page-shell";
import { Phone } from "@/components/phone";
import { StoreBadges } from "@/components/store-badges";

const path = "/compare/trainerize-alternative";
const title = "Trainerize Alternative for Personal Trainers and Coaches";
const description =
  "FitLens AI and ABC Trainerize compared for personal trainers: AI meal photos, the AI assistant, workouts, platforms and what each costs, from official pages checked December 10, 2026.";
// Trainerize facts: docs/marketing/research/trainerize-2026-12-10.md (official pages only)
const updated = "2026-12-30";
const checked = "December 10, 2026";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

const src = {
  pricing: "https://www.trainerize.com/pricing/",
  fitmetrics: "https://www.trainerize.com/fitmetrics/",
  nutrition: "https://www.trainerize.com/features/nutrition/",
  business: "https://www.trainerize.com/features/business/",
  integrations: "https://www.trainerize.com/integrations/",
  trainers: "https://www.trainerize.com/independent-trainers/",
  home: "https://www.trainerize.com/",
  blog: "https://www.trainerize.com/blog/top-trainerize-alternatives-and-competitors-for-2026/",
  ios: "https://apps.apple.com/us/app/id516851502",
};

function Src({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} rel="nofollow noopener" target="_blank">
      {children}
    </a>
  );
}

const screens = [
  {
    src: "/screens/hd/meal-review.webp",
    alt: "Trainer's meal review in FitLens AI: AI confidence, editable calories and macros, a note for the client and a Verify button",
    caption: "AI meal estimate, checked by you",
  },
  {
    src: "/screens/ai-assistant.webp",
    alt: "FitLens AI assistant answering how a sample client's calories went this week, with a 7-day chart against her target",
    caption: "Ask about a client",
  },
  {
    src: "/screens/trainer-dashboard.webp",
    alt: "FitLens AI trainer dashboard with a prioritised list of clients who need attention",
    caption: "Who needs you today",
  },
];

const faqs = [
  {
    q: "Is Trainerize free?",
    a: "Trainerize has a permanent free plan for one coaching client, and a 30-day trial with unlimited clients and no credit card. After the trial the account goes back to the free plan. Add-ons are not part of the trial.",
  },
  {
    q: "Is FitLens AI free?",
    a: "Trainers who join the pilot coach up to 10 clients free and keep those 10 free clients after launch. Clients always use FitLens AI for free. Pricing for trainers who join after the pilot hasn't been set yet.",
  },
  {
    q: "Does Trainerize have AI meal photo tracking?",
    a: "Yes, through FitMetrics, an add-on for paid plans: $149 a month plus $0.10 per AI action, and analysing a meal photo is one action. Every Trainerize plan includes a photo food journal, which is a visual log without AI estimates.",
  },
  {
    q: "Is FitLens AI on iPhone?",
    a: "Yes. FitLens AI is on the App Store for iPhone and on Google Play for Android. Trainerize is on iPhone, Android and the web.",
  },
  {
    q: "Can FitLens AI take client payments or bookings?",
    a: "No. FitLens AI has no payments, session booking or class scheduling. Trainerize offers those in its Business add-on.",
  },
  {
    q: "Can I move my Trainerize programs to FitLens AI?",
    a: "There is no direct import from Trainerize. If you have a program or meal plan as a PDF, the FitLens AI assistant turns it into an editable plan (up to 20 pages). Clients join with your trainer code.",
  },
  {
    q: "Is FitLens AI cheaper than Trainerize?",
    a: "For up to 10 clients during the pilot, FitLens AI costs nothing, AI meal photos included. Beyond the pilot terms, FitLens AI pricing isn't public yet, so a fair comparison at 20 or 50 clients isn't possible today.",
  },
];

export default function TrainerizeAlternativePage() {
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
        { name: "Trainerize alternative", path },
      ]}
      eyebrow="FitLens AI and ABC Trainerize compared"
      updated={updated}
      heading={
        <>
          A Trainerize alternative for coaching{" "}
          <em className="not-italic text-accent-text">what clients eat.</em>
        </>
      }
      intro={
        <>
          <p>
            <strong>The short answer:</strong> ABC Trainerize is an all-in-one
            platform for trainers, studios and gyms, with workouts, nutrition,
            payments, scheduling and branded apps on iPhone, Android and the
            web. FitLens AI is a smaller, phone-only coaching app built around
            what clients eat and train between sessions. AI meal estimates and
            an AI assistant are included. If you need payments, booking or a
            web dashboard, Trainerize fits better. If you want to see and correct
            your clients&apos; nutrition without paying for add-ons, FitLens AI
            is worth a look.
          </p>
          <p className="mt-4">
            Free for up to 10 clients during the trainer pilot. On iPhone and Android.
          </p>
          <StoreBadges placement="trainerize-alt" className="mt-5 justify-start!" />
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <p className="text-sm">
        We make FitLens AI. Every Trainerize detail below comes from
        Trainerize&apos;s own pages and App Store listing, checked on {checked},
        and links to its source. Prices are in US dollars, monthly billing
        unless we say otherwise. Check the links before you decide: features and
        prices change.
      </p>

      <h2>At a glance</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>FitLens AI</th>
            <th>ABC Trainerize</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Built for</strong></td>
            <td>Independent personal trainers and online coaches</td>
            <td>
              Independent trainers, studios and gyms, clubs and franchises,
              enterprise (<Src href={src.home}>Trainerize</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Platforms</strong></td>
            <td>
              iPhone (App Store) and Android (Google Play). No web dashboard:
              trainers and clients use the phone app.
            </td>
            <td>
              iPhone, Android and web, plus an Apple Watch app (
              <Src href={src.trainers}>Trainerize</Src>,{" "}
              <Src href={src.ios}>App Store</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Free option</strong></td>
            <td>Up to 10 clients free during the pilot, kept after launch</td>
            <td>
              1 client free, forever; 30-day trial with unlimited clients (
              <Src href={src.pricing}>pricing</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Food logging</strong></td>
            <td>
              Photo or a typed description. AI estimates calories, protein,
              carbs and fat with a confidence score. No barcode scanning yet.
            </td>
            <td>
              USDA-verified food data, barcode scanning, macros and a photo food
              journal on every plan; MyFitnessPal sync (
              <Src href={src.nutrition}>nutrition</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>AI meal photo estimates</strong></td>
            <td>Included. You check and correct each meal, then verify it.</td>
            <td>
              FitMetrics add-on: $149 a month + $0.10 per AI action (
              <Src href={src.fitmetrics}>FitMetrics</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>AI for the coach</strong></td>
            <td>
              The FitLens AI assistant, included: answers questions about a
              client from their logs and drafts workout and meal plans you
              assign
            </td>
            <td>
              AI Workout Builder from the Grow plan (
              <Src href={src.trainers}>Trainerize</Src>); FitMetrics drafts
              check-in replies, which you review by default
            </td>
          </tr>
          <tr>
            <td><strong>Import existing plans</strong></td>
            <td>A PDF workout or meal plan becomes an editable plan</td>
            <td>Not covered on the pages we checked</td>
          </tr>
          <tr>
            <td><strong>Meal plans</strong></td>
            <td>Single meals, full days or whole weeks, included</td>
            <td>
              Meal planners and recipes in the Advanced Nutrition add-on: $20 a
              month (Grow to Pro 15) or $45 (Pro 30 and up) (
              <Src href={src.pricing}>pricing</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Workouts</strong></td>
            <td>
              Plan builder with 650+ exercises, your own exercises and demo
              videos, set-by-set logging
            </td>
            <td>Program builder, habits, groups and challenges</td>
          </tr>
          <tr>
            <td><strong>Who needs you</strong></td>
            <td>A daily list of clients who stopped logging or missed targets</td>
            <td>
              Scheduled check-ins and forms; a compliance dashboard in FitMetrics
            </td>
          </tr>
          <tr>
            <td><strong>Wearables</strong></td>
            <td>Steps and sleep from Apple Health and Health Connect</td>
            <td>
              Apple Health, Health Connect, Apple Watch, Garmin, Fitbit,
              Withings (<Src href={src.integrations}>integrations</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Payments and booking</strong></td>
            <td>Not offered</td>
            <td>
              Business add-on, $25 a month: payments, scheduling, live group
              workouts, automations (<Src href={src.business}>Business</Src>)
            </td>
          </tr>
          <tr>
            <td><strong>Your own branded app</strong></td>
            <td>Not offered</td>
            <td>$169 one-time setup on Pro (<Src href={src.pricing}>pricing</Src>)</td>
          </tr>
        </tbody>
      </table>

      <div className="not-prose my-10 grid grid-cols-3 gap-3 sm:gap-5">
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

      <h2>What each costs</h2>
      <p>
        Trainerize prices by the number of clients: Grow from $10 a month for 2
        clients, Pro from $25 a month for 5 clients up to $135 for 50, and
        Studio Plus from $275 a month. Annual billing saves 10% (
        <Src href={src.pricing}>pricing</Src>). Trainerize publishes its own
        totals with the Advanced Nutrition and Business add-ons (
        <Src href={src.blog}>Trainerize blog</Src>):
      </p>
      <table>
        <thead>
          <tr>
            <th>Clients</th>
            <th>ABC Trainerize: plan + Advanced Nutrition + Business</th>
            <th>FitLens AI</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>5</td>
            <td>$70 a month</td>
            <td>$0 during the pilot</td>
          </tr>
          <tr>
            <td>20</td>
            <td>$149 a month</td>
            <td>Not public yet: the pilot covers 10 clients</td>
          </tr>
          <tr>
            <td>50</td>
            <td>$205 a month</td>
            <td>Not public yet</td>
          </tr>
        </tbody>
      </table>
      <p>
        AI meal photo estimates on Trainerize come on top, through FitMetrics:
        $149 a month plus $0.10 per AI action, and analysing a meal photo is one
        action (<Src href={src.fitmetrics}>FitMetrics</Src>). As an example
        with those published rates, 10 clients who each photograph 3 meals a
        day make about 900 photos a month: $90 in AI actions plus the $149 base.
        On FitLens AI, meal photo estimates are part of the app, with no
        per-photo charge.
      </p>
      <p>
        Trainers who join the FitLens AI pilot get up to 10 clients free and
        keep those 10 after launch. Clients always use it for free. Pricing for
        trainers who join after the pilot hasn&apos;t been set yet, so we
        don&apos;t compare prices above 10 clients.
      </p>

      <h2>Where Trainerize is stronger</h2>
      <ul>
        <li>
          <strong>It runs the whole business.</strong> Payments, appointment and
          class scheduling, live group workouts and automations, in the Business
          add-on.
        </li>
        <li>
          <strong>More platforms.</strong> iPhone, Android, web and Apple Watch.
          FitLens AI is on iPhone and Android only.
        </li>
        <li>
          <strong>Wearables and food apps.</strong> Garmin, Fitbit, Withings
          and a MyFitnessPal sync, where FitLens AI only reads steps and sleep
          from Apple Health and Health Connect.
        </li>
        <li>
          <strong>Your own app.</strong> A branded app with your logo, from a
          $169 setup on Pro.
        </li>
        <li>
          <strong>Studios and gyms.</strong> Plans for 500 members and more,
          multiple locations and integrations with gym software.
        </li>
        <li>
          <strong>A long track record.</strong> The iPhone app has a 4.9 rating
          from 70,228 ratings (<Src href={src.ios}>App Store</Src>). FitLens AI
          is new and has no public reviews yet.
        </li>
      </ul>

      <h2>Where FitLens AI is different</h2>
      <ul>
        <li>
          <strong>AI nutrition you can correct, included.</strong> Clients log a
          meal with a photo or a sentence. You see the
          photo, the AI&apos;s confidence and the numbers, and you{" "}
          <Link href="/for-trainers">correct and verify each meal</Link>.
        </li>
        <li>
          <strong>An AI assistant for the coach.</strong> Ask how a client&apos;s
          week went and get their calories, protein, weight and workouts with a
          chart. Ask for a workout or meal plan and get a draft to edit. Nothing
          reaches a client until you assign it.{" "}
          <Link href="/ai-for-personal-trainers">What the assistant does</Link>.
        </li>
        <li>
          <strong>Plans you already have.</strong> Attach a PDF program or meal
          plan (up to 20 pages) and it becomes an editable plan.
        </li>
        <li>
          <strong>A daily list of who needs you.</strong> Clients who stopped
          logging or missed their targets, ranked, on your dashboard.
        </li>
        <li>
          <strong>Free for 10 clients during the pilot</strong>, with AI meal
          estimates and the assistant (up to 20 messages a day) included.
        </li>
      </ul>

      <h2>Which one fits you</h2>
      <table>
        <thead>
          <tr>
            <th>Choose Trainerize if…</th>
            <th>Consider FitLens AI if…</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>You want payments, booking and classes in the same app</td>
            <td>You handle payments elsewhere and want nutrition in view</td>
          </tr>
          <tr>
            <td>You run a studio or gym, or want your own branded app</td>
            <td>You coach on your own, in person, online or both</td>
          </tr>
          <tr>
            <td>Clients already track food in MyFitnessPal or use Garmin</td>
            <td>Clients won&apos;t weigh and search foods but will take a photo</td>
          </tr>
          <tr>
            <td>You need a web dashboard for programming at a desk</td>
            <td>You want AI meal estimates and an assistant without add-ons</td>
          </tr>
        </tbody>
      </table>

      <h2>Limits of FitLens AI to know about</h2>
      <ul>
        <li>iPhone and Android only, with no web dashboard.</li>
        <li>No payments, booking, classes or branded app.</li>
        <li>
          Steps and sleep from Apple Health and Health Connect only; no
          MyFitnessPal or Garmin.
        </li>
        <li>
          Calorie and macro figures from a photo are estimates. That&apos;s why
          you can correct them, and why{" "}
          <Link href="/guides/ai-calorie-counter-accuracy">
            we explain where photo estimates go wrong
          </Link>
          .
        </li>
        <li>
          Pricing after the pilot hasn&apos;t been set. See how the pilot
          compares with{" "}
          <Link href="/free-app-for-personal-trainers">
            other free apps for personal trainers
          </Link>
          .
        </li>
      </ul>

      <h2>Trying FitLens AI next to Trainerize</h2>
      <p>
        You don&apos;t have to switch everything at once. Install FitLens AI,
        share your trainer code with two or three clients and run both for a
        few weeks. If you keep programs as PDFs, attach them to the assistant
        to turn them into plans. Workout plans, meal plans and the{" "}
        <Link href="/workout-plans">set-by-set workout player</Link> are in the
        same app.
      </p>
      <StoreBadges placement="trainerize-alt-end" className="justify-start!" />

      <h2>Common questions</h2>
      {faqs.map(({ q, a }) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}

      <h2>Sources</h2>
      <p className="text-sm">
        ABC Trainerize pages, all checked on {checked}:{" "}
        <Src href={src.pricing}>pricing</Src>,{" "}
        <Src href={src.fitmetrics}>FitMetrics</Src>,{" "}
        <Src href={src.nutrition}>nutrition</Src>,{" "}
        <Src href={src.business}>Business add-on</Src>,{" "}
        <Src href={src.integrations}>integrations</Src>,{" "}
        <Src href={src.trainers}>independent trainers</Src>,{" "}
        <Src href={src.home}>home page</Src>,{" "}
        <Src href={src.blog}>Trainerize&apos;s own alternatives post</Src> and
        the <Src href={src.ios}>App Store listing</Src>. FitLens AI details
        come from the current app and the{" "}
        <Link href="/privacy-policy">privacy policy</Link>. ABC Trainerize is a
        trademark of its owner; FitLens AI isn&apos;t affiliated with it.
      </p>
    </PageShell>
  );
}
