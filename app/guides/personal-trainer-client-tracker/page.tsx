import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/site";
import { GuideLayout } from "@/components/guide-layout";
import { DownloadLink } from "@/components/download-link";
import { StoreBadges } from "@/components/store-badges";
import { getGuide } from "@/lib/guides";

const guide = getGuide("personal-trainer-client-tracker");
const FILE = "/downloads/personal-trainer-client-tracker.xlsx";

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: pageOpenGraph({
    type: "article",
    url: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
  }),
};

const tabs = [
  ["Start here", "Nothing", "How to use the tracker, a 15-minute weekly routine and a privacy note"],
  ["Dashboard", "Nothing", "One line per client: days since check-in, 4-week adherence, weight change, current targets and whether they need you"],
  ["Clients", "Name, status, goal, weight goal, training days, check-in day, contact, injuries and notes", "Drop-down lists for status, goal and check-in day"],
  ["Targets", "Calories, protein, carbs, fat, daily steps and the reason for each change", "Calories from your macros, so you can spot targets that don't add up. The newest row counts and the old ones stay as history"],
  ["Check-ins", "Weekly weight, days on calorie and protein target, sessions done and planned, energy, sleep, stress, a win, a struggle and your next action", "Nutrition adherence, training adherence and weight change since the last check-in"],
  ["Workouts", "Date, exercise, weight, reps and sets for the lifts you track", "Estimated one-rep max, best so far, and a flag for each personal record"],
  ["Settings", "Your thresholds", "What counts as overdue, low adherence or weight moving the wrong way"],
];

// What the Dashboard tab shows for the three sample clients (computed on December 10, 2026)
const sample = [
  ["Alex R.", "3", "82%", "100%", "−1.1", "Lose", "2,150", "170", "On track"],
  ["Priya K.", "3", "43%", "94%", "−0.2", "Gain", "2,100", "120", "Nutrition below target"],
  ["Sam T.", "24", "57%", "50%", "0.4", "Maintain", "2,400", "130", "Check-in overdue"],
];

export default function Page() {
  return (
    <GuideLayout
      guide={guide}
      cta={
        <aside className="mt-16 rounded-[20px] bg-card p-7">
          <p className="text-sm font-semibold text-ink">FitLens AI</p>
          <p className="mt-3 text-2xl font-bold tracking-tight">
            When the spreadsheet can&apos;t keep up
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">
            <Link href="/for-trainers" className="underline underline-offset-2">
              FitLens AI
            </Link>{" "}
            fills in the nutrition and workout columns for you:
            clients log meals with a photo and workouts set by set, and a daily
            list shows who needs you, like the Dashboard tab without the typing.
            Free for up to 10 clients during the trainer pilot. On Android now;
            the iPhone app is coming soon.
          </p>
          <StoreBadges placement="tracker-guide" className="mt-5 justify-start!" />
        </aside>
      }
    >
      <p>
        This is a free spreadsheet for keeping track of your personal training
        clients: who they are, their calorie and macro targets, their weekly
        check-ins, their key lifts, and a dashboard that shows who needs you
        this week. It works in Excel and Google Sheets. There&apos;s no sign-up
        and no email address to give.
      </p>
      <p>
        <DownloadLink href={FILE} label="Download the client tracker (Excel)" placement="top" />
      </p>
      <p className="text-sm">
        For Google Sheets, upload the file to Google Drive and open it with
        Google Sheets. Three fictional sample clients show how it works; delete
        their rows on every tab when you add your own. To add a client, type
        their name on the next empty row of the Clients tab.
      </p>

      <h2>What&apos;s in the tracker</h2>
      <table>
        <thead>
          <tr>
            <th>Tab</th>
            <th>What you type</th>
            <th>What it works out</th>
          </tr>
        </thead>
        <tbody>
          {tabs.map(([tab, type, calc]) => (
            <tr key={tab}>
              <td>{tab}</td>
              <td>{type}</td>
              <td>{calc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>The dashboard: who needs you this week</h2>
      <p>
        The Dashboard tab reads the other tabs and gives each active client
        one status. This is what it shows for the three sample clients:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Days since check-in</th>
              <th>Nutrition, 4 weeks</th>
              <th>Training, 4 weeks</th>
              <th>Weight change</th>
              <th>Weight goal</th>
              <th>Calories</th>
              <th>Protein (g)</th>
              <th>Needs attention?</th>
            </tr>
          </thead>
          <tbody>
            {sample.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        A client is flagged when their check-in is more than 9 days old, they
        hit their calorie target on fewer than 60% of days over the last 4
        weeks, they did fewer than 75% of their planned sessions, or their
        weight has moved more than 0.5 the wrong way for their goal. Change any
        of these on the Settings tab. The sample dates move with today&apos;s
        date, so the example always looks current.
      </p>

      <h2>How to use it in 15 minutes a week</h2>
      <ol>
        <li>
          <strong>Monday:</strong> open the Dashboard and message every client
          who isn&apos;t on track, most urgent first.
        </li>
        <li>
          <strong>On each client&apos;s check-in day:</strong> add one row to
          Check-ins. It takes about two minutes per client.
        </li>
        <li>
          <strong>When progress stalls for two or three weeks:</strong> change
          one thing, and add a row to Targets with the reason, so you can see
          later what worked.
        </li>
      </ol>

      <h2>What to track, and why</h2>
      <ul>
        <li>
          <strong>Targets with their history.</strong> When you can see what
          you changed and when, you can tell whether the change worked.
        </li>
        <li>
          <strong>Days on target out of 7, not exact grams.</strong> Clients can
          answer it honestly in a few seconds, and it compares cleanly week to
          week.
        </li>
        <li>
          <strong>A weekly average weight.</strong> Single weigh-ins swing with
          water and salt; the weekly average shows the trend.
        </li>
        <li>
          <strong>A few key lifts.</strong> The Workouts tab estimates a
          one-rep max with the Epley formula (for sets of 1 to 12 reps) and
          flags personal records, so progress is visible without testing a max.
        </li>
        <li>
          <strong>One win, one struggle, one action.</strong> Three short notes
          per check-in give you something specific to say next week.
        </li>
      </ul>
      <p>
        For the full routine behind these numbers, read{" "}
        <Link href="/guides/track-client-nutrition">
          how to track your clients&apos; nutrition
        </Link>
        .
      </p>

      <h2>Common questions</h2>
      <h3>Is it really free?</h3>
      <p>
        Yes. Download it, copy it and change it as much as you like. There&apos;s
        no email wall and no trial.
      </p>
      <h3>Excel or Google Sheets?</h3>
      <p>
        Both. It only uses formulas that work the same in each, and no macros.
      </p>
      <h3>Can my clients fill it in?</h3>
      <p>
        It&apos;s built for you. It holds every client&apos;s details, so
        don&apos;t share the file. Ask clients for their numbers at check-in and
        type them in yourself.
      </p>
      <h3>Is it OK to keep client data in a spreadsheet?</h3>
      <p>
        Keep it in your own private storage, behind a password, and leave out
        medical details. If a client leaves and asks you to delete their data,
        delete their rows on every tab.
      </p>
      <h3>Kilograms or pounds?</h3>
      <p>
        Either, as long as you use one throughout. If you use pounds, set the
        weight rule on the Settings tab to about 1.
      </p>
      <p>
        <DownloadLink href={FILE} label="Download the client tracker (Excel)" placement="bottom" />
      </p>
    </GuideLayout>
  );
}
