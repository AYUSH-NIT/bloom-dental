import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { REVIEWS_CONFIG } from "@/data/reviews";
import { PageBanner } from "@/components/shared/PageBanner";
import {
  ArrowRightIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "/reviews",
  },
  title: "Patient Reviews | Bloom Dental Multi-Speciality Clinic, Siliguri",
  description:
    "Read genuine patient feedback for Bloom Dental Multi-Speciality Clinic in Punjabi Para, Siliguri directly on Google Maps.",
  openGraph: {
    title: "Patient Reviews | Bloom Dental Multi-Speciality Clinic, Siliguri",
    description:
      "Authentic patient feedback for Dr. Mudit Sekhani and Bloom Dental Multi-Speciality Clinic on Google Maps.",
    url: `${CLINIC.seo.siteUrl}/reviews`,
  },
};

export default function ReviewsPage() {
  const hasApprovedReviews = REVIEWS_CONFIG.reviews.length > 0;

  return (
    <>
      <PageBanner
        eyebrow="Patient Reviews"
        title="Genuine Patient Feedback"
        subtitle="We share only authentic patient experiences and never publish unverified ratings or fabricated testimonials."
        currentPage="Reviews"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {hasApprovedReviews ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {REVIEWS_CONFIG.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-ivory/60 p-6 shadow-sm"
                  >
                    <div>
                      <div
                        aria-label={`${review.rating} out of 5 stars`}
                        className="flex items-center gap-1 text-sm font-semibold text-sage"
                      >
                        {"★".repeat(review.rating)}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 border-t border-line/70 pt-3 text-xs">
                      <p className="font-semibold text-ink">{review.author}</p>
                      <p className="text-ink-subtle">
                        Google Review &middot; {review.dateLabel}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <a
                  href={REVIEWS_CONFIG.googleMapsReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
                >
                  <MapPinIcon className="h-4 w-4" />
                  Read More Reviews on Google Maps
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-ivory/75 p-8 text-center shadow-sm sm:p-10">
              <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
                Verified Source
              </span>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                View Real Patient Reviews on Google Maps
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                To ensure every patient review remains 100% genuine, we link
                directly to our Google Business Profile where visitors can read
                unfiltered patient experiences or share feedback after their
                visit.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={REVIEWS_CONFIG.googleMapsReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
                >
                  <MapPinIcon className="h-4 w-4" />
                  Open Google Maps Reviews
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sage/35 bg-white px-6 py-3 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask Us on WhatsApp
                </a>
              </div>
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage underline-offset-4 hover:underline"
            >
              Ready to schedule your visit? Go to Contact &amp; Directions
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
