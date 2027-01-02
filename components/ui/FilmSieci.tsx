"use client";

import { useEffect, useRef } from "react";

// Film „od mapy do działającej sieci”. Pobiera się dopiero, gdy jest widoczny
// (na telefonie leży pod tekstem), i nie startuje sam przy ograniczonym ruchu.
export function FilmSieci() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const obserwator = new IntersectionObserver(
      ([wpis]) => {
        if (!wpis.isIntersecting) return;
        video.play().catch(() => {});
        obserwator.disconnect();
      },
      { threshold: 0.25 },
    );
    obserwator.observe(video);
    return () => obserwator.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="aspect-video w-full rounded-xl bg-navy-900 shadow-2xl ring-1 ring-white/15"
      src="/video/od-mapy-do-sieci.mp4"
      poster="/video/od-mapy-do-sieci.jpg"
      width={1280}
      height={720}
      preload="none"
      muted
      loop
      playsInline
      controls
      aria-label="Animacja: od mapy do celów projektowych, przez projekt, do działającej sieci pod ziemią"
    />
  );
}
