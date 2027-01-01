"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const STUDIO_SHOTS = [
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&h=440&q=80",
    alt: "Tim xcodetech berdiskusi di ruang kerja studio",
    fromX: 0,
    fromY: 0,
    toX: -220,
    toY: -40,
    tilt: -7,
    aspect: "aspect-[3/2]",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=480&h=600&q=80",
    alt: "Sesi review produk dan strategi bersama klien",
    fromX: 0,
    fromY: 0,
    toX: 210,
    toY: -55,
    tilt: 6,
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=640&h=440&q=80",
    alt: "Kolaborasi desainer dan engineer merancang sistem UI",
    fromX: 0,
    fromY: 0,
    toX: -140,
    toY: 130,
    tilt: 5,
    aspect: "aspect-[3/2]",
  },
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=480&h=600&q=80",
    alt: "Suasana diskusi santai di studio Jakarta",
    fromX: 0,
    fromY: 0,
    toX: 170,
    toY: 120,
    tilt: -5,
    aspect: "aspect-[4/5]",
  },
];

const OPEN_ROLES = [
  { title: "Senior Product Designer", place: "Jakarta / Hybrid" },
  { title: "Full-Stack Next.js Engineer", place: "Bandung / Remote" },
  { title: "AI Systems Architect", place: "Remote, Indonesia" },
];

function StudioShot({
  shot,
  index,
  progress,
}: {
  shot: (typeof STUDIO_SHOTS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const x = useTransform(progress, [0, 1], [shot.fromX, shot.toX]);
  const y = useTransform(progress, [0, 1], [shot.fromY, shot.toY]);
  const rotate = useTransform(progress, [0, 1], [index * 2 - 3, shot.tilt]);

  return (
    <motion.figure
      style={{ x, y, rotate }}
      className={`relative w-[170px] overflow-hidden rounded-2xl border border-[#e5e2da] bg-[#0e0e10] shadow-[0_24px_50px_-20px_rgba(14,14,16,0.35)] will-change-transform sm:w-[230px] ${shot.aspect}`}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(max-width: 640px) 170px, 230px"
        className="object-cover"
      />
    </motion.figure>
  );
}

export function StudioSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "center 40%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.45,
  });

  return (
    <section
      id="studio"
      ref={ref}
      aria-labelledby="studio-title"
      className="border-t border-[#e5e2da] bg-[#f5f3ed] px-[clamp(16px,3.4vw,48px)] py-[clamp(80px,12vh,150px)] text-[#141414]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#c6a56b]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
                Tentang Tim
              </span>
            </div>
            <h2
              id="studio-title"
              className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              Di balik studio
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
              />
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-[#5a5853] sm:text-base lg:col-span-7">
            Tim berisi desainer produk, engineer full-stack, dan arsitek AI
            antara Jakarta dan Bandung. Kami bekerja dalam squad kecil yang
            terpadu, duduk langsung bersama pemilik bisnis, dan selalu
            menyisihkan waktu setiap Jumat untuk eksperimen produk internal.
          </p>
        </div>

        {/* Collage + Open Roles */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[28px] border border-[#e5e2da] bg-[#fbfaf7] p-6 sm:min-h-[430px] lg:col-span-7">
            <div className="relative flex items-center justify-center">
              {STUDIO_SHOTS.map((shot, idx) => (
                <div key={shot.src} className="absolute">
                  <StudioShot
                    shot={shot}
                    index={idx}
                    progress={smoothProgress}
                  />
                </div>
              ))}
              {/* Placeholder to keep layout center anchor */}
              <div className="h-[180px] w-[180px]" aria-hidden="true" />
            </div>
          </div>

          <div className="rounded-[28px] border border-[#e5e2da] bg-[#fdfdfc] p-7 shadow-[0_18px_45px_-26px_rgba(20,20,20,0.16)] sm:p-9 lg:col-span-5">
            <h3
              className="text-2xl font-medium tracking-tight text-[#141414]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              Posisi terbuka
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-2 w-2 rounded-full bg-[#c6a56b]"
              />
            </h3>

            <ul className="mt-6 divide-y divide-[#ece9e2]">
              {OPEN_ROLES.map((role) => (
                <li
                  key={role.title}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm font-medium text-[#141414]">
                    {role.title}
                  </span>
                  <span className="font-mono text-xs text-[#8b8a87]">
                    {role.place}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="mailto:karir@xcodetech.id"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#141414] transition-colors hover:text-[#9c7d46]"
            >
              <span className="border-b border-[#141414]/30 pb-0.5 group-hover:border-[#c6a56b]">
                karir@xcodetech.id
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
