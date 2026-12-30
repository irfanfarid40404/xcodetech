"use client";

import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { Compass, Code2, Rocket, ShieldCheck } from "lucide-react";

const SERVICE_ITEMS = [
  {
    num: "01",
    title: "Desain",
    line: "Identitas visual, UI/UX, dan sistem desain berkarakter.",
    icon: Compass,
  },
  {
    num: "02",
    title: "Bangun",
    line: "Kode cepat, rapi, dan arsitektur SaaS siap skala.",
    icon: Code2,
  },
  {
    num: "03",
    title: "Rilis",
    line: "Tayang di domain Anda dengan performa & SEO optimal.",
    icon: Rocket,
  },
  {
    num: "04",
    title: "Rawat",
    line: "Pemeliharaan, update fitur, dan monitoring 24/7.",
    icon: ShieldCheck,
  },
];

const DEAL_CARDS: DealCard[] = SERVICE_ITEMS.map((item) => {
  const Icon = item.icon;
  return {
    label: `${item.title}: ${item.line}`,
    content: (
      <div className="relative h-full w-full overflow-hidden rounded-[inherit] border border-white/10 bg-[var(--deal-bg,#0e0e10)] text-[var(--deal-ink,#ffffff)] [container-type:size]">
        {/* Subtle 40px architectural grid overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
          }}
        />

        {/* Soft Champagne Gold corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[18cqw] -right-[18cqw] h-[64cqw] w-[64cqw] rounded-full bg-[#c6a56b]/20 blur-3xl"
        />

        <div className="relative z-10 flex h-full flex-col justify-between p-[6.5cqw]">
          <div className="flex items-center gap-[2.4cqw]">
            <span className="h-px w-[4.5cqw] bg-[#c6a56b]/70" />
            <span className="font-mono text-[3cqw] font-medium tracking-[0.22em] text-[#c6a56b]">
              {item.num} / 04
            </span>
          </div>

          <div className="max-w-[78%]">
            <div
              className="text-[8.8cqw] leading-none font-medium tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
            >
              {item.title}
            </div>
            <p className="mt-[2.4cqw] text-[3.7cqw] leading-[1.4] text-[var(--deal-mute,rgba(255,255,255,0.65))]">
              {item.line}
            </p>
          </div>
        </div>

        {/* Oversized Corner Bleed Icon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[7cqw] -right-[7cqw] z-0 select-none"
        >
          <Icon
            className="h-[38cqw] w-[38cqw] -rotate-12 text-[#c6a56b]/20"
            strokeWidth={0.9}
          />
        </div>
      </div>
    ),
  };
});

export function FeaturesSection() {
  return (
    <CardDeal
      id="features"
      cards={DEAL_CARDS}
      tint="#c6a56b"
      tintInk="#0e0e10"
      shade="#cfc7b8"
      curl={95}
      length={2.15}
      headroom={0.1}
      footroom={0.08}
      className="bg-[#f4f1ea] text-[#141414]"
    >
      {/* Warm linen base matching OrbitHero (#fbfaf7) and HowItWorks (#f5f3ed) */}
      <div className="absolute inset-0 bg-[#f4f1ea]" />

      {/* Permanent seamless top fade from OrbitHero (#fbfaf7) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[10svh] bg-gradient-to-b from-[#fbfaf7] to-transparent" />

      {/* Subtle warm Champagne Gold bloom rising softly behind the cards */}
      <div
        className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[90svh]"
        style={{
          opacity: "calc(0.15 + var(--form) * 0.75)",
          translate: "0 calc((1 - var(--form)) * 14svh)",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_75%,rgba(198,165,107,0.34)_0%,rgba(198,165,107,0.16)_38%,rgba(244,241,234,0)_76%)]" />
      </div>

      {/* Permanent seamless bottom fade into HowItWorks (#f5f3ed) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12svh] bg-gradient-to-b from-transparent to-[#f5f3ed]" />

      {/* Opening editorial headline — anchored near top so there is no gap below Hero */}
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center px-6 pt-[7svh] text-center sm:pt-[9svh]">
        <div
          style={{
            opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
            translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -55svh)",
            filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 50px))",
          }}
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-[#c6a56b]/80" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
              Layanan xcodetech
            </span>
            <span className="h-px w-6 bg-[#c6a56b]/80" />
          </div>
          <h2
            className="mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.04] font-medium tracking-[-0.03em] text-[#121212]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            <span className="block">Dibangun presisi,</span>
            <span className="block italic font-normal text-[#5a5853]">
              siap untuk berkembang.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-[#7d7c79]">
            Scroll untuk melihat empat pilar pengerjaan website &amp; SaaS kami.
          </p>
        </div>
      </div>
    </CardDeal>
  );
}
