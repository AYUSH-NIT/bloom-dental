export interface PatientReview {
  id: string;
  author: string;
  rating: 5 | 4 | 3 | 2 | 1;
  dateLabel: string;
  text: string;
}

/**
 * Genuine patient reviews configuration.
 * Only add real, clinic-owner-approved Google reviews here.
 * When `reviews` is empty, the website shows a transparent card linking
 * directly to the clinic's official Google Maps reviews page.
 */
export const REVIEWS_CONFIG = {
  showOnHomepage: true,
  googleMapsReviewsUrl: "https://share.google/jONA9NMOI3ugnQP3J",
  reviews: [] as PatientReview[],
};
