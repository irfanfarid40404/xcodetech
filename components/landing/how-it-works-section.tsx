"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Layers, Target } from "lucide-react";

const STEPS = [
  {
    num: "01",
    tag: "Capture",
    title: "Capture in the moment",
    description:
      "Jot down a quick line, speak a voice memo on your walk, or clip a reference from anywhere. Mindly transcribes and cleans it up automatically.",
  },
  {
    num: "02",
    tag: "Organize",
    title: "Auto-organized by context",
    description:
      "No folders to maintain. Mindly groups related thoughts into living spaces—Ideas, Plans, Notes, and Goals—ready whenever you need them.",
  },
  {
    num: "03",
    tag: "Execute",
    title: "Enter calm execution",
    description:
      "Pick one priority, start a focus timer, and watch the rest of the interface fade away until you are ready for your next step.",
  },
];

function StepVisual({ index }: { index: number }) {
  const visuals = [
    { Icon: Mic, label: "Voice · Instant capture" },
    { Icon: Layers, label: "Auto-grouped context" },
    { Icon: Target, label: "Single-priority focus" },
  ];
  const { Icon, label } = visuals[index] ?? visuals[0];

  return (
    <>
      <div className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/65">
        <span className="h-1.5 w-1.5 rounded-full bg-[#c6a56b]" />
        {label}
      </div>

      {/* Oversized flush corner icon */}
      <div className="pointer-events-none absolute -bottom-5 -right-5 select-none">
        <div className="absolute inset-0 rounded-full bg-[#c6a56b]/15 blur-2xl" />
        <Icon
          className="relative h-40 w-40 text-[#c6a56b]/25 transition-transform duration-500"
          strokeWidth={1}
        />
      </div>
    </>
  );
}

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setScrollProgress(p);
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

  // Map 0..1 scrollProgress to active step 0, 1, 2
  const activeStep = scrollProgress < 0.34 ? 0 : scrollProgress < 0.68 ? 1 : 2;

  const scrollToStep = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const targets = [0.05, 0.5, 0.92];
    const top = el.getBoundingClientRect().top + window.scrollY + total * targets[idx];
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative overflow-x-clip border-y border-[#e5e2da] bg-[#f5f3ed]/85 md:h-[240vh]"
    >
      <style>{`
        @keyframes hw-wave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
        @keyframes hw-pulse-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .hw-wave-bar {
          transform-origin: center;
          animation: hw-wave 1.1s ease-in-out infinite;
        }
        .hw-flow-beam {
          animation: hw-pulse-line 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hw-wave-bar, .hw-flow-beam { animation: none; }
        }
      `}</style>

      {/* Desktop Sticky Parallax Container */}
      <div className="mx-auto max-w-6xl px-6 py-20 md:sticky md:top-0 md:flex md:h-screen md:items-center md:py-0">
        <div className="grid w-full items-center gap-12 md:grid-cols-12">
          {/* Left Column: Sticky Narrative + Scroll Step Indicator */}
          <div className="md:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e5e2da] bg-[#fdfdfc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6d6b66]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6a56b]" />
              How it works
            </span>
            <h2
              className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
              style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
            >
              From scattered sparks{" "}
              <span className="italic font-normal text-[#5a5853]">to steady momentum.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#7d7c79]">
              Scroll to step through the workflow—each stage builds quietly on the last without
              overwhelming your screen.
            </p>

            {/* Step Progress List (Desktop) */}
            <div className="mt-8 hidden space-y-2.5 md:block">
              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#141414] bg-[#fdfdfc] shadow-sm"
                        : "border-transparent bg-transparent opacity-55 hover:opacity-85"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#c6a56b]">
                        {step.num}
                      </span>
                      <span className="text-sm font-medium text-[#141414]">{step.title}</span>
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-transform ${
                        isActive ? "scale-125 bg-[#141414]" : "bg-[#cfcdc8]"
                      }`}
                    />
                  </button>
                );
              })}

              {/* Continuous Scroll Progress Bar */}
              <div className="pt-2">
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#e5e2da]">
                  <div
                    className="h-full rounded-full bg-[#c6a56b] transition-all duration-150 ease-out"
                    style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Parallax 1-by-1 Card Stack (Desktop) + Stacked List (Mobile) */}
          <div className="md:col-span-7">
            {/* Desktop Parallax Stage */}
            <div className="relative hidden h-[390px] md:block">
              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPast = idx < activeStep;
                const isFuture = idx > activeStep;

                // Enter from top-right -> settle at center -> exit toward bottom-right
                let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
                let opacity = 1;
                let zIndex = 20;

                if (isFuture) {
                  transform = "translate3d(140px, -110px, 0) scale(0.9) rotate(4deg)";
                  opacity = 0;
                  zIndex = 10;
                } else if (isPast) {
                  transform = "translate3d(140px, 120px, 0) scale(0.9) rotate(-4deg)";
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
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0e10] p-8 text-white shadow-[0_32px_70px_-28px_rgba(0,0,0,0.65)] transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tracking-widest text-[#c6a56b]">
                          STEP {step.num} {"//"} {step.tag.toUpperCase()}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-white/60">
                          {idx + 1} of {STEPS.length}
                        </span>
                      </div>

                      <h3
                        className="mt-5 text-3xl font-medium tracking-tight text-white"
                        style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/65">
                        {step.description}
                      </p>
                    </div>

                    <StepVisual index={idx} />
                  </div>
                );
              })}
            </div>

            {/* Mobile Stack */}
            <div className="space-y-5 md:hidden">
              {STEPS.map((step, idx) => (
                <div
                  key={step.num}
                  className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0e0e10] p-6 text-white shadow-[0_20px_50px_-24px_rgba(0,0,0,0.55)]"
                >
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#c6a56b]">
                    STEP {step.num} {"//"} {step.tag.toUpperCase()}
                  </span>
                  <h3
                    className="mt-3 text-2xl font-medium tracking-tight text-white"
                    style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{step.description}</p>
                  <StepVisual index={idx} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
