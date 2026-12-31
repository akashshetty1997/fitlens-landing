import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bell,
  CalendarDays,
  Camera,
  ChartColumn,
  Check,
  CirclePlay,
  ClipboardCheck,
  ClipboardList,
  Copy,
  Droplet,
  FileText,
  Flag,
  Flame,
  Footprints,
  Heart,
  History,
  KeyRound,
  LayoutDashboard,
  Library,
  ListChecks,
  LogIn,
  Medal,
  MessageCircle,
  Moon,
  NotebookPen,
  Repeat,
  Scale,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  SquarePlus,
  Target,
  Timer,
  Trash2,
  Trophy,
  Type,
  UserRound,
  Users,
  Utensils,
  Video,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-chrome";
import { StructuredData } from "@/components/structured-data";
import { PilotForm } from "@/components/pilot-form";
import { StoreBadges } from "@/components/store-badges";
import { HeroScene, VideoScene } from "@/components/home-scenes";
import { TearScene } from "@/components/tear-scene";
import { AiDemo } from "@/components/ai-demo";
import { Phone, type Screen } from "@/components/phone";
import { FeatureList } from "@/components/feature-list";
import Image from "next/image";
import { FIT_PATH, HERO, ICONS, TEASER } from "@/lib/fit";
import { SOLO_PATH } from "@/lib/site";

// Server-rendered home page. The client code is the navigation's mobile
// menu, the pilot signup form and the video clips; scenes are CSS only.

// Every phone on this page is an iPhone screenshot in dark mode (1206 x 2622)
const shot = (file: string, alt: string): Screen => ({ src: `/screens/home/${file}.webp`, alt, width: 1206, height: 2622 });

const screens = {
  home: shot("home", "FitLens AI Summary: calorie, protein and water rings for today, carbs, fat and a 63-day streak"),
  meal: shot("meal", "Meal photo with a calorie label on each food, then 420 kcal, protein, carbs and fat"),
  plans: shot("plans", "Ready-made workout plans: At home, Dumbbells, First gym, Push Pull Legs and Stretch"),
  player: shot("player", "Workout player: Barbell Bench Press, 8 reps, and a Done button for the set"),
  steps: shot("steps", "Steps page: 9,240 steps today, by hour"),
  sleep: shot("sleep", "Sleep page: 7 hours 42 minutes asleep last night, with each sleep stage"),
  body: shot("body", "Body cards: steps, sleep and a weight trend down to 147 lb"),
  assistant: shot("assistant", "FitLens AI answering a request for a high-protein day without peanuts, with four meals and their calories"),
  journey: shot("journey", "Journey: a 63-day streak, the medals earned so far and the next one at 90 days"),
  awards: shot("awards", "Awards: streak medals from 3 to 365 days, six earned"),
  trainer: shot("trainer", "Trainer Summary: who hasn't opened the app, who is off their workouts, who logged today and adherence this week"),
} satisfies Record<string, Screen>;

const ways = [
  {
    title: "On your own",
    steps: [
      ["Tell it your goal", "Your daily targets are ready straight away."],
      ["Log your day", "Snap your meals, follow a ready-made workout plan and connect your steps and sleep."],
      ["Ask when you're stuck", "FitLens AI answers with your own numbers."],
    ],
    link: { href: SOLO_PATH, text: "FitLens AI for you" },
  },
  {
    title: "With your trainer",
    steps: [
      ["Enter your trainer's code", "Their targets and plans show up in your app."],
      ["Log your day", "Follow the workouts and meal plans they made for you."],
      ["Stay in touch", "They check your meals, leave notes and chat with you."],
    ],
    link: { href: "/for-clients", text: "FitLens AI with a trainer" },
  },
];

const trainerPoints = [
  ["Who needs you today", "See who stopped logging, who missed targets and who is on track."],
  ["Every meal and every set", "Check meals, leave a note and see each workout they log."],
  ["Plans you write once", "Build a workout or a meal plan and share it with any client."],
  ["Free for up to 5 clients", "Clients never pay. Early trainers who were given 10 free clients keep them."],
];

// Every feature in the app today, grouped. The hero's feature count comes
// from this list, so the two always match.
const featureGroups = [
  {
    title: "Meals",
    chips: [{ src: "/screens/chips/meal-result.webp", h: 724, alt: "Meal photo with a calorie label on each food, 635 kcal in total" }, { src: "/screens/chips/rings.webp", h: 370, alt: "Calorie, protein and water rings for the day" }, { src: "/screens/chips/describe.webp", h: 226, alt: "A meal described in one sentence" }],
    features: [
      { icon: Camera, name: "Photo meal logging", body: "Snap a plate; FitLens AI estimates calories and macros." },
      { icon: Type, name: "Describe a meal", body: "Type what you ate in one sentence instead." },
      { icon: Target, name: "Daily targets", body: "Calories, protein, carbs and fat, from your goal or your trainer." },
      { icon: Utensils, name: "Meal plans", body: "From FitLens AI or your trainer, around what you eat." },
      { icon: Droplet, name: "Water tracking", body: "Daily water against a goal, in a tap." },
    ],
  },
  {
    title: "Workouts",
    chips: [{ src: "/screens/chips/sets.webp", h: 453, alt: "Workout player: 95 lb by 8 reps, set 1 ticked, set 2 now" }, { src: "/screens/chips/rest.webp", h: 525, alt: "Rest timer counting down from 1:58" }, { src: "/screens/chips/builder.webp", h: 276, alt: "Workout plan: Barbell Bench Press 4 by 8, Barbell Overhead Press 3 by 8" }],
    features: [
      { icon: ClipboardList, name: "Ready-made plans", body: "At home, dumbbells, first gym and more. Pick one and start." },
      { icon: CirclePlay, name: "Guided workouts", body: "One set at a time, with your weight and reps." },
      { icon: Timer, name: "Rest and set timers", body: "A rest countdown and a timer for every set." },
      { icon: Repeat, name: "Exercise swaps", body: "Swap for a similar exercise when a machine is taken." },
      { icon: Library, name: "650+ exercises", body: "Search by muscle or equipment, with illustrations." },
      { icon: History, name: "Workout history", body: "Every session, set by set." },
    ],
  },
  {
    title: "Body and habits",
    chips: [{ src: "/screens/home/piece-steps-sleep.webp", h: 261, alt: "Steps and sleep cards" }, { src: "/screens/home/piece-weight.webp", h: 363, alt: "Weight trend" }],
    features: [
      { icon: Footprints, name: "Steps", body: "From Apple Health or Health Connect, by hour, week and month." },
      { icon: BedDouble, name: "Sleep", body: "Last night and your usual, from your phone's health app." },
      { icon: Scale, name: "Weight trends", body: "Weigh-ins and trends, not just today's number." },
      { icon: Flame, name: "Streaks", body: "One logged meal keeps it going. Streak Freeze covers a missed day." },
      { icon: Medal, name: "Journey and medals", body: "Your milestones and records, kept in one place." },
      { icon: CalendarDays, name: "Weekly and monthly recaps", body: "What you did, without the guilt." },
    ],
  },
  {
    title: "Together",
    features: [
      { icon: MessageCircle, name: "Direct chat", body: "One-to-one messages between trainer and client." },
      { icon: Share2, name: "Share meals in chat", body: "Send a meal straight into the conversation." },
      { icon: ListChecks, name: "Shared tasks and habits", body: "To-dos either side can add, ticked off in the app or chat." },
      { icon: Users, name: "Private squads", body: "A group feed for a trainer's clients." },
      { icon: Trophy, name: "Leaderboard", body: "Friendly competition inside your squad." },
      { icon: Heart, name: "Reactions and comments", body: "Cheer each other on." },
      { icon: Bell, name: "Reminders and notifications", body: "Nudges to log, plus alerts you choose." },
    ],
  },
  {
    title: "For trainers",
    chips: [{ src: "/screens/chips/assistant.webp", h: 358, alt: "FitLens AI assistant answering how is Maya doing this week" }, { src: "/screens/chips/needs-you.webp", h: 343, alt: "Summary card: 3 clients need you today" }, { src: "/screens/chips/snapshot.webp", h: 470, alt: "Maya Chen: 3 meals today, 76% of the plan followed this week" }],
    features: [
      { icon: Sparkles, name: "FitLens AI assistant", body: "Ask how a client's week went, or get a plan draft you edit and assign." },
      { icon: FileText, name: "PDF plan import", body: "Turn a PDF program or meal plan into an editable plan." },
      { icon: LayoutDashboard, name: "Daily attention queue", body: "Clients who stop logging or miss targets, ranked by urgency." },
      { icon: UserRound, name: "Client snapshots", body: "Adherence, weight trend, targets and notes on one screen." },
      { icon: ClipboardCheck, name: "Meal review", body: "Check each meal's photo and macros, correct them, then verify." },
      { icon: SquarePlus, name: "Workout plan builder", body: "Sets, reps, weight and rest, with your own exercises too." },
      { icon: Video, name: "Your demo videos", body: "Record a demo or paste a YouTube or Vimeo link." },
      { icon: Copy, name: "Templates and duplicates", body: "Start from a template or copy a plan you wrote." },
      { icon: SlidersHorizontal, name: "Coaching style and rules", body: "Set how strict alerts are and what counts as off track." },
      { icon: ChartColumn, name: "Workout analytics", body: "Who's training consistently and how their strength is moving." },
      { icon: NotebookPen, name: "Private client notes", body: "Notes only you can see, kept with each client." },
      { icon: KeyRound, name: "Trainer code", body: "Clients join your roster with one code." },
    ],
  },
  {
    title: "Account and privacy",
    features: [
      { icon: LogIn, name: "Sign in with Apple or Google", body: "Or email and password." },
      { icon: Moon, name: "Dark mode", body: "Light or dark, like the rest of your phone." },
      { icon: Flag, name: "Report and block", body: "Built in for chat and squads." },
      { icon: Smartphone, name: "Shake to report a problem", body: "Send us a note and screenshot from any screen." },
      { icon: Trash2, name: "Delete your account", body: "Any time, from the app." },
      { icon: ShieldCheck, name: "No ads", body: "Data is never sold or used for advertising." },
    ],
  },
];
const featureCount = featureGroups.reduce((total, group) => total + group.features.length, 0);

// [before, number, after, label]: the text around the number is drawn in brand orange
const heroStats = [
  ["", String(featureCount), "", "features in one app"],
  ["", "650", "+", "exercises, illustrated"],
  ["", "5", "s", "to log a meal"],
  ["$", "0", "", "on your own or as a client"],
];

const faqs = [
  {
    q: "What is FitLens AI?",
    a: "FitLens AI is an all-in-one fitness app. It keeps your meals, workouts, steps, sleep and weight in one place, and you can use it on your own or with your personal trainer. It isn't related to the other apps called FitLens AI, such as posture or body-scan apps.",
  },
  {
    q: "Can I use FitLens AI without a trainer?",
    a: "Yes. You get daily targets for your goal, meal logging from a photo or a sentence, ready-made workout plans, steps, sleep and weight, and FitLens AI to answer your food and training questions. You can add a trainer later with their code.",
  },
  {
    q: "How much does FitLens AI cost?",
    a: "It's free to use on your own or as a trainer's client. Trainers coach up to 5 clients free. Early trainers who were given 10 free clients keep them. Paid plans haven't been announced yet. Coaching more than 5? Email contact@usefitlens.com and we'll add room for more.",
  },
  {
    q: "How accurate is the AI?",
    a: "FitLens AI estimates each meal ingredient by ingredient, and you can fix a food or an amount before you log it. Treat the numbers as good estimates, not medical advice.",
  },
  {
    q: "Where do my steps and sleep come from?",
    a: "From Apple Health on iPhone or Health Connect on Android, if you choose to connect it. FitLens AI only reads them, and your trainer sees them only if you share them.",
  },
  {
    q: "I'm a personal trainer. How does FitLens AI help me coach more clients?",
    a: "Your clients log their meals and workouts themselves, you write each plan once, and a daily list shows who needs you. That time goes back into coaching, or into taking on more clients.",
  },
  {
    q: "Is FitLens AI on iPhone and Android?",
    a: "Yes. FitLens AI is on the App Store for iPhone and on Google Play for Android phones.",
  },
  {
    q: "What happens to my data?",
    a: "It's stored securely, never sold, and never used for advertising. You can delete your account and data at any time from the app.",
  },
];

/* ---------- shared pieces ---------- */

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const section = "scroll-mt-16 py-20 sm:py-28";

// Small section label. Dark text with an orange bar: small orange text on
// white would fail contrast, so the brand colour stays decorative here.
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
      <span className="h-1.5 w-5 rounded-full bg-accent" aria-hidden />
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-[2rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg leading-8 text-ink-2">{intro}</p>}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink"
    >
      <span className="underline decoration-accent decoration-2 underline-offset-4">
        {children}
      </span>
      <ArrowRight
        className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}

function CheckList({ items }: { items: string[][] }) {
  return (
    <ul className="mt-8 space-y-4">
      {items.map(([title, body]) => (
        <li key={title} className="flex gap-3">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
          <p className="text-[15px] leading-6 text-ink-2">
            <span className="font-semibold text-ink">{title}.</span> {body}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- page ---------- */

export default function Home() {
  return (
    <main className="landing min-h-screen overflow-x-clip">
      <StructuredData faqs={faqs} />
      <SiteNav />
      <Hero />
      <OneApp />
      <Meals />
      <Demo />
      <Workouts />
      <Body />
      <Assistant />
      <VideoScene />
      <FitTeaser />
      <TwoWays />
      <Trainers />
      <Features />
      <Faq />
      <GetApp />
      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <>
      <HeroScene
        screen={screens.home}
        card={
          <div className="mx-auto w-full max-w-6xl">
            <h1 className="mx-auto max-w-4xl">
              <span className="block text-[15px] font-bold tracking-normal text-accent-text">All-in-one fitness app</span>{" "}
              {/* the space keeps "app" and "Fitness" separate words for search engines */}
              <span className="hs-title mt-3 block text-[min(3rem,12.2vw)] font-extrabold leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
                <span className="block">Fitness,</span> <em className="block not-italic">simplified.</em>
              </span>
            </h1>
            <p className="hs-lede mx-auto mt-6 max-w-2xl text-balance text-lg font-medium leading-8 text-ink-2 sm:text-xl">
              Your meals, workouts, steps, sleep and weight in one app. Use it on
              your own or with your trainer.
            </p>
            <div className="mt-7 flex flex-col items-center gap-5">
              <StoreBadges placement="home-hero" />
              <Link href="/for-trainers" className="min-h-11 py-2.5 text-[15px] font-semibold text-ink">
                <span className="block text-ink-2 sm:inline">Personal trainer?</span> See FitLens AI for Trainers
                <ArrowRight className="ml-1.5 inline h-4 w-4 text-accent" aria-hidden />
              </Link>
            </div>
          </div>
        }
      />
      <div className={`${container} pt-28`}>
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-y-8 text-center sm:grid-cols-4">
          {heroStats.map(([before, value, after, label]) => (
            <div key={label} className="px-3 sm:border-l sm:border-line sm:first:border-l-0">
              <dt className="sr-only">{label}</dt>
              <dd className="m-0">
                <span className="font-display block text-5xl font-extrabold text-ink tabular-nums sm:text-6xl">
                  {before && <span className="text-accent">{before}</span>}
                  {value}
                  {after && <span className="ml-0.5 text-accent">{after}</span>}
                </span>
                <span className="mt-1 block text-sm text-ink-2" aria-hidden>
                  {label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-center text-sm text-ink-2">
          Free on iPhone and Android ·{" "}
          <Link href="#features" className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
            See every feature
          </Link>
        </p>
      </div>
    </>
  );
}

function OneApp() {
  return (
    <section id="one-app" className={section}>
      <div className={container}>
        <SectionHeading
          eyebrow="One app"
          title="Your fitness shouldn't live in five apps."
          intro="Food in one place, workouts in another, steps and sleep somewhere else. It's hard to see how you're doing when nothing talks to each other."
        />
      </div>
      <TearScene />
    </section>
  );
}

function Meals() {
  return (
    <section id="nutrition" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <div className="reveal order-2 flex items-end justify-center gap-5 pt-8 lg:order-1">
          <Phone
            screen={screens.meal}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px] -translate-y-8"
          />
          <Phone
            screen={screens.home}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Meals"
            title="Snap a meal. See what's in it."
            intro="Take a photo or type what you ate. FitLens AI estimates the calories, protein, carbs and fat, food by food."
          />
          <CheckList
            items={[
              ["You have the last word", "Fix a food or an amount before you log it."],
              ["Targets for your goal", "See calories, protein and water against today's targets."],
              ["No food guilt", "One big meal doesn't undo your week. You see the whole picture."],
            ]}
          />
          <TextLink href={SOLO_PATH}>How meal tracking works</TextLink>
        </div>
      </div>
    </section>
  );
}

function Workouts() {
  return (
    <section id="workouts" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <SectionHeading
            eyebrow="Workouts"
            title="Pick a plan. Press Done."
            intro="Start with a ready-made plan for home, dumbbells or the gym, or follow the one your trainer built for you."
          />
          <CheckList
            items={[
              ["One set at a time", "Your exercise, your weight and your reps. Nothing else on the screen."],
              ["Rest, timed for you", "The countdown starts when you finish a set."],
              ["Every session, kept", "Look back at what you lifted, set by set."],
            ]}
          />
          <TextLink href="/workout-plans">Workout plans for personal trainers</TextLink>
        </div>
        <div className="reveal flex items-end justify-center gap-5 pt-8">
          <Phone
            screen={screens.plans}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px]"
          />
          <Phone
            screen={screens.player}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px] -translate-y-8"
          />
        </div>
      </div>
    </section>
  );
}

function Body() {
  return (
    <section id="body" className={section}>
      <div className={container}>
        <SectionHeading
          center
          eyebrow="Steps, sleep and weight"
          title="The rest of your day counts too."
          intro="Connect Apple Health or Health Connect, and your steps and sleep show up next to your meals and workouts. Add your weight and watch the trend, not the daily ups and downs."
        />
        {/* Three screens on larger displays; on phones they swipe */}
        <div className="reveal -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
          {[
            { screen: screens.steps, caption: "Your steps, by hour" },
            { screen: screens.sleep, caption: "Last night, next to your usual" },
            { screen: screens.body, caption: "Everything on one page" },
          ].map(({ screen, caption }) => (
            <figure key={caption} className="m-0 w-[66vw] shrink-0 snap-center sm:w-auto">
              <Phone screen={screen} sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 66vw" className="mx-auto w-full max-w-[280px]" />
              <figcaption className="mt-4 text-center text-sm font-medium text-ink-2">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Assistant() {
  return (
    <section id="assistant" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <div className="reveal order-2 flex justify-center lg:order-1">
          <Phone screen={screens.assistant} sizes="(min-width: 1024px) 320px, 74vw" className="w-[74vw] max-w-[320px]" />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="FitLens AI assistant"
            title="Ask. It knows your day."
            intro="What should I eat tonight? Am I getting enough protein? FitLens AI answers with your own meals and targets, not general tips."
          />
          <CheckList
            items={[
              ["A meal plan made for you", "One day of meals that fits your diet, your allergies and your targets. Always check ingredients yourself if you have an allergy."],
              ["Charts when they help", "Ask how your week went and see it."],
              ["You decide", "Nothing changes in your app until you tap."],
            ]}
          />
          <TextLink href={SOLO_PATH}>What FitLens AI can do for you</TextLink>
        </div>
      </div>
    </section>
  );
}

// A glimpse of FIT on a dark band, linking to the full /fit page
function FitTeaser() {
  return (
    <section id="fit" className="scroll-mt-16 px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="hero-dark relative isolate overflow-hidden rounded-[40px] bg-card py-20 sm:py-28">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
          <div>
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-[2rem] font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              {HERO.lines[0]} <span className="block text-white/55">{HERO.lines[1]}</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-ink-2">{HERO.lead}</p>
            <CheckList items={TEASER.items} />
            <TextLink href={FIT_PATH}>{TEASER.link}</TextLink>
          </div>
          <div className="reveal relative flex items-end justify-center gap-5 pt-8">
            <Image src={ICONS.flame} alt="" width={480} height={480} className="fit-float absolute -left-3 -top-6 z-10 lg:-left-10 w-[72px] -rotate-10 sm:w-[110px]" />
            <Image src={ICONS.trophy} alt="" width={480} height={480} className="fit-float fit-float-2 absolute -bottom-6 -right-3 z-10 lg:-right-8 w-[64px] rotate-8 sm:w-[96px]" />
            <Phone screen={screens.journey} sizes="(min-width: 1024px) 260px, 42vw" className="w-[42vw] max-w-[260px]" />
            <Phone screen={screens.awards} sizes="(min-width: 1024px) 260px, 42vw" className="w-[42vw] max-w-[260px] -translate-y-8" />
          </div>
        </div>
      </div>
    </section>
  );
}

function TwoWays() {
  return (
    <section id="how" className={section}>
      <div className={container}>
        <SectionHeading center eyebrow="How it works" title="On your own, or with your trainer." intro="Same app, same price: free. Start alone and add a trainer later if you want one." />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {ways.map(({ title, steps, link }) => (
            <article key={title} className="reveal rounded-[var(--radius-card)] bg-card p-7 sm:p-10">
              <h3 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h3>
              <ol className="mt-7 space-y-6">
                {steps.map(([name, body], i) => (
                  <li key={name} className="flex gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[15px] font-bold text-on-accent" aria-hidden>
                      {i + 1}
                    </span>
                    <p className="text-[15px] leading-6 text-ink-2">
                      <span className="block text-[17px] font-semibold text-ink">{name}</span>
                      {body}
                    </p>
                  </li>
                ))}
              </ol>
              <TextLink href={link.href}>{link.text}</TextLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// The trainer part of the home page: a summary, the trainer store page and the pilot form (/#pilot)
function Trainers() {
  return (
    <section id="pilot" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <div>
          <SectionHeading
            eyebrow="FitLens AI for Trainers"
            title="Personal trainer? More clients. Less chasing."
            intro="Your clients log their day, and you see who needs you. FitLens AI takes care of the managing, so you can coach."
          />
          <CheckList items={trainerPoints} />
          <TextLink href="/for-trainers">See FitLens AI for Trainers</TextLink>
          <StoreBadges trainers placement="home-trainers" className="mt-6 justify-start!" />
          <p className="mb-3 mt-8 text-[15px] text-ink-2">Want help getting started? Leave your email.</p>
          <PilotForm id="pilot-email" agentTool />
        </div>
        <div className="reveal flex justify-center">
          <Phone screen={screens.trainer} sizes="(min-width: 1024px) 340px, 74vw" className="w-[74vw] max-w-[340px]" />
        </div>
      </div>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className={`${section} pt-0 sm:pt-0`}>
      <div className={container}>
        <SectionHeading
          eyebrow="See it in action"
          title="How does FitLens AI track calories and macros?"
          intro="Snap a photo of a meal or type a short description, and FitLens AI estimates calories, protein, carbs and fat, ingredient by ingredient. Below is a real analysis from the app: the meal described, the macros and every ingredient FitLens AI found."
        />
        <div className="reveal mt-10">
          <AiDemo />
        </div>
        <TextLink href="/guides/ai-calorie-counter-accuracy">How accurate are AI calorie estimates?</TextLink>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className={section}>
      <div className={container}>
        <SectionHeading
          eyebrow={`All ${featureCount} features`}
          title="Everything you need. In one app."
          intro="Everything in FitLens AI today, for you and for your trainer."
        />
        <div className="mt-12 space-y-12">
          {featureGroups.map((group) => (
            <div key={group.title} className={group.chips ? "fgroup" : undefined}>
              <div className="flex items-baseline gap-2">
                <h3 className="text-lg font-bold tracking-tight text-ink">{group.title}</h3>
                <span className="text-lg font-medium text-ink-2">{group.features.length}</span>
              </div>
              {group.chips && (
                <div className="fchips">
                  {group.chips.map((chip) => (
                    <Image key={chip.src} src={chip.src} alt={chip.alt} width={540} height={chip.h} sizes="260px" />
                  ))}
                </div>
              )}
              <FeatureList label={group.title} count={group.features.length}>
                {group.features.map(({ icon: Icon, name, body }) => (
                  <li key={name} className="flex gap-3.5 rounded-[var(--radius-card)] bg-card p-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.06] text-accent-text">
                      <Icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold text-ink">{name}</span>
                      <span className="mt-0.5 block text-sm leading-6 text-ink-2">{body}</span>
                    </span>
                  </li>
                ))}
              </FeatureList>
            </div>
          ))}
        </div>
        <TextLink href="/ai-for-personal-trainers">What the FitLens AI assistant does for trainers</TextLink>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className={section}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div>
          <SectionHeading eyebrow="FAQ" title="Questions about FitLens AI." />
          <TextLink href="/support">Need help? Contact us</TextLink>
        </div>
        <div className="divide-y divide-line rounded-[var(--radius-card)] bg-card px-6">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-lg text-ink-2 transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-2 pb-2 text-[15px] leading-7 text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function GetApp() {
  return (
    <section id="get-app" className={section}>
      <div className={`${container} text-center`}>
        <Eyebrow>Get the app</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-3xl text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Start <em>today.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-2">
          One meal, one walk or one workout is enough. FitLens AI is free on iPhone and Android.
        </p>
        <StoreBadges placement="home-end" className="mt-9" />
      </div>
    </section>
  );
}
