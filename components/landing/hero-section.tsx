"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const apertureScale = useTransform(smoothProgress, [0, 1], [1, 0.72]);
  const apertureY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const orbitRotate = useTransform(smoothProgress, [0, 1], [0, 120]);
  const titleY = useTransform(smoothProgress, [0, 1], [0, -36]);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[94svh] flex-col justify-between overflow-hidden bg-[#fbfaf7] px-[clamp(16px,3.4vw,48px)] pt-28 pb-12 text-[#141414] sm:pt-36 sm:pb-16"
    >
      {/* Subtle architectural warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[10%] h-[55vw] w-[55vw] max-h-[620px] max-w-[620px] rounded-full bg-[radial-gradient(circle,rgba(198,165,107,0.16)_0%,rgba(251,250,247,0)_70%)]"
      />

      {/* Top intro row */}
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-md space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#c6a56b]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
              Studio Website &amp; SaaS
            </span>
          </div>

          <p className="text-[15px] leading-relaxed text-[#5a5853] sm:text-base">
            Kami <strong className="font-medium text-[#141414]">xcodetech°</strong>,
            studio independen untuk website, aplikasi SaaS, dan sistem digital
            yang dirancang presisi agar bisnis Anda terus dipilih kembali.
          </p>

          <a
            href="#work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#141414] transition-colors hover:text-[#9c7d46]"
          >
            <span className="border-b border-[#141414]/30 pb-0.5 transition-colors group-hover:border-[#c6a56b]">
              Lihat portofolio
            </span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="hidden text-right sm:block">
          <span className="font-mono text-xs tracking-wider text-[#8b8a87]">
            JAKARTA — BANDUNG
          </span>
        </div>
      </div>

      {/* Giant greeting word + round aperture period */}
      <div className="mx-auto mt-12 w-full max-w-7xl sm:mt-16">
        <motion.h1
          id="hero-title"
          style={{
            y: titleY,
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
          className="flex flex-wrap items-baseline text-[clamp(4.8rem,18vw,15.5rem)] leading-[0.86] font-medium tracking-[-0.045em] text-[#141414]"
        >
          <span>Halo</span>

          {/* Signature giant round aperture period */}
          <motion.span
            aria-hidden="true"
            style={{ scale: apertureScale, y: apertureY }}
            className="relative ml-[0.06em] inline-flex h-[0.68em] w-[0.68em] items-center justify-center align-baseline"
          >
            {/* Orbiting golden moon ring */}
            <motion.span
              style={{ rotate: orbitRotate }}
              className="pointer-events-none absolute -inset-[12%] rounded-full border border-[#c6a56b]/45"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#c6a56b] shadow-[0_0_16px_rgba(198,165,107,0.8)]" />
            </motion.span>

            {/* Circular photo aperture */}
            <span className="relative h-full w-full overflow-hidden rounded-full border border-[#e5e2da] bg-[#0e0e10] shadow-[0_28px_65px_-20px_rgba(14,14,16,0.38)]">
              <Image
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&h=800&q=85"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 160px, 320px"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-tr from-[#0e0e10]/40 via-transparent to-[#c6a56b]/25 mix-blend-multiply" />
            </span>
          </motion.span>
        </motion.h1>
      </div>
    </section>
  );
}
