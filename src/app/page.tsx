import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { DoctorSection } from "@/components/home/DoctorSection";
import { GallerySection } from "@/components/home/GallerySection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <ServicesSection />
      <DoctorSection />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}
