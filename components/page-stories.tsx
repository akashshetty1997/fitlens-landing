import Image from "next/image";
import type { Screen } from "@/components/phone";
import { Chip, ScrollStory } from "@/components/scroll-story";
import { ICONS, SCREENS } from "@/lib/fit";

// The pinned scroll stories on the inner pages. Each story adds one H2 that
// the page didn't have before; the pages' own headings and text are unchanged.

const S = {
  describe: { src: "/screens/ios/describe-meal.webp", alt: "Describing a meal in one sentence to log it", width: 1206, height: 2622 },
  meal: { src: "/screens/ios/meal-result.webp", alt: "AI meal breakdown with calories, macros and ingredients", width: 1206, height: 2622 },
  dash: {
    src: "/screens/ios/dashboard.webp",
    alt: "Trainer Summary: 3 of 7 clients need you today, who logged, adherence and meals to review",
    width: 1206,
    height: 2622,
  },
  ai: { src: "/screens/hd/ai-assistant.webp", alt: "AI assistant answering how a client's week went" },
  aiCharts: { src: "/screens/ai-charts.webp", alt: "AI assistant showing a 7-day calories chart and a 30-day weight trend" },
  today: { src: "/screens/hd/workout-today.webp", alt: "Client home with today's workout" },
  player: { src: "/screens/hd/dark/workout-player.webp", alt: "Workout player with the weight, reps and a tick for every set" },
  clientHome: { src: "/screens/hd/client-home.webp", alt: "Client home: nutrition rings, water and tasks from the trainer" },
  chat: { src: "/screens/hd/chat.webp", alt: "Chat between a client and their trainer" },
  soloAi: {
    src: "/screens/hd/solo-ai-answer.webp",
    alt: "FitLens AI answering \u201cAm I eating enough protein?\u201d with the user's own numbers",
    width: 1206,
    height: 2622,
  },
  soloMeal: {
    src: "/screens/hd/solo-meal.webp",
    alt: "Baked salmon with roasted potatoes and broccoli: 565 kcal, 41 g protein, with every ingredient",
    width: 1206,
    height: 2622,
  },
  soloPlan: {
    src: "/screens/hd/solo-meal-plan.webp",
    alt: "FitLens AI meal plan draft: a high-protein day of four meals, 2,070 kcal against a 2,100 target",
    width: 1206,
    height: 2622,
  },
} satisfies Record<string, Screen>;

function Wide({ src, alt, width, height, w }: { src: string; alt: string; width: number; height: number; w: number }) {
  return <Image src={src} alt={alt} width={width} height={height} sizes={`${w}px`} className="st-wide" style={{ width: w }} />;
}

function Icon({ src }: { src: string }) {
  return <Image src={src} alt="" width={128} height={128} className="mt-5 h-16 w-16" />;
}

const orange = (text: string) => <span className="text-accent">{text}</span>;

export const SOLO_MEAL = S.soloMeal;

export function TrainersStory() {
  return (
    <ScrollStory
      title="From the plate to your dashboard."
      intro="Scroll through one meal."
      label="How a client's meal reaches the trainer"
      steps={[
        {
          eyebrow: "Client",
          title: "Clients log in seconds",
          body: "A photo of the plate, a short description, or both. No weighing, no database searches.",
          screen: S.describe,
          chips: <Chip title="Typed in one line" sub="Greek yogurt, blueberries, granola" style={{ top: 120 }} />,
        },
        {
          eyebrow: "FitLens AI",
          title: "AI breaks the meal down",
          body: "Calories, protein, carbs and fat, ingredient by ingredient, with a confidence score.",
          screen: S.meal,
          chips: (
            <>
              <Chip title="301 kcal" sub="Protein, carbs and fat too" dot="#4ADE80" style={{ top: 200 }} />
              <Chip title="Ingredient by ingredient" sub="Tap any line to edit" style={{ top: 420 }} delay={2} />
            </>
          ),
        },
        {
          eyebrow: "You",
          title: "You check it and coach",
          body: "Every client's meals, targets and adherence in one place, plus who needs you today.",
          screen: S.dash,
          chips: <Chip title="Who needs you today" sub="Sorted for you" dot="#F87171" style={{ top: 160 }} />,
        },
      ]}
    />
  );
}

export function AiStory() {
  return (
    <ScrollStory
      title="Ask, and get their numbers back"
      label="Questions trainers ask the FitLens AI assistant"
      steps={[
        {
          eyebrow: "A question",
          title: "\u201cHow did her week go?\u201d",
          body: "Calories and protein against the targets you set, the workouts done or skipped, and the meals it used, so you can check.",
          screen: S.ai,
          chips: <Chip title="Cites the meals it used" sub="Open any to check" dot="#60A5FA" style={{ top: 180 }} />,
        },
        {
          eyebrow: "A chart",
          title: "A chart, not a wall of text",
          body: "A 7-day calorie chart, protein, carbs and fat, and the weight trend, from what the client actually logged.",
          screen: S.aiCharts,
          chips: <Chip title="7 of 7 days logged" sub="On target" dot="#4ADE80" style={{ top: 140 }} />,
        },
        {
          eyebrow: "Your day",
          title: "\u201cWho needs me today?\u201d",
          body: "The clients who went quiet, missed targets or have meals waiting for review, in one list.",
          screen: S.dash,
          chips: <Chip title="3 meals to review" sub="In your attention queue" dot="#F87171" style={{ top: 220 }} />,
        },
      ]}
    />
  );
}

export function WorkoutsStory() {
  return (
    <ScrollStory
      title="One set at a time."
      intro="What your clients see, and what you get back."
      label="How a client follows a workout plan"
      steps={[
        {
          eyebrow: "Today's workout",
          title: "On their home screen",
          body: "Today's workout sits on the client's home screen, with one tap to start.",
          screen: S.today,
        },
        {
          eyebrow: "Every set",
          title: "The weight, the reps, a tick",
          body: "Each set shows the weight and reps to do and what they lifted last time. One tap logs it.",
          screen: S.player,
          chips: <Chip title="Set 3 of 4" sub="60 kg x 8" dot="#4ADE80" style={{ top: 200 }} />,
        },
        {
          eyebrow: "Between sets",
          title: "Rest timer and swaps",
          body: "A countdown between sets, a timer for holds like planks, and a similar exercise when the machine is taken.",
          screen: S.player,
          chips: (
            <>
              <Chip title="Rest" sub="Countdown between sets" style={{ top: 160 }} />
              <Chip title="Swap" sub="A similar exercise" dot="#60A5FA" style={{ top: 420 }} delay={2} />
            </>
          ),
        },
        {
          eyebrow: "For you",
          title: "Every set lands with you",
          body: "The weight, reps and time of every set your client logs, next to what they eat.",
          screen: SCREENS.coachClient,
        },
      ]}
    />
  );
}

export function FitStory() {
  return (
    <ScrollStory
      title="FIT, one day at a time"
      intro="Scroll the streak."
      label="Streaks, Streak Freeze, Journey and recaps"
      steps={[
        {
          eyebrow: "Streaks",
          title: <>Small efforts {orange("count.")}</>,
          body: "One logged meal is enough to keep the streak going. It sits right on the calendar, the first thing clients see.",
          media: <Wide {...SCREENS.homeStreak} w={520} />,
          extra: (
            <p className="font-display mt-[22px] flex items-center gap-3.5 text-[84px] font-extrabold leading-none" aria-hidden>
              <Image src={ICONS.flame} alt="" width={140} height={140} className="h-[70px] w-[70px]" />
              <span className="count text-accent" />
              <span className="text-[22px] font-semibold text-ink-2">day streak</span>
            </p>
          ),
        },
        {
          eyebrow: "Streak Freeze",
          title: <>A missed day doesn&apos;t erase your {orange("progress.")}</>,
          body: "Miss a day, and Streak Freeze can save your streak automatically, for free. It covers one missed day, then resets after a week. A snowflake marks the day.",
          media: <Wide {...SCREENS.homeFreeze} w={440} />,
          extra: <Icon src={ICONS.freeze} />,
        },
        {
          eyebrow: "Journey",
          title: <>See your journey. {orange("Celebrate it.")}</>,
          body: "A first workout. A new best lift. A steps record. Every milestone comes from activity you actually recorded, and it stays in your Journey.",
          screen: SCREENS.journey,
          extra: <Icon src={ICONS.trophy} />,
        },
        {
          eyebrow: "Recaps",
          title: <>The week, at a {orange("glance.")}</>,
          body: "Weekly and monthly recaps are built from what clients logged, and they show what went well.",
          screen: SCREENS.recap,
          extra: <Icon src={ICONS.workout} />,
        },
      ]}
    />
  );
}

export function ClientsStory() {
  return (
    <ScrollStory
      title="A day with FitLens AI"
      intro="Six things you do, all in one free app."
      label="A client's day in FitLens AI"
      steps={[
        {
          eyebrow: "Home",
          title: "Everything for today",
          body: "Your calories, protein and water against the targets your trainer set, and the tasks they gave you, on one screen.",
          screen: S.clientHome,
          chips: <Chip title="Protein 75 / 144 g" sub="Your trainer's target" style={{ top: 150 }} />,
        },
        {
          eyebrow: "Log a meal",
          title: "Snap it or say it",
          body: "Take a photo of your plate, or type one line like \u201cchicken wrap and fries\u201d. No weighing, no searching a database.",
          screen: S.describe,
        },
        {
          eyebrow: "FitLens AI",
          title: "See what's in it",
          body: "Calories, protein, carbs and fat, ingredient by ingredient. Your trainer can check the numbers and leave you a note.",
          screen: S.meal,
          chips: <Chip title="301 kcal" sub="Protein, carbs and fat too" dot="#4ADE80" style={{ top: 200 }} />,
        },
        {
          eyebrow: "Train",
          title: "One set at a time",
          body: "Today's workout from your trainer, with the weight and reps for every set, what you lifted last time, and a rest timer.",
          screen: S.player,
          chips: <Chip title="Set 3 of 4" sub="60 kg x 8" dot="#4ADE80" style={{ top: 220 }} />,
        },
        {
          eyebrow: "Chat",
          title: "Your trainer, in your pocket",
          body: "Message your trainer in the app. They see your meals and workouts, so their replies fit your actual week.",
          screen: S.chat,
        },
        {
          eyebrow: "FIT",
          title: "Watch the streak grow",
          body: "Every logged day builds your streak. Miss one, and Streak Freeze can save it. Milestones land in your Journey.",
          screen: SCREENS.celebration,
        },
      ]}
    />
  );
}

// Copy rule for the solo page: never say "trainer"; FitLens AI is not a replacement for one
export function SoloStory() {
  return (
    <ScrollStory
      title="How FitLens AI helps you"
      intro="Scroll through your day."
      label="How FitLens AI helps you"
      steps={[
        {
          eyebrow: "Log a meal",
          title: "Snap it or say it",
          body: "Take a photo of your plate, or type one line. FitLens AI does the counting.",
          screen: S.describe,
        },
        {
          eyebrow: "FitLens AI",
          title: "Calories and protein, counted",
          body: "Calories, protein, carbs and fat, ingredient by ingredient, so you can see what's in every meal.",
          screen: S.soloMeal,
          chips: <Chip title="565 kcal" sub="41 g protein" dot="#4ADE80" style={{ top: 200 }} />,
        },
        {
          eyebrow: "Targets",
          title: "Daily targets made for you",
          body: "Tell FitLens AI your goal and it sets your calories, protein, carbs and fat. Every meal shows how much of the day it used.",
          media: (
            <Wide
              src="/screens/pieces/macros.webp"
              alt="A meal's calories, protein, carbs and fat as a share of the daily goal"
              width={1165}
              height={745}
              w={480}
            />
          ),
        },
        {
          eyebrow: "Help buddy",
          title: "Ask FitLens AI anything about food",
          body: "\u201cAm I eating enough protein?\u201d \u201cWhat should I eat tonight?\u201d It reads your own meals and targets, answers with your numbers, and shows a chart when that helps.",
          screen: S.soloAi,
          chips: <Chip title="109 g of 150 g" sub="Your protein, from your meals" style={{ top: 150 }} />,
        },
        {
          eyebrow: "Meal plans",
          title: "A plan around what you eat",
          body: "Ask for one meal, a day or a week. It follows your diet, allergies and the foods you avoid. Swap a meal or make it vegetarian in one tap. It only becomes your plan when you start it.",
          screen: S.soloPlan,
          chips: <Chip title="Peanut-free" sub="From your food preferences" dot="#4ADE80" style={{ top: 200 }} />,
        },
        {
          eyebrow: "FIT",
          title: "Streaks that keep you going",
          body: "Every logged day builds your streak, and Streak Freeze can save it when you miss one. Milestones and recaps land in your Journey.",
          screen: SCREENS.celebration,
        },
      ]}
    />
  );
}
