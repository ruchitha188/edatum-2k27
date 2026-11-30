import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/ui/StatsBar";
import CompetitionsHighlight from "@/components/home/CompetitionsHighlight";
import PosterBanner from "@/components/home/PosterBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CompetitionsHighlight />
      <PosterBanner />
    </>
  );
}
