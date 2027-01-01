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
  { name: "Next.js 16", role: "Framework Web & SaaS", tag: "Frontend", icon: Command },
  { name: "Supabase", role: "Database & Autentikasi", tag: "Backend", icon: Database },
  { name: "Vercel Edge", role: "Deploy Global Instan", tag: "Hosting", icon: GitBranch },
  { name: "Xendit & Stripe", role: "Pembayaran Otomatis", tag: "Fintech", icon: CreditCard },
  { name: "Cloudflare", role: "Keamanan & CDN Global", tag: "Security", icon: ShieldCheck },
];

const ROW_TWO = [
  { name: "Headless CMS", role: "Manajemen Konten Mudah", tag: "Content", icon: FileText },
  { name: "WhatsApp API", role: "Notifikasi Order Real-time", tag: "Messaging", icon: MessageSquare },
  { name: "PostgreSQL", role: "Database Skala Enterprise", tag: "Data", icon: Cloud },
  { name: "Custom Domain", role: "SSL & DNS Terkelola", tag: "Infra", icon: Globe },
  { name: "Edge Analytics", role: "Pantau Konversi Live", tag: "Insights", icon: Zap },
];

function LargeMarqueeCard({
  name,
  role,
  tag,
  icon: Icon,
}: {
  name: string;
  role: string;
  tag: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <div className="group flex w-72 shrink-0 flex-col justify-between rounded-[24px] border border-[#e5e2da] bg-[#fdfdfc] p-6 shadow-[0_14px_36px_-24px_rgba(30,25,18,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c6a56b] hover:bg-[#0e0e10] sm:w-80 sm:p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b8a87] transition-colors group-hover:text-[#c6a56b]">
          {tag}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#e5e2da] transition-colors group-hover:bg-[#c6a56b]" />
      </div>

      <div className="my-6">
        <Icon
          className="h-8 w-8 text-[#141414] transition-all duration-300 group-hover:scale-110 group-hover:text-[#c6a56b]"
          strokeWidth={1.5}
        />
      </div>

      <div>
        <div
          className="text-xl font-medium tracking-tight text-[#141414] transition-colors group-hover:text-[#fbfaf7]"
          style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
        >
          {name}
        </div>
        <div className="mt-1 text-xs text-[#7d7c79] transition-colors group-hover:text-white/60">
          {role}
        </div>
      </div>
    </div>
  );
}

export function IntegrationsSection() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-title"
      className="border-t border-[#e5e2da] bg-[#fbfaf7] py-24 sm:py-32"
    >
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
          animation: int-marquee-l 38s linear infinite;
        }
        .int-track-r {
          animation: int-marquee-r 42s linear infinite;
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
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-6 bg-[#c6a56b]/80" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#7d7c79]">
              Teknologi &amp; Integrasi
            </span>
            <span className="h-px w-6 bg-[#c6a56b]/80" />
          </div>
          <h2
            id="integrations-title"
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Stack modern yang{" "}
            <span className="italic font-normal text-[#5a5853]">cepat &amp; teruji</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c6a56b]"
            />
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#7d7c79]">
            Dibangun di atas infrastruktur cloud terbaik dan siap terhubung ke seluruh layanan
            bisnis Anda.
          </p>
        </div>
      </div>

      {/* Full-width Large Dual Marquee */}
      <div
        className="int-marquee relative mt-14 w-full space-y-5 overflow-hidden py-2"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="int-track-l flex w-max gap-5">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <LargeMarqueeCard key={`${item.name}-${idx}`} {...item} />
          ))}
        </div>

        <div className="int-track-r flex w-max gap-5">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <LargeMarqueeCard key={`${item.name}-${idx}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
