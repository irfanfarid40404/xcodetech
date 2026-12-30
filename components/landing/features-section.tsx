"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Plus, Check, Sparkles, RotateCcw, ArrowUpRight } from "lucide-react";

const INITIAL_IDEAS = [
  { text: "Onboarding empty state", tag: "Product" },
  { text: "Orbit pacing at 46s", tag: "Design" },
];

const INITIAL_TASKS = [
  { id: 1, title: "Draft narrative", done: true },
  { id: 2, title: "Refine orbit contrast", done: true },
  { id: 3, title: "Test mobile scale", done: false },
];

function PrismCard({
  children,
  className = "",
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group relative overflow-hidden rounded-[26px] transition-transform duration-300 ease-out hover:-translate-y-1 ${
        dark
          ? "border border-white/10 bg-[#0e0e10] text-white shadow-[0_30px_70px_-28px_rgba(0,0,0,0.65)]"
          : "border border-[#e5e2da] bg-[#fdfdfc] text-[#141414] shadow-[0_20px_50px_-30px_rgba(30,25,18,0.2)]"
      } ${className}`}
    >
      {/* Cursor-tracking prismatic sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: dark
            ? `radial-gradient(480px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.10), rgba(198,165,107,0.06) 35%, transparent 65%)`
            : `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(20,20,20,0.045), rgba(198,165,107,0.05) 40%, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function FeaturesSection() {
  const [timerRunning, setTimerRunning] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(24 * 60 + 18);
  const [ideas, setIdeas] = useState(INITIAL_IDEAS);
  const [draftIdea, setDraftIdea] = useState("");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [mood, setMood] = useState<"Clear" | "Steady" | "Rested">("Clear");

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 25 * 60));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progress = Math.max(0.12, 1 - secondsLeft / (25 * 60));
  const completedCount = tasks.filter((t) => t.done).length;

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftIdea.trim();
    if (!trimmed) return;
    setIdeas((prev) => [{ text: trimmed, tag: "New" }, ...prev.slice(0, 1)]);
    setDraftIdea("");
  };

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <style>{`
        @keyframes prism-eq {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        @keyframes prism-orbit-pulse {
          0%, 100% { transform: scale(0.94); opacity: 0.65; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        .prism-eq-bar {
          transform-origin: bottom;
          animation: prism-eq 1.1s ease-in-out infinite;
        }
        .prism-breathe {
          animation: prism-orbit-pulse 4.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .prism-eq-bar, .prism-breathe { animation: none; }
        }
      `}</style>

      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e5e2da] bg-[#fdfdfc] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6d6b66]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
            Workspace Architecture
          </span>
          <h2
            className="mt-4 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl sm:leading-[1.06]"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Precision tools for{" "}
            <span className="italic font-normal text-[#5a5853]">uncluttered minds.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#7d7c79]">
          Built like a precision instrument—tactile cards, zero visual noise, and instant feedback
          across every workflow.
        </p>
      </div>

      {/* PRISM Bento Card Grid */}
      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        {/* Flagship Obsidian PRISM Card: Deep Focus */}
        <PrismCard dark className="p-7 sm:p-10 lg:col-span-7">
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/90">
                  <span className="flex h-3 items-end gap-[2px]">
                    <span
                      className="prism-eq-bar h-full w-[2px] rounded-full bg-[#c6a56b]"
                      style={{ animationDelay: "0s", animationPlayState: timerRunning ? "running" : "paused" }}
                    />
                    <span
                      className="prism-eq-bar h-full w-[2px] rounded-full bg-[#c6a56b]"
                      style={{ animationDelay: "0.22s", animationPlayState: timerRunning ? "running" : "paused" }}
                    />
                    <span
                      className="prism-eq-bar h-full w-[2px] rounded-full bg-[#c6a56b]"
                      style={{ animationDelay: "0.44s", animationPlayState: timerRunning ? "running" : "paused" }}
                    />
                  </span>
                  {timerRunning ? "Deep Focus · Live" : "Paused"}
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-widest text-white/40">
                MINDLY // 01
              </span>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h3
                  className="text-3xl font-medium tracking-tight text-white sm:text-4xl"
                  style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
                >
                  Q2 Product <span className="italic font-normal text-white/75">Narrative</span>
                </h3>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <div className="font-mono text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-5xl">
                  {mins}:{secs}
                </div>
              </div>
            </div>

            {/* Bottom metallic progress + controls */}
            <div className="space-y-4">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c6a56b] to-[#e5cfa3] transition-all duration-700 ease-out"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0e0e10] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  >
                    {timerRunning ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                    {timerRunning ? "Pause" : "Resume"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSecondsLeft(25 * 60)}
                    aria-label="Reset timer"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="text-xs text-white/45">Ambient · Soft Rain</span>
              </div>
            </div>
          </div>
        </PrismCard>

        {/* Right Top Card: Instant Ideas */}
        <PrismCard className="p-7 sm:p-8 lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[#8b8a87]">
                02 // CAPTURE
              </span>
              <span className="rounded-md border border-[#e5e2da] bg-[#f7f5f0] px-2 py-0.5 font-mono text-[11px] text-[#5a5955]">
                ⌘ K
              </span>
            </div>

            <h3 className="text-xl font-medium tracking-tight text-[#141414]">Instant Ideas</h3>

            <form onSubmit={handleAddIdea} className="flex gap-2">
              <input
                type="text"
                value={draftIdea}
                onChange={(e) => setDraftIdea(e.target.value)}
                placeholder="Type an idea + Enter..."
                className="h-10 flex-1 rounded-xl border border-[#e5e2da] bg-[#fbfaf7] px-3.5 text-sm text-[#141414] placeholder:text-[#a3a19c] focus:border-[#141414] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Add idea"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#141414] text-white transition-transform hover:scale-105 active:scale-95"
              >
                <Plus className="h-4 w-4" />
              </button>
            </form>

            <div className="space-y-2">
              {ideas.map((idea, i) => (
                <div
                  key={`${idea.text}-${i}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#efede8] bg-[#fbfaf7] px-3.5 py-2.5"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-[#1b1b1b]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c6a56b]" />
                    <span className="truncate">{idea.text}</span>
                  </span>
                  <span className="shrink-0 rounded-full border border-[#e5e2da] bg-[#f3f1eb] px-2 py-0.5 text-[10px] font-medium text-[#5a5955]">
                    {idea.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </PrismCard>

        {/* Bottom Left Card: Actionable Plans */}
        <PrismCard className="p-7 sm:p-8 lg:col-span-6">
          <div className="flex h-full flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[#8b8a87]">
                03 // MILESTONES
              </span>
              <span className="rounded-full border border-[#e5e2da] bg-[#f3f1eb] px-2.5 py-0.5 font-mono text-xs font-medium text-[#141414]">
                {completedCount}/{tasks.length} done
              </span>
            </div>

            <h3 className="text-xl font-medium tracking-tight text-[#141414]">
              Actionable Plans
            </h3>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f0eee9]">
              <div
                className="h-full rounded-full bg-[#141414] transition-all duration-500"
                style={{ width: `${(completedCount / tasks.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              {tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[#efede8] bg-[#fbfaf7] px-3.5 py-2.5 text-left transition-colors hover:border-[#d8d5ce] hover:bg-white"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      task.done
                        ? "border-[#141414] bg-[#141414] text-white"
                        : "border-[#cfcdc8] bg-white"
                    }`}
                  >
                    {task.done && <Check className="h-3 w-3" strokeWidth={2.5} />}
                  </span>
                  <span
                    className={`text-sm ${
                      task.done ? "text-[#a3a19c] line-through" : "font-medium text-[#141414]"
                    }`}
                  >
                    {task.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </PrismCard>

        {/* Bottom Right Card: Mental Calm */}
        <PrismCard className="p-7 sm:p-8 lg:col-span-6">
          <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex-1 space-y-4">
              <div className="flex items-center justify-between sm:justify-start sm:gap-3">
                <span className="font-mono text-[11px] font-semibold tracking-widest text-[#8b8a87]">
                  04 // EVENING RESET
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#8b8a87] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              <h3 className="text-xl font-medium tracking-tight text-[#141414]">
                Mental Calm
              </h3>

              <div className="flex flex-wrap gap-2">
                {(["Clear", "Steady", "Rested"] as const).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setMood(state)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      mood === state
                        ? "bg-[#141414] text-white"
                        : "border border-[#e5e2da] bg-[#fbfaf7] text-[#5a5955] hover:border-[#141414]"
                    }`}
                  >
                    {state}
                  </button>
                ))}
              </div>
            </div>

            {/* Prismatic Breathing Orb */}
            <div className="relative mx-auto flex h-36 w-36 shrink-0 items-center justify-center sm:mx-0">
              <div className="prism-breathe absolute inset-1 rounded-full bg-gradient-to-br from-[#e7dcc4] via-[#f2ece0] to-[#d9c49c]/60 blur-md" />
              <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#e5e2da] bg-[#fdfdfc]/95 shadow-sm">
                <span className="text-xs font-semibold text-[#141414]">Breathe</span>
                <span className="text-[11px] text-[#7d7c79]">{mood}</span>
              </div>
            </div>
          </div>
        </PrismCard>
      </div>
    </section>
  );
}
