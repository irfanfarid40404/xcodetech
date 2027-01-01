"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Dengarkan",
    text: "Dua minggu bersama tim Anda, data pengguna, dan alur bisnis sebelum kami menggambar satu piksel pun.",
  },
  {
    num: "02",
    title: "Rancang & Bangun",
    text: "Tim kecil lintas disiplin merilis prototipe dan fitur nyata lebih awal—dalam hitungan hari, bukan kuartal.",
  },
  {
    num: "03",
    title: "Ukur",
    text: "Kami menyepakati metrik keberhasilan sejak awal, lalu melaporkannya secara transparan berbasis data.",
  },
  {
    num: "04",
    title: "Kembangkan Lagi",
    text: "Kami membawa temuan lapangan kembali ke meja kerja untuk putaran penyempurnaan berikutnya.",
  },
];

const STATIONS = [
  { x: 200, y: 30, label: "01" },
  { x: 370, y: 200, label: "02" },
  { x: 200, y: 370, label: "03" },
  { x: 30, y: 200, label: "04" },
];

export function MethodSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  // Circumference of r=170 is 2 * pi * 170 ≈ 1068.14
  const CIRCUMFERENCE = 1068.14;
  const strokeDashoffset = useTransform(
    smoothProgress,
    [0, 1],
    [CIRCUMFERENCE, 0]
  );
  const armRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  return (
    <section
      id="method"
      ref={sectionRef}
      aria-labelledby="method-title"
      className="bg-[#fbfaf7] px-[clamp(16px,3.4vw,48px)] py-[clamp(80px,12vh,160px)] text-[#141414]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#c6a56b]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
                Pendekatan Kami
              </span>
            </div>
            <h2
              id="method-title"
              className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              Cara kami bekerja
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
              />
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-[#5a5853] sm:text-base">
            Setiap proyek menjalankan siklus empat langkah yang sama. Langkah
            keempat adalah yang paling sering dilewati—dan di sanalah hasil
            terbaik tercipta.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Sticky animated ring */}
          <div className="flex justify-center lg:sticky lg:top-28">
            <div className="relative h-[280px] w-[280px] sm:h-[360px] sm:w-[360px]">
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                className="h-full w-full -rotate-90"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="170"
                  fill="none"
                  stroke="#e5e2da"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="200"
                  cy="200"
                  r="170"
                  fill="none"
                  stroke="#c6a56b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  style={{ strokeDashoffset }}
                />
              </svg>

              {/* Rotating runner dot */}
              <motion.div
                style={{ rotate: armRotate }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <span className="absolute left-1/2 top-[7.5%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#fbfaf7] bg-[#0e0e10] shadow-[0_0_16px_rgba(198,165,107,0.75)]" />
              </motion.div>

              {/* 4 stations */}
              {STATIONS.map((s) => (
                <span
                  key={s.label}
                  style={{
                    left: `${(s.x / 400) * 100}%`,
                    top: `${(s.y / 400) * 100}%`,
                  }}
                  className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e2da] bg-[#fdfdfc] font-mono text-[10px] font-semibold text-[#141414] shadow-xs"
                >
                  {s.label}
                </span>
              ))}

              {/* Center label */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8b8a87]">
                  Siklus
                </span>
                <span
                  className="mt-1 text-2xl font-medium text-[#141414]"
                  style={{
                    fontFamily:
                      "var(--font-orbit-newsreader), Newsreader, serif",
                  }}
                >
                  xcodetech°
                </span>
              </div>
            </div>
          </div>

          {/* 4 method steps */}
          <ol className="divide-y divide-[#e5e2da] border-y border-[#e5e2da]">
            {STEPS.map((step) => (
              <li
                key={step.num}
                className="group py-8 transition-colors sm:py-10"
              >
                <div className="flex items-start gap-5 sm:gap-7">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e5e2da] bg-[#fdfdfc] font-mono text-xs font-semibold text-[#9c7d46] transition-colors group-hover:border-[#c6a56b] group-hover:bg-[#0e0e10] group-hover:text-[#c6a56b]">
                    {step.num}
                  </span>
                  <div>
                    <h3
                      className="text-2xl font-medium tracking-tight text-[#141414] sm:text-3xl"
                      style={{
                        fontFamily:
                          "var(--font-orbit-newsreader), Newsreader, serif",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[#6d6b66] sm:text-base">
                      {step.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
