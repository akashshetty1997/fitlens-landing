import type { ReactNode } from "react";
import { Phone, type Screen } from "@/components/phone";
import { Rings } from "@/components/scroll-story";
import { Dumbbell, House, Trees, Users } from "lucide-react";
import { ClipVideo } from "@/components/clip-video";

// The home page's two pinned scenes. Motion is CSS only (globals.css, "Home:
// hero hand-off scene and video scene"); elsewhere they read as normal sections.

// Cards from further down the Summary and the widget, so each one adds detail
const PIECES = [
  { src: "/screens/home/piece-insight.webp", w: 720, h: 296, alt: "FitLens AI: something is clicking on your Barbell Bench Press, you've beaten your best 3 times in four weeks" },
  { src: "/screens/home/piece-steps-sleep.webp", w: 720, h: 348, alt: "9,240 steps today and 7 hours 42 minutes of sleep last night" },
  { src: "/screens/home/piece-weight.webp", w: 720, h: 484, alt: "Weight trend from 152 to 147 lb since December 1" },
  { src: "/screens/home/piece-dinner.webp", w: 720, h: 338, alt: "Home screen widget: had dinner? Usually 6:52 PM" },
];

/** Hero that hands off to the Summary, then its cards fly out */
export function HeroScene({ card, screen }: { card: ReactNode; screen: Screen }) {
  return (
    <section className="hs" aria-label="FitLens AI: fitness, simplified">
      <div className="hs-stk">
        <div className="hs-card hero-lit">{card}</div>
        <div className="hs-rings" aria-hidden>
          <Rings sizes={[560, 860, 1160, 1460]} pulse />
        </div>
        <div className="hs-phone">
          <Phone screen={screen} eager sizes="300px" className="w-full" />
        </div>
        <div className="hs-cap hs-capA">
          <p className="text-sm font-bold text-accent-text">One app</p>
          <p className="font-display mt-3 text-[46px] font-bold leading-[1.02]">Your whole day. One screen.</p>
          <p className="mt-3.5 text-[17px] leading-[1.65] text-ink-2">
            Calories, protein and water at a glance. Tap any number to see what made it.
          </p>
        </div>
        <div className="hs-after">
          <div className="hs-cap hs-capB">
            <p className="text-sm font-bold text-accent-text">All together</p>
            <p className="font-display mt-3 text-[46px] font-bold leading-[1.02]">
              Eat. Move. Sleep. <span className="block text-accent">It all adds up.</span>
            </p>
            <p className="mt-3.5 text-[17px] leading-[1.65] text-ink-2">
              Your steps, sleep and weight sit next to your meals and workouts, and FitLens AI notices what is going well.
            </p>
          </div>
          <div className="hs-pieces">
            {PIECES.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CLIPS = [
  { key: "gym", Icon: Dumbbell, title: "At the gym", body: "Your plan, one set at a time, with your weights and a rest timer." },
  { key: "home", Icon: House, title: "At home", body: "No equipment? Pick an at-home plan and follow it day by day." },
  { key: "outdoor", Icon: Trees, title: "Out and about", body: "Steps come in from Apple Health or Health Connect, with nothing to type." },
  { key: "session", Icon: Users, title: "With your trainer", body: "They see your meals and workouts, and leave notes that help." },
];

/** White section: four video cards stack as you scroll, the text changes with each */
export function VideoScene() {
  return (
    <section className="vs" aria-label="FitLens AI wherever you train">
      <div className="vs-stk">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-16 px-5 py-28 sm:px-8">
          <div className="flex-[1_1_420px]">
            <p className="text-sm font-bold text-[#c2410c]">Wherever you are</p>
            <h2 className="mt-3 text-[2.75rem] font-extrabold leading-[0.98] text-[#0c0a09] sm:text-7xl">
              Fits your{" "}
              <br />
              real day.
            </h2>
            <div className="vtabs" aria-hidden>
              {CLIPS.map(({ key, Icon }, i) => (
                <span key={key} className={`vpill p${i + 1}`}>
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </span>
              ))}
            </div>
            <div className="vtxts" aria-hidden>
              {CLIPS.map((c, i) => (
                <div key={c.key} className={`vtxt t${i + 1}`}>
                  <p className="font-display text-[44px] font-bold leading-[1.02]">{c.title}</p>
                  <p className="mt-3.5 max-w-[420px] text-lg leading-relaxed text-[#52525b]">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="vs-grid">
            {CLIPS.map((c, i) => (
              <figure key={c.key} className={`vcard c${i + 1}`}>
                <ClipVideo src={`/video/clips/${c.key}.mp4`} poster={`/video/clips/${c.key}-poster.webp`} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 text-white">
                  <b className="font-display text-[22px]">{c.title}</b>
                  <span className="mt-1.5 block text-sm leading-normal text-zinc-200">{c.body}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
