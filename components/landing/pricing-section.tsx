"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Landing Page",
    projectPrice: "Rp 4,5jt",
    retainerPrice: "Rp 3,5jt",
    unitProject: "/ proyek",
    unitRetainer: "/ bulan",
    description: "Website profil bisnis atau kampanye produk yang cepat, responsif, dan siap SEO.",
    cta: "Pilih Landing Page",
    highlighted: false,
    features: [
      "Desain UI/UX kustom & animasi halus",
      "Optimasi kecepatan & SEO dasar",
      "Integrasi WhatsApp & formulir leads",
      "Gratis revisi & deploy siap pakai",
    ],
  },
  {
    name: "SaaS & Web App",
    projectPrice: "Rp 15jt",
    retainerPrice: "Rp 12jt",
    unitProject: "/ MVP",
    unitRetainer: "/ bulan",
    description: "Aplikasi web & SaaS full-stack lengkap dengan autentikasi, database, dan pembayaran.",
    cta: "Bangun SaaS Sekarang",
    highlighted: true,
    features: [
      "Arsitektur Next.js + Database terkelola",
      "Sistem login, role user & dashboard",
      "Integrasi payment gateway (Xendit/Stripe)",
      "Garansi maintenance & dokumentasi kode",
    ],
  },
  {
    name: "Dedicated Partner",
    projectPrice: "Rp 28jt",
    retainerPrice: "Rp 22jt",
    unitProject: "/ paket",
    unitRetainer: "/ bulan",
    description: "Tim desain & engineering khusus untuk pengembangan produk digital berkelanjutan.",
    cta: "Diskusi Kebutuhan",
    highlighted: false,
    features: [
      "Semua fitur paket SaaS & Web App",
      "Pengembangan fitur rutin tiap sprint",
      "Audit performa, keamanan & skalabilitas",
      "Dukungan prioritas langsung via Slack/WA",
    ],
  },
];

export function PricingSection() {
  const [retainer, setRetainer] = useState(false);

  return (
    <section
      id="pricing"
      className="border-t border-[#e5e2da] bg-[#f5f3ed]/70 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-[#c6a56b]/80" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
              Paket Layanan
            </span>
            <span className="h-px w-6 bg-[#c6a56b]/80" />
          </div>
          <h2
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Investasi transparan,{" "}
            <span className="italic font-normal text-[#5a5853]">sesuai skala produk Anda.</span>
          </h2>

          <div className="mt-8 inline-flex items-center rounded-full border border-[#e5e2da] bg-[#fdfdfc] p-1">
            <button
              type="button"
              onClick={() => setRetainer(false)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                !retainer ? "bg-[#0e0e10] text-white" : "text-[#7d7c79] hover:text-[#141414]"
              }`}
            >
              Per Proyek
            </button>
            <button
              type="button"
              onClick={() => setRetainer(true)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                retainer ? "bg-[#0e0e10] text-white" : "text-[#7d7c79] hover:text-[#141414]"
              }`}
            >
              Retainer <span className="ml-1 text-[#c6a56b]">Hemat 20%</span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = retainer ? plan.retainerPrice : plan.projectPrice;
            const unit = retainer ? plan.unitRetainer : plan.unitProject;
            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-[26px] p-8 ${
                  plan.highlighted
                    ? "border border-white/10 bg-[#0e0e10] text-white shadow-[0_28px_60px_-24px_rgba(0,0,0,0.55)]"
                    : "border border-[#e5e2da] bg-[#fdfdfc] text-[#141414] shadow-[0_14px_36px_-24px_rgba(30,25,18,0.18)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-[#c6a56b]/20 px-3 py-0.5 text-[11px] font-medium text-[#c6a56b]">
                        Populer
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      {price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-white/60" : "text-[#8b8a87]"
                      }`}
                    >
                      {unit}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      plan.highlighted ? "text-white/70" : "text-[#7d7c79]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? "text-[#c6a56b]" : "text-[#141414]"
                          }`}
                        />
                        <span className={plan.highlighted ? "text-white/90" : "text-[#1b1b1b]"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#"
                  className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-medium transition-opacity hover:opacity-90 ${
                    plan.highlighted
                      ? "bg-white text-[#0e0e10]"
                      : "bg-[#0e0e10] text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
