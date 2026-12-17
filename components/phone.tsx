import Image, { getImageProps } from "next/image";

export type Screen = {
  src: string;
  alt: string;
  caption?: string;
  /** Same screen in the app's dark mode, shown when the visitor's device is dark */
  darkSrc?: string;
  /** Pixel size when it isn't the iPhone 1320 x 2868 (e.g. Android 720 x 1600) */
  width?: number;
  height?: number;
};

/**
 * A real app screenshot in a simple phone outline. Screenshots are
 * 1320 x 2868 (iPhone 6.9") unless the screen gives its own size, so the
 * frame keeps that ratio and never shifts the layout while the image loads.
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
  const image = {
    alt: screen.alt,
    width: screen.width ?? 1320,
    height: screen.height ?? 2868,
    sizes,
    priority,
    loading: eager && !priority ? ("eager" as const) : undefined,
    fetchPriority: priority ? ("high" as const) : undefined,
    className: "h-auto w-full rounded-[2.25rem] bg-paper",
  };

  return (
    <div
      className={`rounded-[2.6rem] bg-[#18181b] p-[6px] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] ring-1 ring-line ${className}`}
    >
      {screen.darkSrc ? (
        <DarkAwareImage light={screen.src} dark={screen.darkSrc} image={image} />
      ) : (
        <Image src={screen.src} {...image} alt={screen.alt} />
      )}
    </div>
  );
}

/** <picture> that swaps to the dark screenshot under prefers-color-scheme: dark */
function DarkAwareImage({
  light,
  dark,
  image,
}: {
  light: string;
  dark: string;
  image: Omit<React.ComponentProps<typeof Image>, "src">;
}) {
  const { props: lightProps } = getImageProps({ ...image, src: light });
  const {
    props: { srcSet: darkSrcSet },
  } = getImageProps({ ...image, src: dark });
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={darkSrcSet} sizes={image.sizes} />
      <img {...lightProps} alt={image.alt} />
    </picture>
  );
}
