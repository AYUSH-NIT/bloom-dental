import { buildWhatsAppUrl } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/shared/Icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Bloom Dental Multi-Speciality Clinic"
      className="fixed right-5 bottom-6 z-40 hidden items-center gap-2.5 rounded-full bg-sage px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-white/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-xl md:inline-flex"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
