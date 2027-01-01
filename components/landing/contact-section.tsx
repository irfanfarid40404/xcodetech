"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function ContactSection() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus({
        type: "error",
        text: "Mohon lengkapi nama, email valid, dan ringkasan proyek Anda.",
      });
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus({
      type: "success",
      text: "Terima kasih! Tim xcodetech° akan membalas pesan Anda dalam 1×24 jam kerja.",
    });
    form.reset();
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-[#0e0e10] px-[clamp(16px,3.4vw,48px)] py-[clamp(84px,13vh,160px)] text-[#fbfaf7]"
    >
      {/* Subtle Champagne Gold radial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,165,107,0.16)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <h2
          id="contact-title"
          className="text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.98] font-medium tracking-[-0.035em] text-[#fbfaf7]"
          style={{
            fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
          }}
        >
          Mari berdiskusi
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block h-3 w-3 rounded-full bg-[#c6a56b]"
          />
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Contact Info */}
          <div className="space-y-8 lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-[#a3a19c]">
              Ceritakan apa yang sedang Anda bangun. Tim engineering dan desain
              kami membaca setiap pesan dan membalas dalam dua hari kerja.
            </p>

            <a
              href="mailto:halo@xcodetech.id"
              className="inline-block border-b border-[#c6a56b]/50 pb-1 text-2xl font-medium tracking-tight text-[#fbfaf7] transition-colors hover:border-[#c6a56b] hover:text-[#c6a56b] sm:text-3xl"
              style={{
                fontFamily: "var(--font-orbit-newsreader), Newsreader, serif",
              }}
            >
              halo@xcodetech.id
            </a>

            <dl className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <dt className="text-sm font-semibold text-[#fbfaf7]">Jakarta</dt>
                <dd className="mt-2 text-xs leading-relaxed text-[#a3a19c]">
                  Jl. Kemang Raya No. 48
                  <br />
                  Jakarta Selatan 12730
                </dd>
                <dd className="mt-2">
                  <a
                    href="tel:+62215550192"
                    className="font-mono text-xs text-[#c6a56b] hover:underline"
                  >
                    +62 21 555 0192
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-sm font-semibold text-[#fbfaf7]">Bandung</dt>
                <dd className="mt-2 text-xs leading-relaxed text-[#a3a19c]">
                  Jl. Dago Pakar Barat No. 12
                  <br />
                  Bandung 40198
                </dd>
                <dd className="mt-2">
                  <a
                    href="tel:+62225550148"
                    className="font-mono text-xs text-[#c6a56b] hover:underline"
                  >
                    +62 22 555 0148
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-[28px] border border-white/10 bg-[#17161b] p-6 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.65)] sm:p-9 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-medium text-[#a3a19c]">
                Nama Anda
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Raka Pratama"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#fbfaf7] placeholder:text-white/25 focus:border-[#c6a56b] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#a3a19c]">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="raka@perusahaan.id"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#fbfaf7] placeholder:text-white/25 focus:border-[#c6a56b] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-xs font-medium text-[#a3a19c]">
                Perusahaan / Startup
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="PT Digital Nusantara"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#fbfaf7] placeholder:text-white/25 focus:border-[#c6a56b] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#a3a19c]">
                Kebutuhan proyek
                <select
                  name="topic"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#fbfaf7] focus:border-[#c6a56b] focus:outline-none"
                >
                  <option>Website Perusahaan / Landing Page</option>
                  <option>Aplikasi SaaS / Web App</option>
                  <option>Sistem Desain &amp; UI/UX</option>
                  <option>Integrasi &amp; Otomasi AI</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-medium text-[#a3a19c]">
              Ceritakan singkat tentang proyek Anda
              <textarea
                name="message"
                rows={3}
                required
                placeholder="Target rilis, fitur utama, atau tantangan yang ingin diselesaikan..."
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0e0e10] px-4 py-3 text-sm text-[#fbfaf7] placeholder:text-white/25 focus:border-[#c6a56b] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c6a56b] px-7 py-3.5 text-xs font-semibold text-[#0e0e10] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Kirim pesan</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {status.type !== "idle" && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-xs ${
                    status.type === "success"
                      ? "text-[#c6a56b]"
                      : "text-red-400"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
