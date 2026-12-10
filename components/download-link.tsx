"use client";

import { Download } from "lucide-react";
import { track } from "@/lib/analytics";

// A file on this site, counted as "Resource download" (the outbound click listener only sees other sites)
export function DownloadLink({ href, label, placement }: { href: string; label: string; placement: string }) {
  return (
    <a
      href={href}
      download
      onClick={() => track("Resource download", { file: href.split("/").pop() ?? href, placement })}
      className="not-prose inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-on-accent no-underline hover:opacity-90"
    >
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </a>
  );
}
