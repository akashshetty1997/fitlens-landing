"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { track } from "@/lib/analytics";
import { SUPPORT_EMAIL } from "@/lib/site";

// Search on every page: one big question, the answer in full, then where to read on.
// The list of answers (lib/search.ts) loads when somebody opens it and is searched in the browser.

type Engine = typeof import("@/lib/search");

const curly = (text: string) => text.replaceAll("'", "\u2019");

/** A second way in, on a page that needs one: presses the bar's own button */
export function SearchButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => document.querySelector<HTMLButtonElement>(".search-open")?.click()}>
      {children}
    </button>
  );
}

export function SiteSearch({ path }: { path: string }) {
  const [engine, setEngine] = useState<Engine>();
  const [query, setQuery] = useState("");
  const [who, setWho] = useState<"me" | "pro">("me");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const load = () => import("@/lib/search").then((module) => { setEngine(module); return module; });

  function open() {
    if (dialog.current?.open) return;
    // Focused in the same tap, or a phone keeps its keyboard down
    dialog.current?.showModal();
    input.current?.focus();
    track("Search opened", { path });
    load().then((module) => {
      const trainer = document.querySelector<HTMLInputElement>("#who-pro")?.checked;
      setWho(trainer ? "pro" : module.whoReads(path));
    });
  }

  // "/" and Command or Control K, unless somebody is writing
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const writing = (event.target as Element).closest?.("input, textarea, select, [contenteditable]");
      const wanted = (event.key === "/" && !writing) || (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey));
      if (!wanted) return;
      event.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const asked = query.trim().length > 1;
  const hits = asked && engine ? engine.search(query, who) : [];
  const urgent = hits[0]?.urgent && hits[0];
  const [best, ...others] = urgent ? [] : hits;
  const nothing = asked && engine && !hits.length;

  // Up and down walk through the answers, Enter opens the first
  function onKeyDown(event: ReactKeyboardEvent<HTMLDialogElement>) {
    const stops = [input.current, ...event.currentTarget.querySelectorAll<HTMLElement>("[data-stop]")];
    const at = stops.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      stops[Math.min(stops.length - 1, Math.max(0, at + (event.key === "ArrowDown" ? 1 : -1)))]?.focus();
    }
  }

  const goTo = (href: string) => {
    track("Search result", { href });
    dialog.current?.close();
  };

  const screen = best && engine?.screenOf(best);
  const ideas = (small?: boolean) => engine && (
    <ul className={small ? "search-ideas small" : "search-ideas"}>
      {engine.IDEAS[who].filter((idea) => !hits.some((hit) => hit.title === idea)).slice(0, small ? 3 : undefined).map((idea) => (
        <li key={idea}>
          <button type="button" data-stop onClick={() => { setQuery(idea); input.current?.focus(); dialog.current?.scrollTo(0, 0); }}>{curly(idea)}</button>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <button type="button" onClick={open} onPointerEnter={load} aria-haspopup="dialog" aria-keyshortcuts="/" aria-label="Search" className="search-open">
        <Search className="h-[19px] w-[19px]" strokeWidth={2.2} aria-hidden />
        <span aria-hidden>Search</span>
      </button>

      <dialog ref={dialog} className="search" aria-label="Search FitLens AI" onKeyDown={onKeyDown} onClose={() => setQuery("")}>
        <div className="search-in">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              if (best) dialog.current?.querySelector<HTMLAnchorElement>(".search-best")?.click();
            }}
          >
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="What do you want to do?"
              placeholder="What do you want?"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={160}
            />
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close search" className="search-close">
              <X className="h-6 w-6" aria-hidden />
            </button>
          </form>

          <p className="sr-only" role="status">
            {!asked ? "" : urgent ? `${urgent.title}. ${urgent.text}` : best ? `${hits.length} ${hits.length === 1 ? "answer" : "answers"}. First: ${best.title}` : nothing ? "Nothing found" : ""}
          </p>

          {!asked && (
            <>
              <p className="search-note">A goal, a question, a worry. Say it your way.</p>
              {ideas()}
            </>
          )}

          {urgent && (
            <div className="search-best search-urgent">
              <strong>{curly(urgent.title)}</strong>
              <span>{curly(urgent.text)}</span>
            </div>
          )}

          {best && (
            // Plain links: the browser itself then opens the answer inside a closed question
            <div key={best.title} className="search-hits">
              <a href={best.href} data-stop className="search-best" onClick={() => goTo(best.href)}>
                <strong>{curly(best.title)}</strong>
                <span>{curly(best.text)}</span>
                <em>{best.kind === "Page" || best.kind === "Guide" ? "Open the page" : "Read more"}</em>
              </a>
              {/* the answer's words say what this shows */}
              {screen && <Image key={screen} src={`/screens/3d/${screen}.webp`} alt="" width={880} height={1823} sizes="340px" className="search-screen" />}
              {others.length > 0 && (
                <ul className="search-more">
                  {others.map((hit) => (
                    <li key={hit.title}>
                      <a href={hit.href} data-stop onClick={() => goTo(hit.href)}>
                        <strong>{curly(hit.title)}</strong>
                        <span>{curly(hit.text)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {others.length < 3 && (
                <div className="search-next">
                  <p>Or ask</p>
                  {ideas(true)}
                </div>
              )}
            </div>
          )}

          {nothing && (
            <>
              <p className="search-none">We have no answer to that yet.</p>
              <p className="search-note">
                <a data-stop href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("A question from the website")}&body=${encodeURIComponent(query.trim())}`}>Email us your question</a>, or try one of these.
              </p>
              {ideas()}
            </>
          )}

          <p className="search-foot">What you type here stays in your browser.</p>
        </div>
      </dialog>
    </>
  );
}
