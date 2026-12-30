"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STYLES = `
.xc-cinematic-footer {
  font-family: var(--font-orbit-inter), Inter, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

@keyframes xc-footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.55; }
  100% { transform: translate(-50%, -50%) scale(1.12); opacity: 0.9; }
}

.xc-animate-breathe {
  animation: xc-footer-breathe 8s ease-in-out infinite alternate;
}

.xc-footer-grid {
  background-size: 64px 64px;
  background-image:
    linear-gradient(to right, rgba(251, 250, 247, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(251, 250, 247, 0.04) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 75%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 75%, transparent);
}

.xc-footer-aurora {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(198, 165, 107, 0.22) 0%,
    rgba(198, 165, 107, 0.08) 42%,
    transparent 72%
  );
}

.xc-glass-pill {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  box-shadow:
    0 12px 30px -12px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: border-color 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
}

.xc-glass-pill:hover {
  background: linear-gradient(145deg, rgba(198, 165, 107, 0.14) 0%, rgba(255, 255, 255, 0.04) 100%);
  border-color: rgba(198, 165, 107, 0.45);
  box-shadow:
    0 18px 36px -12px rgba(0, 0, 0, 0.75),
    inset 0 1px 0 rgba(198, 165, 107, 0.25);
}

.xc-giant-bg-text {
  font-size: 15.5vw;
  line-height: 0.78;
  font-weight: 800;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(198, 165, 107, 0.12);
  background: linear-gradient(180deg, rgba(251, 250, 247, 0.09) 0%, transparent 72%);
  -webkit-background-clip: text;
  background-clip: text;
}

@media (prefers-reduced-motion: reduce) {
  .xc-animate-breathe {
    animation: none;
  }
}
`;

export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(element, {
            x: x * 0.35,
            y: y * 0.35,
            rotationX: -y * 0.12,
            rotationY: x * 0.12,
            scale: 1.04,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.35)",
            duration: 1.1,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as EventListener);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as EventListener);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) {
            (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
          }
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "8vh", scale: 0.88, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 55%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Curtain Reveal Wrapper */}
      <div
        ref={wrapperRef}
        className="relative h-[92svh] w-full sm:h-screen"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        <footer className="xc-cinematic-footer fixed bottom-0 left-0 flex h-[92svh] w-full flex-col justify-between overflow-hidden bg-[#0e0e10] text-[#fbfaf7] sm:h-screen">
          {/* Champagne Gold Aurora & Subtle Grid */}
          <div className="xc-footer-aurora xc-animate-breathe pointer-events-none absolute left-1/2 top-1/2 z-0 h-[58vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%] blur-[90px]" />
          <div className="xc-footer-grid pointer-events-none absolute inset-0 z-0" />

          {/* Giant Brand Wordmark */}
          <div
            ref={giantTextRef}
            className="xc-giant-bg-text pointer-events-none absolute -bottom-[3vh] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap"
          >
            XCODETECH
          </div>

          {/* Main Center Content */}
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pt-10 text-center">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-6 bg-[#c6a56b]/60" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#c6a56b]">
                Mulai Kolaborasi
              </span>
              <span className="h-px w-6 bg-[#c6a56b]/60" />
            </div>

            <h2
              ref={headingRef}
              className="mb-10 text-4xl font-medium tracking-tight text-[#fbfaf7] sm:text-6xl md:text-7xl"
              style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
            >
              Siap membangun{" "}
              <span className="italic font-normal text-[#c6a56b]">produk Anda?</span>
            </h2>

            {/* Magnetic Pills */}
            <div ref={linksRef} className="flex w-full flex-col items-center gap-5">
              <div className="flex w-full flex-wrap justify-center gap-4">
                <MagneticButton
                  as="a"
                  href="#pricing"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#fbfaf7] px-8 py-4 text-sm font-semibold text-[#0e0e10] shadow-[0_14px_34px_-12px_rgba(198,165,107,0.45)] transition-colors hover:bg-[#c6a56b] md:text-base"
                >
                  Konsultasi Gratis
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href="#projects"
                  className="xc-glass-pill inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-medium text-[#fbfaf7] md:text-base"
                >
                  Lihat Portofolio
                </MagneticButton>
              </div>

              <div className="mt-2 flex w-full flex-wrap justify-center gap-3 md:gap-4">
                {[
                  { label: "Layanan", href: "#features" },
                  { label: "Alur Kerja", href: "#how-it-works" },
                  { label: "Teknologi", href: "#integrations" },
                  { label: "Paket", href: "#pricing" },
                ].map((link) => (
                  <MagneticButton
                    key={link.href}
                    as="a"
                    href={link.href}
                    className="xc-glass-pill rounded-full px-5 py-2.5 text-xs font-medium text-white/70 hover:text-white md:text-sm"
                  >
                    {link.label}
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Bottom Bar */}
          <div className="relative z-20 flex w-full items-center justify-between gap-4 px-6 pb-8 md:px-12">
            <div className="text-[11px] font-medium tracking-wider text-white/45">
              © 2026 xcodetech. Seluruh hak cipta dilindungi.
            </div>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="xc-glass-pill group flex h-11 w-11 items-center justify-center rounded-full text-white/70 hover:text-[#c6a56b]"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
