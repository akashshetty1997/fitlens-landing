import Link from "next/link";
import { Phone, type Screen } from "@/components/phone";
import { Rings } from "@/components/scroll-story";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { StoreBadges } from "@/components/store-badges";
import { SITE_URL } from "@/lib/site";

// Layout for pages aimed at app users rather than trainers (For clients, For
// you): hero with a phone, the page's own sections, FAQ and a get-the-app
// block. WebPage, BreadcrumbList and FAQPage schema.

type Faq = { q: string; a: string; link?: { href: string; text: string } };

export function AppPage({
  path,
  name,
  title,
  description,
  eyebrow,
  heading,
  intro,
  note,
  screen,
  chips,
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
  eyebrow: string;
  heading: [string, string];
  intro: string;
  note: string;
  screen: Screen;
  chips?: React.ReactNode;
  faqs: Faq[];
  cta: { heading: [string, string]; body: string };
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

      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-16 px-5 pb-10 pt-14 sm:px-8 lg:pt-20">
        <div className="flex-[1_1_440px]">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-2">
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <p className="mt-8 text-sm font-bold text-accent-text">{eyebrow}</p>
          <h1 className="mt-4 text-[3rem] font-extrabold leading-[0.95] sm:text-7xl">
            {heading[0]} <span className="block text-accent">{heading[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-2">{intro}</p>
          <StoreBadges placement={placement} className="mt-8 justify-start!" />
          <p className="mt-4 text-sm text-ink-2">{note}</p>
        </div>
        <div className="relative mx-auto flex-[0_1_340px]">
          <div className="absolute left-1/2 top-1/2 h-0 w-0" aria-hidden>
            <Rings sizes={[460, 700]} pulse />
          </div>
          <Phone screen={screen} priority sizes="320px" className="relative w-[78vw] max-w-[320px]" />
          {chips}
        </div>
      </section>

      {children}

      <section className="mx-auto max-w-3xl px-5 pt-32 sm:px-8">
        <h2 className="text-center text-[2rem] font-bold sm:text-5xl">Questions</h2>
        <div className="mt-10 divide-y divide-line rounded-[var(--radius-card)] bg-card px-6">
          {faqs.map(({ q, a, link }) => (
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
              <p className="mt-2 pb-2 text-[15px] leading-7 text-ink-2">
                {a}
                {link && (
                  <>
                    {" "}
                    <Link href={link.href} className="font-medium text-accent-text underline underline-offset-4">
                      {link.text}
                    </Link>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section id="get-app" className="scroll-mt-20 px-3 pb-28 pt-32 sm:px-5">
        <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[40px] bg-card px-6 py-20 text-center">
          <div className="absolute left-1/2 top-1/2 -z-10 h-0 w-0" aria-hidden>
            <Rings sizes={[520, 820, 1120]} />
          </div>
          <h2 className="text-[2.5rem] font-extrabold leading-none sm:text-6xl">
            {cta.heading[0]} <span className="block">{cta.heading[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-2">{cta.body}</p>
          <StoreBadges placement={`${placement}-cta`} className="mt-8" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

/** A grid of short cards: a title and a line each */
export function Bento({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-32 sm:px-8">
      <h2 className="text-center text-[2rem] font-bold sm:text-5xl">{title}</h2>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([name, body]) => (
          <li key={name} className="reveal rounded-[var(--radius-card)] bg-card p-7">
            <span className="block h-1 w-9 rounded-full bg-accent" aria-hidden />
            <p className="font-display mt-4 text-xl font-bold text-ink">{name}</p>
            <p className="mt-2 text-[15px] leading-6 text-ink-2">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
