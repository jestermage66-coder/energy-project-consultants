import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import InfrastructureSection from "@/components/sections/InfrastructureSection";
import StrategySection from "@/components/sections/StrategySection";
import TeamSection from "@/components/sections/TeamSection";
import AlignmentSection from "@/components/sections/AlignmentSection";
import MissionSection from "@/components/sections/MissionSection";
import ContactSection from "@/components/sections/ContactSection";
import OilBackground from "@/components/cinematic/OilBackgroundLoader";

export default function Page() {
  return (
    <>
      {/* Fixed oil ocean — renders behind everything */}
      <OilBackground />

      {/* Sticky institutional navigation */}
      <Navbar />

      {/* Page content stacks above the oil canvas */}
      <main>
        <HeroSection />
        <AboutSection />
        <StrategySection />
        <TeamSection />
        <InfrastructureSection />
        <AlignmentSection />
        <MissionSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
