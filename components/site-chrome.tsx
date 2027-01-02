import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { Wordmark } from "@/components/wordmark";
import { PlayLink } from "@/components/play-link";
import { FollowBand } from "@/components/social-links";
import { APP_STORE_URL, SOLO_PATH, SUPPORT_EMAIL } from "@/lib/site";

// Header and footer shared by the home page and the content pages.

export { Wordmark };

/** Header for content pages: the same navigation as the home page */
export function PageHeader() {
  return <SiteNav />;
}

const FOOTER_GROUPS = [
  {
    title: "For you",
    links: [
      { href: SOLO_PATH, label: "FitLens AI for you" },
      { href: "/workout-app", label: "Workout app" },
      { href: "/for-clients", label: "For clients" },
      { href: "/fit", label: "FIT" },
    ],
  },
  {
    title: "For trainers",
    links: [
      { href: "/for-trainers", label: "For trainers" },
      { href: "/meal-plan-app-for-personal-trainers", label: "Meal plans" },
      { href: "/workout-plans", label: "Workout plans" },
      { href: "/ai-for-personal-trainers", label: "AI assistant" },
      { href: "/free-app-for-personal-trainers", label: "Free for trainers" },
      { href: "/compare/trainerize-alternative", label: "Trainerize alternative" },
      { href: "/for-trainers#get-app", label: "Start free as a trainer" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/macro-calculator", label: "Macro calculator" },
      { href: "/#faq", label: "FAQ" },
      { href: "/support", label: "Support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/delete-account", label: "Delete account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <FollowBand />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 py-14 sm:px-8 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
        <div className="max-lg:col-span-full">
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-2">
            Fitness, simplified. Meals, workouts, steps, sleep and weight in one
            app, on your own or with your trainer.
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="mt-4 inline-block text-sm text-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>
          {/* Text link, not Product Hunt's badge image: the image loads from their server
              and sets a cookie, and its live upvote count can't be copied as a static file */}
          <a
            href="https://www.producthunt.com/products/fitlens-ai-2"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-sm text-ink-2 transition-colors hover:text-ink"
          >
            FitLens AI on Product Hunt
          </a>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Download</p>
          <ul className="mt-3 space-y-1">
            <li>
              <PlayLink
                placement="footer"
                className="inline-flex min-h-9 items-center text-sm text-ink-2 transition-colors hover:text-ink"
              >
                Google Play
              </PlayLink>
            </li>
            <li>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center text-sm text-ink-2 transition-colors hover:text-ink"
              >
                App Store
              </a>
            </li>
          </ul>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="text-sm font-semibold text-ink">{group.title}</p>
            <ul className="mt-3 space-y-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-ink-2 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-ink-2 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} FitLens AI</span>
          <span>Photos and video: Pexels</span>
          <a
            href="https://repdb.co"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Exercise data by RepDB
          </a>
        </div>
      </div>
    </footer>
  );
}
