import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OperationsSection } from "@/components/OperationsSection";
import { IntelligenceSection } from "@/components/IntelligenceSection";
import { ProductOverviewVideoSection, WorkforceShowcaseSection } from "@/components/WorkforceShowcaseSection";
import { PayrollReportingSection, PersonalkollenStyleSection } from "@/components/PersonalkollenStyleSection";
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
        <PersonalkollenStyleSection />
        <WorkforceShowcaseSection />
        <PayrollReportingSection />
        <ProductOverviewVideoSection />
        <MultiLocationSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
