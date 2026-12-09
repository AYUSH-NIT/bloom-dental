export interface DentalServiceItem {
  id: string;
  title: string;
  summary: string;
  whatToExpect: string;
  enquiryPrompt: string;
  icon: "checkup" | "hygiene" | "restorative" | "alignment" | "prosthetic" | "family";
}

/**
 * Centralized dental care pillars.
 * Keep this list strictly aligned with treatments confirmed by the clinic owner.
 * No prices or unverified clinical claims are included here.
 */
export const SERVICES_META = {
  sectionEyebrow: "Dental Services",
  sectionTitle: "Comprehensive Dental Consultations in Siliguri",
  sectionSubtitle:
    "Every treatment begins with a thorough oral check-up and a clear explanation of your options. Call or message us on WhatsApp to confirm specific procedures.",
  confirmationNote:
    "Specific treatment details and suitability are discussed directly with Dr. Mudit Sekhani during your consultation.",
};

export const DENTAL_SERVICES: DentalServiceItem[] = [
  {
    id: "checkup",
    title: "Oral Check-Up & Consultation",
    summary:
      "Thorough dental examination, symptom assessment, and step-by-step guidance tailored to your comfort.",
    whatToExpect:
      "Review of your dental concerns, visual oral check-up, and transparent discussion of next steps.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to book a dental check-up and consultation with Dr. Mudit Sekhani.",
    icon: "checkup",
  },
  {
    id: "preventive",
    title: "Preventive Care & Oral Hygiene",
    summary:
      "Routine dental hygiene guidance and preventive care focused on keeping teeth and gums healthy long term.",
    whatToExpect:
      "Evaluation of gum and tooth hygiene along with practical daily care guidance.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to enquire about preventive dental care and oral hygiene consultation.",
    icon: "hygiene",
  },
  {
    id: "restorative",
    title: "Tooth Preservation & Restorative Care",
    summary:
      "Evaluation and restorative care options for cavities, tooth sensitivity, and damaged teeth.",
    whatToExpect:
      "Careful assessment of affected teeth and clear discussion of suitable preservation options.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to enquire about restorative dental treatment.",
    icon: "restorative",
  },
  {
    id: "alignment",
    title: "Smile & Alignment Assessment",
    summary:
      "Personalized consultations for teeth alignment, spacing concerns, and smile aesthetics.",
    whatToExpect:
      "Bite and alignment check-up with clear information on possible consultation paths.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to enquire about a smile and teeth alignment consultation.",
    icon: "alignment",
  },
  {
    id: "replacement",
    title: "Crowns & Tooth Replacement Guidance",
    summary:
      "Consultation for supporting weak teeth or discussing suitable options for missing teeth.",
    whatToExpect:
      "Assessment of supporting teeth and individualized guidance on replacement choices.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to enquire about crowns or tooth replacement options.",
    icon: "prosthetic",
  },
  {
    id: "family",
    title: "Family Dental Care",
    summary:
      "Gentle dental visits for children, adults, and seniors in English, Hindi, or Bengali.",
    whatToExpect:
      "Calm, unhurried communication in the language your family feels most comfortable speaking.",
    enquiryPrompt:
      "Hello Bloom Dental, I would like to book a family dental consultation.",
    icon: "family",
  },
];
