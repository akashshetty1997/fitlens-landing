import type { Metadata } from "next";
import { AppPage } from "@/components/app-page";
import { RowSection, TextLink } from "@/components/plain";
import { soloWorkoutScenes } from "@/components/page-scenes";
import { pageOpenGraph } from "@/lib/cards";
import { SOLO_PATH } from "@/lib/site";
import { FAQS } from "@/lib/faqs";

// Copy rule: this page never says "trainer" or "coach" (see ai-calorie-counter)
const path = "/workout-app";
const title = "Free Workout App With Ready-Made Plans";
const description =
  "Pick a workout plan for home, dumbbells or the gym and press start. FitLens AI shows one set at a time, times your rest and keeps every weight you lift. Free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

export default function WorkoutAppPage() {
  return (
    <AppPage
      path={path}
      name="Workout app"
      title={title}
      description={description}
      updated="2027-01-01"
      open={{
        look: "on-graphite",
        left: ["A workout", "app that"],
        right: ["tells you", "what\u2019s next."],
        phone: "goblet-u",
        kind: "Ready-made plans, for free",
        lead: "Pick a plan and press start. You see the exercise, the weight and the reps, one set at a time.",
      }}
      scenes={soloWorkoutScenes}
      placement="workout-app"
      faqs={FAQS["/workout-app"]}
      cta={{ heading: ["Pick a plan.", "Start today."], body: "Free on iPhone and Android." }}
    >
      <RowSection
        title="Five plans. Pick one."
        intro="The days, the sets and the rest are already worked out."
        items={[
          ["At home", "No equipment. 3 days a week, about 20 minutes."],
          ["Dumbbells", "One pair, no bench. 3 days a week, about 25 minutes."],
          ["First gym", "New to the gym. 3 full-body days a week, about 35 minutes."],
          ["Push Pull Legs", "You know the lifts. 3 workouts in turn, about 35 minutes. Miss a day, and it picks up where you left off."],
          ["Stretch", "A mat or a soft floor. 2 short sessions in turn, about 10 minutes."],
        ]}
      />
      <RowSection
        title="Know the move before you do it."
        intro="More than 650 exercises, each with a picture of the start and the end, the muscles it works and simple steps."
        items={[
          ["Not sure how?", "Tap How to in the middle of a set."],
          ["Last time\u2019s weight", "It\u2019s on every set, so you know when to add a little."],
          ["When you finish", "You see the time, the sets and everything you lifted, added up."],
          ["Food counts too", "Your meals, steps, sleep and weight are in the same app."],
        ]}
      >
        <TextLink href={SOLO_PATH}>See the calorie counter</TextLink>
      </RowSection>
    </AppPage>
  );
}
