import { CLINIC } from "@/data/clinic";

const HIGHLIGHTS = [
  {
    title: CLINIC.doctor.name,
    detail: CLINIC.doctor.qualification,
    caption: "Qualified dental consultation",
  },
  {
    title: "Punjabi Para, Siliguri",
    detail: "Bhagat Singh Sarani",
    caption: "Accessible local clinic",
  },
  {
    title: "3 Languages Spoken",
    detail: CLINIC.languages.join(", "),
    caption: "Comfortable communication",
  },
  {
    title: "Easy Appointments",
    detail: "Direct Call & WhatsApp",
    caption: "Quick enquiry support",
  },
];

export function HighlightsStrip() {
  return (
    <section aria-label="Clinic Highlights" className="border-y border-line/80 bg-white py-8">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-line/80 bg-ivory/60 px-5 py-4 transition-colors hover:border-sage/40 hover:bg-sage-tint/30"
          >
            <p className="text-xs font-semibold tracking-wide text-sage uppercase">
              {item.caption}
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-ink">
              {item.title}
            </p>
            <p className="mt-0.5 text-sm text-ink-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
