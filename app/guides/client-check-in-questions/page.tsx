import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/cards";
import { GuideLayout } from "@/components/guide-layout";
import { getGuide } from "@/lib/guides";

const guide = getGuide("client-check-in-questions");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: pageOpenGraph({
    type: "article",
    url: `/guides/${guide.slug}`,
    title: `${guide.title} | FitLens AI`,
    description: guide.description,
  }),
};

export default function Page() {
  return (
    <GuideLayout
      guide={guide}
      cta={{
        lines: ["Ask less.", "See more."],
        body: "In FitLens AI your clients log their meals, workouts and weight as they go, so half of these answers are there before you ask. Free for up to 5 clients, on iPhone and Android.",
        placement: "check-in-guide",
      }}
    >
      <p>
        A good check-in takes your client two minutes and tells you what to change next week. These are ten questions to
        copy, a short version for busy weeks, and how to read the answers.
      </p>

      <h2>Ten weekly check-in questions</h2>
      <ol>
        <li>What was your weight this week? Same scale, same time of day.</li>
        <li>On how many days did you hit your calories?</li>
        <li>On how many days did you hit your protein?</li>
        <li>How many of your planned workouts did you do?</li>
        <li>Which exercise felt stronger, and which felt worse?</li>
        <li>How was your energy, from 1 to 10?</li>
        <li>How many hours did you sleep on most nights?</li>
        <li>What went well this week?</li>
        <li>What got in the way?</li>
        <li>Does anything hurt, or feel different from normal?</li>
      </ol>

      <h2>A message you can copy</h2>
      <blockquote>
        Hi! Quick check-in, two minutes. 1) Your weight today? 2) Days on calories and protein, out of 7? 3) Workouts done?
        4) Energy and sleep, 1 to 10? 5) One win and one thing that got in the way? 6) Anything hurting?
      </blockquote>
      <p>
        Send it on the same day every week. Sunday evening and Monday morning work well, because the week is still fresh.
      </p>

      <h2>The three-question version</h2>
      <p>Some weeks are full. A short answer beats no answer, so send only these:</p>
      <ul>
        <li>What went well?</li>
        <li>What got in the way?</li>
        <li>What is the one thing you will do next week?</li>
      </ul>

      <h2>How to read the answers</h2>
      <p>
        Look for a pattern over two or three weeks before you change a plan. One bad week is normal. Here is where to
        start:
      </p>
      <table>
        <thead>
          <tr>
            <th>What they say</th>
            <th>What it can mean</th>
            <th>What to try first</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Weight is flat, food days are 7 out of 7</td>
            <td>Portions may be bigger than logged, or it is water</td>
            <td>Wait another week, then look at oils, drinks and snacks together</td>
          </tr>
          <tr>
            <td>Food days are 3 out of 7</td>
            <td>The plan is too hard for their week</td>
            <td>Pick one meal to fix, not the whole day</td>
          </tr>
          <tr>
            <td>Workouts done, energy at 3 out of 10</td>
            <td>Too little sleep or food, or too much training</td>
            <td>Ask about sleep first, then make next week lighter</td>
          </tr>
          <tr>
            <td>&ldquo;All good!&rdquo; every week</td>
            <td>The questions are too easy to skip</td>
            <td>Ask for one number and one problem</td>
          </tr>
          <tr>
            <td>Something hurts</td>
            <td>Not a coaching question</td>
            <td>Stop that exercise and send them to a doctor or physiotherapist</td>
          </tr>
        </tbody>
      </table>

      <h2>Once a month, ask a bigger question</h2>
      <ul>
        <li>What can you do now that you couldn&apos;t do a month ago?</li>
        <li>Is your goal still the right goal?</li>
        <li>What should we stop doing?</li>
        <li>How can I help you more?</li>
      </ul>

      <h2>Online or in person?</h2>
      <p>
        Online clients need the written check-in, because it may be the only time you hear about their week. For clients
        you train in person, ask two or three of these while they warm up, and write the answers down. Either way, reply
        with one clear next step. A long reply gets read once and forgotten.
      </p>

      <h2>Mistakes that kill a check-in</h2>
      <ul>
        <li>
          <strong>Too many questions.</strong> Ten is the most. After that, people stop answering.
        </li>
        <li>
          <strong>Asking for what you can already see.</strong> If they log their meals or workouts somewhere, read that
          first and ask about the rest.
        </li>
        <li>
          <strong>No reply.</strong> If you don&apos;t answer, they won&apos;t next week.
        </li>
        <li>
          <strong>Only asking about weight.</strong> Sleep, energy and strength often move first.
        </li>
      </ul>

      <h2>Where to keep the answers</h2>
      <p>
        A chat is fine for sending, but hard to look back through. Our free{" "}
        <Link href="/guides/personal-trainer-client-tracker">client tracker spreadsheet</Link> has a Check-ins tab with
        columns for weight, food days, sessions, energy, sleep, a win and a struggle, and it shows who is overdue. Want the
        food part to fill itself in? See <Link href="/for-trainers">nutrition tracking for personal trainers</Link>, or
        read <Link href="/guides/track-client-nutrition">how to track your clients&apos; nutrition</Link>.
      </p>
    </GuideLayout>
  );
}
