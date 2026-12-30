import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { ProjectsSection } from "@/components/landing/projects-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaFooter } from "@/components/landing/cta-footer";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-clip bg-[#fbfaf7]">
      <main className="relative z-10 min-h-screen w-full bg-[#fbfaf7] text-[#141414] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.28)]">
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
        <ProjectsSection />
        <PricingSection />
      </main>
      <CtaFooter />
    </div>
  );
}
