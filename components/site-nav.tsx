"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { LaunchRibbon } from "@/components/launch-ribbon";
import { APP_STORE_URL, SOLO_PATH, isTrainerPage, playUrl } from "@/lib/site";

// One navigation bar for every page. The only client code is the mobile menu.

export const NAV_LINKS = [
  { href: SOLO_PATH, label: "For you" },
  { href: "/for-clients", label: "Clients" },
  { href: "/for-trainers", label: "Trainers" },
  { href: "/workout-plans", label: "Workouts" },
  { href: "/ai-for-personal-trainers", label: "AI" },
  { href: "/fit", label: "FIT" },
  { href: "/guides", label: "Guides" },
];

// Pages for people who download the app rather than join the trainer pilot
const APP_PAGES = ["/", "/for-clients", SOLO_PATH];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const cta = APP_PAGES.includes(path)
    ? { href: "#get-app", label: "Get the app", long: "Get the app" }
    : { href: "/#pilot", label: "Join the pilot", long: "Join the free trainer pilot" };
  const button = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to its button
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-3 z-50 mx-3 mt-3 sm:mx-auto sm:max-w-[980px]">
        <nav
          aria-label="Main"
          className="flex h-[60px] items-center justify-between gap-4 rounded-full bg-[rgb(24_24_27/0.85)] pl-5 pr-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] backdrop-blur-xl backdrop-saturate-150"
        >
          <Wordmark />

          <ul className="hidden items-center lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={path === link.href ? "page" : undefined}
                  className="rounded-full px-2.5 py-2 text-[13px] font-medium text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <StoreOrbs trainers={isTrainerPage(path)} />
            <Link
              href={cta.href}
              className="hidden h-11 items-center rounded-full bg-accent px-5 text-sm font-bold text-on-accent transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {cta.label}
            </Link>
            <button
              ref={button}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-card lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="mt-2 rounded-[28px] bg-card shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] lg:hidden">
            <ul className="flex flex-col px-5 py-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center text-base text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="py-3">
                <Link
                  href={cta.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center rounded-full bg-accent text-base font-semibold text-on-accent"
                >
                  {cta.long}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>
      <LaunchRibbon />
    </>
  );
}

// Spark drift for the store buttons: end offset x, y, size, delay (globals.css "Nav store buttons")
const SPARKS = [
  [-30, -18, 4, 0], [8, -30, 3, 0.5], [30, -10, 3, 1.1], [26, 22, 4, 1.6],
  [-6, 30, 3, 2.1], [-28, 16, 3, 2.6], [18, 34, 2, 0.8],
];

function Sparks() {
  return (
    <span className="orb-sparks" aria-hidden>
      {SPARKS.map(([x, y, size, delay]) => (
        <i
          key={`${x}${y}`}
          style={{ "--x": `${x}px`, "--y": `${y}px`, "--s": `${size}px`, "--d": `${delay}s` } as React.CSSProperties}
        />
      ))}
    </span>
  );
}

function StoreOrbs({ trainers }: { trainers: boolean }) {
  return (
    <>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download FitLens AI on the App Store"
        className="store-orb store-orb--apple"
      >
        <Sparks />
        <svg viewBox="0 0 384 512" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
      </a>
      <a
        href={playUrl("nav", trainers)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get FitLens AI on Google Play"
        className="store-orb store-orb--play"
      >
        <Sparks />
        <svg viewBox="0 0 24 24" className="ml-0.5 h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
          <path d="M5 3.5v17l14.5-8.5L5 3.5z" />
          <path d="M5 3.5l9.5 11.5M5 20.5l9.5-11.5" />
        </svg>
      </a>
    </>
  );
}
