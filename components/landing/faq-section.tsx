"use client";

import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Bisnis skala apa yang biasanya bekerja sama dengan xcodetech°?",
    a: "Kami banyak membantu startup tahap awal hingga perusahaan menengah-besar dengan 20 sampai 2.000+ karyawan. Yang terpenting adalah kejelasan tujuan produk dan komitmen pengambil keputusan dalam tim Anda.",
  },
  {
    q: "Bagaimana proyek biasanya dimulai?",
    a: "Dimulai dengan sprint diskusi & pemetaan arsitektur selama 1–2 minggu. Anda akan menerima dokumen ruang lingkup, prototipe awal, serta estimasi waktu dan biaya yang transparan sebelum pengembangan dimulai.",
  },
  {
    q: "Apakah xcodetech° bisa berkolaborasi dengan tim internal kami?",
    a: "Tentu. Kami terbiasa berpasangan dengan product manager, desainer, maupun developer internal Anda—dan seluruh kode serta sistem desain kami serahkan sepenuhnya kepada Anda.",
  },
  {
    q: "Bagaimana skema biaya pengerjaan proyek?",
    a: "Kami menyediakan dua opsi: biaya tetap (fixed scope) per proyek dengan target rilis yang jelas, atau retainer bulanan untuk tim produk berkelanjutan. Semua rincian dibahas terbuka sejak pertemuan pertama.",
  },
  {
    q: "Apakah ada dukungan pemeliharaan setelah website atau SaaS rilis?",
    a: "Ya, setiap rilis dilengkapi masa garansi bug serta opsi paket perawatan bulanan yang mencakup monitoring performa, pembaruan keamanan, dan pengembangan fitur lanjutan.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-t border-[#e5e2da] bg-[#f5f3ed] px-[clamp(16px,3.4vw,48px)] py-[clamp(80px,12vh,150px)] text-[#141414]"
    >
      <div className="mx-auto max-w-4xl">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-[#c6a56b]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
            Tanya Jawab
          </span>
        </div>
        <h2
          id="faq-title"
          className="mt-3 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#141414]"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          Pertanyaan umum
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
          />
        </h2>

        <div className="mt-12 divide-y divide-[#e0ddd4] border-y border-[#e0ddd4]">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-medium tracking-tight text-[#141414] transition-colors hover:text-[#9c7d46] sm:text-xl">
                <span>{item.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e0ddd4] bg-[#fdfdfc] text-[#141414] transition-transform duration-300 group-open:rotate-45 group-open:border-[#c6a56b] group-open:bg-[#0e0e10] group-open:text-[#c6a56b]">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6d6b66] sm:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
