"use client";

import { useEffect, useRef } from "react";

interface BackgroundVideoProps {
  src: string;
  /** Shown while the video loads, and instead of it when motion is reduced. */
  poster?: string;
  className?: string;
}

/** A silent, looping video that stays still for people who prefer less motion. */
export default function BackgroundVideo({
  src,
  poster,
  className,
}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers may refuse, for example to save battery. The still image stays.
    ref.current?.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      className={className}
    />
  );
}
