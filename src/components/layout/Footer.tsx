import Link from "next/link";
import { CLINIC, NAV_LINKS, buildWhatsAppUrl } from "@/data/clinic";
import { REVIEWS_CONFIG } from "@/data/reviews";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ToothLogoIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export function Footer() {
  const visibleNavLinks = NAV_LINKS.filter(
    (item) => !item.isOptional || REVIEWS_CONFIG.showOnHomepage
  );

  return (
    <footer className="border-t border-line bg-sand pb-24 text-ink md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Clinic Brand Summary */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-white">
                <ToothLogoIcon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold leading-tight text-ink">
                  {CLINIC.shortName}
                </p>
                <p className="text-xs font-medium text-ink-subtle">
                  Multi-Speciality Clinic
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Led by <strong className="font-semibold text-ink">{CLINIC.doctor.name}</strong> (
              {CLINIC.doctor.qualification}) in Punjabi Para, Siliguri.
            </p>
            <p className="mt-3 text-xs font-medium text-sage-dark">
              Languages spoken: {CLINIC.languages.join(", ")}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="font-serif text-base font-semibold text-ink">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {visibleNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted transition-colors hover:text-sage"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="font-serif text-base font-semibold text-ink">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <span>{CLINIC.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <div className="flex flex-col gap-1">
                  <a
                    href={CLINIC.phones.primary.href}
                    className="hover:text-sage"
                  >
                    {CLINIC.phones.primary.display}
                  </a>
                  <a
                    href={CLINIC.phones.secondary.href}
                    className="hover:text-sage"
                  >
                    {CLINIC.phones.secondary.display}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-sage" />
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="break-all hover:text-sage"
                >
                  {CLINIC.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Directions */}
          <div>
            <h2 className="font-serif text-base font-semibold text-ink">
              Clinic Hours &amp; Map
            </h2>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-ink-muted">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              {CLINIC.timings.isConfirmed && CLINIC.timings.schedule.length > 0 ? (
                <ul className="space-y-1">
                  {CLINIC.timings.schedule.map((slot) => (
                    <li key={slot.days}>
                      <span className="font-medium text-ink">{slot.days}:</span>{" "}
                      {slot.hours}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{CLINIC.timings.fallbackText}</p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={CLINIC.maps.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage/35 bg-white px-4 text-xs font-semibold text-sage transition-colors hover:bg-sage-tint"
              >
                <MapPinIcon className="h-3.5 w-3.5" />
                Directions
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-sage px-4 text-xs font-semibold text-white transition-colors hover:bg-sage-dark"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
          </p>
          <p>Punjabi Para, Siliguri, West Bengal</p>
        </div>
      </div>
    </footer>
  );
}
