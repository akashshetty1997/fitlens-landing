"use client";

import { useEffect, useRef, useState } from "react";

// A muted looping stock clip (Pexels License) in a card. The poster is
// server-rendered; the video is only fetched once the card is close to the
// screen, plays only there, and never for reduced motion or Save-Data.
function canPlayVideo() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return !reduceMotion && !saveData;
}

export function ClipVideo({ src, poster }: { src: string; poster: string }) {
  const posterRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const card = posterRef.current;
    if (!card || !canPlayVideo()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          videoRef.current?.play().catch(() => {});
        } else videoRef.current?.pause();
      },
      { rootMargin: "300px" },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- small WebP poster */}
      <img ref={posterRef} src={poster} alt="" loading="lazy" />
      {near && <video ref={videoRef} src={src} autoPlay muted loop playsInline aria-hidden />}
    </>
  );
}
