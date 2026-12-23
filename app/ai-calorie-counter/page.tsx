import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AppPage, Bento } from "@/components/app-page";
import { SOLO_MEAL, SoloStory } from "@/components/page-stories";
import { Chip, LitList } from "@/components/scroll-story";
import { SOLO_PATH, pageOpenGraph } from "@/lib/site";

// Copy rule: this page never says "trainer" or "coach", and FitLens AI is
// not presented as a replacement for one.
const path = SOLO_PATH;
const title = "AI Calorie Counter: Snap a Meal, Know What's in It";
const description =
  "FitLens AI counts the calories and protein in your meals from a photo or one line, sets daily targets for your goal and answers your food questions. Free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

const safety = [
  ["No medical advice", "For a medical question it tells you to talk to a doctor."],
  ["Sensible limits", "It won't plan meals below a safe daily calorie amount."],
  ["You decide", "Plans, goals and weigh-ins only change when you tap."],
];

export default function SoloPage() {
  return (
    <AppPage
      path={path}
      name="FitLens AI for you"
      title={title}
      description={description}
      eyebrow="FitLens AI, for you"
      heading={["Snap a meal.", "Know what's in it."]}
      intro="FitLens AI counts the calories and protein in your meals, sets daily targets for your goal, and answers your food questions with your own numbers."
      note="Free on iPhone and Android."
      screen={SOLO_MEAL}
      chips={
        <>
          <Chip title="Daily targets" sub="Made for your goal" style={{ right: -120, top: 110 }} />
          <Chip title="Ask FitLens AI" sub={"\u201cAm I eating enough protein?\u201d"} dot="#60A5FA" style={{ left: -190, top: 500 }} delay={2} />
        </>
      }
      placement="solo"
      faqs={[
        { q: "How do I start?", a: "Download FitLens AI, create your account and tell it your goal. Your daily targets are ready straight away." },
        { q: "Is it free?", a: "Yes. FitLens AI is free to download on iPhone and Android." },
        {
          q: "What can I ask FitLens AI?",
          a: "Anything about food and your habits: are you eating enough protein, what to eat tonight, how your week went. It answers with your own meals and targets.",
        },
        {
          q: "Does it work with Apple Health?",
          a: "Yes. Steps and sleep come from Apple Health on iPhone, or Health Connect on Android. FitLens AI only reads them.",
        },
        { q: "Is the AI medical advice?", a: "No. It's a help buddy for food and habits. For anything medical, talk to a doctor." },
      ]}
      cta={{ heading: ["Know what you eat,", "starting today."], body: "Free on iPhone and Android." }}
    >
      <LitList
        kicker="What the help buddy does for you"
        items={[
          { lead: "Answers", rest: "with your own numbers.", color: "#FB923C" },
          { lead: "Draws", rest: "a chart when it helps.", color: "#60A5FA" },
          { lead: "Drafts", rest: "a meal plan around your diet.", color: "#4ADE80" },
          { lead: "Changes nothing", rest: "until you tap.", color: "#FBBF24" },
        ]}
        note="When you ask about food, it shows which of your meals it used. It can suggest a new weight goal or log a weigh-in, and nothing changes until you tap the card."
      />
      <SoloStory />
      <Bento
        title="Everything in your app"
        items={[
          ["Snap or describe meals", "A photo, one line of text, or both."],
          ["Daily targets", "Calories, protein, carbs and fat, set from your goal."],
          ["Water", "Track your water with a tap."],
          ["Weight goal", "Set a goal, log your weight, and get a weekly weigh-in reminder."],
          ["Steps and sleep", "From Apple Health on iPhone or Health Connect on Android, read-only."],
          ["Food preferences", "Diet, allergies and foods you avoid, used for every plan."],
          ["Streaks and Streak Freeze", "Keep going, even after a missed day."],
          ["Journey and recaps", "Weekly and monthly recaps of what you did."],
          ["Charts on request", "Ask for a chart of your calories, protein or weight."],
        ]}
      />
      <section className="mx-auto max-w-[1240px] px-5 pt-32 sm:px-8">
        <div className="flex flex-wrap items-center gap-8 rounded-[40px] bg-card p-8 ring-1 ring-line sm:p-12">
          <div className="flex-[1_1_380px]">
            <p className="text-sm font-bold text-accent-text">Safe by design</p>
            <h2 className="mt-3 text-[2rem] font-bold leading-[1.04] sm:text-[46px]">
              A help buddy, <span className="text-accent">not a doctor.</span>
            </h2>
          </div>
          <ul className="flex flex-[1_1_420px] flex-col gap-3.5">
            {safety.map(([name, body]) => (
              <li key={name} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <p className="text-[15px] leading-6 text-ink-2">
                  <span className="font-semibold text-ink">{name}.</span> {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </AppPage>
  );
}
