"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const STATEMENT_WORDS =
  "Merilis website itu mudah. Membuat pelanggan datang kembali setiap hari adalah tantangan sesungguhnya—baik untuk SaaS, brand ritel, maupun platform layanan. Dibutuhkan strategi, desain yang matang, rekayasa kode yang rapi, dan kemauan untuk terus mendengar."
    .split(" ");

const PAGE_INDEX = [
  { href: "#work", label: "Lihat portofolio" },
  { href: "#features", label: "Layanan kami" },
  { href: "#method", label: "Cara kami bekerja" },
  { href: "#integrations", label: "Teknologi & integrasi" },
  { href: "#faq", label: "Pertanyaan umum" },
  { href: "#contact", label: "Mulai proyek" },
];

function InkWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function StatementSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  });

  return (
    <section
      id="statement"
      ref={ref}
      aria-labelledby="statement-title"
      className="border-t border-[#e5e2da] bg-[#fbfaf7] px-[clamp(16px,3.4vw,48px)] py-[clamp(72px,11vh,140px)] text-[#141414]"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="statement-title"
          className="max-w-5xl text-[clamp(2.3rem,5.4vw,4.6rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          <span className="block">Kami membangun produk</span>
          <span className="block">
            yang{" "}
            <span className="italic font-normal text-[#5a5853]">
              terus dipilih kembali
            </span>
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-3 w-3 rounded-full bg-[#c6a56b]"
            />
          </span>
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-start lg:gap-16">
          <p className="flex flex-wrap gap-x-[0.3em] gap-y-1 text-[clamp(1.15rem,2vw,1.55rem)] leading-[1.55] font-normal tracking-[-0.01em] text-[#141414]">
            {STATEMENT_WORDS.map((word, index) => (
              <InkWord
                key={`${word}-${index}`}
                word={word}
                index={index}
                total={STATEMENT_WORDS.length}
                progress={scrollYProgress}
              />
            ))}
          </p>

          <nav
            aria-label="Indeks halaman"
            className="rounded-3xl border border-[#e5e2da] bg-[#fdfdfc] p-6 shadow-[0_14px_40px_-24px_rgba(20,20,20,0.14)] sm:p-7"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6a56b]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7d7c79]">
                Di halaman ini
              </span>
            </div>
            <ul className="divide-y divide-[#ece9e2]">
              {PAGE_INDEX.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between py-3.5 text-sm font-medium text-[#141414] transition-colors hover:text-[#9c7d46]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#8b8a87] transition-all group-hover:translate-x-1 group-hover:text-[#c6a56b]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
