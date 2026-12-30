import { ArrowRight } from "lucide-react";

export function CtaFooter() {
  return (
    <footer className="border-t border-[#ebe9e4] bg-[#fbfaf7]">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="rounded-3xl border border-[#ebe9e4] bg-[#fdfdfc] px-8 py-14 text-center shadow-[0_20px_50px_-28px_rgba(40,35,25,0.25)] sm:px-14">
          <h2
            className="mx-auto max-w-2xl text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Ready for a{" "}
            <span className="italic font-normal">calmer way to work?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#8b8a87]">
            Join 50,000+ creators, founders, and researchers who organize their best thinking in
            Mindly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#pricing"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141414] px-7 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5"
            >
              Get started free
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex h-12 items-center rounded-full border border-[#ebe9e4] bg-[#fdfcfa] px-7 text-sm font-medium text-[#141414] transition-colors hover:bg-[#f1efea]"
            >
              Explore features
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#ebe9e4] pt-8 text-xs text-[#8b8a87] sm:flex-row">
          <div className="flex items-center gap-2 font-semibold text-[#141414]">
            <span className="text-base tracking-tight">
              Mindly<sup className="ml-0.5 text-[9px] font-medium">°</sup>
            </span>
            <span className="font-normal text-[#8b8a87]">— Less chaos. More clarity.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-[#141414]">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#141414]">
              How it works
            </a>
            <a href="#integrations" className="hover:text-[#141414]">
              Integrations
            </a>
            <a href="#pricing" className="hover:text-[#141414]">
              Pricing
            </a>
          </div>
          <div>© 2026 Mindly. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
