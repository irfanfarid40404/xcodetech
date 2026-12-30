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
        brand="xcodetech"
        titleLine1="Website & SaaS"
        titleLine2="untuk bisnis modern."
        subtitle={"xcodetech merancang dan membangun website, aplikasi SaaS,\nserta produk digital yang cepat, aman, dan siap berkembang."}
        primaryCta="Mulai proyek"
        secondaryCta="Lihat alur"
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
