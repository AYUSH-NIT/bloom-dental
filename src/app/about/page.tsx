import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { CLINIC_IMAGES } from "@/data/images";
import { PageBanner } from "@/components/shared/PageBanner";
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
  title: "Dr. Mudit Sekhani (BDS, RUHS Jaipur) | Dentist in Siliguri",
  description:
    "Meet Dr. Mudit Sekhani (BDS, RUHS Jaipur) at Bloom Dental Multi-Speciality Clinic in Punjabi Para, Siliguri. Consultations available in English, Hindi, and Bengali.",
  openGraph: {
    title: "Dr. Mudit Sekhani (BDS, RUHS Jaipur) | Bloom Dental Clinic, Siliguri",
    description:
      "Learn about Dr. Mudit Sekhani's BDS qualification, patient-centered care approach, and multilingual consultations in Siliguri.",
    url: `${CLINIC.seo.siteUrl}/about`,
  },
};

const CARE_PILLARS = [
  {
    title: "Clear Explanations First",
    description:
      "Every appointment begins with listening to your concerns and explaining oral check-up findings in plain, easy-to-follow terms.",
  },
  {
    title: "Comfortable Communication",
    description:
      "Speak comfortably in English, Hindi, or Bengali so you and your family can ask questions without hesitation.",
  },
  {
    title: "Honest Guidance",
    description:
      "Treatment options and next steps are discussed openly with you before beginning any procedure.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About the Doctor"
        title={CLINIC.doctor.name}
        subtitle={`${CLINIC.doctor.qualification} — Leading patient-focused dental care at ${CLINIC.name} in Punjabi Para, Siliguri.`}
        currentPage="About Doctor"
      />

      {/* Main Profile Section */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-line bg-ivory p-3 shadow-sm lg:max-w-none">
              <img
                src={CLINIC_IMAGES.doctor.src}
                alt={CLINIC_IMAGES.doctor.alt}
                width={600}
                height={680}
                decoding="async"
                className="h-auto w-full rounded-2xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between gap-2 px-2 pb-1 text-xs text-ink-subtle">
                <span>{CLINIC_IMAGES.doctor.caption}</span>
                {CLINIC_IMAGES.doctor.isPlaceholder && (
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                    Placeholder Photo
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Qualification & Background */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Education &amp; Clinical Background
            </h2>
            <p className="mt-2 text-base font-semibold text-sage">
              {CLINIC.doctor.qualification}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {CLINIC.doctor.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {CLINIC.doctor.background.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-ivory/60 p-4 text-sm leading-relaxed text-ink-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sage"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Key Facts Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-ivory/70 p-5">
                <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                  Languages Spoken
                </p>
                <p className="mt-1.5 font-serif text-lg font-semibold text-ink">
                  {CLINIC.languages.join(" • ")}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Ensuring relaxed, clear conversations for patients across Siliguri.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-ivory/70 p-5">
                <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                  Clinic Location
                </p>
                <p className="mt-1.5 font-serif text-lg font-semibold text-ink">
                  Punjabi Para, Siliguri
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {CLINIC.address.full}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${CLINIC.doctor.name}'s team at ${CLINIC.name}, I would like to book a consultation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book Consultation on WhatsApp
              </a>
              <a
                href={CLINIC.phones.primary.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sage/35 bg-white px-6 py-3 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
              >
                <PhoneIcon className="h-4 w-4" />
                Call {CLINIC.phones.primary.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Care Philosophy */}
      <section className="border-t border-line/80 bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
              Patient Care Approach
            </span>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              How We Care for Every Visit
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CARE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-line bg-white p-6 shadow-sm"
              >
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
              <div>
                <p className="font-serif text-base font-semibold text-ink">
                  Visit {CLINIC.name}
                </p>
                <p className="text-sm text-ink-muted">{CLINIC.address.full}</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sage px-5 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
            >
              Contact &amp; Directions
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
