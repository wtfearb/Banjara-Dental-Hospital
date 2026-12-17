import { HeroSection } from "@/components/HeroSection";
import { LocationHoursSection } from "@/components/LocationHoursSection";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ProofSection } from "@/components/ProofSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TopPreviewBanner } from "@/components/TopPreviewBanner";
import { TrustStrip } from "@/components/TrustStrip";

export default function HomePage() {
  return (
    <>
      <TopPreviewBanner />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <ServicesGrid />
        <ProofSection />
        <LocationHoursSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </>
  );
}
