import Link from "next/link";
import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { CLINIC_IMAGES } from "@/data/images";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/components/shared/Icons";

export function DoctorSection() {
  return (
    <section id="about" className="border-y border-line/80 bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Doctor Portrait Placeholder */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-line bg-ivory p-3 shadow-sm lg:max-w-none">
            <img
              src={CLINIC_IMAGES.doctor.src}
              alt={CLINIC_IMAGES.doctor.alt}
              width={600}
              height={680}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between gap-2 px-2 pb-1 text-xs text-ink-subtle">
              <span>{CLINIC_IMAGES.doctor.caption}</span>
              {CLINIC_IMAGES.doctor.isPlaceholder && (
                <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  Placeholder
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Doctor Profile Copy */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-sage-dark uppercase">
            Meet Your Dentist
          </span>

          <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">
            {CLINIC.doctor.name}
          </h2>
          <p className="mt-1.5 text-base font-semibold text-sage">
            {CLINIC.doctor.qualification}
          </p>

          <p className="mt-5 text-base leading-relaxed text-ink-muted">
            {CLINIC.doctor.summary}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-ivory/70 p-4">
              <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                Qualification
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {CLINIC.doctor.qualification}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-ivory/70 p-4">
              <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                Languages Spoken
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {CLINIC.languages.join(", ")}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(
                `Hello Dr. Mudit Sekhani's team at ${CLINIC.name}, I would like to schedule a consultation.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Consult via WhatsApp
            </a>
            <a
              href={CLINIC.phones.primary.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sage/35 bg-white px-6 py-3 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Clinic
            </a>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 text-sm font-semibold text-sage underline-offset-4 hover:underline"
            >
              Full Profile
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
