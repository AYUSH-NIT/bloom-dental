import Link from "next/link";
import { buildWhatsAppUrl } from "@/data/clinic";
import { DENTAL_SERVICES, SERVICES_META } from "@/data/services";
import {
  ArrowRightIcon,
  ServiceCategoryIcon,
  WhatsAppIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-ivory py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={SERVICES_META.sectionEyebrow}
          title={SERVICES_META.sectionTitle}
          subtitle={SERVICES_META.sectionSubtitle}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DENTAL_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage/40 hover:shadow-md"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-tint text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                  <ServiceCategoryIcon type={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-line/70 pt-4">
                <a
                  href={buildWhatsAppUrl(service.enquiryPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-sage transition-colors hover:text-sage-dark"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-subtle sm:text-sm">
          {SERVICES_META.confirmationNote}
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sage/40 bg-white px-6 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage-tint/60"
          >
            View All Dental Services
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
