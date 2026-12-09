import Link from "next/link";
import { CLINIC_IMAGES } from "@/data/images";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function GallerySection() {
  const previewPhotos = CLINIC_IMAGES.gallery.slice(0, 3);

  return (
    <section id="gallery" className="bg-ivory py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Clinic Gallery"
          title="Inside Bloom Dental Clinic"
          subtitle="A calm, clean space in Punjabi Para, Siliguri. Temporary placeholders are shown below until real clinic photographs are added."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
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
                <span className="text-sm font-medium text-ink">
                  {photo.caption}
                </span>
                {photo.isPlaceholder && (
                  <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                    Placeholder
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sage/40 bg-white px-6 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
          >
            View Full Clinic Gallery
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
