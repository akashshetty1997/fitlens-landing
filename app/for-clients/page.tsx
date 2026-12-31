import type { Metadata } from "next";
import { AppPage } from "@/components/app-page";
import { RowSection } from "@/components/plain";
import { clientScenes } from "@/components/page-scenes";
import { pageOpenGraph } from "@/lib/cards";
import { FAQS } from "@/lib/faqs";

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
      open={{
        look: "on-paper",
        left: ["Your trainer,"],
        right: ["between", "sessions."],
        phone: "squad-feed-u",
        kind: "For clients of personal trainers",
        lead: "Your trainer sends you a code. You log meals with a photo, follow your workouts one set at a time, and chat, all in one app. Free for clients.",
      }}
      scenes={clientScenes}
      placement="for-clients"
      faqs={FAQS["/for-clients"]}
      cta={{
        heading: ["Got a code", "from your trainer?"],
        body: "Download FitLens AI, enter the code, and you're in. Free on iPhone and Android.",
      }}
    >
      <RowSection
        title="Join your trainer in three steps."
        items={[
          ["1. Download FitLens AI", "Free on the App Store and Google Play."],
          ["2. Create your account", "Answer a few questions about you and your goal."],
          ["3. Enter your trainer\u2019s code", "Your trainer gets you in their list, and their targets and plans show up for you."],
        ]}
      />
    </AppPage>
  );
}
