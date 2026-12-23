import Image from "next/image";

export type Screen = {
  src: string;
  alt: string;
  caption?: string;
  /** Same screen in the app's dark mode; the site is dark, so this one is shown */
  darkSrc?: string;
  /** Pixel size when it isn't the iPhone 1320 x 2868 (e.g. Android 720 x 1600) */
  width?: number;
  height?: number;
};

/**
 * A real app screenshot in a phone frame. Screenshots are 1320 x 2868
 * (iPhone 6.9") unless the screen gives its own size, so the frame keeps
 * that ratio and never shifts the layout while the image loads.
 */
export function Phone({
  screen,
  priority = false,
  eager = false,
  sizes = "(min-width: 1024px) 320px, 70vw",
  className = "",
}: {
  screen: Screen;
  priority?: boolean;
  /** Load straight away at normal priority: above the fold, but not the LCP */
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`phone-frame ${className}`}>
      <Image
        src={screen.darkSrc ?? screen.src}
        alt={screen.alt}
        width={screen.width ?? 1320}
        height={screen.height ?? 2868}
        sizes={sizes}
        priority={priority}
        loading={eager && !priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        className="h-auto w-full bg-black"
      />
    </div>
  );
}
