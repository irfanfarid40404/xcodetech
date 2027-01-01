"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function FooterSection() {
  const [note, setNote] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({
    type: "idle",
    text: "Tanpa spam, satu buletin per bulan, berhenti langganan kapan saja.",
  });

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setNote({
        type: "error",
        text: "Mohon masukkan alamat email yang valid.",
      });
      return;
    }
    setNote({
      type: "success",
      text: "Terdaftar! Sampai jumpa di buletin bulan depan.",
    });
    form.reset();
  }

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#0e0e10] px-[clamp(16px,3.4vw,48px)] pt-16 pb-12 text-[#fbfaf7] sm:pt-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Closing greeting with signature round aperture period */}
        <p
          className="flex flex-wrap items-baseline text-[clamp(3.6rem,13vw,11.5rem)] leading-[0.88] font-medium tracking-[-0.04em] text-[#fbfaf7]"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          <span>Sampai jumpa</span>
          <span
            aria-hidden="true"
            className="relative ml-[0.06em] inline-flex h-[0.65em] w-[0.65em] items-center justify-center overflow-hidden rounded-full border border-white/15 bg-[#17161b]"
          >
            <Image
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=470&h=470&q=80"
              alt=""
              fill
              sizes="(max-width: 768px) 96px, 180px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-[#c6a56b]/20 mix-blend-multiply" />
          </span>
        </p>

        {/* Footer columns + newsletter */}
        <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Footer" className="flex flex-col gap-2.5 lg:col-span-2">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8b8a87]">
              Eksplorasi
            </p>
            <a href="#work" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              Portofolio
            </a>
            <a href="#features" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              Layanan
            </a>
            <a href="#method" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              Cara Kerja
            </a>
            <a href="#integrations" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              Teknologi
            </a>
            <a href="#faq" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              FAQ
            </a>
            <a href="#contact" className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]">
              Kontak
            </a>
          </nav>

          <div className="flex flex-col gap-2.5 lg:col-span-3">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8b8a87]">
              Hubungi
            </p>
            <a
              href="mailto:halo@xcodetech.id"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              halo@xcodetech.id
            </a>
            <a
              href="mailto:karir@xcodetech.id"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              karir@xcodetech.id
            </a>
            <a
              href="tel:+62215550192"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              +62 21 555 0192
            </a>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-2">
            <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8b8a87]">
              Ikuti
            </p>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[#d6d3cb] hover:text-[#c6a56b]"
            >
              GitHub
            </a>
          </div>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="lg:col-span-5"
          >
            <label
              htmlFor="news-email"
              className="block text-base font-medium text-[#fbfaf7]"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              xcodetech di kotak masuk Anda, sebulan sekali
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#c6a56b]"
              />
            </label>

            <div className="mt-4 flex items-center gap-2">
              <input
                id="news-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email Anda"
                required
                className="w-full rounded-full border border-white/15 bg-[#17161b] px-5 py-3 text-sm text-[#fbfaf7] placeholder:text-white/30 focus:border-[#c6a56b] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Berlangganan"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#c6a56b] text-[#0e0e10] transition-transform hover:scale-105"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-3 text-xs ${
                note.type === "error"
                  ? "text-red-400"
                  : note.type === "success"
                  ? "text-[#c6a56b]"
                  : "text-[#8b8a87]"
              }`}
            >
              {note.text}
            </p>
          </form>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-7 text-xs text-[#8b8a87] sm:flex-row sm:items-center">
          <p>© 2026 xcodetech° Studio. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang &amp; dibangun di Jakarta dan Bandung</p>
        </div>
      </div>
    </footer>
  );
}
