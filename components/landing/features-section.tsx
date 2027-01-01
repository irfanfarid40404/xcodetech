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

type CapabilityItem = {
  num: string;
  title: string;
  line: string;
  tags: string[];
  image: string;
  alt: string;
};

const CAPABILITIES: CapabilityItem[] = [
  {
    num: "01",
    title: "Brand & Identitas Digital",
    line: "Positioning, sistem visual, dan arah desain yang berkarakter agar bisnis Anda langsung dikenali dan relevan bertahun-tahun.",
    tags: ["Strategi Brand", "Identitas Visual", "Sistem Desain", "Panduan Brand"],
    image:
      "https://images.unsplash.com/photo-1617825295690-28ae56c56135?auto=format&fit=crop&w=1080&h=810&q=80",
    alt: "Contoh sistem kemasan dan identitas visual brand modern",
  },
  {
    num: "02",
    title: "Website & Aplikasi SaaS",
    line: "Platform web dan produk SaaS yang dirancang, dibangun, dan diukur performanya oleh satu tim terpadu dari sketsa awal.",
    tags: ["Arsitektur SaaS", "UI & UX", "Full-Stack Next.js", "Dashboard Admin"],
    image:
      "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?auto=format&fit=crop&w=1080&h=810&q=80",
    alt: "Tangan memegang smartphone menampilkan antarmuka aplikasi digital",
  },
  {
    num: "03",
    title: "Landing Page & Konversi",
    line: "Halaman penawaran dengan struktur narasi yang terukur, animasi halus, dan kecepatan muat tinggi untuk memaksimalkan konversi.",
    tags: ["Copywriting", "Motion UI", "SEO Teknis", "Optimasi Kecepatan"],
    image:
      "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?auto=format&fit=crop&w=1080&h=810&q=80",
    alt: "Perencanaan struktur produk dan strategi kampanye digital",
  },
  {
    num: "04",
    title: "Integrasi & Otomasi AI",
    line: "Alur kerja cerdas, integrasi pembayaran, API, dan asisten AI praktis yang langsung dipakai tim Anda setiap hari.",
    tags: ["Integrasi API", "Payment Gateway", "Asisten AI", "Otomasi Alur"],
    image:
      "https://images.unsplash.com/photo-1769675353367-e581059c7c43?auto=format&fit=crop&w=1080&h=810&q=80",
    alt: "Visualisasi jejak cahaya abstrak melambangkan sistem AI",
  },
  {
    num: "05",
    title: "Rilis & Perawatan 24/7",
    line: "Tayang di domain Anda dengan infrastruktur cloud siap skala, pembaruan fitur berkala, dan monitoring tanpa henti.",
    tags: ["Deploy Produksi", "Cloud Scaling", "Keamanan", "Support 24/7"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1080&h=810&q=80",
    alt: "Kode aplikasi modern pada layar pengembangan perangkat lunak",
  },
];

function CapabilityCard({
  item,
  index,
  total,
  deckProgress,
}: {
  item: CapabilityItem;
  index: number;
  total: number;
  deckProgress: MotionValue<number>;
}) {
  const cardRef = useRef<HTMLLIElement>(null);

  // Local scroll progress for the image iris/parallax inside this card
  const { scrollYProgress: mediaProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothMedia = useSpring(mediaProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  const imageY = useTransform(smoothMedia, [0, 1], ["-6%", "6%"]);
  const imageScale = useTransform(smoothMedia, [0, 0.5, 1], [1.14, 1.07, 1.03]);

  // Stacking depth: as subsequent cards arrive, this card gently recedes & dims
  const isLast = index === total - 1;
  const start = index / total;
  const end = Math.min(1, (index + 1) / total);

  const cardScale = useTransform(
    deckProgress,
    [start, end],
    isLast ? [1, 1] : [1, 0.94]
  );
  const cardY = useTransform(
    deckProgress,
    [start, end],
    isLast ? [0, 0] : [0, -14]
  );
  const shadeOpacity = useTransform(
    deckProgress,
    [start, end],
    isLast ? [0, 0] : [0, 0.55]
  );

  return (
    <li
      ref={cardRef}
      className="sticky"
      style={{
        top: `calc(84px + ${index * 18}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale: cardScale,
          y: cardY,
        }}
        className="relative grid origin-top items-center gap-7 overflow-hidden rounded-[28px] border border-white/10 bg-[#17161b] p-6 text-[#fbfaf7] shadow-[0_-18px_50px_rgba(14,14,16,0.55)] will-change-transform sm:p-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:p-11"
      >
        {/* Left text & tags */}
        <div className="relative z-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-[#c6a56b]/70" />
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#c6a56b]">
                {item.num} / 0{total}
              </span>
            </div>

            <h3
              className="mt-5 text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[#fbfaf7]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              {item.title}
            </h3>

            <p className="mt-3.5 max-w-lg text-[15px] leading-[1.6] text-[#a3a19c] sm:text-base">
              {item.line}
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium tracking-tight text-[#e8e5dd] transition-colors hover:border-[#c6a56b]/50 hover:text-[#c6a56b]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Right media with scroll parallax */}
        <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-white/10 bg-[#0e0e10]">
          <motion.div
            style={{
              y: imageY,
              scale: imageScale,
            }}
            className="relative h-[112%] w-full -top-[6%] will-change-transform"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="object-cover"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0e10]/45 via-transparent to-transparent"
          />
        </div>

        {/* Stacking shade overlay as the next card rises over this one */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: shadeOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#0e0e10]"
        />
      </motion.div>
    </li>
  );
}

export function FeaturesSection() {
  const deckRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  const smoothDeckProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  return (
    <section
      id="features"
      aria-labelledby="capabilities-title"
      className="relative bg-[#0e0e10] px-[clamp(16px,3.4vw,48px)] pt-[clamp(64px,9vh,112px)] pb-[clamp(88px,13vh,160px)] text-[#fbfaf7]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header (capabilities__head) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-6 bg-[#c6a56b]/80" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#c6a56b]">
                Layanan xcodetech
              </span>
            </div>
            <h2
              id="capabilities-title"
              className="mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.03em] text-[#fbfaf7]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              Dibangun presisi,{" "}
              <span className="italic font-normal text-[#c6a56b]">
                siap untuk berkembang
              </span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
              />
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-[#a3a19c] sm:text-base">
            Lima kapabilitas inti dan satu tim terpadu—mulai dari strategi awal,
            desain sistem, hingga rilis produk digital Anda.
          </p>
        </div>

        {/* Sticky stacking deck (capabilities__deck) */}
        <ol
          ref={deckRef}
          className="mt-12 flex flex-col gap-7 sm:mt-16 sm:gap-10"
        >
          {CAPABILITIES.map((item, index) => (
            <CapabilityCard
              key={item.num}
              item={item}
              index={index}
              total={CAPABILITIES.length}
              deckProgress={smoothDeckProgress}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
