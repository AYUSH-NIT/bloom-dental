import { CLINIC } from "@/data/clinic";
import { MapPinIcon } from "@/components/shared/Icons";

export function MapEmbed() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="relative min-h-[290px] w-full flex-1 bg-sand">
        <iframe
          title="Bloom Dental Multi-Speciality Clinic Location Map in Punjabi Para, Siliguri"
          src={CLINIC.maps.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[290px] w-full border-0"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col justify-between gap-3 border-t border-line bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-ink">{CLINIC.name}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{CLINIC.address.full}</p>
        </div>
        <a
          href={CLINIC.maps.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-sage/35 bg-sage-tint/70 px-5 text-xs font-semibold text-sage-dark transition-colors hover:bg-sage hover:text-white"
        >
          <MapPinIcon className="h-4 w-4" />
          Get Directions
        </a>
      </div>
    </div>
  );
}
