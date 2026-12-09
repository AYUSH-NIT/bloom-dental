export interface ImageAsset {
  src: string;
  alt: string;
  caption: string;
  category?: "Clinic Space" | "Care & Equipment";
  isPlaceholder: boolean;
}

/**
 * Centralized image configuration.
 * Replace any `src` path below with real clinic photographs inside /public/images/
 * and set `isPlaceholder: false` when ready.
 */
export const CLINIC_IMAGES = {
  hero: {
    src: "/images/placeholders/hero-clinic.svg",
    alt: "Bloom Dental Multi-Speciality Clinic calm reception and care space illustration in Siliguri",
    caption: "Calm, welcoming dental care environment in Punjabi Para, Siliguri",
    isPlaceholder: true,
  } satisfies ImageAsset,

  doctor: {
    src: "/images/placeholders/doctor-portrait.svg",
    alt: "Placeholder portrait for Dr. Mudit Sekhani (BDS, RUHS Jaipur), Dentist in Siliguri",
    caption: "Dr. Mudit Sekhani — BDS, RUHS Jaipur",
    isPlaceholder: true,
  } satisfies ImageAsset,

  gallery: [
    {
      src: "/images/placeholders/gallery-reception.svg",
      alt: "Reception and patient waiting lounge placeholder at Bloom Dental Clinic, Punjabi Para",
      caption: "Patient Reception & Waiting Lounge",
      category: "Clinic Space",
      isPlaceholder: true,
    },
    {
      src: "/images/placeholders/gallery-operatory.svg",
      alt: "Dental consultation and treatment room placeholder at Bloom Dental Multi-Speciality Clinic",
      caption: "Dental Consultation & Treatment Room",
      category: "Care & Equipment",
      isPlaceholder: true,
    },
    {
      src: "/images/placeholders/gallery-hygiene.svg",
      alt: "Hygiene and sterilization focus placeholder at Bloom Dental Clinic in Siliguri",
      caption: "Clean & Organized Care Standards",
      category: "Care & Equipment",
      isPlaceholder: true,
    },
    {
      src: "/images/placeholders/gallery-chair.svg",
      alt: "Dental chair and patient comfort setup placeholder at Bloom Dental Multi-Speciality Clinic",
      caption: "Patient Consultation Chair",
      category: "Care & Equipment",
      isPlaceholder: true,
    },
    {
      src: "/images/placeholders/gallery-diagnostics.svg",
      alt: "Dental evaluation and treatment planning workspace placeholder at Bloom Dental Clinic",
      caption: "Oral Examination & Discussion Area",
      category: "Clinic Space",
      isPlaceholder: true,
    },
    {
      src: "/images/placeholders/gallery-exterior.svg",
      alt: "Clinic entrance and signage placeholder on Bhagat Singh Sarani, Punjabi Para, Siliguri",
      caption: "Clinic Front — Bhagat Singh Sarani",
      category: "Clinic Space",
      isPlaceholder: true,
    },
  ] satisfies ImageAsset[],
};
