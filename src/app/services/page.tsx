import type { Metadata } from "next";
import Link from "next/link";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { DENTAL_SERVICES, SERVICES_META } from "@/data/services";
import { PageBanner } from "@/components/shared/PageBanner";
import {
  ArrowRightIcon,
  PhoneIcon,
  ServiceCategoryIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "/services",
  },
  title: "Dental Services in Siliguri | Bloom Dental Multi-Speciality Clinic",
  description:
    "Explore dental consultations and care options at Bloom Dental Multi-Speciality Clinic in Punjabi Para, Siliguri. Enquire directly via WhatsApp or phone.",
  openGraph: {
    title: "Dental Services in Siliguri | Bloom Dental Multi-Speciality Clinic",
    description:
      "Patient-friendly dental consultations with Dr. Mudit Sekhani (BDS, RUHS Jaipur) in Siliguri.",
    url: `${CLINIC.seo.siteUrl}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow={SERVICES_META.sectionEyebrow}
        title={SERVICES_META.sectionTitle}
        subtitle={SERVICES_META.sectionSubtitle}
        currentPage="Dental Services"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DENTAL_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-ivory/45 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/40 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-tint text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                    <ServiceCategoryIcon type={service.icon} className="h-6 w-6" />
                  </div>

                  <h2 className="mt-5 font-serif text-xl font-semibold text-ink">
                    {service.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-line/80 bg-white p-3.5">
                    <p className="text-[11px] font-semibold tracking-wide text-sage uppercase">
                      During Your Visit
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {service.whatToExpect}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-line/70 pt-4">
                  <a
                    href={buildWhatsAppUrl(service.enquiryPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-sage px-4 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-line bg-ivory p-5 text-center text-sm leading-relaxed text-ink-muted">
            {SERVICES_META.confirmationNote}
          </p>

          {/* Bottom Consultation CTA */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-sand/70 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Not sure which consultation you need?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Call us or send a quick message on WhatsApp in English, Hindi,
                or Bengali and we will help schedule a check-up with{" "}
                <strong className="font-semibold text-ink">
                  {CLINIC.doctor.name}
                </strong>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CLINIC.phones.primary.href}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-sage/35 bg-white px-5 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
              >
                <PhoneIcon className="h-4 w-4" />
                Call Now
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-sage px-6 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
              >
                Book Appointment
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
