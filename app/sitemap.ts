import type { MetadataRoute } from "next";
import { SITE_URL, SOLO_PATH } from "@/lib/site";
import { GUIDES } from "@/lib/guides";

// lastmod = the date a page's content last changed. Google only trusts lastmod when it is
// accurate, so update a page's date here when you change what it says (not for styling).
// Guides take theirs from `updated` in lib/guides.ts.
const guideDates = GUIDES.map((g) => g.updated ?? g.published);
const newestGuide = guideDates.reduce((a, b) => (a > b ? a : b));

const pages: { path: string; updated: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "/", updated: "2027-01-01", changeFrequency: "weekly", priority: 1 },
  { path: "/for-trainers", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.9 },
  { path: "/free-app-for-personal-trainers", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.9 },
  { path: "/ai-for-personal-trainers", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.9 },
  { path: "/compare/trainerize-alternative", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: "/workout-plans", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.9 },
  { path: "/meal-plan-app-for-personal-trainers", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.9 },
  { path: "/macro-calculator", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: "/workout-app", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: "/fit", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: "/for-clients", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: SOLO_PATH, updated: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides", updated: newestGuide, changeFrequency: "weekly", priority: 0.8 },
  { path: "/support", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.6 },
  { path: "/delete-account", updated: "2027-01-01", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy-policy", updated: "2027-01-01", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", updated: "2027-01-01", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: new Date(p.updated),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...GUIDES.map((g, i) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: new Date(guideDates[i]),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
