"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ArrowRight,
  Rocket,
  BarChart3,
  Code2,
  Compass,
} from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Konsultasi & Arsitektur",
    shortDesc: "Diskusi kebutuhan dan rancangan sistem.",
    description:
      "Kami memetakan tujuan bisnis, alur pengguna, dan arsitektur teknis agar produk Anda dibangun di atas fondasi yang tepat.",
    checklist: [
      "Pemetaan fitur & target pengguna",
      "Perancangan arsitektur database & API",
      "Estimasi timeline & milestone jelas",
    ],
  },
  {
    num: "02",
    title: "Desain & Pengembangan",
    shortDesc: "Membangun fitur dengan standar terbaik.",
    description:
      "Tim kami merancang antarmuka UI/UX yang presisi sekaligus mengembangkan frontend dan backend SaaS secara transparan tiap sprint.",
    checklist: [
      "Desain sistem & prototipe interaktif",
      "Pengembangan Next.js, API & autentikasi",
      "Review progres berkala di staging link",
    ],
  },
  {
    num: "03",
    title: "Peluncuran & Skalabilitas",
    shortDesc: "Deploy, optimasi, dan scale untuk masa depan.",
    description:
      "Website atau produk digital Anda tayang dengan performa optimal, SEO rapi, dan infrastruktur cloud yang siap tumbuh.",
    checklist: [
      "Deploy ke produksi",
      "Optimasi performa & SEO",
      "Siapkan infrastruktur scaling",
    ],
  },
];

function StageIllustration({ stepIndex }: { stepIndex: number }) {
  const icons = [Compass, Code2, Rocket];
  const Icon = icons[stepIndex] ?? Compass;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-8 -right-8 z-0 select-none sm:-bottom-10 sm:-right-10"
    >
      <div className="absolute inset-6 rounded-full bg-[#c6a56b]/20 blur-3xl" />
      <Icon
        className={`hw-float relative h-52 w-52 text-[#c6a56b]/20 sm:h-64 sm:w-64 ${
          stepIndex === 2 ? "-rotate-12" : ""
        }`}
        strokeWidth={0.9}
      />
    </div>
  );
}

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollStep, setScrollStep] = useState(0);
  const [manualStep, setManualStep] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 768) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
      setScrollStep(next);
      setManualStep(null);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = manualStep ?? scrollStep;
  const current = STEPS[active];

  const selectStep = (idx: number) => {
    if (window.innerWidth >= 768 && sectionRef.current) {
      const el = sectionRef.current;
      const total = el.offsetHeight - window.innerHeight;
      const targets = [0.06, 0.5, 0.92];
      const top = el.getBoundingClientRect().top + window.scrollY + total * targets[idx];
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      setManualStep(idx);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative overflow-x-clip border-b border-[#e5e2da] bg-[#f5f3ed] md:h-[220vh]"
    >
      <style>{`
        @keyframes hw-card-enter {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hw-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        .hw-enter {
          animation: hw-card-enter 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .hw-float {
          animation: hw-float 4.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hw-enter, .hw-float { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6 py-16 md:sticky md:top-0 md:flex md:h-screen md:items-center md:py-0">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Header + Connected Timeline Stepper + Mini CTA */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 rounded-full bg-[#c6a56b]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
                Alur Kerja
              </span>
            </div>

            <h2
              className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
              style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
            >
              Dari konsep awal
              <br />
              <span className="italic font-normal text-[#5a5853]">hingga siap rilis.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#7d7c79]">
              Pilih tahapan untuk melihat proses pengerjaan produk digital di xcodetech—terstruktur,
              transparan, dan tanpa drama.
            </p>

            {/* Connected Vertical Stepper */}
            <div className="relative mt-8 space-y-3">
              {/* Vertical connector line behind step circles */}
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-[17px] top-8 w-px bg-[#e0ddd4]"
              />

              {STEPS.map((step, idx) => {
                const isActive = active === idx;
                const isDone = idx < active;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => selectStep(idx)}
                    className={`group relative flex w-full cursor-pointer items-center gap-3.5 text-left transition-all duration-200 ${
                      isActive ? "z-10" : ""
                    }`}
                  >
                    {/* Step Number Circle */}
                    <span
                      className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#c6a56b] text-[#0e0e10] ring-4 ring-[#c6a56b]/20"
                          : isDone
                            ? "border border-[#c6a56b]/60 bg-[#fdfdfc] text-[#141414]"
                            : "border border-[#e5e2da] bg-[#fdfdfc] text-[#8b8a87] group-hover:border-[#c6a56b]/50"
                      }`}
                    >
                      {step.num}
                    </span>

                    {/* Clean Step Row (no extra icons) */}
                    <div
                      className={`flex flex-1 flex-col justify-center rounded-2xl px-4 py-3.5 transition-all duration-200 ${
                        isActive
                          ? "border border-[#c6a56b]/70 bg-[#fdfdfc] shadow-[0_14px_34px_-22px_rgba(30,25,18,0.28)]"
                          : "border border-transparent bg-transparent hover:bg-[#fdfdfc]/60"
                      }`}
                    >
                      <div className="truncate text-sm font-semibold text-[#141414]">
                        {step.title}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-[#7d7c79]">
                        {step.shortDesc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Mini CTA Strip */}
            <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e5e2da] bg-[#fdfdfc] p-3.5 shadow-[0_10px_28px_-22px_rgba(30,25,18,0.18)]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5efe2] text-[#9d7e46]">
                  <BarChart3 className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[#141414]">
                    Siap untuk berkembang?
                  </div>
                  <div className="truncate text-[11px] text-[#7d7c79]">
                    Mari wujudkan ide Anda bersama kami.
                  </div>
                </div>
              </div>
              <a
                href="#pricing"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Mulai Sekarang
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Rotating Arc Obsidian Cards (top-right -> center -> bottom-right) */}
          <div className="lg:col-span-7">
            {/* Desktop Scroll-Driven Rotating Arc Stack */}
            <div className="relative hidden h-[400px] md:block">
              {STEPS.map((step, idx) => {
                const isActive = active === idx;
                const isPast = idx < active;
                const isFuture = idx > active;

                let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
                let opacity = 1;
                let zIndex = 20;

                if (isFuture) {
                  transform = "translate3d(170px, -135px, 0) scale(0.88) rotate(8deg)";
                  opacity = 0;
                  zIndex = 10;
                } else if (isPast) {
                  transform = "translate3d(170px, 145px, 0) scale(0.88) rotate(-8deg)";
                  opacity = 0;
                  zIndex = 10;
                }

                return (
                  <div
                    key={step.num}
                    style={{
                      transform,
                      opacity,
                      zIndex,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0e10] p-8 text-white shadow-[0_32px_75px_-30px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-10"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundSize: "40px 40px",
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#c6a56b]/20 blur-[90px]"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full border border-[#c6a56b]/30 bg-[#c6a56b]/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#c6a56b]">
                        TAHAP {step.num} / {STEPS.length}
                      </span>
                    </div>

                    <div className="relative z-10 mt-6">
                      <h3
                        className="text-3xl font-medium tracking-tight text-white sm:text-4xl"
                        style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">
                        {step.description}
                      </p>

                      <div className="mt-7 pb-2">
                        <ul className="space-y-3">
                          {step.checklist.map((item) => (
                            <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c6a56b]/20 text-[#c6a56b]">
                                <Check className="h-3 w-3" strokeWidth={2.5} />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <StageIllustration stepIndex={idx} />
                  </div>
                );
              })}
            </div>

            {/* Mobile Active Card */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0e10] p-7 text-white shadow-[0_32px_75px_-30px_rgba(0,0,0,0.65)] md:hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundSize: "40px 40px",
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#c6a56b]/20 blur-[90px]"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full border border-[#c6a56b]/30 bg-[#c6a56b]/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-[#c6a56b]">
                  TAHAP {current.num} / {STEPS.length}
                </span>
              </div>

              <div key={current.num} className="hw-enter relative z-10 mt-6">
                <h3
                  className="text-3xl font-medium tracking-tight text-white"
                  style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
                >
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {current.description}
                </p>

                <div className="mt-6 pb-2">
                  <ul className="space-y-3">
                    {current.checklist.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c6a56b]/20 text-[#c6a56b]">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <StageIllustration stepIndex={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
