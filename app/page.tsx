import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { StatementSection } from "@/components/landing/statement-section";
import { WorkSection } from "@/components/landing/work-section";
import { AgainSection } from "@/components/landing/again-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { MethodSection } from "@/components/landing/method-section";
import { StudioSection } from "@/components/landing/studio-section";
import { JournalSection } from "@/components/landing/journal-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ContactSection } from "@/components/landing/contact-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <div className="relative w-full overflow-x-clip bg-[#fbfaf7] text-[#141414]">
      <main id="main" className="relative w-full">
        <OrbitHero
          brand="xcodetech"
          titleLine1="Website & SaaS"
          titleLine2="untuk bisnis modern."
          subtitle={"xcodetech merancang dan membangun website, aplikasi SaaS,\nserta produk digital yang cepat, aman, dan siap berkembang."}
          primaryCta="Mulai proyek"
          secondaryCta="Lihat alur"
          ringSeconds={46}
        />
        <StatementSection />
        <WorkSection />
        <AgainSection />
        <FeaturesSection />
        <MethodSection />
        <StudioSection />
        <JournalSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
