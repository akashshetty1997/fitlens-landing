import { PLAY_URL } from "@/lib/site";

// Launch announcement under the navigation on every page (Google Play, Nov 2026).
// Remove or change it when the next launch (the App Store) replaces it.
export function LaunchRibbon() {
  return (
    <div className="border-b border-line bg-paper">
      <p className="mx-auto max-w-6xl px-5 py-2.5 text-center text-sm text-ink-2 sm:px-8">
        <span className="font-semibold text-ink">New:</span> FitLens AI is now
        on Google Play.{" "}
        <a
          href={PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap font-medium text-accent-text underline-offset-4 hover:underline"
        >
          Get the Android app ›
        </a>
      </p>
    </div>
  );
}
