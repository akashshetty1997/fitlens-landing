import Image from "next/image";
import { APP_STORE_URL, playUrl } from "@/lib/site";

// The two store badges, side by side at the same height: Apple's and Google's
// official badges, unmodified, each linking to its listing. Apple asks for the
// App Store badge first when it sits next to other stores' badges.
// `placement` names this button in the Play link, e.g. "home-hero"; `trainers` opens the trainer store page (see playUrl)
export function StoreBadges({ placement, trainers, className = "" }: { placement: string; trainers?: boolean; className?: string }) {
  return (
    <div className={`mt-2 flex flex-wrap items-center justify-center ${className}`}>
      <div className="flex flex-wrap items-center [justify-content:inherit] gap-2.5 sm:gap-4">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-[10px] transition-opacity hover:opacity-85"
        >
          <Image
            src="/badges/app-store.svg"
            alt="Download on the App Store"
            width={120}
            height={40}
            className="h-[46px] w-auto sm:h-16"
          />
        </a>
        <a
          href={playUrl(placement, trainers)}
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
      </div>
      {/* Remove once 1.2.3 is on the App Store */}
      <span className="store-note mt-3 flex basis-full [justify-content:inherit] text-sm font-medium">Some features reach iPhone in the next update.</span>
    </div>
  );
}
