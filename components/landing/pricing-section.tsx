"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Personal",
    monthly: 0,
    annual: 0,
    description: "Everything you need to capture ideas and build a calm daily routine.",
    cta: "Start for free",
    highlighted: false,
    features: [
      "Unlimited notes & quick captures",
      "Sync across 2 devices",
      "Daily focus timer & calm reset",
      "30-day version history",
    ],
  },
  {
    name: "Pro",
    monthly: 12,
    annual: 9,
    description: "For creators and thinkers who want unlimited sync, voice AI, and integrations.",
    cta: "Get Mindly Pro",
    highlighted: true,
    features: [
      "Unlimited devices & offline mode",
      "Voice-to-structured-note transcription",
      "Calendar, Notion, Linear & Slack sync",
      "Unlimited history & encrypted backup",
    ],
  },
  {
    name: "Team",
    monthly: 24,
    annual: 19,
    description: "Shared spaces for small product teams to align goals without meeting overload.",
    cta: "Start team trial",
    highlighted: false,
    features: [
      "Everything in Pro",
      "Shared team spaces & project rooms",
      "Async weekly progress digests",
      "Priority support & admin controls",
    ],
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="border-t border-[#ebe9e4] bg-[#f7f5f0]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#ebe9e4] bg-[#fdfdfc] px-3.5 py-1 text-xs font-medium tracking-tight text-[#7d7c79]">
            Simple pricing
          </span>
          <h2
            className="mt-5 text-4xl font-medium tracking-tight text-[#121212] sm:text-5xl"
            style={{ fontFamily: "var(--font-orbit-newsreader), Newsreader, serif" }}
          >
            Start free, upgrade{" "}
            <span className="italic font-normal">when you&apos;re ready.</span>
          </h2>

          <div className="mt-8 inline-flex items-center rounded-full border border-[#ebe9e4] bg-[#fdfdfc] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                !annual ? "bg-[#141414] text-white" : "text-[#7d7c79] hover:text-[#141414]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                annual ? "bg-[#141414] text-white" : "text-[#7d7c79] hover:text-[#141414]"
              }`}
            >
              Annual <span className="ml-1 opacity-75">Save 25%</span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-3xl p-8 ${
                  plan.highlighted
                    ? "border border-[#141414] bg-[#141414] text-white shadow-[0_24px_48px_-20px_rgba(20,20,20,0.45)]"
                    : "border border-[#ebe9e4] bg-[#fdfdfc] text-[#141414] shadow-[0_12px_32px_-22px_rgba(40,35,25,0.2)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium">
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-tight">${price}</span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-white/65" : "text-[#8b8a87]"
                      }`}
                    >
                      / month
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      plan.highlighted ? "text-white/75" : "text-[#7d7c79]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? "text-[#acdf40]" : "text-[#141414]"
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
                      ? "bg-white text-[#141414]"
                      : "bg-[#141414] text-white"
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
