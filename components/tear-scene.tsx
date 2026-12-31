import type { CSSProperties, ReactNode } from "react";
import { Dumbbell, FileSpreadsheet, NotebookPen, StickyNote } from "lucide-react";
import Image from "next/image";
import type { Screen } from "@/components/phone";
import { Rings } from "@/components/scroll-story";

// "Five apps, then one": the scattered places people keep their fitness, torn away one
// page at a time to reveal the real app. CSS only (globals.css, "Home: tear
// scene"). Without scroll-driven animation, on small screens or with reduced
// motion, it reads as the stacked pages, a swipeable phone, then the list.
// The pages are generic stand-ins drawn here, not any real product's UI.

// A jagged line down the middle of the page: x% at evenly spaced heights
const TEAR = [50, 47, 53, 48, 54, 46, 52, 49, 55, 47, 51, 48, 50];
const pts = TEAR.map((x, i) => `${x}% ${(i * 100) / (TEAR.length - 1)}%`);
const LEFT = `polygon(0 0, ${pts.join(", ")}, 0 100%)`;
const RIGHT = `polygon(100% 0, 100% 100%, ${[...pts].reverse().join(", ")})`;

function Paper({ icon, name, children }: { icon: ReactNode; name: string; children: ReactNode }) {
  return (
    <div className="ts-paper">
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 text-[13px] font-semibold text-zinc-600">
        {icon}
        {name}
      </div>
      <div className="p-4 text-[13px] leading-snug text-zinc-800">{children}</div>
    </div>
  );
}

const PAGES: { name: string; icon: ReactNode; body: ReactNode }[] = [
  {
    name: "Food diary",
    icon: <NotebookPen className="h-4 w-4 text-amber-600" aria-hidden />,
    body: (
      <div className="space-y-2.5">
        <p>
          <b>Mon</b> oats, coffee, chicken salad, <span className="line-through">pizza</span> 2 slices pizza
        </p>
        <p>
          <b>Tue</b> forgot
        </p>
        <p>
          <b>Wed</b> protein shake, pasta (big bowl?)
        </p>
        <p>
          <b>Thu</b> same as Mon I think
        </p>
        <p className="w-fit -rotate-2 rounded bg-yellow-200 px-2 py-1 text-[12px] font-semibold">How many calories in a burrito??</p>
      </div>
    ),
  },
  {
    name: "Gym notes",
    icon: <Dumbbell className="h-4 w-4 text-sky-600" aria-hidden />,
    body: (
      <>
        <p className="text-[15px] font-bold">Push day</p>
        <div className="mt-2 grid grid-cols-[2fr_1fr_1fr_1.2fr] gap-y-1.5 text-[12px]">
          {["Exercise", "Sets", "Reps", "Weight"].map((h) => (
            <span key={h} className="font-semibold text-zinc-500">
              {h}
            </span>
          ))}
          {[
            ["Bench press", "4", "8", "95?"],
            ["Overhead press", "3", "8", "65"],
            ["Incline press", "3", "10", "??"],
            ["Lateral raise", "3", "12", ""],
            ["Pushdown", "3", "12", ""],
          ].map(([ex, s, r, kg]) => (
            <div key={ex} className="contents">
              <span>{ex}</span>
              <span>{s}</span>
              <span>{r}</span>
              <span className="mb-0.5 border-b border-dashed border-zinc-400">{kg}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] italic text-zinc-500">What did I lift last week? Check the old note.</p>
      </>
    ),
  },
  {
    name: "Steps and sleep.xlsx",
    icon: <FileSpreadsheet className="h-4 w-4 text-green-700" aria-hidden />,
    body: (
      <div className="grid grid-cols-3 border-l border-t border-zinc-200 text-[12px]">
        {["Day", "Steps", "Sleep", "Mon", "6,210", "6 h 50", "Tue", "", "7 h", "Wed", "8,904", "?", "Thu", "?", "", "Fri", "4,118", "5 h 30"].map((cell, i) => (
          <span
            key={i}
            className={`border-b border-r border-zinc-200 px-2 py-1.5 ${i < 3 ? "bg-zinc-100 font-semibold" : ""} ${cell === "?" ? "bg-red-50 text-red-600" : ""}`}
          >
            {cell || "\u00a0"}
          </span>
        ))}
      </div>
    ),
  },
  {
    name: "Weight",
    icon: <StickyNote className="h-4 w-4 text-yellow-600" aria-hidden />,
    body: (
      <div className="min-h-[230px] space-y-2 rounded bg-yellow-100 p-4 text-[15px] font-semibold">
        <p>Dec 1: 152</p>
        <p>Dec 5: 151.4</p>
        <p>
          Dec 12: <span className="line-through">149</span> 150?
        </p>
        <p>Dec 20: didn&apos;t weigh</p>
        <p className="pt-1 text-[12px] font-medium text-zinc-600">Going down? I think so</p>
      </div>
    ),
  },
];

const home = (file: string, alt: string): Screen => ({ src: `/screens/home/${file}.webp`, alt });

// One row per page, top to bottom: the old way, then what FitLens AI does
// instead. The phone's screen changes as each page tears.
const SWAPS: { before: string; lead: string; rest: string; color: string; screen: Screen }[] = [
  {
    before: "Meals in a food diary.",
    lead: "Your meals,",
    rest: "from one photo.",
    color: "#F97316",
    screen: home("meal", "Grilled chicken salad with a calorie label on each food, 420 kcal, protein, carbs and fat"),
  },
  {
    before: "Workouts in your notes.",
    lead: "Your workouts,",
    rest: "set by set.",
    color: "#4ADE80",
    screen: home("player", "Workout player: Barbell Bench Press, 8 reps, and a Done button for the set"),
  },
  {
    before: "Steps and sleep somewhere else.",
    lead: "Steps and sleep,",
    rest: "side by side.",
    color: "#A78BFA",
    screen: home("sleep", "Sleep page: 7 hours 42 minutes asleep last night, with each sleep stage"),
  },
  {
    before: "Weight on a sticky note.",
    lead: "Your weight,",
    rest: "as a clear trend.",
    color: "#60A5FA",
    screen: home("body", "Body cards: 9,240 steps, 7 hours 42 minutes of sleep and a weight trend down to 147 lb"),
  },
];

export function TearScene() {
  return (
    <section className="ts" aria-label="From five apps to one">
      <div className="ts-stk">
        <div className="ts-text">
          <p className="ts-kick text-[15px] font-semibold text-ink-2">
            <span className="ts-old">Before FitLens AI</span>
            <span className="ts-new">Now, in one app</span>
          </p>
          <ul className="font-display mt-5 flex flex-col gap-4 text-[1.6rem] font-bold leading-[1.15]">
            {SWAPS.map(({ before, lead, rest, color }) => (
              <li key={lead}>
                <span className="ts-old">{before}</span>
                <span className="ts-new">
                  <span style={{ color }}>{lead}</span> {rest}
                </span>
              </li>
            ))}
          </ul>
          <p className="ts-note mt-6 max-w-md text-[17px] leading-[1.65] text-ink-2">
            No spreadsheets, no guessing. You live your day, and FitLens AI keeps it together.
          </p>
        </div>

        <div className="ts-stack" aria-hidden>
          {PAGES.map((page, i) => (
            <div
              key={page.name}
              className="ts-page"
              style={{ "--i": i, zIndex: PAGES.length - i, "--r": `${[-2, 3, -4, 2][i]}deg` } as CSSProperties}
            >
              {[LEFT, RIGHT].map((clip, side) => (
                <div key={side} className={`ts-half ${side ? "ts-r" : "ts-l"}`} style={{ clipPath: clip }}>
                  <Paper icon={page.icon} name={page.name}>
                    {page.body}
                  </Paper>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* One phone. On phones its screens swipe; in the scene they change as the pages tear. */}
        <div className="ts-phone">
          <div className="ts-rings" aria-hidden>
            <Rings sizes={[460, 720, 980]} pulse />
          </div>
          <div className="phone-frame">
            <div className="ts-screens">
              {SWAPS.map(({ screen }) => (
                <Image
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  width={1206}
                  height={2622}
                  sizes="240px"
                  className="block h-auto w-full bg-black"
                />
              ))}
            </div>
          </div>
          <p className="ts-hint mt-4 text-center text-sm text-ink-2">Swipe through the app</p>
        </div>
      </div>
    </section>
  );
}
