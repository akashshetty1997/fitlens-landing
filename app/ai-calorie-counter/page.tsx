import type { Metadata } from "next";
import { AppPage } from "@/components/app-page";
import { RowSection, TextLink } from "@/components/plain";
import { soloScenes } from "@/components/page-scenes";
import { pageOpenGraph } from "@/lib/cards";
import { SOLO_PATH } from "@/lib/site";
import { FAQS } from "@/lib/faqs";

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

const safety: [string, string][] = [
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
      open={{
        look: "on-black",
        left: ["Snap a meal."],
        right: ["Know what\u2019s", "in it."],
        phone: "calories-u",
        kind: "FitLens AI, for you",
        lead: "FitLens AI counts the calories and protein in your meals, sets daily targets for your goal, and answers your food questions with your own numbers.",
      }}
      scenes={soloScenes}
      placement="solo"
      faqs={FAQS[SOLO_PATH]}
      cta={{ heading: ["Know what you eat,", "starting today."], body: "Free on iPhone and Android." }}
    >
      <RowSection
        title="Everything in your app."
        items={[
          ["Snap or describe meals", "A photo, one line of text, or both."],
          ["Daily targets", "Calories, protein, carbs and fat, set from your goal."],
          ["Water", "Set a daily goal and see your week."],
          ["Weight goal", "Set a goal, log your weight, and get a weekly weigh-in reminder."],
          ["Steps and sleep", "From Apple Health on iPhone or Health Connect on Android, read-only."],
          ["Food preferences", "Diet, allergies and foods you avoid, used for every plan."],
          ["Streaks and Streak Freeze", "Keep going, even after a missed day."],
          ["Journey and recaps", "Weekly and monthly recaps of what you did."],
          ["Charts on request", "Ask for a chart of your calories, protein or weight."],
        ]}
      />
      <RowSection
        title="A help buddy, not a doctor."
        intro="When you ask about food, it shows which of your meals it used. It can suggest a new weight goal or log a weigh-in, and nothing changes until you tap the card."
        items={safety}
      >
        <TextLink href="/workout-app">Working out too? See the workouts</TextLink>
      </RowSection>
    </AppPage>
  );
}
