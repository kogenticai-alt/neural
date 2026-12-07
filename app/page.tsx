import { ApproachSection } from "@/components/ApproachSection";
import { ContactSection } from "@/components/ContactSection";
import { CriteriaAndProcessSection } from "@/components/CriteriaAndProcessSection";
import { FaqSection } from "@/components/FaqSection";
import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportSection } from "@/components/SupportSection";
import { TeamSection } from "@/components/TeamSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TrustStrip } from "@/components/TrustStrip";
import { WhySection } from "@/components/WhySection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <TrustStrip />
        <WhySection />
        <ApproachSection />
        <SupportSection />
        <CriteriaAndProcessSection />
        <PortfolioSection />
        <TeamSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  );
}
