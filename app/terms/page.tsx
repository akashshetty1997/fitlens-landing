import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { FileText, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use FitLens AI.",
  alternates: { canonical: "/terms" },
  openGraph: pageOpenGraph({
    url: "/terms",
    title: "Terms of Service | FitLens AI",
    description: "The terms that apply when you use FitLens AI.",
  }),
};

const sections = [
  { id: "eligibility", label: "Eligibility" },
  { id: "account", label: "Your account" },
  { id: "service", label: "The FitLens AI service" },
  { id: "content", label: "Your content" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "ownership", label: "Ownership" },
  { id: "termination", label: "Suspension and termination" },
  { id: "disclaimers", label: "Disclaimers and liability" },
  { id: "changes", label: "Changes" },
];

export default function TermsPage() {
  return (
    <main className="landing min-h-screen antialiased">
      <PageHeader />

      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 lg:grid-cols-[220px_1fr] lg:py-24">
        <aside className="hidden lg:block">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-2">
            On this page
          </p>
          <nav className="space-y-3 text-sm">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block text-ink-2 transition-colors hover:text-ink"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <div className="mb-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-ink">
              <FileText className="h-4 w-4" />
              Simple, clear terms
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Terms of Service
            </h1>
            <p className="text-ink-2">Last updated: December 31, 2026</p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-ink-2">
            <section>
              <p>
                These Terms of Service (&quot;Terms&quot;) are an agreement
                between you and FitLens AI (&quot;FitLens AI,&quot; &quot;we,&quot;
                &quot;us,&quot; or &quot;our&quot;). They apply to your use of
                the FitLens AI mobile application, website, and related services
                (collectively, the &quot;Services&quot;).
              </p>
              <p className="mt-4">
                By creating an account, joining the waitlist, or using the
                Services, you agree to these Terms and our{" "}
                <Link className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80" href="/privacy-policy">
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the Services.
              </p>
            </section>

            <section id="eligibility" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                1. Eligibility
              </h2>
              <p>
                You must be at least 18 years old to use FitLens AI. You may
                not use
                FitLens AI if applicable law prohibits you from doing so.
              </p>
            </section>

            <section id="account" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                2. Your account
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You must provide accurate information and keep your account
                  information current.
                </li>
                <li>
                  You are responsible for protecting your password and sign-in
                  methods.
                </li>
                <li>
                  You are responsible for activity that occurs through your
                  account.
                </li>
                <li>
                  Do not share your account, impersonate another person, or
                  create an account for deceptive purposes.
                </li>
                <li>
                  Tell us promptly if you believe your account has been accessed
                  without permission.
                </li>
              </ul>
            </section>

            <section id="service" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                3. The FitLens AI service
              </h2>
              <p>
                FitLens AI provides tools for meal logging, nutrition estimates,
                hydration tracking, progress tracking, trainer-client coaching,
                squad accountability, meal plans, workout plans and workout
                logging, shared tasks, messaging, problem reports, and
                notifications.
                Features may change, be improved, or be removed as we develop
                the Services.
              </p>
              <div className="mt-4 rounded-2xl border border-amber/40 bg-amber/10 p-5 text-ink">
                FitLens AI is a tracking and coaching tool, not a medical provider
                or medical device. AI-generated nutrition estimates and other
                information may be incomplete or inaccurate and are not medical,
                dietary, or professional advice. Consult a qualified
                professional before making decisions about your health, diet,
                exercise, or treatment.
              </div>
              <div className="mt-4 rounded-2xl border border-amber/40 bg-amber/10 p-5 text-ink">
                Workout plans in FitLens AI are written or approved by
                trainers, or are ready-made plans you pick yourself. FitLens
                AI can draft a plan, but a trainer decides whether to use it.
                Exercise carries a risk of injury. Check with a
                qualified professional before starting a new program, use
                weights and form you can manage safely, and stop if you feel
                pain or discomfort. Trainers are responsible for the plans,
                demo videos, and instructions they share.
              </div>
              <p className="mt-4">
                Exercise names, instructions, and illustrations in the exercise
                library are provided by RepDB (repdb.co) and may be used only
                within the Services; you may not copy or redistribute them.
              </p>
              <p className="mt-4">
                Clients use the Services at no charge. New trainer
                accounts can currently coach up to 5 clients at no charge. We
                may change this number for new trainer accounts at any time. A
                change does not lower the number of free clients your account
                already has while we offer the Services and you keep your account
                in line with these Terms. If we introduce paid features, we will show applicable prices and
                terms before you purchase. App Store
                purchases may also be subject to Apple&apos;s or Google&apos;s
                terms and billing rules.
              </p>
            </section>

            <section id="content" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                4. Your content
              </h2>
              <p>
                You keep ownership of the photos, meal descriptions, messages, notes, posts, comments, workout logs, demo
                videos, custom exercises, tasks, and other material you submit
                to FitLens AI (&quot;Your Content&quot;). You give FitLens AI a
                worldwide, non-exclusive, royalty-free license to host, store,
                process, display, and transmit Your Content only as needed to
                operate, secure, and improve the Services and to show it to the
                audiences you choose.
              </p>
              <p className="mt-4">
                This license ends when you delete Your Content or your account,
                except for limited copies retained in backups, records required
                by law, or content that other users copied or saved before
                deletion. You are responsible for having the rights and
                permissions needed to submit Your Content.
              </p>
              <p className="mt-4">
                Content shared with a trainer, squad, or other user may be
                viewed, copied, or reshared by people who have access to it.
                Choose your audience carefully.
              </p>
              <p className="mt-4">
                <strong className="text-ink">AI features.</strong> Some
                features use third-party AI providers that process data for
                FitLens AI: AI meal analysis sends the meal photos and
                descriptions you add; the FitLens AI assistant sends a trainer&apos;s
                questions and the data of clients who allowed it, or, for
                people without a trainer, their own messages, profile, food
                preferences, meals, water, workouts and weight. FitLens AI for
                meal plans sends the meals a trainer is writing and any recipe
                text they paste. The FitLens AI assistant is not a trainer or a medical
                professional, and it only changes your plan, goal or
                weigh-ins after you confirm. The app asks
                for your permission before it sends anything to an AI provider,
                and nothing is sent if you say no. Clients can turn each
                feature off at any time in Settings. Trainers can ask us to
                turn theirs off at contact@usefitlens.com. Our providers don&apos;t use
                this data to train AI models. Our{" "}
                <Link className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80" href="/privacy-policy">
                  Privacy Policy
                </Link>{" "}
                names them and explains what is sent and how long it is kept.
              </p>
            </section>

            <section id="acceptable-use" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                5. Acceptable use
              </h2>
              <p>You agree not to use the Services to:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  break the law, harm others, or upload content that exploits or
                  endangers minors;
                </li>
                <li>
                  harass, threaten, stalk, defraud, or impersonate another
                  person or organization;
                </li>
                <li>
                  upload malware, spam, deceptive content, or content that
                  violates another person&apos;s rights;
                </li>
                <li>
                  access accounts, systems, data, or trainer/client information
                  without authorization;
                </li>
                <li>
                  scrape, crawl, reverse engineer, or interfere with the
                  Services except where law expressly allows it;
                </li>
                <li>
                  attempt to defeat usage limits, security controls, or AI
                  safeguards; or
                </li>
                <li>
                  use FitLens AI to provide medical care or make high-risk health
                  decisions without qualified professional oversight.
                </li>
              </ul>
              <p className="mt-4">
                FitLens AI has zero tolerance for objectionable content or abusive
                users. This includes harassment, hate speech, sexual content,
                threats, and content that promotes self-harm or dangerous eating
                behavior. You can report any squad post, comment, or message
                from inside the app, and block any user so you no longer see
                their content. We review reports within 24 hours and remove
                content that breaks these Terms, and we may suspend or remove
                the accounts of users who post it.
              </p>
            </section>

            <section id="ownership" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                6. FitLens AI ownership
              </h2>
              <p>
                FitLens AI, including its name, logo, software, design,
                documentation, and the technology used to provide the Services,
                belongs to FitLens AI or its licensors. These Terms give you a
                limited, personal, non-transferable right to use the Services
                while you comply with these Terms. They do not transfer
                ownership of FitLens AI intellectual property to you.
              </p>
            </section>

            <section id="termination" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                7. Suspension and termination
              </h2>
              <p>
                You may stop using FitLens AI at any time. You can delete your
                account in the app (Profile, Settings, Delete account) or by
                emailing{" "}
                <a
                  className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                  href="mailto:contact@usefitlens.com"
                >
                  contact@usefitlens.com
                </a>
                . We may suspend or terminate access if you violate these Terms,
                create risk for users or FitLens AI, are required to do so by law,
                or if we discontinue the Services. Where practical, we will
                provide notice before a permanent suspension or shutdown.
              </p>
            </section>

            <section id="disclaimers" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                8. Disclaimers and liability
              </h2>
              <p>
                The Services are provided &quot;as is&quot; and &quot;as
                available.&quot; To the fullest extent permitted by law, FitLens AI
                disclaims warranties of availability, accuracy, fitness for a
                particular purpose, and non-infringement. We do not promise that
                the Services will be uninterrupted, error-free, secure, or
                always available.
              </p>
              <p className="mt-4">
                To the fullest extent permitted by law, FitLens AI and its
                affiliates, officers, employees, and service providers will not
                be liable for indirect, incidental, special, consequential,
                exemplary, or punitive damages, or for loss of data, profits,
                goodwill, or other intangible losses arising from your use of
                the Services. Our total liability for claims related to the
                Services will not exceed the greater of the amount you paid
                FitLens AI in the prior 12 months or US $100. Some laws do not
                allow these limits, so some of them may not apply to you.
              </p>
              <p className="mt-4">
                You agree to defend and indemnify FitLens AI from claims, losses,
                and expenses, including reasonable legal fees, arising from Your
                Content, your misuse of the Services, or your violation of these
                Terms or applicable law, to the extent allowed by law.
              </p>
            </section>

            <section id="changes" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                9. Changes to these Terms
              </h2>
              <p>
                We may update these Terms as FitLens AI or applicable requirements
                change. We will post the revised Terms here and update the “Last
                updated” date. For material changes, we may also notify you in
                the app or by email when practical. If you continue using
                FitLens AI after the revised Terms take effect, you accept them. If
                you do not agree, stop using the Services.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                10. General terms
              </h2>
              <p>
                These Terms and the Privacy Policy are the entire agreement
                between you and FitLens AI about the Services. If any provision is
                found unenforceable, the remaining provisions remain in effect.
                Our failure to enforce a provision is not a waiver. These Terms
                are governed by the laws applicable in the jurisdiction where
                FitLens AI is based, except where mandatory consumer-protection law
                requires otherwise.
              </p>
            </section>

            <section className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h2 className="mb-2 text-lg font-semibold text-ink">
                    Questions about these Terms?
                  </h2>
                  <p>
                    Contact FitLens AI at{" "}
                    <a
                      className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                      href="mailto:contact@usefitlens.com"
                    >
                      contact@usefitlens.com
                    </a>
                    .
                  </p>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
