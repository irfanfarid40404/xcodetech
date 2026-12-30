import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaFooter } from "@/components/landing/cta-footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#fbfaf7] text-[#141414]">
      <OrbitHero
        brand="Mindly"
        titleLine1="A clearer mind"
        titleLine2="for a brighter you."
        subtitle={"Mindly helps you capture ideas, organize your thoughts,\nand stay focused — all in one beautiful space."}
        primaryCta="Get started free"
        secondaryCta="Watch video"
        ringSeconds={46}
      />
      <FeaturesSection />
      <HowItWorksSection />
      <IntegrationsSection />
      <PricingSection />
      <CtaFooter />
    </main>
  );
}
