"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#work", label: "Portofolio", num: "01" },
  { href: "#features", label: "Layanan", num: "02" },
  { href: "#method", label: "Alur Kerja", num: "03" },
  { href: "#studio", label: "Studio", num: "04" },
  { href: "#journal", label: "Jurnal", num: "05" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0e0e10] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#fbfaf7]"
      >
        Lewati ke konten
      </a>

      <header
        id="navigation"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#e5e2da]/80 bg-[#fbfaf7]/85 py-3.5 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-[clamp(16px,3.4vw,48px)]">
          <a
            href="#hero"
            aria-label="xcodetech, kembali ke atas"
            className="text-xl font-semibold tracking-tight text-[#141414]"
          >
            xcodetech
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#c6a56b]"
            />
          </a>

          <nav aria-label="Utama" className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative text-sm font-medium text-[#5a5853] transition-colors hover:text-[#141414]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-[#0e0e10] px-5 py-2.5 text-xs font-medium text-[#fbfaf7] transition-all hover:bg-[#1f1d24] md:inline-flex"
            >
              <span>Mulai proyek</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#c6a56b]" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e5e2da] bg-[#fdfdfc] px-4 py-2 text-xs font-medium text-[#141414] shadow-xs transition-colors hover:border-[#c6a56b] md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0e0e10] px-6 py-6 text-[#fbfaf7] md:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="#hero"
              onClick={() => setMenuOpen(false)}
              className="text-xl font-semibold tracking-tight text-[#fbfaf7]"
            >
              xcodetech
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#c6a56b]"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#fbfaf7]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-white/10">
            {[
              ...NAV_LINKS,
              { href: "#contact", label: "Kontak", num: "06" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between py-4 transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#c6a56b]">
                    {item.num}
                  </span>
                  <span
                    className="text-3xl font-medium tracking-tight text-[#fbfaf7] group-hover:text-[#c6a56b]"
                    style={{
                      fontFamily:
                        "var(--font-orbit-newsreader), Newsreader, serif",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#c6a56b]" />
              </a>
            ))}
          </nav>

          <p className="text-xs text-[#a3a19c]">
            halo@xcodetech.id · Jakarta &amp; Bandung
          </p>
        </div>
      )}
    </>
  );
}
