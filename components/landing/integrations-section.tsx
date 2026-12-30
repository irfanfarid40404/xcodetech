"use client";

import { useState } from "react";
import { Calendar, FileText, MessageSquare, GitBranch, Command, Cloud } from "lucide-react";

const NODES = [
  { id: "gcal", name: "Google Calendar", detail: "2-way timeblocking", icon: Calendar, x: 50, y: 12 },
  { id: "notion", name: "Notion", detail: "Auto-synced pages", icon: FileText, x: 85, y: 31 },
  { id: "slack", name: "Slack", detail: "Instant thread capture", icon: MessageSquare, x: 85, y: 69 },
  { id: "linear", name: "Linear", detail: "Live issue linking", icon: GitBranch, x: 50, y: 88 },
  { id: "raycast", name: "Raycast", detail: "⌘K quick capture", icon: Command, x: 15, y: 69 },
  { id: "icloud", name: "iCloud & Drive", detail: "End-to-end encrypted", icon: Cloud, x: 15, y: 31 },
];

export function IntegrationsSection() {
  const [activeId, setActiveId] = useState<string>("gcal");
  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <section id="integrations" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <style>{`
        @keyframes int-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes int-dash {
          to { stroke-dashoffset: -24; }
        }
        .int-ring-spin {
          animation: int-spin-slow 40s linear infinite;
        }
        .int-beam {
          stroke-dasharray: 4 8;
          animation: int-dash 1.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .int-ring-spin, .int-beam { animation: none; }
        }
      `}</style>

      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e5e2da] bg-[#fdfdfc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6d6b66]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c6a56b]" />
            Integrations
          </span>
          <h2
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            One quiet hub,{" "}
            <span className="italic font-normal text-[#5a5853]">every tool in orbit.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#7d7c79]">
            Notes, tasks, and calendar blocks stay in silent sync across your stack—hover or tap any
            node to inspect its live connection.
          </p>

          {/* Minimal active readout */}
          <div className="mt-8 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0e0e10] text-[#c6a56b]">
              <activeNode.icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <div className="text-sm font-medium text-[#141414]">{activeNode.name}</div>
              <div className="text-xs text-[#7d7c79]">{activeNode.detail}</div>
            </div>
          </div>
        </div>

        {/* Right: Orbital Integration Hub */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[30px] border border-white/10 bg-[#0e0e10] shadow-[0_32px_75px_-30px_rgba(0,0,0,0.65)]">
            {/* Subtle radial glow in center */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(198,165,107,0.12), transparent 60%)",
              }}
            />

            {/* Concentric dashed orbit rings */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="int-ring-spin h-[68%] w-[52%] rounded-full border border-dashed border-white/10" />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-[40%] w-[30%] rounded-full border border-white/[0.07]" />
            </div>

            {/* SVG Connection Beams from Center (50,50) to Each Node */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <line
                    key={node.id}
                    x1="50"
                    y1="50"
                    x2={node.x}
                    y2={node.y}
                    stroke={isActive ? "#c6a56b" : "rgba(255,255,255,0.08)"}
                    strokeWidth={isActive ? "0.45" : "0.25"}
                    className={isActive ? "int-beam" : ""}
                  />
                );
              })}
            </svg>

            {/* Center Mindly Core */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-[#c6a56b]/40 bg-[#141416] shadow-[0_0_40px_rgba(198,165,107,0.22)] sm:h-20 sm:w-20">
              <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
                Mindly<sup className="ml-0.5 text-[9px] text-[#c6a56b]">°</sup>
              </span>
            </div>

            {/* Outer Integration Nodes */}
            {NODES.map((node) => {
              const Icon = node.icon;
              const isActive = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveId(node.id)}
                  onClick={() => setActiveId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 rounded-full border px-3 py-2 transition-all duration-300 sm:px-3.5 ${
                    isActive
                      ? "scale-105 border-[#c6a56b] bg-[#18181b] text-white shadow-[0_12px_30px_-10px_rgba(198,165,107,0.4)]"
                      : "border-white/10 bg-[#141416]/90 text-white/65 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                      isActive ? "text-[#c6a56b]" : "text-white/60 group-hover:text-white"
                    }`}
                    strokeWidth={1.75}
                  />
                  <span className="hidden text-xs font-medium whitespace-nowrap sm:inline">
                    {node.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
