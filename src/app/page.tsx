import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OperationsSection } from "@/components/OperationsSection";
import { PersonalkollenStyleSection } from "@/components/PersonalkollenStyleSection";
import { WorkforceShowcaseSection } from "@/components/WorkforceShowcaseSection";
import { IntelligenceSection } from "@/components/IntelligenceSection";
import { MultiLocationSection } from "@/components/MultiLocationSection";
// import { MobileExperienceSection } from "@/components/MobileExperienceSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FC]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OperationsSection />
        <PersonalkollenStyleSection />
        <WorkforceShowcaseSection />
        <IntelligenceSection />
        <MultiLocationSection />
        {/* Temporarily hidden */}
        {/* <MobileExperienceSection /> */}
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
