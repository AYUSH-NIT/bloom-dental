"use client";

import { useState } from "react";
import type { ImageAsset } from "@/data/images";

const CATEGORIES = ["All", "Clinic Space", "Care & Equipment"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function GalleryFilterGrid({ photos }: { photos: ImageAsset[] }) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const filteredPhotos =
    selectedCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  return (
    <>
      <div
        role="group"
        aria-label="Filter gallery photos by category"
        className="flex flex-wrap items-center gap-2.5"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[40px] items-center rounded-full px-5 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-sage text-white shadow-sm"
                  : "border border-line bg-ivory text-ink-muted hover:border-sage/40 hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo) => (
          <figure
            key={photo.src}
            className="overflow-hidden rounded-2xl border border-line bg-ivory/40 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={640}
              height={440}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl object-cover"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
              <div>
                <p className="text-sm font-medium text-ink">{photo.caption}</p>
                {photo.category && (
                  <p className="text-xs text-ink-subtle">{photo.category}</p>
                )}
              </div>
              {photo.isPlaceholder && (
                <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  Placeholder
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
