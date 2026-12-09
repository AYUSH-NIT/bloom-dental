import { CLINIC, buildWhatsAppUrl } from "@/data/clinic";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/shared/Icons";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick clinic actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={CLINIC.phones.primary.href}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-sage/35 bg-ivory px-3 text-xs font-semibold text-sage transition-colors active:bg-sage-tint"
        >
          <PhoneIcon className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-sage px-3 text-xs font-semibold text-white shadow-sm transition-colors active:bg-sage-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={CLINIC.maps.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-line bg-ivory px-3 text-xs font-semibold text-ink transition-colors active:bg-sand"
        >
          <MapPinIcon className="h-4 w-4 text-sage" />
          Directions
        </a>
      </div>
    </div>
  );
}
