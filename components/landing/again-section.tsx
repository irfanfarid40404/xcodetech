"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const PARTNERS = [
  {
    year: "Tahun ke-5",
    name: "NusaPay",
    line: "Dari halaman onboarding hingga sistem pembayaran merchant.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Transaksi pembayaran digital di gerai ritel",
  },
  {
    year: "Tahun ke-4",
    name: "KopiRoast",
    line: "Satu kedai kopi yang berkembang menjadi aplikasi langganan.",
    image:
      "https://images.unsplash.com/photo-1532713107108-dfb5d8d2fc42?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Barista menuangkan susu ke dalam cangkir kopi",
  },
  {
    year: "Tahun ke-6",
    name: "Larch Outdoor",
    line: "Etalase e-commerce yang dibangun ulang untuk musim liburan.",
    image:
      "https://images.unsplash.com/photo-1658296777645-0f389d06867c?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Pendaki di puncak pegunungan hijau",
  },
  {
    year: "Tahun ke-3",
    name: "Arka Studio",
    line: "Portal klien & manajemen aset desain real-time.",
    image:
      "https://images.unsplash.com/photo-1558324190-c940eb141401?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Ruang pameran interaktif dengan pencahayaan neon",
  },
  {
    year: "Tahun ke-4",
    name: "Civic Lab",
    line: "Layanan publik digital yang selesai dalam satu genggaman.",
    image:
      "https://images.unsplash.com/photo-1641675301559-468f9f4ca037?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Pengendara sepeda melintasi gedung kota bersejarah",
  },
  {
    year: "Tahun ke-5",
    name: "SehatKita",
    line: "Satu aplikasi pasien terpadu untuk tiga jaringan klinik.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=730&h=913&q=80",
    alt: "Tenaga medis berdiskusi menggunakan tablet",
  },
];

export function AgainSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
  });

  // Rotate the wheel across the 6 partner cards as the user scrolls
  const wheelRotate = useTransform(smoothProgress, [0, 1], [10, -82]);
  const swingY = useTransform(smoothProgress, [0, 1], [0, -18]);

  const RADIUS = 1080;
  const STEP_DEG = 18;

  return (
    <section
      id="again"
      ref={containerRef}
      aria-labelledby="again-title"
      className="relative h-[240vh] bg-[#fbfaf7] text-[#141414]"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28">
        <div className="mx-auto w-full max-w-7xl px-[clamp(16px,3.4vw,48px)]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#c6a56b]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
                  Kemitraan Jangka Panjang
                </span>
              </div>
              <h2
                id="again-title"
                className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
                style={{
                  fontFamily:
                    "var(--font-orbit-newsreader), Newsreader, serif",
                }}
              >
                Bukan sekadar rilis sekali
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
                />
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#6d6b66] sm:text-base">
              Sebagian besar mitra kami bertahan lebih dari tiga tahun. Setiap
              putaran pembaruan membuat produknya semakin tajam.
            </p>
          </div>
        </div>

        {/* Rotating wheel stage */}
        <motion.div
          style={{ y: swingY }}
          className="relative flex flex-1 items-start justify-center overflow-hidden pt-10 sm:pt-14"
        >
          <motion.ul
            style={{
              rotate: wheelRotate,
              transformOrigin: `50% ${RADIUS}px`,
            }}
            className="relative h-[420px] w-[280px] will-change-transform sm:h-[440px] sm:w-[320px]"
          >
            {PARTNERS.map((partner, index) => {
              const angle = index * STEP_DEG;
              return (
                <li
                  key={partner.name}
                  style={{
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: `50% ${RADIUS}px`,
                  }}
                  className="absolute inset-0"
                >
                  <div className="group relative h-full w-full overflow-hidden rounded-[24px] border border-[#e5e2da] bg-[#0e0e10] shadow-[0_24px_60px_-24px_rgba(14,14,16,0.38)]">
                    <Image
                      src={partner.image}
                      alt={partner.alt}
                      fill
                      sizes="320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10] via-[#0e0e10]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-[#fbfaf7]">
                      <span className="inline-flex rounded-full border border-[#c6a56b]/40 bg-[#c6a56b]/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#c6a56b]">
                        {partner.year}
                      </span>
                      <h3
                        className="mt-2.5 text-2xl font-medium tracking-tight"
                        style={{
                          fontFamily:
                            "var(--font-orbit-newsreader), Newsreader, serif",
                        }}
                      >
                        {partner.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                        {partner.line}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
