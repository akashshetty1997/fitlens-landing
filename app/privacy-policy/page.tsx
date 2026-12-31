import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/site";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { Mail, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how FitLens AI collects, uses, shares, and protects your information.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: pageOpenGraph({
    url: "/privacy-policy",
    title: "Privacy Policy | FitLens AI",
    description:
      "Learn how FitLens AI collects, uses, shares, and protects your information.",
  }),
};

const sections = [
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-use-information", label: "How we use information" },
  { id: "how-we-share-information", label: "How we share information" },
  { id: "health-data", label: "Apple Health and Health Connect" },
  { id: "google-calendar", label: "Google Calendar" },
  { id: "fitlens-ai", label: "FitLens AI assistant" },
  { id: "meal-plan-ai", label: "FitLens AI for meal plans" },
  { id: "your-choices", label: "Your choices and rights" },
  { id: "retention-and-security", label: "Retention and security" },
  { id: "children", label: "Children's privacy" },
  { id: "changes", label: "Changes to this policy" },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="landing min-h-screen antialiased">
      <PageHeader />

      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 lg:grid-cols-[220px_1fr] lg:py-24">
        <aside className="hidden lg:block">
          <p className="mb-4 text-sm font-semibold text-ink">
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
              <ShieldCheck className="h-4 w-4" />
              Your privacy matters
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
              Privacy Policy
            </h1>
            <p className="text-ink-2">Last updated: December 31, 2026</p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-ink-2">
            <section>
              <p>
                FitLens AI (&quot;FitLens AI,&quot; &quot;we,&quot; &quot;us,&quot; or
                &quot;our&quot;) provides nutrition tracking, workout and
                coaching tools for clients and personal trainers. This Privacy Policy explains
                how we collect, use, disclose, and protect information when you
                use the FitLens AI mobile application, website, and related
                services (collectively, the &quot;Services&quot;).
              </p>
              <p className="mt-4">
                By using the Services, you acknowledge the practices described
                here. If you do not agree with this policy, please do not use
                the Services.
              </p>
            </section>

            <section id="information-we-collect" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Information we collect
              </h2>
              <p>Depending on how you use FitLens AI, we may collect:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-ink">
                    Account and profile information:
                  </strong>{" "}
                  name, email address, phone number, password credentials, role,
                  profile photo, and sign-in identifiers from Google or Apple
                  when you choose social sign-in.
                </li>
                <li>
                  <strong className="text-ink">
                    Nutrition and fitness information:
                  </strong>{" "}
                  age, gender, height, weight, target weight, activity level,
                  nutrition goals, meals, ingredients, portions, calories,
                  macronutrients, hydration, weight history, and progress
                  information; workout plans you create or are given; a photo
                  a trainer adds as the cover of a plan; and the
                  workouts you log (exercises, any exercise you swap in, sets,
                  repetitions, weights, rest, and how long each set took); and
                  shared tasks and habits and when they are completed.
                </li>
                <li>
                  <strong className="text-ink">
                    Steps and sleep from Apple Health or Health Connect:
                  </strong>{" "}
                  if you turn on Health sync, FitLens AI reads your daily step
                  count and your sleep (time asleep, naps, and when you fell
                  asleep and woke up). FitLens AI only reads this data; it never
                  writes to or changes your health data. See{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="#health-data"
                  >
                    Apple Health and Health Connect
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-ink">Calendar information:</strong>{" "}
                  for trainers, the events you add to the FitLens AI calendar
                  (title, notes, start and end time, reminder, and the clients
                  a session is for); for clients, the sessions your trainer
                  adds you to. If you connect Google Calendar, we also
                  receive the information described under{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="#google-calendar"
                  >
                    Google Calendar
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-ink">Coaching profile:</strong> for
                  each client, the notes their trainer keeps in FitLens AI:
                  allergies, food preferences, injuries and limitations,
                  available equipment, training experience, and training days
                  per week.
                </li>
                <li>
                  <strong className="text-ink">Food preferences:</strong> if
                  you use FitLens AI without a trainer, the diet, allergies and
                  foods you avoid that you choose to add in your Profile. They
                  are optional, and you can change or clear them at any time.
                </li>
                <li>
                  <strong className="text-ink">
                    FitLens AI assistant conversations (trainers):
                  </strong>{" "}
                  the questions trainers ask the FitLens AI assistant, its
                  answers, the workout and meal plans it drafts, the sessions
                  it proposes, and the feedback trainers give on answers. See{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="#fitlens-ai"
                  >
                    FitLens AI assistant
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-ink">Content you provide:</strong>{" "}
                  meal photos, text descriptions, barcode data, trainer notes, messages, squad
                  posts, comments, and reactions; and, for trainers, exercise
                  demo videos (including their sound) that you record or
                  choose, video links you add, and custom exercises with their
                  names and instructions.
                </li>
                <li>
                  <strong className="text-ink">Your plan:</strong> if you make
                  a pass, what you&apos;re here for and, if you add them, what
                  you&apos;d do, the time of day, what gets in the way, and
                  what you&apos;d do on a day like that. Only you see it unless
                  you choose to let your trainer see it. You can change or
                  remove it in Profile.
                </li>
                <li>
                  <strong className="text-ink">
                    Camera, microphone, and photos:
                  </strong>{" "}
                  used only when you take or choose a photo, scan a barcode, or
                  record or choose a video for your squad or an exercise demo.
                  FitLens AI does not
                  access them in the background.
                </li>
                <li>
                  <strong className="text-ink">Problem reports:</strong> when
                  you shake your device or use Report a problem and choose to
                  send a report, we receive your note, a screenshot of the
                  screen you were on if you keep it attached (it may show any
                  information that was on that screen), the app&apos;s recent
                  activity log (including which screens you opened) with
                  passwords and sign-in tokens removed, the
                  screen you were on, the app version, and your device model and
                  operating system version. If you are signed out, we also
                  receive the email address you enter so we can reply.
                </li>
                <li>
                  <strong className="text-ink">Safety reports and blocks:</strong>{" "}
                  when you report a post, comment, message, or person, we
                  receive the reason and any details you add, together with a
                  copy of the reported text; when you block someone, we keep a
                  record of that block so their content stays hidden from you.
                </li>
                <li>
                  <strong className="text-ink">
                    Device and usage information:
                  </strong>{" "}
                  device identifiers or push-notification tokens, app activity,
                  logs, your IP address and other technical information (such
                  as your device type), and information needed to keep the Services secure and reliable. The app reads
                  your device&apos;s motion sensor on the device only to notice
                  a shake for problem reports; motion data is not stored or
                  sent to us.
                </li>
                <li>
                  <strong className="text-ink">
                    Product analytics and error reports:
                  </strong>{" "}
                  we use PostHog to understand how the app is used and to find and
                  fix errors. It receives the screens you open; actions such as
                  logging a meal, finishing a workout, or sending a message (never
                  the meal, photo, food description, body measurements, or message
                  itself); error and crash reports; a random identifier created by
                  the app; your FitLens AI user ID and role (trainer or client); for
                  trainers, how many clients they have; and technical details such
                  as device model, operating system, app version, language, and
                  time zone. We do not record your screen or app sessions, we have
                  set PostHog not to keep your IP address or work out your location
                  from it, and we do not use this information for advertising or to
                  track you across other companies&apos; apps or websites. PostHog
                  stores this data in the United States. You can ask us to delete
                  the analytics data linked to your account at any time.
                </li>
                <li>
                  <strong className="text-ink">Waitlist information:</strong> if
                  you join our website waitlist, we collect your email address
                  and any information you include with that submission.
                </li>
                <li>
                  <strong className="text-ink">Website analytics:</strong> on
                  usefitlens.com we use Vercel Web Analytics and PostHog to count
                  page visits, see which site sent you to us, and see which links
                  are clicked (for example the Google Play button). Neither sets
                  cookies or stores anything on your device, PostHog does not keep
                  your IP address, and we do not use this to identify you, for
                  advertising, or to track you across other websites. When you
                  tap a Google Play button, the link tells Google Play which
                  button it was, the first page you opened on our site, and the
                  kind of source that sent you (for example a Google search, an
                  AI assistant or a social network) with that site&apos;s name
                  and any campaign tag in the link you followed, so we can count
                  app installs by source. It never includes your email address
                  or anything you typed. This is held only
                  while the page is open and is not linked to you.
                </li>
              </ul>
            </section>

            <section id="how-we-use-information" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                How we use information
              </h2>
              <p>We use information to:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  create and maintain your account and authenticate sign-ins;
                </li>
                <li>
                  provide meal logging, nutrition analysis, workout plans and
                  workout logging, shared tasks, hydration, progress, and
                  coaching features;
                </li>
                <li>
                  use automated tools to analyze meal inputs and generate
                  nutrition estimates;
                </li>
                <li>
                  for trainers who use the FitLens AI assistant, answer their
                  questions about clients who have turned it on, draft
                  workout and meal plans, and propose sessions for the trainer
                  to review;
                </li>
                <li>
                  show your daily steps and sleep, and, if you choose, share
                  them with your trainer;
                </li>
                <li>
                  run the trainer calendar: send session reminders to trainers
                  and the clients a session is for, and, for trainers who
                  connect it, keep FitLens AI and Google Calendar in step;
                </li>
                <li>
                  connect trainers and clients, including sharing information
                  within an assigned trainer relationship or squad;
                </li>
                <li>
                  send service messages, reminders, and push notifications you
                  enable;
                </li>
                <li>
                  respond to support requests and problem reports (using the
                  screenshot and logs you choose to send to find and fix the
                  problem), communicate with waitlist members, and improve the
                  Services;
                </li>
                <li>
                  understand which features are used and fix crashes and errors
                  (product analytics);
                </li>
                <li>
                  detect abuse, prevent fraud, protect users, and comply with
                  legal obligations; and
                </li>
                <li>
                  create aggregated or de-identified insights that do not
                  reasonably identify you.
                </li>
              </ul>
            </section>

            <section id="how-we-share-information" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                How we share information
              </h2>
              <p>We may share information in these limited situations:</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-ink">With people you choose:</strong>{" "}
                  information may be visible to your assigned trainer or to
                  members of a squad when you use those features. Your trainer
                  can see your profile details (such as your age, height,
                  weight and goals), the meals and workouts you log, your
                  water, your weight history and progress, and the tasks you
                  share. If you turn on sharing in Health settings, your
                  trainer can also see your daily steps and how long you slept,
                  but not when you fell asleep or woke up. A
                  trainer&apos;s demo videos, custom exercises and plan cover
                  photos are visible to the clients they share plans with, and clients see the
                  calendar sessions their trainer adds them to (title, notes,
                  and time). Content you post to a squad should be treated as
                  shared with that squad.
                </li>
                <li>
                  <strong className="text-ink">Your trainer profile:</strong> if
                  you are a trainer, your clients can open a page with your
                  name, photo, what you help with, certifications, years of
                  experience and what you write about yourself. The price you
                  charge is shown only if you turn that on. You can change
                  your answers in Edit profile. Pictures your clients share
                  from the app, such as a finished workout, can show your name
                  and photo.
                </li>
                <li>
                  <strong className="text-ink">Your squad profile:</strong>{" "}
                  if you are a client in a squad, its other members can open
                  your profile. They see your name, photo and squad posts and,
                  unless you make your profile private, your awards, your
                  streak, which of the last seven days you logged a meal, how
                  many workouts you finished in those days, and your place on
                  the squad leaderboard. Profiles are not private until you
                  change it, which you can do in the app at any time. Your
                  weight, targets, the meals you don&apos;t post, and your
                  steps and sleep are never part of it. Your trainer still
                  sees a private profile.
                </li>
                <li>
                  <strong className="text-ink">For meal analysis:</strong> when
                  you use photo or text meal logging, and only after you agree
                  in the app, we send the meal photo or description you add to
                  OpenAI to estimate calories and nutrients (also for an
                  ingredient you add or change), to name the meal, to make a
                  picture of a meal you described, and to find where each food
                  is in the picture. Nothing else from your account is sent
                  with it, except that a photo&apos;s web address contains
                  your account number, and OpenAI does not use it to
                  train its models. You can turn AI meal analysis off at any
                  time in Settings. We then stop sending your meal photos
                  and descriptions, and the app asks again before you next log
                  a meal with a photo or description. Meals you already logged
                  stay in your account.
                </li>
                <li>
                  <strong className="text-ink">For barcodes:</strong> when you
                  scan a food packet, our server looks its barcode number up in
                  Open Food Facts, a public list of food products. Only that
                  number is sent: nothing about you or your account, and not
                  your phone&apos;s address. No picture from the camera leaves
                  your phone unless you take a photo of the packet, which is
                  then handled like any other meal photo.
                </li>
                <li>
                  <strong className="text-ink">For meal plans:</strong> when a
                  trainer uses FitLens AI to estimate a meal, write or tidy a
                  recipe, or make a meal photo, and only after they agree in
                  the app, we send that meal to Anthropic (recipes) or OpenAI
                  (estimates and meal photos). Nothing about the trainer&apos;s
                  clients is sent. See{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="#meal-plan-ai"
                  >
                    FitLens AI for meal plans
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-ink">For the FitLens AI assistant:</strong>{" "}
                  when a trainer uses it, we send their question, or a request
                  to suggest a short check-in message, and the data needed for
                  it, only from clients who have turned it on,
                  to Anthropic, the company that makes the Claude AI model. See{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="#fitlens-ai"
                  >
                    FitLens AI assistant
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-ink">With service providers:</strong>{" "}
                  trusted providers help us with hosting, cloud storage, image
                  delivery, authentication, email or form delivery, AI
                  processing, analytics, security, and push notifications. They
                  may access information only to perform services for us and
                  under appropriate confidentiality and security obligations.
                </li>
                <li>
                  <strong className="text-ink">Video links:</strong> if a
                  trainer adds a YouTube or Vimeo link to an exercise, opening
                  it takes you to that service, and its own privacy policy
                  applies there.
                </li>
                <li>
                  <strong className="text-ink">
                    For legal and safety reasons:
                  </strong>{" "}
                  when reasonably necessary to comply with law, respond to legal
                  process, protect the rights and safety of users or FitLens AI, or
                  investigate fraud or abuse.
                </li>
                <li>
                  <strong className="text-ink">
                    As part of a business change:
                  </strong>{" "}
                  in a merger, acquisition, financing, reorganization, or sale
                  of assets, subject to applicable confidentiality requirements.
                </li>
              </ul>
              <p className="mt-4">
                We do not sell your personal information. We do not use your
                meal photos or nutrition information for targeted advertising.
              </p>
            </section>

            <section id="health-data" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Apple Health and Health Connect
              </h2>
              <p>
                Health sync is optional and off until you turn it on. With your
                permission, FitLens AI reads your daily step count and sleep from
                Apple Health on iPhone or Health Connect on Android. It does not
                read any other health data, and it never writes to or changes
                your health data.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  We use this data only to show you your activity and
                  recovery in FitLens AI and, if you turn on sharing, to show it
                  to your trainer. Your trainer sees nothing from Apple Health
                  or Health Connect unless you choose to share, and never the
                  times you fell asleep or woke up.
                </li>
                <li>
                  We do not use it for advertising or marketing, we do not
                  sell it, we do not send it to our analytics provider, and we
                  do not use it to train AI models. We do not share it with
                  anyone else, except as required by law and in one case you
                  control: if you share steps and sleep with your trainer and
                  also turn on the FitLens AI assistant for them, the
                  assistant can use your daily steps and how long you slept
                  to answer your trainer (see FitLens AI assistant below).
                </li>
                <li>
                  You can stop syncing, stop sharing with your trainer, or
                  delete every synced day in the app&apos;s Health settings
                  (deleting also turns sharing off),
                  and you can remove FitLens AI&apos;s access at any time in the
                  Health app on iPhone or in Health Connect on Android. When
                  you stop syncing, days already synced stay until you delete
                  them or your account.
                </li>
              </ul>
            </section>

            <section id="google-calendar" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Google Calendar
              </h2>
              <p>
                Trainers can choose to connect their Google account to keep the
                FitLens AI calendar and their primary Google calendar in step.
                When you connect, we receive your Google account email address
                and permission to see and edit events on your calendars, and
                we store an encrypted access token so syncing can continue.
                FitLens AI uses this access only on your primary calendar, to:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  add the events and client sessions you create in FitLens AI to
                  your Google calendar, and keep them updated;
                </li>
                <li>
                  follow changes you make in Google to those events (a moved
                  or deleted session is moved or cancelled in FitLens AI, and the
                  clients it is for are told); and
                </li>
                <li>
                  find Google events whose title or notes mention one of your
                  import keywords or a client&apos;s name, and offer them to
                  you. We keep the title, notes, and times of an offered event
                  so you can review it; it is added to FitLens AI only if you
                  choose. Other Google events are not stored.
                </li>
              </ul>
              <p className="mt-4">
                Clients can choose to add their plan to Google Calendar. FitLens AI
                then creates a separate calendar named &quot;FitLens AI&quot; in
                their Google account and adds all-day entries for the next two
                weeks: the name of each day&apos;s workout, its plan and its
                number of exercises, and the names and calories of that day&apos;s planned
                meals. We receive their Google account email address and
                permission to manage only calendars FitLens AI creates; we cannot
                see their other calendars or events, and we read nothing back
                from Google. Removing the connection in the app deletes the
                FitLens AI calendar from their Google account and revokes
                FitLens AI&apos;s access.
              </p>
              <p className="mt-4">
                FitLens AI&apos;s use and transfer to any other app of information
                received from Google APIs will adhere to the{" "}
                <a
                  className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements. We use Google
                Calendar data only to provide the sync features above. We do not
                sell it, use it for advertising, or use it to train AI models,
                and we do not send it to our analytics provider. People at
                FitLens AI do not read it unless you ask us to (for example in a
                support request), it is needed for security or to comply with
                law, or it has been aggregated and de-identified.
              </p>
              <p className="mt-4">
                You can disconnect Google Calendar at any time in the app. When
                you disconnect, we revoke FitLens AI&apos;s access to your Google
                account, delete the stored token and any events still waiting
                for your review, and stop syncing; events already copied stay
                in both calendars. You can also remove FitLens AI&apos;s access in
                your{" "}
                <a
                  className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Account settings
                </a>
                .
              </p>
            </section>

            <section id="fitlens-ai" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                FitLens AI assistant
              </h2>
              <p>
                The FitLens AI assistant is for trainers. A trainer can ask it
                about their clients (for example, how a client&apos;s week went
                or who needs attention), ask it to draft a workout or meal
                plan, and ask it to book a session. It cannot message clients
                or change their data on its own: a plan is only assigned, and
                a session only booked, when the trainer confirms it in the app,
                and the client is then notified the same way as when the
                trainer does it by hand.
              </p>
              <p className="mt-4">
                <strong className="text-ink">
                  The FitLens AI assistant for people without a trainer.
                </strong>{" "}
                If you use FitLens AI without a trainer, you can chat with
                the FitLens AI assistant as a help buddy about your own meals, goals and
                weight. It is not a trainer. It only works after you agree in
                the app, and it only reads your own data. To answer you, we
                send your messages and the data needed to answer them: your
                profile, goals and targets, your food preferences (diet,
                allergies and foods you avoid, if you added them), the meals
                you log with their nutrition, the water you log, your weight,
                and your workouts and records. It can suggest a meal plan, a goal
                weight, a weigh-in to log or a weigh-in reminder, but nothing
                is saved until you tap Confirm. Your email address, phone
                number, password and photos are not sent. You can turn it off
                in Settings at any time; it then asks again before you
                use it. If you later connect a trainer, the FitLens AI assistant chat is
                replaced by chat with your trainer, and your trainer cannot
                see your FitLens AI assistant chats.
              </p>
              <p className="mt-4">
                The FitLens AI assistant uses Claude, an AI model made by Anthropic, through
                Anthropic&apos;s API. Anthropic processes these requests for us
                as a service provider. Under its commercial terms, Anthropic
                does not use them to train its models, and it deletes them
                within 30 days, except when a request is flagged for breaking
                Anthropic&apos;s usage policy (kept for up to 2 years) or the
                law requires it to keep them longer.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-ink">Clients choose.</strong> FitLens AI
                  uses a client&apos;s data only after the client turns it
                  on in the app, and only for their current trainer. It is off
                  until they do, and it ends if they change trainers. Data from
                  clients who haven&apos;t turned it on is never sent, including
                  in summaries of all of a trainer&apos;s clients.
                </li>
                <li>
                  <strong className="text-ink">What is sent.</strong> The
                  trainer&apos;s question, or a request to suggest a short
                  check-in message, and, for clients who have turned it on,
                  the data needed for it: their name, profile and goals, the
                  coaching profile and injury notes their trainer keeps, the meals they log
                  with their nutrition, the water they log, their workouts, weight and progress,
                  and their messages with their trainer, past and future.
                  Steps and sleep are included only if the client shares them
                  with their trainer in Health settings. Email addresses, phone
                  numbers, passwords and photos are not sent. If a trainer
                  attaches a file (for example a PDF, spreadsheet or text file
                  of a plan to turn into a draft), what is in it is sent too,
                  and we delete it once it has been read.
                </li>
                <li>
                  <strong className="text-ink">Turning it off.</strong> A
                  client can turn the FitLens AI assistant off at any time in Settings. We
                  then stop using their data straight away, stop any answer
                  being prepared that uses it, and delete every FitLens AI assistant
                  message, answer, draft and proposal that used it. A request
                  already sent to Anthropic before then can&apos;t be recalled;
                  Anthropic deletes it as described above.
                </li>
                <li>
                  <strong className="text-ink">How long we keep it.</strong>{" "}
                  We delete FitLens AI assistant conversations, drafts and
                  proposals 90 days after they were created, and sooner when
                  you delete a chat, a client turns the FitLens AI assistant off or an
                  account is deleted. Deleting a chat removes its messages,
                  answers, drafts and proposals; plans and sessions the trainer
                  already confirmed stay.
                </li>
                <li>
                  <strong className="text-ink">What we don&apos;t do.</strong>{" "}
                  We do not use FitLens AI assistant conversations for advertising, we do
                  not sell them, and we do not use them to train AI models. Our
                  analytics provider only learns events such as a message being
                  sent, a proposal being confirmed or an answer being rated,
                  never what was said.
                </li>
                <li>
                  <strong className="text-ink">Not medical advice.</strong>{" "}
                  Answers can be wrong. The FitLens AI assistant does not diagnose or treat
                  anything. Trainers review its suggestions before acting on
                  them, and people without a trainer confirm every change
                  themselves.
                </li>
              </ul>
              <p className="mt-4">
                The FitLens AI assistant is separate from meal analysis, which uses OpenAI as
                described above, and from FitLens AI for meal plans, described below.
              </p>
            </section>

            <section id="meal-plan-ai" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                FitLens AI for meal plans
              </h2>
              <p>
                Trainers can use FitLens AI while building meal plans: to
                estimate a meal&apos;s calories and nutrients, write a recipe
                for a meal, tidy up a recipe they paste, make a photo of
                the meal, and make a cover picture for a meal plan or a
                workout plan. The first time, the app asks the trainer to agree
                and names the AI providers. Nothing is sent before they agree,
                and a trainer who doesn&apos;t can still fill in plans
                themselves.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-ink">What is sent.</strong> Only the
                  meal itself: its name, ingredients, amounts and nutrition,
                  and any recipe text the trainer pastes. For a cover, up to
                  three meals of the plan, or the kinds of equipment a workout
                  plan uses. We never send a
                  client&apos;s name, allergies or diet, or the plan&apos;s
                  name and description, which can name a client. Allergy
                  checks run on our own servers.
                </li>
                <li>
                  <strong className="text-ink">Who receives it.</strong>{" "}
                  Anthropic, the company that makes Claude, writes recipes and
                  tidies pasted recipes. OpenAI, the company that makes
                  ChatGPT, estimates meals and makes meal photos and plan
                  covers. Both process
                  these requests for us as service providers and do not use
                  them to train their models.
                </li>
                <li>
                  <strong className="text-ink">What we keep.</strong> The
                  estimates, recipes and photos become part of the trainer&apos;s
                  meal plan, and clients who are given the plan see them.
                  A picture made for a meal or a cover that is never saved is
                  deleted after 30 days. A cover that is replaced or removed is
                  deleted once no plan uses it.
                </li>
                <li>
                  <strong className="text-ink">Without a trainer.</strong> If
                  FitLens AI writes recipes for your own meal plan, the recipe
                  text goes to Anthropic under the FitLens AI assistant terms
                  you agreed to, and a meal photo is made by OpenAI only if you
                  turned on AI meal analysis.
                </li>
              </ul>
            </section>

            <section id="your-choices" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Your choices and rights
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  You can review and update certain account, profile, and
                  nutrition information in the app.
                </li>
                <li>
                  You can manage push-notification permissions through the app
                  and your device settings.
                </li>
                <li>
                  You can turn Health sync and sharing with your trainer on or
                  off, or delete your synced health data, in the app&apos;s
                  Health settings. You can disconnect Google Calendar in the
                  app at any time.
                </li>
                <li>
                  Clients can turn the FitLens AI assistant on or off for their
                  trainer in Settings at any time.
                </li>
                <li>
                  Trainers who agreed to FitLens AI for meal plans and want to
                  withdraw can email us at{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="mailto:contact@usefitlens.com"
                  >
                    contact@usefitlens.com
                  </a>
                  , and we will stop sending their meals.
                </li>
                <li>
                  You can turn AI meal analysis off, or back on, in Settings
                  at any time. Without a trainer, you can turn the FitLens AI
                  assistant off there too. You can delete a FitLens AI assistant chat at any
                  time.
                </li>
                <li>
                  You can stop receiving waitlist communications by using the
                  unsubscribe option when available or contacting us.
                </li>
                <li>
                  You may request access to, correction of, or deletion of your
                  personal information by emailing us at{" "}
                  <a
                    className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80"
                    href="mailto:contact@usefitlens.com"
                  >
                    contact@usefitlens.com
                  </a>
                  . We may need to verify your identity before completing a
                  request.
                </li>
              </ul>
              <p className="mt-4">
                Depending on where you live, you may have additional privacy
                rights. We will handle verified requests in accordance with
                applicable law.
              </p>
            </section>

            <section id="retention-and-security" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Retention and security
              </h2>
              <p>
                We retain information for as long as needed to provide the
                Services, maintain legitimate business and security records,
                resolve disputes, enforce agreements, and comply with legal
                obligations. When information is no longer needed, we take
                reasonable steps to delete it or de-identify it.
              </p>
              <p className="mt-4">
                Problem reports are kept only as long as we need them to
                investigate and fix the problem. FitLens AI assistant conversations are
                deleted after 90 days. When you delete your account,
                we delete your account data, including your logged workouts,
                shared tasks, demo videos, synced steps and sleep, calendar
                events, your Google Calendar connection, FitLens AI assistant
                conversations and coaching profiles, and problem reports, as
                described on
                our{" "}
                <Link className="text-ink underline decoration-accent decoration-2 underline-offset-2 hover:opacity-80" href="/delete-account">
                  account deletion page
                </Link>
                .
              </p>
              <p className="mt-4">
                A meal you delete is hidden straight away. It and its photo are
                removed from our servers when you delete your account. Problem
                and safety reports are also emailed to our support mailbox.
                Email us and we will delete those emails too, except safety
                reports we must keep. Analytics linked to your user ID stay
                with PostHog until you ask us to delete them.
              </p>
              <p className="mt-4">
                If you add a FitLens AI widget to your phone, it shows your
                meals, targets and photos (for trainers, their clients&apos;
                names, photos and meals) to anyone who can see your screen. A
                copy is kept on your phone and removed when you sign out.
              </p>
              <p className="mt-4">
                Messages are sent over encrypted connections. Chat messages
                between you and your trainer, and FitLens AI assistant
                conversations, are also stored encrypted in our database, and
                our staff admin tools do not show chat content, except a
                message someone reports. This is not
                end-to-end encryption: our servers can decrypt messages to
                provide the Services, for example when your trainer asks the
                FitLens AI assistant to search your chat.
              </p>
              <p className="mt-4">
                We use administrative, technical, and organizational safeguards
                designed to protect information. No method of transmission or
                storage is completely secure, so we cannot guarantee absolute
                security.
              </p>
            </section>

            <section id="children" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Children&apos;s privacy
              </h2>
              <p>
                FitLens AI is for adults. It is not directed to anyone under
                18, and we do not knowingly collect personal information from
                anyone under 18. If you believe someone under 18 has given us
                personal information, please contact us so we can delete it.
              </p>
            </section>

            <section id="changes" className="scroll-mt-8">
              <h2 className="mb-3 text-2xl font-semibold text-ink">
                Changes to this policy
              </h2>
              <p>
                We may update this Privacy Policy as the Services or applicable
                requirements change. We will post the updated policy here and
                revise the “Last updated” date. Your continued use of the
                Services after an update means the revised policy applies to
                your use of the Services.
              </p>
            </section>

            <section className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <div>
                  <h2 className="mb-2 text-lg font-semibold text-ink">
                    Questions or requests?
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
