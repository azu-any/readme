"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/site";

export interface GallerySlide {
  src?: string;
  alt?: string;
  label: string;
  detail: string;
  tone?: "paper" | "seafoam" | "lilac";
}

interface PhotoGalleryProps {
  slides: GallerySlide[];
  caption?: string;
}

const TONE_CLASS: Record<NonNullable<GallerySlide["tone"]>, string> = {
  paper: "bg-paper",
  seafoam: "bg-seafoam/60",
  lilac: "bg-lilac-soft/75",
};

export function PhotoGallery({ slides, caption }: PhotoGalleryProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].article;
  const [index, setIndex] = useState(0);

  if (!slides.length) return null;
  const active = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <figure className="mdx-wide my-8 rounded-[16px] border border-line bg-surface p-4 sm:p-5">
      <div
        className={`relative overflow-hidden rounded-[12px] border border-line/80 ${
          active.src ? "bg-paper" : TONE_CLASS[active.tone ?? "paper"]
        }`}
      >
        {active.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={active.src}
            alt={active.alt ?? active.label}
            className="h-[260px] w-full object-cover sm:h-[340px]"
          />
        ) : (
          <div className="flex min-h-[210px] flex-col justify-between p-6 sm:min-h-[240px] sm:p-8">
            <span className="font-mono text-[12px] font-medium tabular-nums text-teal-dark">
              {active.label}
            </span>
            <p className="mt-8 max-w-[48ch] font-editorial text-[22px] leading-[1.35] text-ink sm:text-[26px]">
              {active.detail}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          {active.src && (
            <p className="text-[13.5px] font-medium text-ink">{active.label}</p>
          )}
          <figcaption className="text-[13.5px] leading-[1.6] text-ink-soft">
            {active.src ? active.detail : (caption ?? active.label)}
          </figcaption>
        </div>

        {slides.length > 1 && (
          <div className="flex items-center gap-2">
            <span
              aria-live="polite"
              className="mr-1 font-mono text-[12px] tabular-nums text-ink-muted"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label={copy.prevSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-ink hover:bg-seafoam"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={copy.nextSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-ink hover:bg-seafoam"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </figure>
  );
}
