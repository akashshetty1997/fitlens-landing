import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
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
    <main className="landing min-h-screen antialiased">
      <PageHeader />
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="mb-5 text-sm font-semibold text-ink">
          Guides
        </p>
        <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Nutrition coaching,{" "}
          <em className="not-italic text-accent-text">explained.</em>
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/65">
          {description}
        </p>

        <ul className="mt-14 border-t border-line">
          {GUIDES.map((guide, i) => (
            <li key={guide.slug} className="border-b border-line">
              <Link
                href={`/guides/${guide.slug}`}
                className="group grid gap-3 py-7 sm:grid-cols-[3rem_1fr_auto] sm:gap-6"
              >
                <span className="text-sm font-semibold text-ink-2">0{i + 1}</span>
                <span>
                  <span className="block text-lg font-medium leading-snug group-hover:text-accent">
                    {guide.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-2">
                    {guide.description}
                  </span>
                  <span className="mt-3 block text-sm text-ink-2">
                    {guide.readMinutes} min read
                  </span>
                </span>
                <ArrowRight className="hidden h-5 w-5 text-ink-2 group-hover:text-accent sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <SiteFooter />
    </main>
  );
}
