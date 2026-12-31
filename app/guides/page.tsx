import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/cards";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { GuideList } from "@/components/guide-layout";
import { GUIDES } from "@/lib/guides";

const description =
  "Practical guides for personal trainers on tracking client nutrition, photo-based calorie counting and building habits that stick.";

export const metadata: Metadata = {
  title: "Nutrition Coaching Guides for Personal Trainers",
  description,
  alternates: { canonical: "/guides" },
  openGraph: pageOpenGraph({
    url: "/guides",
    title: "Nutrition Coaching Guides for Personal Trainers | FitLens AI",
    description,
  }),
};

export default function GuidesPage() {
  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <PageHeader />
      <div className="on-light read read-first">
        <h1 className="read-title">
          <span className="block">Nutrition coaching,</span> explained.
        </h1>
        <p className="read-in read-note mt-10 max-w-xl">{description}</p>
        <GuideList guides={GUIDES} about />
      </div>
      <SiteFooter />
    </main>
  );
}
