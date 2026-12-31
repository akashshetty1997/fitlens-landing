import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { PageFilm, type Opening, type Scene } from "@/components/circle-film";
import { Ending, Questions, type Faq } from "@/components/plain";
import { StoreBadges } from "@/components/store-badges";
import { SITE_URL } from "@/lib/site";

/**
 * Shell for the pages aimed at people who use the app: the first view and its scenes, the
 * page's own sections on paper, questions and the stores. WebPage, BreadcrumbList and FAQPage schema.
 */
export function AppPage({
  path,
  name,
  title,
  description,
  updated,
  open,
  scenes,
  faqs,
  cta,
  placement,
  children,
}: {
  path: string;
  /** Breadcrumb name */
  name: string;
  title: string;
  description: string;
  updated?: string;
  /** The heading (H1) split around its phone */
  open: Omit<Opening, "crumbs">;
  scenes: Scene[];
  faqs: Faq[];
  cta: { heading: string[]; body: string };
  placement: string;
  children: React.ReactNode;
}) {
  const url = `${SITE_URL}${path}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        ...(updated ? { dateModified: updated } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map(({ q, a, link }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: link ? `${a} ${link.text}.` : a },
        })),
      },
    ],
  };

  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />
      <PageFilm
        open={{ ...open, crumbs: [{ name: "Home", path: "/" }, { name, path }] }}
        scenes={scenes}
        get={<StoreBadges placement={placement} />}
      />
      <div className="on-light">
        {children}
        <Questions faqs={faqs} />
      </div>
      <Ending lines={cta.heading} body={cta.body} placement={`${placement}-cta`} />
      <SiteFooter />
    </main>
  );
}
