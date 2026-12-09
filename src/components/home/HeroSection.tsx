import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { CLINIC_IMAGES } from "@/data/images";
import {
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-ivory to-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle decorative sage orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sage-tint/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sand blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy */}
        <div className="animate-fade-up lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sage/20 bg-sage-tint/80 px-4 py-1.5 text-xs font-semibold text-sage-dark">
            <MapPinIcon className="h-3.5 w-3.5" />
            <span>Punjabi Para, Siliguri</span>
            <span aria-hidden="true" className="text-sage/40">
              •
            </span>
            <span>English, Hindi &amp; Bengali</span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Gentle, Multi-Speciality Dental Care in Punjabi Para, Siliguri
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Welcome to{" "}
            <strong className="font-semibold text-ink">{CLINIC.name}</strong>,
            led by{" "}
            <strong className="font-semibold text-ink">
              {CLINIC.doctor.name}
            </strong>{" "}
            ({CLINIC.doctor.qualification}). We focus on calm, transparent
            consultations and clear guidance tailored to your dental needs.
          </p>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={CLINIC.phones.primary.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-md"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Now: {CLINIC.phones.primary.display}
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sage/40 bg-white px-6 py-3 text-sm font-semibold text-sage-dark shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sage hover:bg-sage-tint/60"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book via WhatsApp
            </a>
          </div>

          {/* Secondary Quick Details */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line/80 pt-5 text-xs text-ink-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-sage" />
              {CLINIC.address.street}, {CLINIC.address.city}
            </span>
            <a
              href={CLINIC.maps.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sage underline-offset-4 hover:underline"
            >
              Get Directions &rarr;
            </a>
          </div>
        </div>

        {/* Right Hero Placeholder Visual */}
        <div className="animate-fade-up-delay lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-md">
            <img
              src={CLINIC_IMAGES.hero.src}
              alt={CLINIC_IMAGES.hero.alt}
              width={800}
              height={620}
              className="h-auto w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1 text-xs text-ink-subtle">
              <span>{CLINIC_IMAGES.hero.caption}</span>
              {CLINIC_IMAGES.hero.isPlaceholder && (
                <span className="shrink-0 rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  Placeholder Photo
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
