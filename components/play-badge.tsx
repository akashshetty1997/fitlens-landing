import Image from "next/image";
import { PLAY_URL } from "@/lib/site";

// Google's official "Get it on Google Play" badge (unmodified, from
// play.google.com/intl/en_us/badges), linking to the FitLens AI listing.
export function PlayBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block rounded-xl transition-opacity hover:opacity-85 ${className}`}
    >
      <Image
        src="/badges/google-play.png"
        alt="Get it on Google Play"
        width={646}
        height={250}
        className="h-[62px] w-auto"
      />
    </a>
  );
}
