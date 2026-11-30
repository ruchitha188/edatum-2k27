import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import EventsSection from "@/components/home/EventsSection";
import EventHighlights from "@/components/home/EventHighlights";
import CoordinatorsSection from "@/components/home/CoordinatorsSection";
import PosterBanner from "@/components/home/PosterBanner";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function HomePage() {
  return (
    <>
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. About EDATUM */}
      <AboutSection />

      {/* 4. Events & Contests (3 Flagship Cards) */}
      <EventsSection />

      {/* 5. Event Highlights */}
      <EventHighlights />

      {/* 6. Coordinators */}
      <CoordinatorsSection />

      {/* Official Poster Presentation */}
      <PosterBanner />

      {/* 7. Gallery Preview */}
      <GalleryPreview />
    </>
  );
}
