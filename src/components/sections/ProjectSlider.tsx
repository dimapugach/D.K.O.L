"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Slide = { src: string; alt: string };

/** Swipeable screenshot slider: native scroll-snap for touch, arrows and dots for mouse/keyboard. */
export function ProjectSlider({
  slides,
  labels,
  onChange,
}: {
  slides: Slide[];
  onChange?: (i: number) => void;
  labels: { prev: string; next: string; slide: (n: number) => string; region: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el || slides.length < 2) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) {
          const i = Number((e.target as HTMLElement).dataset.i);
          setActive(i);
          onChange?.(i);
        }
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll<HTMLElement>("[data-i]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [slides.length, onChange]);

  const go = (i: number) => {
    const el = track.current;
    const n = (i + slides.length) % slides.length;
    const target = el?.querySelector<HTMLElement>(`[data-i="${n}"]`);
    if (!el || !target) return;
    el.scrollBy({ left: target.getBoundingClientRect().left - el.getBoundingClientRect().left, behavior: "smooth" });
  };

  const multi = slides.length > 1;

  return (
    <div className="relative" role="group" aria-roledescription="carousel" aria-label={labels.region}>
      <div
        ref={track}
        className="no-scrollbar flex aspect-[2.1/1] snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-ink-950"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + 1);
          if (e.key === "ArrowLeft") go(active - 1);
        }}
      >
        {slides.map((s, i) => (
          <div key={s.src} data-i={i} className="relative h-full w-full shrink-0 snap-start" aria-roledescription="slide" aria-label={labels.slide(i + 1)}>
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover object-left-top"
              draggable={false}
            />
          </div>
        ))}
      </div>

      {multi && (
        <>
          <button
            type="button"
            aria-label={labels.prev}
            onClick={() => go(active - 1)}
            className="absolute start-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 sm:grid bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/85"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => go(active + 1)}
            className="absolute end-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 sm:grid bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/85"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5 rtl:-scale-x-100" />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={labels.slide(i + 1)}
                aria-current={active === i}
                onClick={() => go(i)}
                className="grid h-6 w-8 place-items-center"
              >
                <span className={cn("block h-1 rounded-full transition-all", active === i ? "w-7 bg-white" : "w-4 bg-white/45")} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
