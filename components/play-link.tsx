"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isTrainerPage, playUrl } from "@/lib/site";

/**
 * A Google Play link in the menu or the footer. Trainer pages open the trainer store page,
 * every other page the main one. The home page has both, and its switch shows one (film.css)
 */
export function PlayLink({ placement, label, className = "", children }: { placement: string; label?: string; className?: string; children: ReactNode }) {
  const path = usePathname();
  const link = (trainers: boolean, who = "") => (
    <a href={playUrl(placement, trainers)} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${className} ${who}`}>
      {children}
    </a>
  );
  if (path === "/") return <>{link(false, "for-me")}{link(true, "for-pro")}</>;
  return link(isTrainerPage(path));
}
