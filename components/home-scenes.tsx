import type { ReactNode } from "react";
import { Phone, type Screen } from "@/components/phone";
import { Rings } from "@/components/scroll-story";
import { Dumbbell, House, Trees, Users } from "lucide-react";
import { ClipVideo } from "@/components/clip-video";

// The home page's two pinned scenes. Motion is CSS only (globals.css, "Home:
// hero hand-off scene and video scene"); elsewhere they read as normal sections.

// Parts of the Summary below the fold of the phone above, so each one adds detail
const PIECES = [
  { src: "/screens/pieces/inbox.webp", w: 720, h: 272, alt: "Inbox: unread messages and tasks waiting" },
  { src: "/screens/pieces/review.webp", w: 720, h: 238, alt: "12 meals to review and the next session, with Maya Chen" },
  { src: "/screens/pieces/needs-list.webp", w: 720, h: 522, alt: "Needs you: three clients with protein under target and days since their last log" },
  { src: "/screens/pieces/trends.webp", w: 720, h: 357, alt: "Trends week on week: 2 clients improving, 5 declining" },
  { src: "/screens/pieces/recap.webp", w: 720, h: 136, alt: "November recap: what your clients earned" },
];

/** Hero card that hands off to the trainer Summary, then the Summary flies apart */
export function HeroScene({ card, dashboard }: { card: ReactNode; dashboard: Screen }) {
  return (
    <section className="hs" aria-label="FitLens AI personal trainer app">
      <div className="hs-stk">
        <div className="hs-card hero-lit">{card}</div>
        <div className="hs-rings" aria-hidden>
          <Rings sizes={[560, 860, 1160, 1460]} pulse />
        </div>
        <div className="hs-phone">
          <Phone screen={dashboard} eager sizes="300px" className="w-full" />
        </div>
        <div className="hs-cap hs-capA">
          <p className="text-sm font-bold text-accent-text">One dashboard</p>
          <p className="font-display mt-3 text-[46px] font-bold leading-[1.02]">Your whole roster. One screen.</p>
          <p className="mt-3.5 text-[17px] leading-[1.65] text-ink-2">
            Every meal and every set your clients log lands here. No more chasing screenshots.
          </p>
        </div>
        <div className="hs-after">
          <div className="hs-cap hs-capB">
            <p className="text-sm font-bold text-accent-text">Daily attention queue</p>
            <p className="font-display mt-3 text-[46px] font-bold leading-[1.02]">
              Who needs you today, <span className="text-accent">ranked.</span>
            </p>
            <p className="mt-3.5 text-[17px] leading-[1.65] text-ink-2">
              Clients who stop logging or miss targets rise to the top. Spot a slipping client the day it happens.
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
  { key: "session", Icon: Users, title: "In your sessions", body: "Their week is on your phone before they walk in. Coach from what they actually did." },
  { key: "gym", Icon: Dumbbell, title: "Every set, ticked", body: "Your plan, one set at a time, with the weight to beat and a rest timer." },
  { key: "home", Icon: House, title: "No gym? No problem", body: "Home workouts and meals log the same way, so nothing drops off your radar." },
  { key: "outdoor", Icon: Trees, title: "Wherever they move", body: "Steps and sleep from their phone's health app, next to meals and workouts." },
];

/** White section: four video cards stack as you scroll, the text changes with each */
export function VideoScene() {
  return (
    <section className="vs" aria-label="Coach clients wherever they train">
      <div className="vs-stk">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-16 px-5 py-28 sm:px-8">
          <div className="flex-[1_1_420px]">
            <p className="text-sm font-bold text-[#c2410c]">Wherever they train</p>
            <h2 className="mt-3 text-[2.75rem] font-extrabold leading-[0.98] text-[#0c0a09] sm:text-7xl">
              Coach them{" "}
              <br />
              everywhere.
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
