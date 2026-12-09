import type { Metadata } from "next";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { AppointmentForm } from "@/components/shared/AppointmentForm";
import { MapEmbed } from "@/components/shared/MapEmbed";
import { PageBanner } from "@/components/shared/PageBanner";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export const metadata: Metadata = {
  alternates: {
    canonical: "/contact",
  },
  title: "Contact & Directions | Dental Clinic in Punjabi Para, Siliguri",
  description:
    "Visit Bloom Dental Multi-Speciality Clinic at Bhagat Singh Sarani, Punjabi Para, Siliguri. Call +91 62911 61658 / +91 92422 06665 or send a WhatsApp appointment enquiry.",
  openGraph: {
    title: "Contact & Directions | Bloom Dental Multi-Speciality Clinic, Siliguri",
    description:
      "Address, phone numbers, Google Maps directions, and WhatsApp appointment enquiry for Bloom Dental Clinic in Siliguri.",
    url: `${CLINIC.seo.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Visit Bloom Dental Multi-Speciality Clinic"
        subtitle="Reach us directly by phone or WhatsApp, or use the quick enquiry form below to request an appointment."
        currentPage="Contact"
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Quick Contact Cards */}
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-ivory/65 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage">
                <MapPinIcon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-lg font-semibold text-ink">
                Clinic Address
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {CLINIC.address.full}
              </p>
              <a
                href={CLINIC.maps.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sage underline-offset-4 hover:underline"
              >
                Open in Google Maps &rarr;
              </a>
            </div>

            <div className="rounded-2xl border border-line bg-ivory/65 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage">
                <PhoneIcon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-lg font-semibold text-ink">
                Phone &amp; WhatsApp
              </h2>
              <div className="mt-2 flex flex-col gap-1 text-sm">
                <a
                  href={CLINIC.phones.primary.href}
                  className="font-medium text-ink hover:text-sage"
                >
                  {CLINIC.phones.primary.display}
                </a>
                <a
                  href={CLINIC.phones.secondary.href}
                  className="font-medium text-ink hover:text-sage"
                >
                  {CLINIC.phones.secondary.display}
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={CLINIC.phones.primary.href}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage/35 bg-white px-4 text-xs font-semibold text-sage-dark hover:bg-sage-tint/60"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-sage px-4 text-xs font-semibold text-white hover:bg-sage-dark"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ivory/65 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage">
                <ClockIcon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-serif text-lg font-semibold text-ink">
                Hours, Email &amp; Languages
              </h2>
              <div className="mt-2 space-y-2.5 text-sm text-ink-muted">
                {CLINIC.timings.isConfirmed &&
                CLINIC.timings.schedule.length > 0 ? (
                  <ul className="space-y-1">
                    {CLINIC.timings.schedule.map((slot) => (
                      <li key={slot.days}>
                        <strong className="text-ink">{slot.days}:</strong>{" "}
                        {slot.hours}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{CLINIC.timings.fallbackText}</p>
                )}
                <p className="flex items-center gap-2 pt-1">
                  <MailIcon className="h-4 w-4 shrink-0 text-sage" />
                  <a
                    href={`mailto:${CLINIC.email}`}
                    className="break-all hover:text-sage"
                  >
                    {CLINIC.email}
                  </a>
                </p>
                <p className="text-xs font-medium text-sage-dark">
                  Languages: {CLINIC.languages.join(", ")}
                </p>
              </div>
            </div>
          </div>

          {/* Appointment Enquiry + Map */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <AppointmentForm />
            </div>
            <div className="lg:col-span-6">
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
