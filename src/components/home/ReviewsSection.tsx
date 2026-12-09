import { REVIEWS_CONFIG } from "@/data/reviews";
import { ArrowRightIcon, MapPinIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ReviewsSection() {
  if (!REVIEWS_CONFIG.showOnHomepage) {
    return null;
  }

  const hasApprovedReviews = REVIEWS_CONFIG.reviews.length > 0;

  return (
    <section id="reviews" className="border-y border-line/80 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Patient Reviews"
          title="Genuine Patient Experiences"
          subtitle="We value authentic feedback from our patients and never publish unverified or fabricated testimonials."
        />

        {hasApprovedReviews ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        ) : (
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-line bg-ivory/70 p-8 text-center shadow-sm">
            <p className="font-serif text-xl font-semibold text-ink">
              Read Verified Patient Feedback on Google Maps
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              To keep all patient feedback completely genuine and up to date,
              you can view real patient reviews and clinic photos directly on
              our official Google Business Profile.
            </p>
            <div className="mt-6 flex justify-center">
              <a
                href={REVIEWS_CONFIG.googleMapsReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
              >
                <MapPinIcon className="h-4 w-4" />
                View Reviews on Google Maps
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
