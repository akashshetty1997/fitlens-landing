import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BellRing,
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
  Heart,
  History,
  Images,
  KeyRound,
  LayoutDashboard,
  Library,
  LineChart,
  ListChecks,
  LogIn,
  MessageCircle,
  Moon,
  NotebookPen,
  Repeat,
  Scale,
  Share2,
  ShieldCheck,
  Sheet,
  SlidersHorizontal,
  Smartphone,
  SquarePlus,
  Target,
  Timer,
  Trash2,
  Trophy,
  Type,
  UserPlus,
  UserRound,
  Users,
  Utensils,
  Video,
  Sparkles,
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
import { FIT_PATH, HERO, ICONS, SCREENS, TEASER } from "@/lib/fit";

// Server-rendered home page. The client code is the navigation's mobile
// menu, the two pilot signup forms and the video clips; scenes are CSS only.

// Every phone on this page is an iPhone 17 screenshot in dark mode (1206 x 2622)
const ios = (file: string, alt: string): Screen => ({ src: `/screens/ios/${file}.webp`, alt, width: 1206, height: 2622 });

const screens = {
  dashboard: ios("dashboard", "FitLens AI trainer Summary: 3 clients need you today, who logged today and adherence this week"),
  clientDetail: ios("client-detail", "Client page: 76% of the plan followed this week, meals to check and adherence day by day"),
  mealReview: ios("meal-review", "Trainer checking a client's dinner: its picture, calories, macros and what's in it"),
  builder: ios("workout-builder", "Workout plan with its three days, the sets and reps for each exercise, and the clients who have it"),
  player: ios("workout-player", "Client workout player showing the exercise, weight, reps and a tick for every set"),
  mealResult: ios("meal-result", "Meal photo with a calorie label on each food, then total calories, protein, carbs and fat"),
  mealPlans: ios("meal-plans", "Meal plan with calories, macros, its meals and the clients who have it"),
  clientHome: ios("client-home", "Client home with calorie, protein and water rings for the day"),
  today: ios("workout-today", "Today's workout from the coach, with every exercise, set and rest time"),
  describe: ios("describe-meal", "Client describing a meal in one sentence to log it"),
  journey: ios("journey", "Journey trail: 22 days in a row, the medals earned so far and the next one at 30 days"),
  celebration: ios("celebration", SCREENS.celebration.alt),
} satisfies Record<string, Screen>;

const scattered = [
  { icon: MessageCircle, label: "Food photos in WhatsApp" },
  { icon: Sheet, label: "Check-in spreadsheets" },
  { icon: FileText, label: "Workout plans in PDFs nobody fills in" },
  { icon: Images, label: "Screenshots of food diaries" },
  { icon: BellRing, label: "Reminders to log, again" },
];

const withoutFitLens = [
  "Hours a week chasing check-ins and screenshots",
  "A roster capped by how many clients you can chase",
  "Finding out a client fell off weeks later",
  "Rewriting the same meal plan for every client",
];

const withFitLens = [
  "Check-ins replaced by one dashboard that updates itself",
  "The app handles the managing, so you have room for more clients",
  "Spot a slipping client the day it happens",
  "Write a plan once, share it with anyone",
  "Every meal and every set your clients do, logged in the app",
];

const signals = [
  { level: "Critical", color: "var(--color-red)", body: "No meals logged in 2 days. Reach out today." },
  { level: "Nutrition", color: "var(--color-amber)", body: "Protein under target 5 of the last 7 days." },
  { level: "To review", color: "var(--color-blue)", body: "3 meals awaiting your verification." },
  { level: "On track", color: "var(--color-green)", body: "Logging consistently and hitting targets." },
];

const steps = [
  {
    icon: UserPlus,
    title: "Invite your clients",
    body: "Share your trainer code. Clients download FitLens AI for free and land in your roster and your squad.",
  },
  {
    icon: ClipboardList,
    title: "Build and assign their plans",
    body: "Write a meal plan or a workout plan once and give it to as many clients as you like.",
  },
  {
    icon: LineChart,
    title: "Track progress and coach",
    body: "Meals and workouts land on your dashboard, with a daily list of who needs you. Step in before anyone drifts.",
  },
];

const pilotFacts = [
  ["Free for up to 10 clients", "Pilot trainers keep 10 free clients after launch. Coaching more? Email us and we'll add room."],
  ["Clients always free", "Your clients never pay to use FitLens AI."],
  ["iPhone and Android", "FitLens AI is on the App Store and Google Play now."],
  ["Private by default", "No ads. Data is never sold, and clients can delete their account any time."],
];

// Every feature in the app today, grouped. The hero's feature count comes
// from this list, so the two always match.
const featureGroups = [
  {
    title: "Trainer tools",
    chips: [{ src: "/screens/chips/assistant.webp", h: 358, alt: "FitLens AI assistant answering how is Maya doing this week" }, { src: "/screens/chips/needs-you.webp", h: 343, alt: "Summary card: 3 clients need you today" }, { src: "/screens/chips/snapshot.webp", h: 470, alt: "Maya Chen: 3 meals today, 76% of the plan followed this week" }],
    features: [
      { icon: Sparkles, name: "FitLens AI assistant", body: "Ask how a client's week went, or get a plan draft you edit and assign." },
      { icon: FileText, name: "PDF plan import", body: "Turn a PDF program or meal plan into an editable plan." },
      { icon: LayoutDashboard, name: "Daily attention queue", body: "Clients who stop logging or miss targets, ranked by urgency." },
      { icon: UserRound, name: "Client snapshots", body: "Adherence, weight trend, targets and notes on one screen." },
      { icon: ClipboardCheck, name: "Meal review", body: "Check each meal's photo and macros, correct them, then verify." },
      { icon: Target, name: "Targets per client", body: "Calorie and macro goals FitLens AI tracks every day." },
      { icon: SlidersHorizontal, name: "Coaching style and rules", body: "Set how strict alerts are and what counts as off track." },
      { icon: ChartColumn, name: "Workout analytics", body: "Who's training consistently and how their strength is moving." },
      { icon: NotebookPen, name: "Private client notes", body: "Notes only you can see, kept with each client." },
      { icon: KeyRound, name: "Trainer code", body: "Clients join your roster with one code." },
    ],
  },
  {
    title: "Workouts",
    chips: [{ src: "/screens/chips/sets.webp", h: 453, alt: "Workout player: 95 lb by 8 reps, set 1 ticked, set 2 now" }, { src: "/screens/chips/rest.webp", h: 525, alt: "Rest timer counting down from 1:58" }, { src: "/screens/chips/builder.webp", h: 276, alt: "Workout plan: Barbell Bench Press 4 by 8, Barbell Overhead Press 3 by 8" }],
    features: [
      { icon: CalendarDays, name: "Workout plan builder", body: "Weekly days or a rotation, with sets, reps, weight and rest." },
      { icon: Library, name: "650+ exercise library", body: "Search by muscle or equipment, with illustrations." },
      { icon: SquarePlus, name: "Custom exercises", body: "Add your own exercises with instructions and a photo." },
      { icon: Video, name: "Your demo videos", body: "Record a demo or paste a YouTube or Vimeo link." },
      { icon: Copy, name: "Templates and duplicates", body: "Start from a template or copy a plan you wrote." },
      { icon: CirclePlay, name: "Guided workouts", body: "Clients follow one set at a time and tick each set." },
      { icon: Timer, name: "Rest and set timers", body: "A rest countdown and a timer for every set." },
      { icon: Repeat, name: "Exercise swaps", body: "Swap for a similar exercise when a machine is taken." },
      { icon: History, name: "Workout history", body: "Every session, set by set, against your targets." },
    ],
  },
  {
    title: "Nutrition",
    chips: [{ src: "/screens/chips/meal-result.webp", h: 724, alt: "Meal photo with a calorie label on each food, 635 kcal in total" }, { src: "/screens/chips/rings.webp", h: 370, alt: "Calorie, protein and water rings for the day" }, { src: "/screens/chips/describe.webp", h: 226, alt: "A meal described in one sentence" }],
    features: [
      { icon: Camera, name: "Photo meal logging", body: "Snap a plate; FitLens AI estimates calories and macros." },
      { icon: Type, name: "Describe a meal", body: "Type what you ate in one sentence instead." },
      { icon: Utensils, name: "Meal plans", body: "Single meals or full days, shared with any client." },
      { icon: Droplet, name: "Water tracking", body: "Daily water against a goal, in a tap." },
      { icon: Scale, name: "Weight trends", body: "Weigh-ins and trends, not just today's number." },
    ],
  },
  {
    title: "Communication and accountability",
    features: [
      { icon: MessageCircle, name: "Direct chat", body: "One-to-one messages between you and each client." },
      { icon: Share2, name: "Share meals in chat", body: "Send a meal straight into the conversation." },
      { icon: ListChecks, name: "Shared tasks and habits", body: "To-dos either side can add, ticked off in the app or chat." },
      { icon: Users, name: "Private squads", body: "A group feed for your clients." },
      { icon: Trophy, name: "Leaderboard", body: "Friendly competition inside your squad." },
      { icon: Heart, name: "Reactions and comments", body: "Clients cheer each other on." },
      { icon: Bell, name: "Reminders and notifications", body: "Nudges to log, plus alerts you choose." },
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
  ["", "650", "+", "exercises for your plans"],
  ["", "5", "s", "for a client to log a meal"],
  ["$", "0", "", "10 clients, for pilot trainers"],
];

const faqs = [
  {
    q: "What is FitLens AI?",
    a: "FitLens AI is a coaching app for personal trainers. Clients log meals with a photo or a short description and follow their trainer's workout plans set by set, and the trainer sees every client in one dashboard. It isn't related to the other apps called FitLens AI, such as posture or body-scan apps: this FitLens AI is made for trainers and their clients.",
  },
  {
    q: "How does FitLens AI help me coach more clients?",
    a: "It takes over the managing that limits how many clients one trainer can handle: chasing food diaries, rewriting the same plans, and working out who is slipping. Clients log meals and workouts themselves, you write each plan once, and a daily list tells you who needs you. That time goes back into coaching, or into taking on more clients.",
  },
  {
    q: "How much does FitLens AI cost?",
    a: "During the pilot, FitLens AI is free for trainers coaching up to 10 clients, and trainers who join the pilot keep 10 free clients after launch. Clients always use the app for free. Coaching more than 10? Email contact@usefitlens.com and we'll add room for more.",
  },
  {
    q: "How accurate is the AI?",
    a: "FitLens AI estimates each meal ingredient by ingredient and shows a confidence score, so clients can check what it found. It's built for coaching decisions, not medical advice, and you can review every meal from your dashboard.",
  },
  {
    q: "Can I build workout plans too?",
    a: "Yes. Pick from more than 650 exercises (or add your own), set sets, reps, weight and rest, and share the plan with any client. Clients follow it set by set with a rest timer, and you see every session they log.",
  },
  {
    q: "What do my clients need?",
    a: "Just the FitLens AI app, on iPhone from the App Store or Android from Google Play. They sign up, enter your trainer code, and they're in your roster and your squad straight away.",
  },
  {
    q: "Is there an Android app?",
    a: "Yes. FitLens AI is on Google Play for Android phones, and on the App Store for iPhone.",
  },
  {
    q: "What happens to my clients' data?",
    a: "It's stored securely, never sold, and never used for advertising. Clients can delete their account and data at any time from the app.",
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
      <Problem />
      <Dashboard />
      <VideoScene />
      <Workouts />
      <Nutrition />
      <Demo />
      <Clients />
      <FitTeaser />
      <HowItWorks />
      <Pilot />
      <Features />
      <Faq />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <>
      <HeroScene
        dashboard={screens.dashboard}
        card={
          <div className="mx-auto w-full max-w-6xl">
            <h1 className="mx-auto max-w-4xl">
              <span className="block text-[15px] font-bold tracking-normal text-accent-text">Personal trainer app</span>{" "}
              {/* the space keeps "app" and "More" separate words for search engines */}
              <span className="hs-title mt-3 block text-[min(3rem,12.2vw)] font-extrabold leading-[0.95] sm:text-7xl lg:text-[6.5rem]">
                <span className="block">More clients.</span> <em className="block not-italic">Less chasing.</em>
              </span>
            </h1>
            <p className="hs-lede mx-auto mt-6 max-w-2xl text-[17px] font-medium leading-7 text-ink-2">
              FitLens AI is the personal trainer app for coaching nutrition and
              training in one place. Clients log meals with a photo and follow your
              workouts set by set; you get one dashboard that shows who needs you
              today. FitLens AI takes care of the managing, so you can coach more
              clients and take on new ones.
            </p>
            <div className="mt-7 flex flex-col items-center gap-4">
              <PilotForm id="hero-email" agentTool />
              <StoreBadges placement="home-hero" />
              <Link href="#how" className="hs-how inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink">
                See how it works <ArrowRight className="h-4 w-4" aria-hidden />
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
          Clients always free · iPhone and Android ·{" "}
          <Link href="#features" className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
            See every feature
          </Link>
        </p>
      </div>
    </>
  );
}

function Problem() {
  return (
    <section id="problem" className={section}>
      <div className={container}>
        <SectionHeading
          eyebrow="The problem"
          title="Client coaching shouldn't live in five apps."
          intro="Most trainers juggle WhatsApp, spreadsheets, PDFs and screenshots to keep track of clients. It works for a few clients, then all the chasing decides how many more you can take on."
        />

      </div>
      <TearScene />
      <div className={container}>
        <div className="reveal mt-24 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-card p-6 sm:p-8">
            <p className="text-sm font-semibold text-ink-2">Without FitLens AI</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {scattered.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm text-ink-2"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3">
              {withoutFitLens.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-6 text-ink-2">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-2/50" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] bg-card p-6 ring-2 ring-accent/60 sm:p-8">
            <p className="text-sm font-semibold text-ink">With FitLens AI</p>
            <p className="mt-5 text-2xl font-bold tracking-tight text-ink">
              One app for your clients&apos; meals, workouts and check-ins.
            </p>
            <ul className="mt-6 space-y-3">
              {withFitLens.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-6 text-ink">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-green" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dashboard() {
  return (
    <section id="dashboard" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        {/* On phones the hero already shows the dashboard just above */}
        <div className="reveal order-2 hidden justify-center lg:order-1 lg:flex">
          <Phone
            screen={screens.dashboard}
            sizes="(min-width: 1024px) 340px, 78vw"
            className="w-[78vw] max-w-[340px]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="The trainer dashboard"
            title="What does the trainer dashboard show you?"
            intro="What every client ate, how they're trending, and who needs you today, ranked by urgency. No more chasing screenshots and food diaries."
          />
          <div className="mt-8 space-y-2.5">
            <p className="text-sm text-ink-2">Example attention queue</p>
            {signals.map((signal) => (
              <div key={signal.level} className="flex items-start gap-3 rounded-2xl bg-card px-4 py-3.5">
                <span
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: signal.color }}
                  aria-hidden
                />
                <p className="text-[15px] leading-6 text-ink">
                  <span className="font-semibold">{signal.level}.</span>{" "}
                  <span className="text-ink-2">{signal.body}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`${container} mt-20 grid gap-6 sm:grid-cols-2`}>
        {[
          {
            screen: screens.clientDetail,
            title: "Client snapshots",
            body: "Adherence, weight trend, targets, notes and meals awaiting review on one screen.",
          },
          {
            screen: screens.mealReview,
            title: "Meal review",
            body: "See each logged meal with its photo and AI breakdown, add a note, and mark it as verified.",
          },
        ].map(({ screen, title, body }) => (
          <article
            key={title}
            className="reveal flex flex-col items-center overflow-hidden rounded-[var(--radius-card)] bg-card px-6 pt-8 text-center"
          >
            <h3 className="text-xl font-bold tracking-tight text-ink">{title}</h3>
            <p className="mt-2 max-w-sm text-[15px] leading-6 text-ink-2">{body}</p>
            <div className="mt-8 h-[300px] w-full max-w-[260px] overflow-hidden sm:h-[360px]">
              <Phone screen={screen} sizes="260px" className="w-full" />
            </div>
          </article>
        ))}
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
            eyebrow="Workout plans"
            title="Workout plans, logged set by set."
            intro="Build the plan once from more than 650 exercises and share it. Your clients follow it one set at a time, and every set lands in FitLens AI next to their meals."
          />
          <CheckList
            items={[
              ["Sets, reps and weight in place", "Type the targets right on each exercise, plus rest, notes and timed holds."],
              ["Your own demo videos", "Record a quick demo or paste a link, and it shows on that exercise."],
              ["Every session, logged", "See each set your client did against your targets, and how long it took."],
            ]}
          />
          <TextLink href="/workout-plans">How workout plans work in FitLens AI</TextLink>
        </div>
        <div className="reveal flex items-end justify-center gap-5 pt-8">
          <Phone
            screen={screens.builder}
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

function Nutrition() {
  return (
    <section id="nutrition" className={section}>
      <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
        <div className="reveal order-2 flex items-end justify-center gap-5 pt-8 lg:order-1">
          <Phone
            screen={screens.mealResult}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px] -translate-y-8"
          />
          <Phone
            screen={screens.mealPlans}
            sizes="(min-width: 1024px) 260px, 42vw"
            className="w-[42vw] max-w-[260px]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Nutrition tracking"
            title="Nutrition tracking that shows what clients actually eat."
            intro="Clients snap a photo of their plate or type what they ate. FitLens AI estimates calories, protein, carbs and fat ingredient by ingredient, and the meal lands on your dashboard for review."
          />
          <CheckList
            items={[
              ["Photo in, macros out", "A full breakdown of every meal, with ingredients you can check."],
              ["Meal plans, written once", "Build a single meal or a full day and share it with as many clients as you like."],
              ["Trainer review", "Verify meals, leave notes, and spot patterns across the week."],
            ]}
          />
          <TextLink href="/for-trainers">Nutrition tracking for personal trainers</TextLink>
        </div>
      </div>

    </section>
  );
}

function Clients() {
  return (
    <section id="clients" className={section}>
      <div className={container}>
        <SectionHeading
          center
          eyebrow="For your clients"
          title="A client app they'll actually use."
          intro="The easier it is for clients to log, the more of their week you actually see. FitLens AI makes it a photo, not a chore, and today's workout is waiting on their home screen."
        />
        {/* Three screens on larger displays; on phones just today's workout, at a readable size */}
        <div className="reveal mt-14 grid items-end gap-8 sm:grid-cols-3">
          {[
            { screen: screens.describe, caption: "Log a meal", phoneOnly: false },
            { screen: screens.today, caption: "Today's workout", phoneOnly: true },
            { screen: screens.clientHome, caption: "Progress at a glance", phoneOnly: false },
          ].map(({ screen, caption, phoneOnly }) => (
            <figure key={caption} className={`m-0 ${phoneOnly ? "" : "hidden sm:block"}`}>
              <Phone
                screen={screen}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 70vw"
                className="mx-auto w-[70vw] max-w-[280px] sm:w-full"
              />
              <figcaption className="mt-4 text-center text-sm font-medium text-ink-2">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Photo in, macros out", "A full breakdown of every meal, with ingredients they can check."],
            ["Today at a glance", "Calories, protein, carbs, fat and water in one ring."],
            ["Plans from your coach", "Meals and workouts their trainer shares, ready to follow."],
            ["A squad that keeps them honest", "Share meals, cheer each other on, message their coach."],
          ].map(([title, body]) => (
            <li key={title} className="rounded-[var(--radius-card)] bg-card p-5">
              <p className="text-[15px] font-semibold text-ink">{title}</p>
              <p className="mt-1.5 text-sm leading-6 text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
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
            <Phone screen={screens.celebration} sizes="(min-width: 1024px) 260px, 42vw" className="w-[42vw] max-w-[260px] -translate-y-8" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className={section}>
      <div className={container}>
        <SectionHeading center eyebrow="How it works" title="Start coaching clients in three steps." />
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="reveal rounded-[var(--radius-card)] bg-card p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-on-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-ink-2">Step {i + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Pilot() {
  return (
    <section id="pilot-details" className={section}>
      <div className={container}>
        <SectionHeading
          eyebrow="The pilot"
          title="The free trainer pilot. Straightforward terms."
          intro="We're onboarding a small group of personal trainers first. Here is exactly what that means."
        />
        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilotFacts.map(([term, detail]) => (
            <div key={term} className="reveal rounded-[var(--radius-card)] bg-card p-6">
              <dt className="text-lg font-bold tracking-tight text-ink">{term}</dt>
              <dd className="m-0 mt-2 text-[15px] leading-6 text-ink-2">{detail}</dd>
            </div>
          ))}
        </dl>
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
          intro="Clients snap a photo of a meal or type a short description, and FitLens AI estimates calories, protein, carbs and fat, ingredient by ingredient. Below is a real analysis from the app: the meal a client described, the macros and every ingredient FitLens AI found."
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
          title="Everything a personal trainer needs. Nothing they don't."
          intro="Everything in FitLens AI today, for you and for your clients."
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
          <SectionHeading eyebrow="FAQ" title="Questions trainers ask about FitLens AI." />
          <TextLink href="/guides">Guides for personal trainers</TextLink>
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

function FinalCta() {
  return (
    <section id="pilot" className={section}>
      <div className={`${container} text-center`}>
        <Eyebrow>Join the pilot</Eyebrow>
        <h2 className="mx-auto mt-3 max-w-3xl text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Grow your <em>client list.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-2">
          We&apos;re onboarding a small group of personal trainers first. Leave
          your email and we&apos;ll set you up, free for up to 10 clients,
          and you keep that after launch.
          FitLens AI is on the App Store and Google Play now. Your clients always use it for free.
        </p>
        <div className="mt-9 flex flex-col items-center gap-4">
          <PilotForm id="pilot-email" />
          <StoreBadges placement="home-pilot" />
        </div>
      </div>
    </section>
  );
}
