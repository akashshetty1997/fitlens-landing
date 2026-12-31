import {
  APP_STORE_URL,
  PLAY_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
} from "@/lib/site";

type Faq = { q: string; a: string };

/**
 * JSON-LD for search engines: who makes FitLens, the site itself, the iPhone
 * app, and the FAQ shown on the page.
 */
export function StructuredData({ faqs }: { faqs: Faq[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        // Other products share the name, so say plainly which FitLens AI this is.
        // "FitLens" was the site's short name until Nov 2026; keep it so old mentions match.
        alternateName: ["FitLens", "FitLens AI for Trainers"],
        description:
          "FitLens AI is an all-in-one fitness app: meals, workouts, steps, sleep and weight in one place, on your own or with your personal trainer. Trainers see every client in one dashboard.",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        sameAs: SOCIAL_LINKS.map((link) => link.href),
        email: SUPPORT_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SUPPORT_EMAIL,
          url: `${SITE_URL}/support`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#app`,
        name: "FitLens AI",
        operatingSystem: "iOS, Android",
        installUrl: [APP_STORE_URL, PLAY_URL],
        sameAs: [APP_STORE_URL, PLAY_URL],
        applicationCategory: "HealthApplication",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        screenshot: [
          `${SITE_URL}/screens/home/home.webp`,
          `${SITE_URL}/screens/home/meal.webp`,
          `${SITE_URL}/screens/home/player.webp`,
          `${SITE_URL}/screens/home/sleep.webp`,
          `${SITE_URL}/screens/home/trainer.webp`,
        ],
        featureList: [
          "AI meal analysis from a photo or text",
          "Calories, protein, carbs and fat for every meal",
          "Ready-made workout plans, followed set by set",
          "Steps and sleep from Apple Health or Health Connect",
          "Water and weight tracking with trends",
          "Streaks, milestones and recaps",
          "FitLens AI assistant for food and training questions",
          "Trainer dashboard with a daily attention queue",
          "Meal plans shared with clients",
          "Workout plans with 650+ exercises, logged set by set",
          "Rest timer and set timer for clients",
          "Shared coach and client tasks",
          "Private squads and coach chat",
        ],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: the data is static and contains no "</script>"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
