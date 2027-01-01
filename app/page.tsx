import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-chrome";
import { StructuredData } from "@/components/structured-data";
import { Reviews } from "@/components/reviews";
import { PilotForm } from "@/components/pilot-form";
import { StoreBadges } from "@/components/store-badges";
import { CircleFilm, Finale, type Scene } from "@/components/circle-film";
import { VideoScene } from "@/components/home-scenes";
import { TryPhone } from "@/components/try-phone";
import { FeatureList } from "@/components/feature-list";
import { Questions, Rows, SectionHeading, TextLink, container, section } from "@/components/plain";
import { FIT_PATH, TEASER } from "@/lib/fit";
import { SOLO_PATH } from "@/lib/site";
import { FAQS } from "@/lib/faqs";
import { featureGroups } from "@/lib/features";

// Server-rendered home page. The client code is the navigation's mobile
// menu, the phone you can tap, the pilot signup form and the video clips; scenes are CSS only.

const trainerPoints: [string, string][] = [
  ["Who needs you today", "See who stopped logging, who missed targets and who is on track."],
  ["Every meal and every set", "Check meals, leave a note and see each workout they log."],
  ["Plans you write once", "Build a workout or a meal plan and share it with any client."],
  ["Free for up to 5 clients", "Clients never pay. Early trainers who were given 10 free clients keep them."],
];

const featureCount = featureGroups.reduce((total, group) => total + group.features.length, 0);

const faqs = FAQS["/"];

/* ---------- page ---------- */

// The store film, scrolled: one story for people, one for trainers. Every heading runs
// through the phone; every fact is something the app does today
const meScenes: Scene[] = [
  {
    look: "on-black",
    left: ["Snap."],
    right: ["Done."],
    phone: "meal-u",
    text: "FitLens AI counts the calories, protein, carbs and fat, food by food. You have the last word.",
    bits: [["typed", "Type it.", "One sentence is enough."], ["same", "Same again?", "One tap."], ["barcode", "Scan it.", "Point at a packet\u2019s barcode."]],
    link: { href: SOLO_PATH, text: "How meal tracking works" },
  },
  {
    look: "on-paper",
    left: ["Pick a", "plan."],
    right: ["Just start."],
    phone: "all-plans-u",
    text: "Ready-made workout plans for home, dumbbells and the gym. The days, sets and rest are already worked out for you.",
    bits: [["goblet", "650+ exercises", "with pictures"], ["start-upper", "Today\u2019s workout,", "ready to start"]],
    link: { href: "/workout-app", text: "See the ready-made plans" },
  },
  {
    look: "on-graphite",
    left: ["Don\u2019t", "think."],
    right: ["Just lift."],
    phone: "bench-press-u",
    text: "One set at a time. You see the exercise, the weight and the reps. Lift, tap Done, rest.",
    bits: [["rest", "The rest timer", "starts by itself"], ["sets", "Last time\u2019s weight", "on every set"], ["totals", "Every set", "added up"]],
    link: { href: "/workout-plans", text: "See how workouts work" },
  },
  {
    look: "on-orange",
    left: ["Ask"],
    right: ["FitLens AI."],
    phone: "ai-u",
    text: "Training on your own? It knows your meals, targets and allergies. It plans your food, finds exercises and logs your weight, and nothing changes until you tap yes.",
    bits: [["chart", "\u201cAm I eating enough protein?\u201d"], ["dinner", "\u201cSomething quick for dinner?\u201d"]],
    link: { href: SOLO_PATH, text: "What it can do for you" },
  },
  {
    look: "on-night",
    left: ["Steps.", "Sleep."],
    right: ["In sync."],
    phone: "sleep-u",
    text: "Connect Apple Health or Health Connect, and your day fills itself in. Nothing to type.",
    bits: [["trail", "Your steps,", "against your usual day"], ["weight", "Your weight:", "the trend, not one number"]],
  },
  {
    look: "on-green",
    left: ["Missed", "a day?"],
    right: ["No guilt."],
    phone: "profile-u",
    text: "FIT turns small, everyday effort into progress you can see.",
    bits: [["streak", "Streak Freeze", "covers a missed day"], ["medals", "Medals", "for streaks and records"], ["week", "Your week,", "at a glance"]],
    link: { href: FIT_PATH, text: TEASER.link },
  },
  // Journey Photos isn't in the app yet, so no store button and no place in the feature list.
  // Only a hint: no app screen, no dates and no details, because they may still change.
  {
    soon: true,
    look: "on-graphite",
    left: ["Coming", "soon."],
    right: ["See how far", "you\u2019ve come."],
    phone: "photos-hint2-u",
    text: <><strong>Journey Photos.</strong> Your body&apos;s journey, in photos. Stored on your phone, only for you.</>,
    bits: [],
  },
];

const proScenes: Scene[] = [
  {
    look: "on-paper",
    left: ["One code."],
    right: ["They\u2019re in."],
    phone: "my-trainer-u",
    text: "Your client joins with your code and sees your profile. They log their day in their app, and it shows up in yours.",
    bits: [["chat", "Chat", "one to one"], ["podium", "A private squad", "with a leaderboard"], ["finn", "Who needs you,", "before they quit"]],
    link: { href: "/for-clients", text: "What your clients see" },
  },
  {
    look: "on-graphite",
    left: ["Build it"],
    right: ["once."],
    phone: "t-exercises-u",
    text: "Make workout and meal plans the way you coach: sets, reps, weight, rest and notes. Save them and use them again.",
    bits: [["builder", "Sets, reps, weight and rest,", "your way"], ["cover", "Saved once.", "Used again and again."]],
    link: { href: "/workout-plans", text: "See the plan builder" },
  },
  {
    look: "on-orange",
    left: ["Or just"],
    right: ["ask."],
    phone: "t-ai-u",
    text: "Not in the mood to build it yourself? FitLens AI drafts the workout or the meals. You change what you like, and nothing reaches a client until you say so.",
    bits: [["job", "Messages it wrote,", "waiting for your OK"], ["chips", "Workouts, meals, bookings:", "just ask"], ["session", "Sessions,", "booked in your calendar"]],
    link: { href: "/ai-for-personal-trainers", text: "What the AI does for trainers" },
  },
  {
    look: "on-green",
    left: ["One plan."],
    right: ["Every", "client."],
    phone: "t-share-u",
    text: "Tick the clients who should get it, or tick everyone. It lands in their app, ready to start.",
    bits: [["plans", "Meal plans", "for one client or many"], ["client-plan", "What they see:", "your plan, your name"]],
    link: { href: "/meal-plan-app-for-personal-trainers", text: "How meal plans work" },
  },
  {
    look: "on-night",
    left: ["Is it", "working?"],
    right: ["See it."],
    phone: "t-analytics-u",
    text: "See who follows the plan, who logs and who is getting stronger, for one client or all of them.",
    bits: [["followed", "How much of the plan", "they followed"], ["lifts", "Who is", "getting stronger"]],
  },
  {
    look: "on-paper",
    left: ["Check", "a meal."],
    right: ["One tap."],
    phone: "t-check-u",
    text: "The photo, the calories and what\u2019s in it. Tap Looks right, fix a number, or leave a note.",
    bits: [["targets", "Targets", "set by you"], ["note", "Your note", "shows on their meal"], ["walks", "Steps and sleep,", "when they share them"]],
    link: { href: "/for-trainers", text: "FitLens AI for Trainers" },
  },
];

export default function Home() {
  return (
    <main className="landing min-h-screen overflow-x-clip">
      <StructuredData faqs={faqs} />
      <SiteNav />
      <CircleFilm me={meScenes} pro={proScenes} />
      {/* the trainer part comes first when the switch says "For trainers", last when it doesn't (film.css) */}
      <div className="rest">
        <TryIt />
        <VideoScene />
        <Science />
        <div className="on-light">
          <Features />
          <Questions faqs={faqs}>
            <TextLink href="/support">Need help? Contact us</TextLink>
          </Questions>
        </div>
        <Trainers />
      </div>
      <Reviews />
      <Finale>
        <p>One meal, one walk or one workout is enough. FitLens AI is free on iPhone and Android.</p>
        <StoreBadges placement="home-end" className="for-me mt-7! sm:[&>div]:flex-nowrap lg:justify-start!" />
        <StoreBadges trainers placement="home-end-trainers" className="for-pro mt-7! sm:[&>div]:flex-nowrap lg:justify-start!" />
      </Finale>
      <SiteFooter />
    </main>
  );
}

// The trainer part of the home page, with the "help me get started" form (/#trainers-start; #pilot is its old address)
function Trainers() {
  return (
    <section id="trainers-start" className={section}>
      <span id="pilot" className="block scroll-mt-36 lg:scroll-mt-44" />
      <div className={`${container} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <SectionHeading
            title={<>Personal trainer? <span className="block text-ink-2">More clients.</span> <span className="block text-ink-2">Less chasing.</span></>}
            intro="A personal trainer app that takes care of the managing, so you can coach. Your clients log their day, and you see who needs you."
          />
          <StoreBadges trainers placement="home-trainers" className="mt-9! justify-start!" />
          <TextLink href="/for-trainers">See FitLens AI for Trainers</TextLink>
        </div>
        <div>
          <Rows items={trainerPoints} />
          <p className="mb-3 mt-9 text-[17px] text-ink-2">Want help getting started? Leave your email.</p>
          <PilotForm id="pilot-email" agentTool />
        </div>
      </div>
    </section>
  );
}

// The app itself, small enough to tap around in. The switch picks whose app it is
function TryIt() {
  return (
    <section id="try" className="scene last try on-black">
      <h2 className="contents">
        <span className="scene-l big">Try it.</span>{" "}
        <span className="scene-r big">Right now.</span>
      </h2>
      <div className="scene-phone for-me">
        <TryPhone start="home"><StoreBadges placement="home-try" /></TryPhone>
      </div>
      <div className="scene-phone for-pro">
        <TryPhone start="t-dash"><StoreBadges trainers placement="home-try-trainers" /></TryPhone>
      </div>
      <div className="scene-text">
        <p className="for-me">Want to look at the app without downloading it? Tap the phone. Snap a dinner or start a workout.</p>
        <p className="for-pro">Want to look at the app without downloading it? Tap the phone. See who needs you, or share a plan.</p>
      </div>
    </section>
  );
}

// How a daily target is worked out: the app's own steps and limits, for one made-up person
const steps: { n: React.ReactNode; title: string; body: React.ReactNode }[] = [
  { n: "1,400", title: "What your body burns at rest", body: <>The Mifflin-St Jeor equation: 10 × weight in kg, plus 6.25 × height in cm, minus 5 × age, minus 161. For men, the last part is plus 5.</> },
  { n: "1,925", title: "What you burn in a normal day", body: <>Rest, times how active you are: from 1.2 if you mostly sit to 1.9 if you train hard every day. Here it&rsquo;s 1.375, for one to three workouts a week.</> },
  { n: "1,425", title: "What your goal needs", body: <>Here it&rsquo;s 500 a day less, about 1 lb a week. We never take off more than 750, and never go below 1,200 or what your body burns at rest.</> },
  {
    n: <span className="sci-macros"><i style={{ color: "var(--protein)" }}>125</i> <i style={{ color: "var(--carbs)" }}>125</i> <i style={{ color: "var(--fat)" }}>48</i></span>,
    title: "Grams of protein, carbs and fat",
    body: <>A gram of protein or carbs holds 4 calories. A gram of fat holds 9. To lose weight, we split the day 35% protein, 35% carbs and 30% fat.</>,
  },
];

function Science() {
  return (
    <section id="demo" className={section}>
      <div className={container}>
        <SectionHeading
          title="How does FitLens AI track calories and macros?"
          intro="With a published formula and four steps. Here they are for a woman who is 30, 5 ft 5 (165 cm) and 150 lb (68 kg), and wants to lose weight."
        />
        <ol className="sci plain-list mt-14">
          {steps.map(({ n, title, body }) => (
            <li key={title}>
              <span className="sci-n big">{n}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="sci-more">
          <div>
            <h3>Where the formula comes from</h3>
            <p>
              Researchers measured 498 adults and <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" target="_blank" rel="noopener noreferrer">published it in 1990</a>.
              A <a href="https://doi.org/10.1016/j.jada.2005.02.005" target="_blank" rel="noopener noreferrer">2005 review</a> compared it with other formulas. It came within 10% of the measured number for more people than any of the others.
            </p>
          </div>
          <div>
            <h3>Then your day adds up</h3>
            <p>Every meal is counted food by food and added to your day. Scan a packet, and its numbers come from Open Food Facts, a public list of food labels.</p>
          </div>
          <div>
            <h3>It&rsquo;s a starting point</h3>
            <p>No formula is exact for everyone. When your 7-day average weight moves by 1 kg, about 2 lb, your numbers are worked out again. If you have a trainer, they can set them.</p>
          </div>
        </div>
        <TextLink href="/guides/ai-calorie-counter-accuracy">How close are calorie counts?</TextLink>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className={section}>
      <div className={container}>
        <SectionHeading
          title="Everything you need. In one app."
          intro={`All ${featureCount} features in FitLens AI today, for you and for your trainer.`}
        />
        <div className="mt-16 flex flex-col gap-16">
          {featureGroups.map((group) => (
            <div key={group.title} data-group={group.title}>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-ink">{group.title}</h3>
                <span className="text-2xl font-medium text-ink-2">{group.features.length}</span>
              </div>
              <FeatureList label={group.title} count={group.features.length}>
                {group.features.map(({ name, body }) => (
                  <li key={name} className="border-t border-line pb-3 pt-4">
                    <span className="block text-[17px] font-semibold text-ink">{name}</span>
                    <span className="mt-0.5 block text-[15px] leading-6 text-ink-2">{body}</span>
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
