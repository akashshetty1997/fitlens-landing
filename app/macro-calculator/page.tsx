import type { Metadata } from "next";
import Link from "next/link";
import { MacroCalculator } from "@/components/macro-calculator";
import { Questions, container } from "@/components/plain";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { pageOpenGraph } from "@/lib/cards";
import { FAQS } from "@/lib/faqs";
import { SITE_URL } from "@/lib/site";
import "./calculator.css";

const path = "/macro-calculator";
const title = "Free Macro Calculator for Trainers and Clients";
const description =
  "Work out daily calories, protein, carbs and fat in pounds or kilos, see the math, and copy the numbers as a message for your client. Free, no sign-up.";
const faqs = FAQS[path];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: pageOpenGraph({ url: path, title: `${title} | FitLens AI`, description }),
};

const url = `${SITE_URL}${path}`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-US", isPartOf: { "@id": `${SITE_URL}/#website` }, mainEntity: { "@id": `${url}#calculator` } },
    {
      "@type": "WebApplication",
      "@id": `${url}#calculator`,
      name: "Macro calculator",
      url,
      description,
      applicationCategory: "HealthApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Macro calculator", item: url },
      ],
    },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function MacroCalculatorPage() {
  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />
      <div className="on-light calc-page">
        <div className={container}>
          <h1>Macro calculator for trainers and their clients</h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-ink-2">
            Fill in a few details to get daily calories, protein, carbs and fat. No sign-up, and nothing you type is saved.
          </p>
        </div>
        <MacroCalculator />
        <Questions faqs={faqs} />
        <p className={`${container} calc-more pb-20 text-[17px] leading-7 sm:pb-28`}>
          In FitLens AI, a trainer can set these targets for a client, who logs meals with a photo.{" "}
          <Link href="/for-trainers">See how it works for trainers</Link>
        </p>
      </div>
      <SiteFooter />
    </main>
  );
}
