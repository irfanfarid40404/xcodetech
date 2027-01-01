"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const CASES = [
  {
    name: "FinPay SaaS",
    tag: "Produk & Dashboard",
    line: "Platform manajemen tagihan B2B yang diadopsi 1.200+ bisnis dalam kuartal pertama.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1140&h=713&q=80",
    alt: "Antarmuka analitik dan dasbor keuangan digital",
  },
  {
    name: "KopiLokal Commerce",
    tag: "E-Commerce",
    line: "Toko daring berkecepatan tinggi yang meningkatkan transaksi berulang lewat ponsel.",
    image:
      "https://images.unsplash.com/photo-1587241321921-91a834d6d191?auto=format&fit=crop&w=1140&h=713&q=80",
    alt: "Suasana toko roti dan kopi modern dengan pemesanan digital",
  },
  {
    name: "Medika Cloud",
    tag: "Aplikasi Web",
    line: "Sistem rekam medis & antrean klinik yang menyatukan tiga jaringan rumah sakit.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1140&h=713&q=80",
    alt: "Perangkat lunak kesehatan modern di layar komputer",
  },
  {
    name: "EduNusa LMS",
    tag: "Platform Edukasi",
    line: "Ruang belajar interaktif dengan video streaming adaptif dan sertifikasi otomatis.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1140&h=713&q=80",
    alt: "Kolaborasi tim menggunakan platform pembelajaran digital",
  },
  {
    name: "Sola Audio",
    tag: "Kampanye & Rilis",
    line: "Peluncuran produk audio flagship yang habis terjual pada batch pertama dalam sembilan hari.",
    image:
      "https://images.unsplash.com/photo-1614149162883-504ce4d13909?auto=format&fit=crop&w=1140&h=713&q=80",
    alt: "Headphone nirkabel hitam dengan pencahayaan studio",
  },
];

function CaseCard({
  item,
  index,
  total,
  progress,
}: {
  item: (typeof CASES)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Subtle arc tilt per card as it travels across the viewport
  const center = index / (total - 1);
  const rotate = useTransform(
    progress,
    [Math.max(0, center - 0.35), center, Math.min(1, center + 0.35)],
    [3.5, 0, -3.5]
  );
  const y = useTransform(
    progress,
    [Math.max(0, center - 0.35), center, Math.min(1, center + 0.35)],
    [24, 0, 24]
  );

  return (
    <motion.li
      style={{ rotate, y }}
      className="group relative flex w-[82vw] max-w-[540px] shrink-0 flex-col justify-between overflow-hidden rounded-[26px] border border-[#e5e2da] bg-[#fdfdfc] p-4 shadow-[0_24px_60px_-28px_rgba(20,20,20,0.2)] sm:w-[460px] sm:p-5 lg:w-[540px]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0e0e10]">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 82vw, 540px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 px-1 pb-1">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex rounded-full border border-[#e5e2da] bg-[#f5f3ed] px-3 py-1 font-mono text-[11px] font-medium text-[#5a5853]">
            {item.tag}
          </span>
          <span className="font-mono text-xs text-[#8b8a87]">
            0{index + 1}
          </span>
        </div>

        <h3
          className="text-2xl font-medium tracking-tight text-[#141414] sm:text-3xl"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          {item.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#6d6b66]">{item.line}</p>
      </div>
    </motion.li>
  );
}

export function WorkSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  // Horizontal translation across the 5 cards
  const x = useTransform(smoothProgress, [0, 1], ["4%", "-66%"]);

  return (
    <section
      id="work"
      ref={containerRef}
      aria-labelledby="work-title"
      className="relative h-[280vh] bg-[#f5f3ed] text-[#141414]"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
        <div className="mx-auto w-full max-w-7xl px-[clamp(16px,3.4vw,48px)]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#c6a56b]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
                  Portofolio Pilihan
                </span>
              </div>
              <h2
                id="work-title"
                className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
                style={{
                  fontFamily:
                    "var(--font-orbit-newsreader), Newsreader, serif",
                }}
              >
                Karya pilihan
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
                />
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#6d6b66] sm:text-base">
              Lima peluncuran produk digital dalam dua tahun terakhir.
              Semuanya terus bertumbuh hingga hari ini.
            </p>
          </div>
        </div>

        {/* Horizontal arc-track */}
        <div className="mt-10 w-full overflow-visible sm:mt-12">
          <motion.ul
            style={{ x }}
            className="flex gap-6 px-[clamp(16px,3.4vw,48px)] will-change-transform sm:gap-8"
          >
            {CASES.map((item, index) => (
              <CaseCard
                key={item.name}
                item={item}
                index={index}
                total={CASES.length}
                progress={smoothProgress}
              />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
