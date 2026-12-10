import Image from "next/image";
import { Smartphone } from "lucide-react";
import { playUrl } from "@/lib/site";

// The two store buttons, side by side at the same size.
// Google Play: Google's official badge, unmodified (its transparent margin
// trimmed), linking to the listing. iPhone: not on the App Store yet, and Apple
// only allows its badge for apps that are live there, so until then this is our
// own "coming soon" button with no Apple artwork. When the App Store listing is
// live, replace it with Apple's official badge and link.
// `placement` names this button in the Play link, e.g. "home-hero" (see playUrl)
export function StoreBadges({ placement, className = "" }: { placement: string; className?: string }) {
  return (
    <div className={`mt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 ${className}`}>
      <a
        href={playUrl(placement)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-[10px] transition-opacity hover:opacity-85"
      >
        <Image
          src="/badges/google-play.png"
          alt="Get it on Google Play"
          width={564}
          height={168}
          className="h-[46px] w-auto sm:h-16"
        />
      </a>
      <span
        className="inline-flex h-[46px] w-[154px] items-center gap-2 rounded-[9px] border border-[#a6a6a6] bg-black px-3 text-left text-white sm:h-16 sm:w-[215px] sm:gap-3 sm:rounded-[11px] sm:px-4"
        aria-label="iPhone app coming soon to the App Store"
      >
        <Smartphone className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" strokeWidth={1.75} aria-hidden />
        <span className="leading-tight">
          <span className="block text-[10px] font-medium tracking-wide text-white/80 sm:text-xs">
            Coming soon on
          </span>
          <span className="block text-lg font-semibold tracking-tight sm:text-2xl">iPhone</span>
        </span>
      </span>
    </div>
  );
}
