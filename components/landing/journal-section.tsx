"use client";

import { useState } from "react";
import Image from "next/image";

const STORIES = [
  {
    tag: "Acara",
    date: "14 November 2026",
    read: "2 mnt baca",
    title: "Open Studio Night kembali hadir di Jakarta Selatan",
    excerpt:
      "Diskusi santai, demo prototipe SaaS setengah jadi, dan berbagi pengalaman membangun produk digital.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&h=1000&q=80",
    alt: "Pembicara di atas panggung acara teknologi",
  },
  {
    tag: "Esai",
    date: "18 September 2026",
    read: "6 mnt baca",
    title: "Mengapa kami merancang untuk kunjungan kedua, bukan sekadar hari rilis",
    excerpt:
      "Banyak produk dinilai di hari pertama namun ditinggalkan di hari ketiga puluh. Catatan tentang retensi pengguna.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&h=1000&q=80",
    alt: "Tim produk berdiskusi di depan papan strategi",
  },
  {
    tag: "Teknis",
    date: "30 Agustus 2026",
    read: "8 mnt baca",
    title: "Arsitektur Next.js & sistem desain yang tetap ringan di perangkat lama",
    excerpt:
      "Bagaimana satu fondasi komponen melayani landing page berkecepatan tinggi hingga dashboard SaaS kompleks.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&h=1000&q=80",
    alt: "Laptop menampilkan kode aplikasi modern",
  },
  {
    tag: "Riset",
    date: "4 Agustus 2026",
    read: "5 mnt baca",
    title: "Apa yang kami pelajari dari 120 pemilik UMKM saat digitalisasi kasir",
    excerpt:
      "Enam minggu riset lapangan untuk mitra finansial, dan tiga perubahan krusial yang langsung menaikkan adopsi.",
    image:
      "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&w=800&h=1000&q=80",
    alt: "Catatan riset pengguna pada papan kerja",
  },
];

export function JournalSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="journal"
      aria-labelledby="journal-title"
      className="bg-[#fbfaf7] px-[clamp(16px,3.4vw,48px)] py-[clamp(80px,12vh,150px)] text-[#141414]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-[#c6a56b]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
            Jurnal &amp; Riset
          </span>
        </div>
        <h2
          id="journal-title"
          className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          Ide &amp; catatan
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
          />
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Sticky cross-fading vertical photo frame */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-[#e5e2da] bg-[#0e0e10] shadow-[0_24px_60px_-28px_rgba(14,14,16,0.3)] lg:sticky lg:top-28">
            {STORIES.map((story, idx) => (
              <Image
                key={story.title}
                src={story.image}
                alt={story.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className={`object-cover transition-all duration-700 ease-out ${
                  activeIndex === idx
                    ? "scale-100 opacity-100"
                    : "scale-105 opacity-0"
                }`}
              />
            ))}
          </div>

          {/* 4 stories */}
          <ol className="divide-y divide-[#e5e2da] border-y border-[#e5e2da]">
            {STORIES.map((story, idx) => {
              const isActive = activeIndex === idx;
              return (
                <li
                  key={story.title}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group cursor-pointer py-7 transition-colors sm:py-9"
                >
                  <p className="font-mono text-xs text-[#8b8a87]">
                    <span className="font-semibold text-[#9c7d46]">
                      {story.tag}
                    </span>{" "}
                    · {story.date} · {story.read}
                  </p>
                  <h3
                    className={`mt-2.5 text-2xl font-medium tracking-tight transition-colors sm:text-3xl ${
                      isActive ? "text-[#141414]" : "text-[#4a4843]"
                    } group-hover:text-[#9c7d46]`}
                    style={{
                      fontFamily:
                        "var(--font-orbit-newsreader), Newsreader, serif",
                    }}
                  >
                    {story.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#6d6b66] sm:text-base">
                    {story.excerpt}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
