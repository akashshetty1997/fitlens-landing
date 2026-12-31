import Link from "next/link";
import type { ReactNode } from "react";
import { PilotForm } from "@/components/pilot-form";
import { StoreBadges } from "@/components/store-badges";
import { answerId, type Faq } from "@/lib/faqs";

// The quiet part of every page: big type, hairlines, no boxes.

export const container = "mx-auto max-w-6xl px-5 sm:px-8";
export const section = "scroll-mt-16 py-20 sm:py-28";

export function SectionHeading({ title, intro }: { title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-[2.6rem] font-extrabold leading-none tracking-tight text-ink sm:text-7xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-8 text-ink-2">{intro}</p>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="mt-6 inline-flex min-h-11 items-center text-[17px] font-semibold text-ink">
      <span className="underline decoration-accent decoration-2 underline-offset-4">{children}</span>
    </Link>
  );
}

/** A title and a line each, with a hairline between */
export function Rows({ items }: { items: (readonly [string, ReactNode])[] }) {
  return (
    <dl className="plain-list">
      {items.map(([title, body]) => (
        <div key={title} className="py-5">
          <dt className="text-xl font-bold tracking-tight text-ink">{title}</dt>
          <dd className="mt-1 text-[17px] leading-7 text-ink-2">{body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A big heading on the left, plain rows on the right */
export function RowSection({ title, intro, items, children }: { title: ReactNode; intro?: ReactNode; items: (readonly [string, ReactNode])[]; children?: ReactNode }) {
  return (
    <section className={section}>
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
        <SectionHeading title={title} intro={intro} />
        <div>
          <Rows items={items} />
          {children}
        </div>
      </div>
    </section>
  );
}

export type { Faq };

/** Native details, so the answers work without JavaScript and stay in the HTML */
export function Questions({ faqs, children }: { faqs: Faq[]; children?: ReactNode }) {
  return (
    <section id="faq" className={section}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div>
          <SectionHeading title="Questions." />
          {children}
        </div>
        <div className="plain-list">
          {faqs.map(({ q, a, link }) => (
            // a link to an answer opens it before React starts
            <details key={q} className="group py-3" suppressHydrationWarning>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold tracking-tight text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span className="shrink-0 text-3xl font-light text-ink-2 transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              {/* the id is on the answer: a link to it opens the question */}
              <p id={answerId(q)} className="mt-2 scroll-mt-40 pb-2 text-[17px] leading-7 text-ink-2">
                {a}
                {link && (
                  <>
                    {" "}
                    <Link href={link.href} className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4">
                      {link.text}
                    </Link>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The last thing on every inner page: one sentence and the two stores, on the brand orange */
export function Ending({ lines, body, placement = "", trainers, mail, children }: { /** Id of the trainer email form under the store buttons */ mail?: string; lines: string[]; body?: ReactNode; placement?: string; trainers?: boolean; /** Instead of the two store buttons */ children?: ReactNode }) {
  return (
    <section id="get-app" className="ending on-orange">
      <h2 className="big">
        {lines.map((line) => (
          <span key={line} className="block">{line} </span>
        ))}
      </h2>
      {body && <p>{body}</p>}
      {children ?? <StoreBadges trainers={trainers} placement={placement} className="mt-8" />}
      {mail && <PilotForm small id={mail} />}
    </section>
  );
}
