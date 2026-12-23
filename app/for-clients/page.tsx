import type { Metadata } from "next";
import { AppPage, Bento } from "@/components/app-page";
import { ClientsStory } from "@/components/page-stories";
import { Chip, LitList } from "@/components/scroll-story";
import { SOLO_PATH, pageOpenGraph } from "@/lib/site";

const path = "/for-clients";
const title = "FitLens AI for Clients of Personal Trainers";
const description =
  "Your trainer sends you a code. Log meals with a photo, follow your workouts one set at a time and chat with your trainer in one app. Free for clients.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

export default function ForClientsPage() {
  return (
    <AppPage
      path={path}
      name="For clients"
      title={title}
      description={description}
      eyebrow="For clients of personal trainers"
      heading={["Your trainer,", "between sessions."]}
      intro="Your trainer sends you a code. You log meals with a photo, follow your workouts one set at a time, and chat with your trainer, all in one app. It's free for you."
      note="Free for clients, always. On iPhone and Android."
      screen={{ src: "/screens/hd/client-home.webp", alt: "Client home: nutrition rings, water and tasks from the trainer" }}
      chips={
        <>
          <Chip title="Meal checked" sub="By your trainer" dot="#4ADE80" style={{ left: -210, top: 150 }} />
          <Chip title="Today's workout" sub="Push day, 6 exercises" style={{ right: -210, top: 420 }} delay={2} />
        </>
      }
      placement="for-clients"
      faqs={[
        { q: "Do I have to pay?", a: "No. Clients always use FitLens AI for free." },
        {
          q: "What does my trainer see?",
          a: "The meals, workouts and weight you log, and your steps and sleep if you choose to share them from Apple Health or Health Connect.",
        },
        {
          q: "What if I miss a day?",
          a: "Streak Freeze can save your streak automatically, for free. It covers one missed day, then resets after a week.",
        },
        {
          q: "I don't have a trainer. Can I still use it?",
          a: "Yes. You get daily targets, AI meal logging and the FitLens AI help buddy.",
          link: { href: SOLO_PATH, text: "See FitLens AI on its own" },
        },
      ]}
      cta={{
        heading: ["Got a code from", "your trainer?"],
        body: "Download FitLens AI, enter the code, and you're in. Free on iPhone and Android.",
      }}
    >
      <LitList
        kicker="Why it helps"
        items={[
          { lead: "Logging", rest: "takes seconds.", color: "#FB923C" },
          { lead: "Your trainer", rest: "sees it without asking.", color: "#60A5FA" },
          { lead: "Your plan", rest: "is on your phone.", color: "#4ADE80" },
          { lead: "Your wins", rest: "get noticed.", color: "#FBBF24" },
        ]}
      />
      <ClientsStory />
      <Bento
        title="Join your trainer in three steps"
        items={[
          ["1. Download FitLens AI", "Free on the App Store and Google Play."],
          ["2. Create your account", "Answer a few questions about you and your goal."],
          ["3. Enter your trainer's code", "Your trainer gets you in their list, and their targets and plans show up for you."],
        ]}
      />
    </AppPage>
  );
}
