export interface NavLinkItem {
  label: string;
  href: string;
  isOptional?: boolean;
}

export const CLINIC = {
  name: "Bloom Dental Multi-Speciality Clinic",
  shortName: "Bloom Dental",
  tagline: "Calm, Transparent Dental Care in Punjabi Para, Siliguri",
  doctor: {
    name: "Dr. Mudit Sekhani",
    qualification: "BDS, RUHS Jaipur",
    role: "Dental Surgeon",
    summary:
      "Providing thoughtful, patient-first dental consultations in English, Hindi, and Bengali, with clear explanations before every step of care.",
    background: [
      "Completed Bachelor of Dental Surgery (BDS) from Rajasthan University of Health Sciences (RUHS), Jaipur.",
      "Practising at Bloom Dental Multi-Speciality Clinic in Bhagat Singh Sarani, Punjabi Para, Siliguri.",
      "Dedicated to listening carefully to patient concerns and explaining examination findings and treatment options in plain language.",
    ],
  },
  address: {
    street: "Bhagat Singh Sarani, Punjabi Para",
    city: "Siliguri",
    state: "West Bengal",
    country: "India",
    full: "Bhagat Singh Sarani, Punjabi Para, Siliguri, West Bengal",
  },
  phones: {
    primary: {
      display: "+91 62911 61658",
      href: "tel:+916291161658",
    },
    secondary: {
      display: "+91 92422 06665",
      href: "tel:+919242206665",
    },
  },
  /**
   * Configurable WhatsApp number (digits only, including country code 91).
   * Change this single value to switch between 916291161658 and 919242206665.
   */
  whatsapp: {
    number: "916291161658",
    defaultMessage:
      "Hello Bloom Dental Multi-Speciality Clinic, I would like to enquire about a dental appointment.",
  },
  email: "bloomdental12@gmail.com",
  languages: ["English", "Hindi", "Bengali"],
  maps: {
    shortUrl: "https://share.google/jONA9NMOI3ugnQP3J",
    embedUrl:
      "https://www.google.com/maps?q=Bloom+Dental+Multi-Speciality+Clinic,+Bhagat+Singh+Sarani,+Punjabi+Para,+Siliguri,+West+Bengal&output=embed",
  },
  /**
   * Clinic timings are kept unverified until confirmed by the clinic owner.
   * Set isConfirmed: true and populate schedule[] once confirmed.
   */
  timings: {
    isConfirmed: false,
    fallbackText: "Please call or message on WhatsApp to confirm consultation hours.",
    schedule: [] as Array<{ days: string; hours: string }>,
  },
  seo: {
    siteUrl: "https://bloom-dental-siliguri.vercel.app",
    title: "Bloom Dental Multi-Speciality Clinic | Dentist in Punjabi Para, Siliguri",
    description:
      "Bloom Dental Multi-Speciality Clinic in Bhagat Singh Sarani, Punjabi Para, Siliguri. Consult with Dr. Mudit Sekhani (BDS, RUHS Jaipur) in English, Hindi, or Bengali. Call or book via WhatsApp.",
    keywords: [
      "Dentist in Siliguri",
      "Dental Clinic in Siliguri",
      "Dentist in Punjabi Para",
      "Dental Services in Siliguri",
      "Bloom Dental Multi-Speciality Clinic",
      "Dr. Mudit Sekhani",
    ],
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Doctor", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews", isOptional: true },
  { label: "Contact", href: "/contact" },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? CLINIC.whatsapp.defaultMessage
  );
  return `https://wa.me/${CLINIC.whatsapp.number}?text=${text}`;
}
