import { AboutSection } from "@/components/about-section";
import { HeroSlider } from "@/components/hero-slider";
import { SocialRail } from "@/components/social-rail";
import { ServicesSection } from "@/components/services-section";
import { StatsSection } from "@/components/stats-section";
import { TeamSection } from "@/components/team-section";
import { ProjectsSection } from "@/components/projects-section";
import { ReelSection } from "@/components/reel-section";
import { StoreSection } from "@/components/store-section";
import { TickerSection } from "@/components/ticker-section";

export default function Home() {
  return (
    <main id="accueil">
      <HeroSlider />
      <SocialRail />
      <AboutSection />
      <StatsSection />
      <TickerSection />
      <ServicesSection />
      <StoreSection />
      <ReelSection />
      <ProjectsSection />
      <TeamSection />
    </main>
  );
}
