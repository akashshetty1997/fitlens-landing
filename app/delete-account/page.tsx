import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter } from "@/components/site-chrome";
import { pageOpenGraph } from "@/lib/cards";
import { SUPPORT_EMAIL } from "@/lib/site";

// Google Play requires a web page where people can ask for their account to be deleted
export const metadata: Metadata = {
  title: "Delete your FitLens AI account",
  description:
    "How to delete your FitLens AI account and data, in the app or by email, and what is removed.",
  alternates: { canonical: "/delete-account" },
  openGraph: pageOpenGraph({
    url: "/delete-account",
    title: "Delete your FitLens AI account",
    description:
      "How to delete your FitLens AI account and data, in the app or by email, and what is removed.",
  }),
};

const deleted = [
  "Your account, profile and profile photo",
  "Every meal you logged, including meal photos and nutrition details",
  "Weight, water and progress entries, and progress photos",
  "Chat messages, squad posts, comments and reactions",
  "Meal plans you created or that were assigned to you",
  "Workouts you logged, workout plans assigned to you, and shared tasks",
  "Exercise demo videos you recorded or uploaded",
  "Steps and sleep synced from Apple Health or Health Connect",
  "Calendar events and sessions you created, and your Google Calendar connection",
  "FitLens AI assistant conversations and workout drafts, and coaching profiles (the notes a trainer keeps about you, or that you kept as a trainer)",
  "Anything the FitLens AI assistant kept from your data, if you were a client who turned it on",
  "Problem reports you sent, including their screenshots, from our database",
  "Your notification settings and device push tokens",
];

export default function DeleteAccountPage() {
  return (
    <main className="landing min-h-screen overflow-x-clip antialiased">
      <PageHeader />

      <div className="on-light read read-first">
        <h1 className="read-title">Delete your account</h1>
        <div className="guide-prose mt-10">
        <p className="read-lead">
          You can delete your FitLens AI account and its data at any time, from
          the app or by email. Deletion is permanent and can&apos;t be undone.
        </p>

            <h2>In the app</h2>
            <ol>
              <li>Open FitLens AI and sign in.</li>
              <li>Go to the Profile tab and tap Settings.</li>
              <li>Scroll down and tap Delete account.</li>
              <li>Type DELETE and confirm. Your account is deleted straight away.</li>
            </ol>

            <h2>By email</h2>
            <p>
              Can&apos;t open the app? Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Delete my FitLens AI account")}`}
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              from the email address on your account, with the subject
              &ldquo;Delete my FitLens AI account&rdquo;. We confirm and delete it
              within 7 days.
            </p>

        <h2>What gets deleted</h2>
        <ul>
          {deleted.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>What we keep</h2>
        <p>
          Your account and the data above are removed from the live service.
          If another user reported something you posted, that safety report is
          kept for moderation records, no longer linked to your account. Problem
          and safety reports are also emailed to our support mailbox: email us
          and we delete those too, except safety reports we must keep.
          Analytics linked to your user ID stay with our analytics provider,
          PostHog, until you ask us to delete them. Copies may remain in our
          database backups for up to 30 days before those backups are deleted.
          If you were a trainer&apos;s client, your trainer loses access to your
          data as soon as your account is deleted. If you were a trainer,
          workout plans and custom exercises you wrote stay attached to the
          workouts your clients already logged, so their history still makes
          sense, but they are no longer linked to your account.
        </p>

        <p>
          Questions? Read our{" "}
          <Link href="/privacy-policy">
            privacy policy
          </Link>{" "}
          or email {SUPPORT_EMAIL}.
        </p>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
