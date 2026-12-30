"use client";

import {
  Command,
  Cloud,
  CreditCard,
  GitBranch,
  FileText,
  MessageSquare,
  ShieldCheck,
  Database,
  Globe,
  Zap,
} from "lucide-react";

const ROW_ONE = [
  { name: "Next.js 16", tag: "Framework", icon: Command },
  { name: "Supabase", tag: "Database & Auth", icon: Database },
  { name: "Vercel Edge", tag: "Global Deploy", icon: GitBranch },
  { name: "Xendit & Stripe", tag: "Pembayaran", icon: CreditCard },
  { name: "Cloudflare", tag: "Keamanan & CDN", icon: ShieldCheck },
];

const ROW_TWO = [
  { name: "Headless CMS", tag: "Manajemen Konten", icon: FileText },
  { name: "WhatsApp API", tag: "Notifikasi Order", icon: MessageSquare },
  { name: "PostgreSQL", tag: "Skala Enterprise", icon: Cloud },
  { name: "Custom Domain", tag: "SSL Otomatis", icon: Globe },
  { name: "Edge Analytics", tag: "Metrik Real-time", icon: Zap },
];

function MarqueePill({
  name,
  tag,
  icon: Icon,
}: {
  name: string;
  tag: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <div className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#e5e2da] bg-[#fdfdfc] px-5 py-3.5 shadow-[0_8px_24px_-18px_rgba(30,25,18,0.16)] transition-colors hover:border-[#c6a56b]">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e0e10] text-[#c6a56b]">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <div className="pr-2">
        <div className="text-sm font-medium tracking-tight text-[#141414] whitespace-nowrap">
          {name}
        </div>
        <div className="text-[11px] text-[#7d7c79] whitespace-nowrap">{tag}</div>
      </div>
    </div>
  );
}

export function IntegrationsSection() {
  return (
    <section id="integrations" className="py-24 sm:py-32">
      <style>{`
        @keyframes int-marquee-l {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes int-marquee-r {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .int-track-l {
          animation: int-marquee-l 32s linear infinite;
        }
        .int-track-r {
          animation: int-marquee-r 34s linear infinite;
        }
        .int-marquee:hover .int-track-l,
        .int-marquee:hover .int-track-r {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .int-track-l, .int-track-r { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e5e2da] bg-[#fdfdfc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6d6b66]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c6a56b]" />
            Teknologi &amp; Integrasi
          </span>
          <h2
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Stack modern yang{" "}
            <span className="italic font-normal text-[#5a5853]">cepat &amp; teruji.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#7d7c79]">
            Setiap website dan SaaS dibangun di atas infrastruktur cloud yang siap terhubung ke
            sistem pembayaran, database, hingga notifikasi bisnis Anda.
          </p>
        </div>
      </div>

      {/* Dual Smooth Marquee */}
      <div
        className="int-marquee relative mx-auto mt-14 max-w-6xl space-y-4 overflow-hidden px-6"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="int-track-l flex w-max gap-4">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <MarqueePill key={`${item.name}-${idx}`} {...item} />
          ))}
        </div>

        <div className="int-track-r flex w-max gap-4">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <MarqueePill key={`${item.name}-${idx}`} {...item} />
          ))}
        </div>
      </div>

      {/* Clean Architectural Metrics Strip */}
      <div className="mx-auto mt-14 max-w-4xl px-6">
        <div className="grid grid-cols-3 divide-x divide-[#e5e2da] rounded-2xl border border-[#e5e2da] bg-[#fdfdfc] py-5 text-center">
          <div className="px-3">
            <div className="font-mono text-xl font-semibold text-[#141414] sm:text-2xl">
              99.9%
            </div>
            <div className="mt-0.5 text-[11px] text-[#7d7c79] sm:text-xs">Uptime terkelola</div>
          </div>
          <div className="px-3">
            <div className="font-mono text-xl font-semibold text-[#141414] sm:text-2xl">
              &lt; 1.0s
            </div>
            <div className="mt-0.5 text-[11px] text-[#7d7c79] sm:text-xs">Kecepatan muat</div>
          </div>
          <div className="px-3">
            <div className="font-mono text-xl font-semibold text-[#c6a56b] sm:text-2xl">
              24/7
            </div>
            <div className="mt-0.5 text-[11px] text-[#7d7c79] sm:text-xs">Monitoring aktif</div>
          </div>
        </div>
      </div>
    </section>
  );
}
