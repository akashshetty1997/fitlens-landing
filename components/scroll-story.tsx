import type { CSSProperties, ReactNode } from "react";
import { Phone, type Screen } from "@/components/phone";

// Pinned scroll stories and the small pieces around them. Server components:
// all motion is CSS (globals.css, "Pinned scroll stories"), so without
// scroll-driven animation, on small screens or with reduced motion, the same
// markup reads as a normal stacked page.

/** Glowing orange rings, centred on their positioned parent */
export function Rings({ sizes = [460, 700, 940], pulse = false }: { sizes?: number[]; pulse?: boolean }) {
  return (
    <>
      {sizes.map((size, i) => (
        <div
          key={size}
          aria-hidden
          className={`ring${pulse && i < 3 ? " pulse" : ""}`}
          style={{ width: size, height: size, opacity: 1 - i * 0.3, animationDelay: `${-2 * i}s` }}
        />
      ))}
    </>
  );
}

/** Floating label beside a phone: a coloured dot, a bold line and a grey line */
export function Chip({
  title,
  sub,
  dot = "#F97316",
  style,
  delay = 0,
}: {
  title: ReactNode;
  sub: ReactNode;
  dot?: string;
  style?: CSSProperties;
  delay?: number;
}) {
  return (
    <div className="chip bob hidden md:flex" style={{ ...style, animationDelay: `${-delay}s` }} aria-hidden>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: dot }} />
      <span>
        <b>{title}</b>
        <br />
        <span className="text-[13px] text-ink-2">{sub}</span>
      </span>
    </div>
  );
}

export type StoryStep = {
  eyebrow: string;
  title: ReactNode;
  body: ReactNode;
  /** A phone screenshot, or any media (e.g. a wide screenshot) */
  screen?: Screen;
  media?: ReactNode;
  chips?: ReactNode;
  /** Extra content under the title (an icon, a counter) */
  extra?: ReactNode;
};

/** A pinned section whose steps crossfade as you scroll */
export function ScrollStory({
  title,
  intro,
  steps,
  label,
}: {
  title: ReactNode;
  intro?: ReactNode;
  steps: StoryStep[];
  label?: string;
}) {
  const n = steps.length;
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-20 text-center sm:px-8 sm:pt-36">
        <h2 className="reveal text-[2.5rem] font-bold leading-none sm:text-6xl">{title}</h2>
        {intro && <p className="reveal mx-auto mt-4 max-w-xl text-lg leading-8 text-ink-2">{intro}</p>}
      </div>
      <section className="st" style={{ "--n": n } as CSSProperties} aria-label={label}>
        <div className="st-stk">
          <div className="st-rings" aria-hidden>
            <Rings sizes={[520, 800, 1080]} />
          </div>
          {steps.map((step, i) => (
            <div
              key={i}
              className={`st-step${i === 0 ? " first" : ""}${i === n - 1 ? " last" : ""}${i % 2 ? " rev" : ""}`}
              style={{ "--i": i } as CSSProperties}
            >
              <div className="st-t">
                <p className="text-sm font-bold text-accent-text">
                  {String(i + 1).padStart(2, "0")} · {step.eyebrow}
                </p>
                <h3 className="mt-3.5 text-4xl font-bold leading-none sm:text-[3.25rem]">{step.title}</h3>
                {step.extra}
                <p className="mt-[18px] text-[17px] leading-[1.65] text-ink-2">{step.body}</p>
              </div>
              <div className="st-p">
                {step.media ??
                  (step.screen && (
                    <Phone screen={step.screen} sizes="280px" className="w-[280px] max-w-full" />
                  ))}
                <div className="st-c">{step.chips}</div>
              </div>
            </div>
          ))}
          <div className="st-bars" aria-hidden>
            {steps.map((_, i) => (
              <span key={i}>
                <i style={{ "--i": i } as CSSProperties} />
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Words that light up one line at a time as they scroll past */
export function LitList({
  kicker,
  items,
  note,
}: {
  kicker: string;
  items: { lead: string; rest: string; color: string; icon?: string }[];
  note?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1100px] px-5 pb-5 pt-36 text-center sm:px-8">
      <p className="text-[15px] font-semibold text-ink-2/80">{kicker}</p>
      {/* One left-aligned block, centred as a whole, so the icons line up in a column */}
      <ul className="font-display mx-auto mt-8 flex w-fit flex-col gap-4 text-left text-[2.1rem] font-bold leading-[1.15] sm:text-5xl lg:text-[3.5rem]">
        {items.map(({ lead, rest, color, icon }) => (
          <li key={lead + rest} className="lit flex items-center gap-5">
            {icon && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={icon} alt="" width={64} height={64} className="hidden h-14 w-14 shrink-0 sm:block" />
            )}
            <span>
              <span style={{ color }}>{lead}</span> {rest}
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="reveal mx-auto mt-9 max-w-[620px] text-[17px] leading-[1.65] text-ink-2">{note}</p>}
    </section>
  );
}
