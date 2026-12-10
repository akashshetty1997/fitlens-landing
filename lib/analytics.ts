import { track as vercelTrack } from "@vercel/analytics";

// Custom website event, sent to Vercel and to PostHog (set up in instrumentation-client.ts)
export function track(name: string, props?: Record<string, string>) {
  vercelTrack(name, props);
  import("posthog-js").then(({ default: posthog }) => {
    if (posthog.__loaded) posthog.capture(name, props);
  });
}
