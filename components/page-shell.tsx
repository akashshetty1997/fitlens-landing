import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { PageFilm, type Opening, type Scene } from "@/components/circle-film";
import { Ending } from "@/components/plain";
import { StoreBadges } from "@/components/store-badges";
import { SITE_URL } from "@/lib/site";

type Crumb = { name: string; path: string };

export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/**
 * Shell for the trainer pages (use cases, comparisons): the first view and its scenes, then
 * the text on paper, the stores and the footer. WebPage + BreadcrumbList schema.
 */
export function PageShell({
  path,
  title,
  description,
  crumbs,
  open,
  scenes,
  placement,
  intro,
  end,
  mail,
  updated,
  children,
}: {
  path: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  /** The heading (H1) split around its phone */
  open: Omit<Opening, "crumbs">;
  scenes?: Scene[];
  /** Names this page's first store buttons in the Play link */
  placement: string;
  /** Opens the text, in larger type */
  intro: React.ReactNode;
  /** The last words of the page, its own on every page */
  end: { lines: string[]; body: string };
  /** The trainer email form: ids for the one in the first view and the one at the end */
  mail?: { open?: string; end?: string };
  updated?: string;
  children: React.ReactNode;
}) {
  const url = `${SITE_URL}${path}`;
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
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
        itemListElement: trail.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
        })),
      },
    ],
  };

  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />
      <PageFilm open={{ ...open, crumbs: trail }} scenes={scenes} mail={mail?.open} get={<StoreBadges trainers placement={placement} />} />

      <div className="on-light read">
        <div className="guide-prose">
          <div className="read-lead">{intro}</div>
          {children}
        </div>
        {updated && (
          <div>
            <p className="read-in read-note mt-12">Last updated {longDate(updated)}</p>
          </div>
        )}
      </div>

      <Ending trainers placement="page-end" mail={mail?.end} {...end} />
      <SiteFooter />
    </main>
  );
}
