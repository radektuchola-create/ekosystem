"use client";

import { useEffect, useRef, useState } from "react";

// Film „od mapy do działającej sieci”. Pobiera się dopiero, gdy jest widoczny
// (na telefonie leży pod tekstem). Bez paska odtwarzacza: kliknięcie zatrzymuje
// i wznawia. Przy ograniczonym ruchu nie startuje sam i pokazuje pasek.
export function FilmSieci() {
  const ref = useRef<HTMLVideoElement>(null);
  const [pasek, setPasek] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- znane dopiero w przeglądarce
      setPasek(true);
      return;
    }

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

  const przelacz = () => {
    const video = ref.current;
    if (!video || pasek) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <video
      ref={ref}
      className="aspect-video w-full rounded-xl bg-navy-900 shadow-2xl ring-1 ring-white/15 cursor-pointer"
      src="/video/od-mapy-do-sieci.mp4"
      poster="/video/od-mapy-do-sieci.jpg"
      width={1280}
      height={720}
      preload="none"
      muted
      loop
      playsInline
      controls={pasek}
      disablePictureInPicture
      tabIndex={0}
      onClick={przelacz}
      onKeyDown={(e) => {
        if (pasek || (e.key !== " " && e.key !== "Enter")) return;
        e.preventDefault();
        przelacz();
      }}
      aria-label="Animacja: od mapy do celów projektowych, przez projekt, do działającej sieci pod ziemią"
    />
  );
}
