"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import type { GrupaGalerii } from "@/content/galeria";

export function Lightbox({ grupy }: { grupy: GrupaGalerii[] }) {
  // powiększenie przewija wszystkie zdjęcia po kolei, przez kolejne grupy
  const images = grupy.flatMap((grupa) => grupa.obrazy);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") {
        setSelected((current) => (current === null ? current : (current + 1) % images.length));
      }
      if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === null ? current : (current - 1 + images.length) % images.length
        );
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, images.length]);

  return (
    <>
      <div className="space-y-14">
        {grupy.map((grupa) => (
          <RevealOnScroll key={grupa.tytul}>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight text-graphite-900">
              {grupa.tytul}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {grupa.obrazy.map((obraz, i) => (
                <button
                  key={obraz}
                  type="button"
                  onClick={() => setSelected(images.indexOf(obraz))}
                  aria-label={`Powiększ zdjęcie: ${grupa.tytul}, ${i + 1}`}
                  className="group relative aspect-[4/5] overflow-hidden rounded-card bg-graphite-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-600"
                >
                  <Image
                    src={obraz}
                    alt={`${grupa.tytul}, zdjęcie ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {selected !== null ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Zamknij podgląd"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((current) =>
                current === null ? current : (current - 1 + images.length) % images.length
              );
            }}
            aria-label="Poprzednie zdjęcie"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((current) =>
                current === null ? current : (current + 1) % images.length
              );
            }}
            aria-label="Następne zdjęcie"
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="relative h-full w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[selected]}
              alt={`Zdjęcie z realizacji ${selected + 1}, powiększone`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
