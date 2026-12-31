import type { Metadata } from "next";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { PageFilm } from "@/components/circle-film";
import { fitScenes } from "@/components/page-scenes";
import { Ending, Questions, RowSection, Rows, SectionHeading, container, section } from "@/components/plain";
import { pageOpenGraph } from "@/lib/cards";
import { SITE_URL, playUrl } from "@/lib/site";
import {
  AVAILABILITY,
  CTA,
  DEMO_NOTE,
  FAQS,
  FIT_DESCRIPTION,
  FIT_PATH,
  FIT_TITLE,
  FIT_UPDATED,
  HERO,
  PRINCIPLES,
  TIMELINE,
  TRAINERS,
  VISION,
  WHY,
} from "@/lib/fit";

export const metadata: Metadata = {
  title: FIT_TITLE,
  description: FIT_DESCRIPTION,
  alternates: { canonical: FIT_PATH },
  openGraph: pageOpenGraph({ url: FIT_PATH, title: `${FIT_TITLE} | FitLens AI`, description: FIT_DESCRIPTION }),
};

function Cta({ placement, dark }: { placement: string; dark?: boolean }) {
  return (
    <a href={playUrl(placement)} target="_blank" rel="noopener noreferrer" className={`pill ${dark ? "pill-dark mt-9" : "mt-5"}`}>
      {CTA}
    </a>
  );
}

function Platforms({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      <b>Android</b> on Google Play now. <b>iPhone</b> in the next update.
    </p>
  );
}

export default function FitPage() {
  const url = `${SITE_URL}${FIT_PATH}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: FIT_TITLE,
        description: FIT_DESCRIPTION,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        dateModified: FIT_UPDATED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "FIT", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />
      <PageFilm
        open={{
          look: "on-black",
          left: ["Every effort", "counts."],
          right: ["Every", "milestone", "matters."],
          phone: "fit-intro-u",
          kind: HERO.eyebrow,
          lead: HERO.lead,
          crumbs: [{ name: "Home", path: "/" }, { name: "FIT", path: FIT_PATH }],
        }}
        scenes={fitScenes}
        get={
          <>
            <Cta placement="fit-hero" />
            <Platforms className="mt-3" />
          </>
        }
      />

      <div className="on-light">
        <section className={section}>
          <div className={container}>
            <SectionHeading title={WHY.heading} intro={WHY.sub} />
            <ul className="fit-lines">
              {WHY.points.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        </section>
        <RowSection title={TIMELINE.heading.join(" ")} intro={TIMELINE.sub} items={TIMELINE.steps.map((s) => [`${s.when}: ${s.title}`, s.body])} />
        <div id="trainers" className="scroll-mt-16">
          <RowSection title="What trainers see." items={TRAINERS.cards.map((c) => [c.title, c.body])} />
        </div>
      </div>

      <section className={section}>
        <div className={container}>
          <SectionHeading title={PRINCIPLES.heading} />
          <ul className="fit-lines">
            {PRINCIPLES.items.map(([lead, rest]) => (
              <li key={lead}>
                {lead} <span>{rest}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="on-light">
        {/* Future directions: labelled, never mixed with today's features */}
        <section id="vision" className={section}>
          <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <SectionHeading title={VISION.heading} intro={VISION.sub} />
              <p className="mt-5 text-lg font-bold text-ink">{VISION.label}</p>
            </div>
            <Rows items={VISION.cards.map((c) => [`${c.title} (${c.tag})`, c.body ?? c.points?.join(" ")])} />
          </div>
        </section>
        <RowSection title={AVAILABILITY.heading} intro={AVAILABILITY.sub} items={AVAILABILITY.platforms.map((p) => [p.name, p.status])} />
        <Questions faqs={FAQS} />
      </div>

      <Ending lines={["Start building", "the habit."]} body={DEMO_NOTE}>
        <Cta placement="fit-final" dark />
        <Platforms />
      </Ending>
      <SiteFooter />
    </main>
  );
}
