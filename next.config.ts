import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The staff dashboard is never indexed (it also sets noindex in its metadata)
  async headers() {
    return [
      // ":path*" also matches /admin itself
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // The old Vercel address permanently redirects to the real domain, keeping the path
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "fitlens-landing.vercel.app" }],
        destination: "https://usefitlens.com/:path*",
        permanent: true,
      },
      // The one share picture every page had before each got its own card
      { source: "/opengraph-image", destination: "/cards/home.png", permanent: true },
      // One address for the privacy policy, the one the app links to
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      // Only /compare/trainerize-alternative exists; other old /compare links go to the trainer page
      {
        source: "/compare",
        destination: "/for-trainers",
        permanent: true,
      },
      {
        source: "/compare/:path((?!trainerize-alternative$).*)",
        destination: "/for-trainers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
