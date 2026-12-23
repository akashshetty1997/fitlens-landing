import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { Phone } from "@/components/phone";
import { FitStory } from "@/components/page-stories";
import { SITE_URL, pageOpenGraph, playUrl } from "@/lib/site";
import {
  AVAILABILITY,
  BENEFITS,
  CTA,
  DEMO_NOTE,
  FAQS,
  FINAL,
  FIT_DESCRIPTION,
  FIT_PATH,
  FIT_TITLE,
  FIT_UPDATED,
  HERO,
  ICONS,
  PRINCIPLES,
  SCREENS,
  TIMELINE,
  TRAINERS,
  VISION,
  WHY,
} from "@/lib/fit";

export const metadata: Metadata = {
  title: FIT_TITLE,
  description: FIT_DESCRIPTION,
  alternates: { canonical: FIT_PATH },
  openGraph: pageOpenGraph({ url: FIT_PATH, title: `${FIT_TITLE} | FitLens AI`, description: FIT_DESCRIPTION }),
};

const container = "mx-auto max-w-6xl px-5 sm:px-8";
const dark = "hero-dark mx-2 rounded-[28px] bg-[#09090b] sm:mx-4";
const h2 = "font-extrabold leading-[1.05] tracking-[-0.04em] text-[clamp(34px,4.8vw,58px)]";
const sub = "mx-auto mt-[18px] max-w-[32em] text-[19px] leading-relaxed text-ink-2";

function Cta({ placement, className = "" }: { placement: string; className?: string }) {
  return (
    <a
      href={playUrl(placement)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-[26px] text-base font-semibold text-on-accent transition-opacity hover:opacity-90 ${className}`}
    >
      {CTA}
    </a>
  );
}

function Platforms({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-ink-2 ${className}`}>
      <b className="font-semibold text-ink">Android</b> on Google Play now · <b className="font-semibold text-ink">iPhone</b> in the next update
    </p>
  );
}

function Icon3d({ src, className }: { src: string; className: string }) {
  return <Image src={src} alt="" width={480} height={480} className={className} />;
}

const VISION_ICONS = {
  bell: <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z M10 20a2 2 0 0 0 4 0" />,
  connect: (
    <>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="17" r="2.5" />
      <path d="M8 8.5l2.8 6.3M16 8.5l-2.8 6.3M8.5 7h7" />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />,
};

export default function FitPage() {
  const url = `${SITE_URL}${FIT_PATH}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: FIT_TITLE,
        description: FIT_DESCRIPTION,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#app` },
        dateModified: FIT_UPDATED,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "FIT", item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader />

      {/* Hero: dark card like the homepage; phones run off its bottom edge */}
      <section className="pt-2 sm:pt-4">
        <div className={`${dark} relative isolate overflow-hidden pt-[72px]`}>
          <div
            aria-hidden
            className="absolute inset-x-[-20%] bottom-[-40%] -z-10 h-[70%] bg-[radial-gradient(closest-side,rgb(249_115_22/0.28),transparent)]"
          />
          <div className={`${container} text-center`}>
            <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink-2">
              <i aria-hidden className="h-1.5 w-5 rounded-full bg-accent" />
              {HERO.eyebrow}
            </p>
            <h1 className="mx-auto mt-[18px] max-w-[15ch] text-[clamp(44px,7.4vw,88px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              {HERO.lines[0]} <span className="block text-white/55">{HERO.lines[1]}</span>
            </h1>
            <p className="mx-auto mt-[22px] max-w-[34em] text-[clamp(17px,2vw,20px)] leading-normal text-ink-2">{HERO.lead}</p>
            <div className="mt-8 flex flex-col items-center gap-3.5">
              <Cta placement="fit-hero" />
              <Platforms />
            </div>
            <div className="relative mt-14 flex items-end justify-center gap-7">
              <Icon3d src={ICONS.flame} className="fit-float absolute bottom-[30%] left-0 w-[clamp(90px,13vw,170px)] -rotate-10 md:bottom-[46%] md:left-[8%]" />
              <Icon3d src={ICONS.trophy} className="fit-float fit-float-2 absolute bottom-[58%] right-0 w-[72px] rotate-8 md:bottom-[56%] md:right-[8%] md:w-[clamp(90px,13vw,170px)]" />
              <Icon3d src={ICONS.freeze} className="fit-float fit-float-3 absolute bottom-[16%] right-[20%] hidden w-[clamp(64px,8vw,110px)] -rotate-6 md:block" />
              <Phone screen={SCREENS.journey} sizes="240px" className="-mb-[170px] hidden w-[min(240px,26vw)] md:block" />
              <Phone screen={SCREENS.celebration} priority sizes="(min-width: 768px) 300px, 70vw" className="-mb-[120px] w-[min(300px,70vw)]" />
              <Phone screen={SCREENS.recap} sizes="240px" className="-mb-[170px] hidden w-[min(240px,26vw)] md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <FitStory />

      <section className={`${container} pb-10 pt-[110px] text-center md:pt-[150px]`}>
        <p className="text-[15px] font-semibold text-accent-text">{WHY.kicker}</p>
        <h2 className="mx-auto mt-3 max-w-[16ch] text-[clamp(36px,5.2vw,64px)] font-extrabold leading-[1.04] tracking-[-0.045em]">{WHY.heading}</h2>
        <p className={sub}>{WHY.sub}</p>
        <ul className="mx-auto mt-12 grid max-w-[900px] gap-4 md:grid-cols-3">
          {WHY.points.map((p) => (
            <li key={p.text} className="flex items-center gap-3.5 rounded-3xl bg-card p-[18px] text-left text-[19px] font-semibold tracking-[-0.01em] md:flex-col md:px-[18px] md:py-7 md:text-center">
              <Icon3d src={ICONS[p.icon]} className="h-12 w-12 md:h-16 md:w-16" />
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Benefits: image side alternates; the freeze band sits on a card */}
      {BENEFITS.map((b, i) => {
        const screen = SCREENS[b.screen];
        const flip = i % 2 === 1;
        const onCard = b.id === "freeze";
        const pad = i === 0 || b.id === "recap" ? "pt-10 pb-[72px] md:pb-[120px]" : "py-[72px] md:py-[120px]";
        return (
          <section key={b.id} className={`${pad} ${onCard ? "mx-2 rounded-[28px] bg-card sm:mx-4" : ""}`}>
            <div className={`${container} grid items-center gap-9 md:grid-cols-2 md:gap-16`}>
              <div className={flip ? "md:order-2" : ""}>
                <Icon3d src={ICONS[b.icon]} className="h-[76px] w-[76px] drop-shadow-[0_10px_18px_rgb(0_0_0/0.18)]" />
                <h2 className="mt-[18px] text-[clamp(34px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.04em]">
                  {b.lead} <em>{b.accent}</em>
                </h2>
                <p className="mt-[18px] max-w-[28em] text-[19px] leading-relaxed text-ink-2">{b.body}</p>
              </div>
              <div className="flex justify-center">
                {b.frame === "panel" ? (
                  <div className={`w-full rounded-[28px] bg-[#09090b] p-7 ring-1 ring-line ${onCard ? "max-w-[400px]" : "max-w-[520px]"}`}>
                    <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="(min-width: 768px) 464px, 90vw" className="h-auto w-full rounded-2xl" />
                  </div>
                ) : (
                  <Phone screen={screen} sizes="(min-width: 768px) 300px, 70vw" className="w-[min(300px,70vw)]" />
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* Trainers */}
      <section id="trainers" className={`${dark} py-[72px] md:py-[110px]`}>
        <div className={container}>
          <div className="mx-auto max-w-[760px] text-center">
            <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink-2">
              <i aria-hidden className="h-1.5 w-5 rounded-full bg-accent" />
              {TRAINERS.eyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(38px,5.6vw,68px)] font-extrabold leading-[1.02] tracking-[-0.045em]">
              <span className="block">{TRAINERS.heading[0]}</span> <span className="block">{TRAINERS.heading[1]}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[32em] text-[19px] text-ink-2">{TRAINERS.sub}</p>
          </div>
          <div className="mt-16 grid items-center gap-7 md:grid-cols-[1.1fr_1fr]">
            <div className="grid gap-[18px]">
              {TRAINERS.cards.map((c) => {
                const s = SCREENS[c.screen];
                return (
                  <div key={c.title} className="rounded-3xl border border-[#27272a] bg-[#18181b] p-[22px]">
                    <h3 className="text-[22px] font-bold tracking-[-0.02em]">{c.title}</h3>
                    <p className="mb-4 mt-1.5 text-base text-ink-2">{c.body}</p>
                    <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 560px, 90vw" className="h-auto w-full rounded-[14px]" />
                  </div>
                );
              })}
            </div>
            <Phone screen={SCREENS[TRAINERS.phone]} sizes="(min-width: 768px) 320px, 80vw" className="order-first mx-auto w-[min(320px,80vw)] md:order-none" />
          </div>
        </div>
      </section>

      {/* Timeline: across on desktop, down on phones */}
      <section className={`${container} pb-[110px] pt-[130px]`}>
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className={h2}>
            <span className="block">{TIMELINE.heading[0]}</span> <span className="block">{TIMELINE.heading[1]}</span>
          </h2>
          <p className={sub}>{TIMELINE.sub}</p>
        </div>
        <ol className="relative mt-16 grid gap-[34px] before:absolute before:bottom-0 before:left-[27px] before:top-0 before:w-1 before:rounded before:bg-linear-to-b before:from-accent before:to-accent/25 md:grid-cols-4 md:gap-0 md:before:bottom-auto md:before:left-[12%] md:before:right-[12%] md:before:top-[27px] md:before:h-1 md:before:w-auto md:before:bg-linear-to-r">
          {TIMELINE.steps.map((s) => (
            <li key={s.when} className="relative grid grid-cols-[58px_1fr] gap-x-[18px] text-left md:block md:px-3.5 md:text-center">
              <div className="row-span-3 grid h-[58px] w-[58px] place-items-center rounded-full border-4 border-accent bg-paper md:mx-auto">
                <Icon3d src={ICONS[s.icon]} className="h-[34px] w-[34px]" />
              </div>
              <b className="block text-sm font-semibold tracking-[0.02em] text-accent-text md:mt-[18px]">{s.when}</b>
              <h3 className="mt-1.5 text-[21px] font-bold leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-1.5 text-base text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Future directions: dashed and labelled, never mixed with today's features */}
      <section id="vision" className={`${container} py-[110px]`}>
        <div className="mx-auto max-w-[720px] text-center">
          <span className="inline-block rounded-full border-[1.5px] border-dashed border-line px-3.5 py-[7px] text-sm font-semibold text-ink-2">{VISION.label}</span>
          <h2 className={`mt-[18px] ${h2}`}>{VISION.heading}</h2>
          <p className="mx-auto mt-4 text-[19px] text-ink-2">{VISION.sub}</p>
        </div>
        <div className="mt-14 grid gap-[18px] lg:grid-cols-3">
          {VISION.cards.map((c) => (
            <article key={c.title} className="fit-dash relative rounded-[28px] border-[1.5px] border-dashed px-7 py-[30px]">
              <svg viewBox="0 0 24 24" aria-hidden className="h-10 w-10 fill-none stroke-ink-2 [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]">
                {VISION_ICONS[c.icon]}
              </svg>
              <span className="absolute right-6 top-7 rounded-full bg-card px-[11px] py-[5px] text-[13px] font-semibold text-ink-2">{c.tag}</span>
              <h3 className="mt-[22px] text-2xl font-bold leading-tight tracking-[-0.025em]">{c.title}</h3>
              {c.body && <p className="mt-3 text-base leading-relaxed text-ink-2">{c.body}</p>}
              {c.points && (
                <ul className="mt-3 list-disc pl-[18px] text-base leading-relaxed text-ink-2">
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className={`${dark} py-[72px] md:py-[110px]`}>
        <div className={container}>
          <h2 className={`text-center ${h2}`}>{PRINCIPLES.heading}</h2>
          <ul className="mx-auto mt-14 grid max-w-[980px] gap-x-12 md:grid-cols-2">
            {PRINCIPLES.items.map(([lead, rest]) => (
              <li key={lead} className="border-t border-[#27272a] py-[22px] text-[clamp(22px,2.6vw,32px)] leading-tight tracking-[-0.03em]">
                <b className="font-extrabold text-white">{lead}</b> <span className="font-semibold text-white/50">{rest}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Availability */}
      <section className="mx-2 mt-[110px] rounded-[28px] bg-card py-[90px] text-center sm:mx-4">
        <div className={container}>
          <h2 className="text-[clamp(34px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.04em]">{AVAILABILITY.heading}</h2>
          <p className="mx-auto mt-4 max-w-[30em] text-[19px] text-ink-2">{AVAILABILITY.sub}</p>
          <div className="mx-auto mt-9 flex flex-wrap justify-center gap-3.5">
            {AVAILABILITY.platforms.map((p) => (
              <div key={p.name} className="min-w-[220px] rounded-[20px] border border-line bg-paper px-[22px] py-[18px] text-left">
                <small className="block text-[13px] font-semibold text-ink-2">{p.name}</small>
                <strong className="text-[19px]">{p.status}</strong>
              </div>
            ))}
          </div>
          <Cta placement="fit-availability" className="mt-9" />
        </div>
      </section>

      {/* FAQ: native details, no client JavaScript */}
      <section className={`${container} py-[110px]`}>
        <h2 className="mb-7 text-center text-[clamp(30px,4vw,44px)] font-extrabold tracking-[-0.035em]">Questions</h2>
        <div className="mx-auto max-w-[760px]">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold after:text-[26px] after:font-normal after:text-accent-text after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
                {f.q}
              </summary>
              <p className="mb-[22px] text-[17px] text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className={`${container} pb-[110px] text-center`}>
        <h2 className="text-[clamp(34px,4.6vw,56px)] font-extrabold leading-[1.05] tracking-[-0.04em]">{FINAL.heading}</h2>
        <Cta placement="fit-final" className="mt-7" />
        <Platforms className="mt-3.5" />
      </section>

      <p className="pb-8 text-center text-sm text-ink-2">{DEMO_NOTE}</p>

      <SiteFooter />
    </main>
  );
}
