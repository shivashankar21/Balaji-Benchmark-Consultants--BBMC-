"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand, Info } from "lucide-react";
import Lightbox from "./Lightbox";
import type { Elevation } from "@/content/elevations";

/**
 * Grid of BBMC's past elevations and project photos for one area (or zone), with the disclaimer above it.
 * Shows `initial` images first; the rest open with "Show all". Every image opens full screen.
 */
export default function AreaGallery({
  items,
  title,
  disclaimer,
  showArea = false,
  initial = 6,
  headingLevel = 2,
}: {
  items: Elevation[];
  title: string;
  disclaimer: string;
  showArea?: boolean;
  initial?: number;
  headingLevel?: 2 | 3;
}) {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  if (items.length === 0) return null;
  const lightboxItems = items.map((e) => ({ slug: e.image, title: showArea ? `${e.area}: ${e.caption}` : e.caption, image: e.image, alt: e.alt, kind: e.kind }));
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div>
      <Heading className={headingLevel === 2 ? "text-3xl font-bold leading-tight text-ink sm:text-4xl" : "text-2xl font-bold text-ink"}>{title}</Heading>
      <p className="mt-4 flex max-w-3xl gap-3 rounded-lg border border-line bg-mist px-4 py-3 text-sm leading-relaxed text-ink-60">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <span>{disclaimer}</span>
      </p>
      <ul className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((e, i) => (
          // Every image is in the page's HTML (for Google); the extras stay hidden until "Show all".
          <li key={e.image} className={!all && i >= initial ? "hidden" : undefined}>
            <figure className="zoom group">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View full screen: ${e.caption}`}
                className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg bg-mist"
              >
                <Image quality={90} src={e.image} alt={e.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-contain" />
                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-80">{e.kind}</span>
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" aria-hidden="true">
                  <span className="flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-white/95 text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Expand className="h-5 w-5" />
                  </span>
                </span>
              </button>
              <figcaption className="mt-3 text-sm leading-relaxed text-ink-60">
                {showArea && <strong className="block font-display text-ink">{e.area}</strong>}
                {e.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {items.length > initial && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-8 inline-flex min-h-11 items-center rounded-full border border-line px-6 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
        >
          {all ? "Show fewer" : `Show all ${items.length}`}
        </button>
      )}
      {open !== null && <Lightbox items={lightboxItems} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
