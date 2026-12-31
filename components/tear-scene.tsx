import type { CSSProperties, ReactNode } from "react";
import { FileSpreadsheet, FileText, MessageCircle, NotebookPen } from "lucide-react";
import Image from "next/image";
import type { Screen } from "@/components/phone";
import { Rings } from "@/components/scroll-story";

// "Five apps, then one": the scattered tools trainers juggle, torn away one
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

const dot = (ok: boolean | null) =>
  ok === null ? "" : ok ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600";

const sheetRows: [string, (boolean | null)[], string][] = [
  ["Maya", [true, false, true, null], "82.4"],
  ["Jordan", [true, true, false, false], "74.1"],
  ["Priya", [false, null, true, true], "?"],
  ["Sam", [null, false, false, null], "91.0"],
  ["Alex", [true, null, null, false], "68.7"],
  ["Nora", [true, true, null, null], "?"],
];

const PAGES: { name: string; icon: ReactNode; body: ReactNode }[] = [
  {
    name: "Client check-ins.xlsx",
    icon: <FileSpreadsheet className="h-4 w-4 text-green-700" aria-hidden />,
    body: (
      <>
        <div className="grid grid-cols-[1.3fr_repeat(4,1fr)_1fr] border-l border-t border-zinc-200 text-[12px]">
          {["Client", "Mon", "Tue", "Wed", "Thu", "Weight"].map((h) => (
            <span key={h} className="border-b border-r border-zinc-200 bg-zinc-100 px-2 py-1.5 font-semibold">
              {h}
            </span>
          ))}
          {sheetRows.map(([name, days, kg]) => (
            <div key={name} className="contents">
              <span className="border-b border-r border-zinc-200 px-2 py-1.5">{name}</span>
              {days.map((d, i) => (
                <span key={i} className={`border-b border-r border-zinc-200 px-2 py-1.5 text-center ${dot(d)}`}>
                  {d === null ? "" : d ? "yes" : "no"}
                </span>
              ))}
              <span className="border-b border-r border-zinc-200 px-2 py-1.5 text-right">{kg}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-1 text-[11px] font-medium text-zinc-500">
          {["Week 12", "Week 13", "Maya", "Jordan", "Sam", "+"].map((t, i) => (
            <span key={t} className={`rounded-t px-2.5 py-1 ${i === 1 ? "bg-white text-zinc-900 shadow" : "bg-zinc-100"}`}>
              {t}
            </span>
          ))}
        </div>
      </>
    ),
  },
  {
    name: "Clients group chat",
    icon: <MessageCircle className="h-4 w-4 text-sky-600" aria-hidden />,
    body: (
      <div className="flex flex-col gap-2">
        <p className="max-w-[75%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2">
          <b className="block text-[11px] text-pink-600">Maya</b>
          <span className="my-1 block h-16 w-36 rounded-lg bg-gradient-to-br from-amber-200 to-orange-300" />
          lunch!! rice + chicken
        </p>
        <p className="max-w-[70%] self-end rounded-2xl rounded-tr-sm bg-sky-100 px-3 py-2">How much rice roughly?</p>
        <p className="max-w-[75%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2">
          <b className="block text-[11px] text-pink-600">Maya</b>idk like a cup?
        </p>
        <p className="max-w-[80%] rounded-2xl rounded-tl-sm bg-zinc-100 px-3 py-2">
          <b className="block text-[11px] text-violet-600">Jordan</b>sorry forgot to send yesterday
        </p>
      </div>
    ),
  },
  {
    name: "Workout plan - week 3.pdf",
    icon: <FileText className="h-4 w-4 text-red-600" aria-hidden />,
    body: (
      <>
        <p className="text-[15px] font-bold">Upper body A</p>
        <div className="mt-2 grid grid-cols-[2fr_1fr_1fr_1.2fr] gap-y-1.5 text-[12px]">
          {["Exercise", "Sets", "Reps", "Your weight"].map((h) => (
            <span key={h} className="font-semibold text-zinc-500">
              {h}
            </span>
          ))}
          {[
            ["Bench press", "4", "8"],
            ["Bent-over row", "4", "10"],
            ["Shoulder press", "3", "10"],
            ["Lat pulldown", "3", "12"],
            ["Plank", "3", "45 s"],
          ].map(([ex, s, r]) => (
            <div key={ex} className="contents">
              <span>{ex}</span>
              <span>{s}</span>
              <span>{r}</span>
              <span className="mb-0.5 border-b border-dashed border-zinc-400" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] italic text-zinc-500">Fill in your weights and send a photo of this page back.</p>
      </>
    ),
  },
  {
    name: "Food diary (screenshot).png",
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
          <b>Wed</b> protein shake, pasta (big bowl?), wine
        </p>
        <p>
          <b>Thu</b> same as Mon I think
        </p>
        <p className="w-fit -rotate-2 rounded bg-yellow-200 px-2 py-1 text-[12px] font-semibold">Remind Sam to log!!</p>
      </div>
    ),
  },
];

// One row per page, top to bottom: the old way, then the screen in FitLens AI
// that replaces it. The phone's screen changes as each page tears.
const SWAPS: { before: string; lead: string; rest: string; color: string; screen: Screen }[] = [
  {
    before: "Check-ins in a spreadsheet.",
    lead: "Every client",
    rest: "on one screen.",
    color: "#FB923C",
    screen: { src: "/screens/ios/client-detail.webp", alt: "Client page: 76% of the plan followed this week, meals to check and adherence day by day" },
  },
  {
    before: "Food photos in a chat.",
    lead: "Ask FitLens AI,",
    rest: "not the chat.",
    color: "#60A5FA",
    screen: { src: "/screens/ios/ai-assistant.webp", alt: "FitLens AI assistant answering how a client is doing this week" },
  },
  {
    before: "Workout plans in a PDF.",
    lead: "Workout plans",
    rest: "ticked set by set.",
    color: "#4ADE80",
    screen: { src: "/screens/ios/workout-builder.webp", alt: "Workout plan with its three days, the sets and reps for each exercise, and the clients who have it" },
  },
  {
    before: "Food diaries in screenshots.",
    lead: "Meal plans",
    rest: "written once.",
    color: "#FACC15",
    screen: { src: "/screens/ios/meal-plans.webp", alt: "Meal plan with calories, macros, its meals and the clients who have it" },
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
            No spreadsheets, no screenshots. Your clients log, FitLens AI sorts it, you coach.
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
