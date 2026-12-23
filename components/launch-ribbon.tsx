import { APP_STORE_URL } from "@/lib/site";

// Launch announcement under the navigation on every page (App Store, Dec 2026).
// Remove or change it when the next announcement replaces it.
export function LaunchRibbon() {
  return (
    <div className="border-b border-line bg-paper">
      <p className="mx-auto max-w-6xl px-5 py-2.5 text-center text-sm text-ink-2 sm:px-8">
        <span className="font-semibold text-ink">New:</span> FitLens AI is now
        on the App Store.{" "}
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap font-medium text-ink underline decoration-accent decoration-2 underline-offset-4"
        >
          Get the iPhone app ›
        </a>
      </p>
    </div>
  );
}
