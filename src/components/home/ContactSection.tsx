import { CLINIC } from "@/data/clinic";
import { AppointmentForm } from "@/components/shared/AppointmentForm";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/shared/Icons";
import { MapEmbed } from "@/components/shared/MapEmbed";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact & Visit"
          title="Book Your Visit in Punjabi Para, Siliguri"
          subtitle="Send a quick appointment enquiry on WhatsApp or call the clinic directly."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Enquiry Form + Contact Summary */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <AppointmentForm />

            <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Clinic Contact Information
              </h3>
              <dl className="mt-4 space-y-3.5 text-sm text-ink-muted">
                <div className="flex items-start gap-3">
                  <dt className="sr-only">Address</dt>
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <dd>{CLINIC.address.full}</dd>
                </div>

                <div className="flex items-start gap-3">
                  <dt className="sr-only">Phone numbers</dt>
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <dd className="flex flex-wrap gap-x-4 gap-y-1">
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
                  </dd>
                </div>

                <div className="flex items-center gap-3">
                  <dt className="sr-only">Email</dt>
                  <MailIcon className="h-4 w-4 shrink-0 text-sage" />
                  <dd>
                    <a
                      href={`mailto:${CLINIC.email}`}
                      className="break-all hover:text-sage"
                    >
                      {CLINIC.email}
                    </a>
                  </dd>
                </div>

                <div className="flex items-start gap-3">
                  <dt className="sr-only">Clinic Hours</dt>
                  <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                  <dd>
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
                      <span>{CLINIC.timings.fallbackText}</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-6">
            <MapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
