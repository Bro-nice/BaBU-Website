import React, { useState } from "react";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { soundFx } from "../utils/soundFx";

interface PillarShowcase {
  id: string;
  num: string;
  label: string;
  headline: string;
  description: string;
  points: string[];
  previewTitle: string;
  previewBody: string;
  previewFooter: string;
}

const PILLARS: PillarShowcase[] = [
  {
    id: "natural-input",
    num: "01",
    label: "Free-Form Reflection",
    headline: "Write however your day actually felt",
    description:
      "Bullet points, casual slang, incomplete sentences, or late-night thoughts—BaBU.DayScore reads natural human expression without rigid forms.",
    points: [
      "No fixed templates or tedious category tagging",
      "Understands work, rest, family commitments, and distractions together",
    ],
    previewTitle: "Natural Evening Note",
    previewBody:
      "\"Finished two chapters of physics, walked 20 min, got distracted after dinner, then slept on time. Tired but glad I started.\"",
    previewFooter: "Evaluated holistically as one complete 24-hour story.",
  },
  {
    id: "actionable-coaching",
    num: "02",
    label: "Specific Next Steps",
    headline: "Realistic adjustments instead of slogans",
    description:
      "Each evaluation highlights one genuine strength supported by your words, 3–5 concrete improvements, and one achievable Tomorrow Challenge.",
    points: [
      "Replaces generic advice with specific, high-impact shifts",
      "Grounds improvement in strengths you already demonstrated",
    ],
    previewTitle: "Tomorrow's Challenge",
    previewBody:
      "\"Place your phone in another room during your first 45-minute study block before checking morning messages.\"",
    previewFooter: "Tailored directly to what shaped your day.",
  },
  {
    id: "squads-momentum",
    num: "03",
    label: "Streaks & Squads",
    headline: "Consistency built on encouragement",
    description:
      "Inside BaBU.DayScore, friendly streaks and shared circles turn solitary reflection into calm, supportive momentum.",
    points: [
      "Encouraging peer accountability without hustle pressure",
      "Clear weekly perspective on where energy thrives or slips",
    ],
    previewTitle: "Shared Momentum",
    previewBody:
      "Show up for two quiet minutes each evening alongside friends focused on sustainable habits and honest growth.",
    previewFooter: "Available directly inside dayscore.ai.studio.",
  },
  {
    id: "privacy-ownership",
    num: "04",
    label: "Your Data, Your Rules",
    headline: "Private, portable, and non-judgmental",
    description:
      "Your reflections belong to you—designed for ownership, easy export, and respectful zero-shame guidance.",
    points: [
      "Built for personal control with zero proprietary lock-in",
      "Never diagnoses, lectures, or emotionally punishes",
    ],
    previewTitle: "Zero-Shame Promise",
    previewBody:
      "\"This is where you are today. You can improve from here.\"",
    previewFooter: "Free to start in any browser at dayscore.ai.studio.",
  },
];

export const FeatureDioramaSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PILLARS[activeIdx];

  return (
    <section
      id="diorama"
      className="relative z-10 py-24 sm:py-32 bg-[#F6F3FF] text-[#1B1433] border-y border-[#DFD6FA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFD6FA] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#6D4AD6] block">
              03. Inside BaBU.DayScore
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1433] tracking-tight leading-tight">
              Effortless daily clarity
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4C416E] max-w-md leading-relaxed">
            Explore the four core capabilities waiting inside{" "}
            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1B1433] underline underline-offset-4 hover:text-[#6D4AD6]"
            >
              dayscore.ai.studio
            </a>
            .
          </p>
        </div>

        {/* Unboxed Hairline Editorial Index + Single Elevated Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Clean Hairline Numbered Index */}
          <div className="lg:col-span-5 divide-y divide-[#DFD6FA] border-y border-[#DFD6FA]">
            {PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    soundFx.playStep();
                    setActiveIdx(idx);
                  }}
                  className="w-full text-left py-6 px-2 transition-colors cursor-pointer flex items-baseline gap-4 group"
                >
                  <span
                    className={`font-mono-tabular text-xs font-semibold shrink-0 transition-colors ${
                      isSelected
                        ? "text-[#6D4AD6]"
                        : "text-[#8E81B5] group-hover:text-[#6D4AD6]"
                    }`}
                  >
                    {pillar.num}.
                  </span>
                  <div className="space-y-1">
                    <span
                      className={`text-xs font-semibold block transition-colors ${
                        isSelected ? "text-[#6D4AD6]" : "text-[#6E638E]"
                      }`}
                    >
                      {pillar.label}
                    </span>
                    <h3
                      className={`font-serif-gelasio text-lg sm:text-xl transition-colors ${
                        isSelected
                          ? "font-bold text-[#1B1433]"
                          : "font-medium text-[#4C416E] group-hover:text-[#1B1433]"
                      }`}
                    >
                      {pillar.headline}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Single Calm Showcase Surface */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#DFD6FA] p-7 sm:p-10 space-y-8">
            <div className="space-y-4">
              <span className="font-mono-tabular text-xs font-semibold text-[#6D4AD6] block">
                {current.num} · {current.label}
              </span>

              <h3 className="font-serif-gelasio text-2xl sm:text-3xl font-bold text-[#1B1433] leading-snug">
                {current.headline}
              </h3>

              <p className="text-sm sm:text-base text-[#4C416E] leading-relaxed">
                {current.description}
              </p>

              <ul className="space-y-2.5 pt-2">
                {current.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2F264A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6D4AD6] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#17102E] text-[#F5F2FF] space-y-4">
              <span className="text-xs font-semibold text-[#C4B5FD] block">
                {current.previewTitle}
              </span>
              <p className="font-serif-gelasio text-sm sm:text-base text-[#FFFFFF] leading-relaxed italic">
                {current.previewBody}
              </p>
              <div className="pt-3 border-t border-[#A78BFA]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <span className="text-[#B8AED8]">{current.previewFooter}</span>
                <a
                  href="https://dayscore.ai.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#DDD6FE] hover:text-[#FFFFFF] inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Open BaBU.DayScore</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
