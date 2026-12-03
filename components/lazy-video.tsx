"use client";

import { useEffect, useRef } from "react";

interface LazyVideoProps {
  src: string;
  className?: string;
  priority?: boolean;
}

export default function LazyVideo({
  src,
  className = "",
  priority = false,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    if (priority) {
      video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (video.preload !== "auto") {
              video.preload = "auto";
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [priority]);

  return (
    <video
      ref={videoRef}
      autoPlay={priority}
      loop
      muted
      playsInline
      preload={priority ? "auto" : "metadata"}
      aria-hidden="true"
      className={className}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
