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
      className="pill gap-2.5"
    >
      <Download className="h-4 w-4" aria-hidden />
      {label}
    </a>
  );
}
