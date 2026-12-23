"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

// A muted looping stock clip (Pexels License) in a card. The poster is
// server-rendered; the video is added after mount, never for reduced motion
// or Save-Data, and plays only while on screen.
function canPlayVideo() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return !reduceMotion && !saveData;
}
const noSubscribe = () => () => {};

export function ClipVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const enabled = useSyncExternalStore(noSubscribe, canPlayVideo, () => false);

  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- small WebP poster */}
      <img src={poster} alt="" loading="lazy" />
      {enabled && (
        <video ref={videoRef} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden />
      )}
    </>
  );
}
