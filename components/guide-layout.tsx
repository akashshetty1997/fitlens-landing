import { Fragment } from "react";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { Ending } from "@/components/plain";
import { longDate } from "@/components/page-shell";
import { GUIDES, type Guide } from "@/lib/guides";
import { cardUrl } from "@/lib/cards";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Shared page shell for guides: breadcrumbs, article schema, CTA and related guides */
export function GuideLayout({
  guide,
  children,
  cta,
}: {
  guide: Guide;
  children: React.ReactNode;
  /** The last words of the page, its own on every guide */
  cta: { lines: string[]; body: React.ReactNode; placement: string };
}) {
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const related = GUIDES.filter((g) => g.slug !== guide.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated ?? guide.published,
        mainEntityOfPage: url,
        url,
        image: `${SITE_URL}${cardUrl(`/guides/${guide.slug}`)}`,
        inLanguage: "en-US",
        author: {
          "@type": "Organization",
          name: `${SITE_NAME} team`,
          url: SITE_URL,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/guides`,
          },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />

      <article className="on-light read read-first">
        <header>
          <nav aria-label="Breadcrumb" className="read-note">
            <Link href="/">Home</Link> / <Link href="/guides">Guides</Link>
          </nav>
          <h1 className="read-title mt-6">
            {/* "Check-In" stays on one line */}
            {guide.title.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="whitespace-nowrap">{word}</span>
              </Fragment>
            ))}
          </h1>
          <p className="read-in read-note mt-10">
            By the FitLens AI team, {longDate(guide.published)}. {guide.updated && <>Updated {longDate(guide.updated)}. </>}
            {guide.readMinutes} min read.
          </p>
        </header>
        <div className="guide-prose mt-6">
          <p className="read-lead">{guide.description}</p>
          {children}
        </div>
        <section>
          <h2 className="mt-24 text-2xl font-bold tracking-tight">Related guides</h2>
          <GuideList guides={related} />
        </section>
      </article>

      <Ending trainers {...cta} />
      <SiteFooter />
    </main>
  );
}

/** One line per guide */
export function GuideList({ guides, about }: { guides: Guide[]; about?: boolean }) {
  return (
    <div className="link-rows">
      {guides.map((g) => (
        <Link key={g.slug} href={`/guides/${g.slug}`}>
          <b>{g.title}</b>
          {about && <span>{g.description} {g.readMinutes} min read.</span>}
        </Link>
      ))}
    </div>
  );
}
