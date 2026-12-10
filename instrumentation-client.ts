import { captureFirstTouch, getAttribution, withAttribution } from "./lib/attribution";

// Where this visit came from, read once on the first page load (memory only)
captureFirstTouch();

// A Play button click carries that source into the install referrer. Runs before the
// PostHog listener below, so "Outbound click" records the final link.
document.addEventListener(
  "click",
  (e) => {
    const link = (e.target as Element).closest?.("a[href^='https://play.google.com/']");
    const a = getAttribution();
    if (link instanceof HTMLAnchorElement && a && new URL(link.href).searchParams.has("referrer")) {
      link.href = withAttribution(link.href, a);
    }
  },
  { capture: true },
);

// PostHog for the website. Shares the app's project: website events carry
// platform "web" (the app sends "ios" / "android"). Only production has the key.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  // Its own chunk, fetched in the background, so it never slows the first paint
  import("posthog-js").then(({ default: posthog }) => {
    posthog.init(key, {
      api_host: "https://e.usefitlens.com",
      ui_host: "https://us.posthog.com",
      defaults: "2025-05-24",
      // No cookies or storage, so no cookie banner. Needs cookieless mode ON in the project settings.
      cookieless_mode: "always",
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      before_send: (event) => {
        // The staff dashboard is not tracked
        if (!event || location.pathname.startsWith("/admin")) return null;
        event.properties.platform = "web";
        return event;
      },
    });

    // Clicks that leave the site: Google Play, launch badges, socials
    document.addEventListener(
      "click",
      (e) => {
        const link = (e.target as Element).closest?.("a[href^='http']");
        if (link instanceof HTMLAnchorElement && link.host !== location.host) {
          // A click on a store button, not an install: installs come from Play Console,
          // sign-ups from the app's own events.
          const a = getAttribution();
          const placement = link.host === "play.google.com"
            ? new URLSearchParams(new URL(link.href).searchParams.get("referrer") ?? "").get("utm_campaign")
            : null;
          posthog.capture("Outbound click", {
            host: link.host,
            href: link.href,
            ...(placement && { placement }),
            ...(a && { channel: a.channel, landing_path: a.landing, referring_domain: a.referrer || "(none)" }),
          });
        }
      },
      { capture: true },
    );
  });
}
