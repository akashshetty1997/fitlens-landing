"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

// A small piece of the real app to tap around in. Every screen is a capture (public/screens/try);
// the live places on it are buttons laid over the picture. A tap anywhere else shows where they are.
// Only a few screens, on purpose: "more" stands for the rest of the app and asks people to get it.

/** Where it leads, then x, y, width, height on a 190 × 412 copy of the screen. The first one is the hint */
type Spot = [to: string, x: number, y: number, w: number, h: number, label: string];
type Screen = { alt: string; spots: Spot[]; /** moves on by itself */ next?: string };

const back = (to: string): Spot => [to, 4, 30, 32, 28, "Back"];
const myTabs: Spot[] = [
  ["sheet", 146, 364, 36, 36, "Log a meal"],
  ["home", 12, 366, 32, 32, "Home"],
  ["plans", 44, 366, 32, 32, "Plan"],
  ["more", 76, 366, 32, 32, "Assistant"],
  ["more", 108, 366, 32, 32, "Profile"],
];
const proTabs: Spot[] = [
  ["t-dash", 12, 366, 32, 32, "Home"],
  ["more", 45, 366, 32, 32, "Clients"],
  ["t-jobs", 78, 366, 33, 32, "Assistant"],
  ["t-plans", 112, 366, 32, 32, "Plans"],
  ["more", 145, 366, 32, 32, "Profile"],
];

const SCREENS: Record<string, Screen> = {
  home: { alt: "Your day in FitLens AI: calories, protein, water and a 63-day streak", spots: [...myTabs, ["more", 78, 34, 56, 24, "Timeline"], ["more", 120, 68, 62, 20, "63-day streak"], ["more", 6, 262, 178, 98, "Today's calories"]] },
  sheet: { alt: "Log a meal: snap it, type it, same again or scan it", spots: [["reading", 6, 236, 178, 36, "Snap it. Take a photo"], ["more", 6, 275, 178, 36, "Type it"], ["more", 6, 314, 178, 36, "Same again"], ["more", 6, 353, 178, 36, "Scan it"], ["home", 0, 0, 190, 222, "Close"]] },
  reading: { alt: "Reading your meal. A few seconds", spots: [], next: "result" },
  result: { alt: "Chicken, rice and a boiled egg: 635 calories, 42 g protein, 52 g carbs, 27 g fat", spots: [["end", 10, 366, 170, 28, "Log dinner"], back("home")] },
  plans: { alt: "Ready-made workout plans", spots: [["player", 6, 254, 178, 50, "Push Pull Legs"], ["more", 6, 76, 178, 56, "At home"], ["more", 6, 135, 178, 56, "Dumbbells"], ["more", 6, 194, 178, 56, "First gym"], ["more", 6, 312, 178, 50, "Stretch"], back("home"), ...myTabs] },
  player: { alt: "Barbell bench press, set 1: 120 lb for 8 reps", spots: [["end", 10, 341, 170, 30, "Done"], ["plans", 6, 30, 32, 28, "Leave the workout"]] },

  "t-dash": { alt: "Your clients today: who needs you, who logged and adherence", spots: [["t-jobs", 124, 128, 46, 28, "Start with who needs you"], ["more", 6, 172, 178, 128, "Clients off track, logged today and adherence"], ["more", 6, 302, 178, 62, "Adherence, last 7 days"], ...proTabs] },
  "t-jobs": { alt: "A message to a quiet client, written and waiting for your OK", spots: [["end", 18, 222, 92, 28, "Send"], ["more", 6, 336, 178, 24, "Ask anything"], ...proTabs] },
  "t-plans": { alt: "Your meal plans and who has them", spots: [["t-plan", 6, 60, 178, 50, "Lean Week"], ["more", 6, 113, 178, 210, "Your other plans"], ...proTabs] },
  "t-plan": { alt: "Lean Week: 1,759 calories a day, for four clients", spots: [["end", 10, 190, 170, 32, "Choose clients"], back("t-plans"), ...proTabs] },
};
const TABS = new Set(["home", "plans", "t-dash", "t-jobs", "t-plans"]);
const pic = (name: string) => `/screens/try/${name}.webp`;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function TryPhone({ start, children }: { start: "home" | "t-dash"; children: ReactNode }) {
  const [path, setPath] = useState<string[]>([start]);
  const [move, setMove] = useState<"none" | "in" | "out" | "fade">("none");
  const [tapped, setTapped] = useState(false);
  const [lost, setLost] = useState(0); // a tap on nothing: counts up to replay the hint
  const [ended, setEnded] = useState<"" | "end" | "more">("");
  const again = useRef<HTMLButtonElement>(null);
  const at = path[path.length - 1];
  const { spots, next, alt } = SCREENS[at];
  const base = at === "sheet" ? "home" : at;

  const go = (to: string) => {
    setLost(0);
    if (to === "end" || to === "more") return setEnded(to);
    setTapped(true);
    if (TABS.has(to)) { setMove(path.includes(to) && at !== "sheet" ? "out" : "fade"); setPath([to]); }
    else { setMove(to === "sheet" || at === "sheet" ? "fade" : "in"); setPath([...path, to]); }
  };

  useEffect(() => {
    if (!next) return;
    const t = setTimeout(() => { setMove("fade"); setPath((p) => [...p.filter((s) => s !== "sheet" && s !== "reading"), next]); }, 2400);
    return () => clearTimeout(t);
  }, [next]);
  useEffect(() => { if (ended) again.current?.focus({ preventScroll: true }); }, [ended]);

  // the screens one tap away are fetched ahead, so a tap answers at once
  const ahead = [...new Set([...spots.map(([to]) => to), ...(next ? [next] : [])])].filter((to) => to in SCREENS && to !== "sheet" && to !== base);

  return (
    <div className="try-phone" role="group" aria-label="A small preview of the app you can tap">
      <div className="try-screen" onClick={(e) => { if (!(e.target as HTMLElement).closest("button, a")) setLost(lost + 1); }}>
        <Image key={base} src={pic(base)} alt={alt} width={720} height={1565} sizes="(min-width: 1000px) 420px, 84vw" draggable={false} className={`try-shot try-${move}`} />
        {at === "home" && <Image src={pic("sheet")} alt="" width={720} height={714} sizes="(min-width: 1000px) 420px, 84vw" className="try-ahead" />}
        {ahead.map((to) => <Image key={to} src={pic(to)} alt="" width={720} height={1565} sizes="(min-width: 1000px) 420px, 84vw" className="try-ahead" />)}
        {at === "sheet" && (
          <>
            <span className="try-dim" />
            <Image src={pic("sheet")} alt="" width={720} height={714} sizes="(min-width: 1000px) 420px, 84vw" className="try-sheet" />
          </>
        )}
        {!ended && spots.map(([to, x, y, w, h, label], i) => (
          <button
            key={`${at}-${to}-${i}-${lost}`}
            type="button"
            aria-label={label}
            onClick={() => go(to)}
            className={`try-spot ${i === 0 ? "try-hint" : ""} ${lost ? "try-lost" : ""}`}
            style={{ left: pct(x, 190), top: pct(y, 412), width: pct(w, 190), height: pct(h, 412), zIndex: h > 200 ? 1 : 2 }}
          />
        ))}
        {/* always there, so its store badges are loaded before it slides up */}
        <div className={`try-end ${ended ? "try-shown" : ""}`} inert={!ended}>
          <p>{ended !== "more" ? <>Did you<br />like it?</> : <>There&rsquo;s<br />more.</>}</p>
          <span>{ended !== "more" ? "The real one does a lot more." : `This part is in the app. ${start === "home" ? "It\u2019s free." : "Free for up to 5 clients."}`}</span>
          {children}
          <button ref={again} type="button" onClick={() => { if (ended === "end") { setMove("fade"); setPath([start]); } setEnded(""); }}>Keep looking</button>
        </div>
      </div>
      <Image src={pic("frame")} alt="" width={900} height={1865} sizes="(min-width: 1000px) 460px, 90vw" className="try-frame" />
      <span className="sr-only" aria-live="polite">{ended === "end" ? "Did you like it?" : ended ? "This part is in the app" : tapped ? alt : ""}</span>
    </div>
  );
}
