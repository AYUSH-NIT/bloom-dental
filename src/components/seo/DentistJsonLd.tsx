import { CLINIC } from "@/data/clinic";

/**
 * Outputs verified LocalBusiness (Dentist) JSON-LD structured data only.
 * Unverified timings, review counts, and ratings are intentionally omitted.
 */
export function DentistJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC.name,
    url: CLINIC.seo.siteUrl,
    email: CLINIC.email,
    telephone: [CLINIC.phones.primary.href.replace("tel:", ""), CLINIC.phones.secondary.href.replace("tel:", "")],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.state,
      addressCountry: "IN",
    },
    hasMap: CLINIC.maps.shortUrl,
    availableLanguage: CLINIC.languages,
    founder: {
      "@type": "Person",
      name: CLINIC.doctor.name,
      jobTitle: CLINIC.doctor.role,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
