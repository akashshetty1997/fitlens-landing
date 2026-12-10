"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const PREVIEW = 3;

/**
 * One group of feature cards. On phones only the first three show until
 * "Show all" is pressed, so the full feature list doesn't make the page endless;
 * from the sm breakpoint up every card always shows. The cards stay in the
 * HTML either way, so search engines see them all.
 */
export function FeatureList({
  label,
  count,
  children,
}: {
  label: string;
  count: number;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <ul
        id={id}
        data-open={open || undefined}
        className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-sm:[&:not([data-open])>li:nth-child(n+4)]:hidden"
      >
        {children}
      </ul>
      {count > PREVIEW && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-controls={id}
          aria-expanded={false}
          className="mt-3 inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:bg-card sm:hidden"
        >
          Show all {count} <span className="sr-only">{label.toLowerCase()} features</span>
          <ChevronDown className="h-4 w-4" aria-hidden />
        </button>
      )}
    </>
  );
}
