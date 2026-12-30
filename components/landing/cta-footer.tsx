import { ArrowRight } from "lucide-react";

export function CtaFooter() {
  return (
    <footer className="border-t border-[#e5e2da] bg-[#fbfaf7]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="rounded-[28px] border border-[#e5e2da] bg-[#fdfdfc] px-8 py-14 text-center shadow-[0_20px_50px_-28px_rgba(30,25,18,0.2)] sm:px-14">
          <h2
            className="mx-auto max-w-2xl text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Siap membangun{" "}
            <span className="italic font-normal text-[#5a5853]">produk digital Anda?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#7d7c79]">
            Diskusikan ide website atau platform SaaS Anda bersama tim xcodetech—terarah, cepat,
            dan siap rilis.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0e0e10] px-7 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5"
            >
              Konsultasi gratis
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex h-12 items-center rounded-full border border-[#e5e2da] bg-[#fdfcfa] px-7 text-sm font-medium text-[#141414] transition-colors hover:bg-[#f1efea]"
            >
              Lihat layanan
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#e5e2da] pt-8 text-xs text-[#8b8a87] sm:flex-row">
          <div className="flex items-center gap-2 font-semibold text-[#141414]">
            <span className="text-base tracking-tight">
              xcodetech<sup className="ml-0.5 text-[9px] font-medium">°</sup>
            </span>
            <span className="font-normal text-[#8b8a87]">— Jasa Website, SaaS &amp; Produk Digital.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-[#141414]">
              Layanan
            </a>
            <a href="#how-it-works" className="hover:text-[#141414]">
              Alur Kerja
            </a>
            <a href="#integrations" className="hover:text-[#141414]">
              Teknologi
            </a>
            <a href="#pricing" className="hover:text-[#141414]">
              Paket
            </a>
          </div>
          <div>© 2026 xcodetech. Seluruh hak cipta dilindungi.</div>
        </div>
      </div>
    </footer>
  );
}
