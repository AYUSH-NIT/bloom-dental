import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { CLINIC_IMAGES } from "@/data/images";
import { GalleryFilterGrid } from "@/components/gallery/GalleryFilterGrid";
import { PageBanner } from "@/components/shared/PageBanner";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/shared/Icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "/gallery",
  },
  title: "Clinic Gallery | Bloom Dental Multi-Speciality Clinic, Siliguri",
  description:
    "View the Bloom Dental Multi-Speciality Clinic gallery in Punjabi Para, Siliguri. Temporary placeholders are displayed until real clinic photographs are uploaded.",
  openGraph: {
    title: "Clinic Gallery | Bloom Dental Multi-Speciality Clinic, Siliguri",
    description:
      "Inside Bloom Dental Multi-Speciality Clinic at Bhagat Singh Sarani, Punjabi Para, Siliguri.",
    url: `${CLINIC.seo.siteUrl}/gallery`,
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Clinic Gallery"
        title="Inside Bloom Dental Clinic"
        subtitle="Explore our reception, consultation space, and care environment in Punjabi Para, Siliguri. Temporary placeholder images are shown until real clinic photographs are added."
        currentPage="Gallery"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <GalleryFilterGrid photos={CLINIC_IMAGES.gallery} />

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-ivory p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                Planning a Visit to Our Clinic?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We are located at {CLINIC.address.full}. Message us on WhatsApp
                or view directions before your visit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sage px-5 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sage/40 bg-white px-5 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
              >
                Directions &amp; Contact
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
