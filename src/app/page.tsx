import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OperationsSection } from "@/components/OperationsSection";
import { IntelligenceSection } from "@/components/IntelligenceSection";
import { WorkforceShowcaseSection } from "@/components/WorkforceShowcaseSection";
import { PersonalkollenStyleSection } from "@/components/PersonalkollenStyleSection";
import { MultiLocationSection } from "@/components/MultiLocationSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5FC]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OperationsSection />
        <IntelligenceSection />
        <WorkforceShowcaseSection />
        <PersonalkollenStyleSection />
        <MultiLocationSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
