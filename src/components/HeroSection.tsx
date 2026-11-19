import React, { useState } from "react";
import { ArrowRight, ExternalLink, Target, ShieldCheck } from "lucide-react";

interface PreviewScenario {
  id: string;
  label: string;
  dateLabel: string;
  score: number;
  emoji: string;
  tier: string;
  title: string;
  excerpt: string;
  strength: string;
  challenge: string;
  bars: { label: string; value: number }[];
}

const PREVIEW_SCENARIOS: PreviewScenario[] = [
  {
    id: "study",
    label: "Study & Balance",
    dateLabel: "Sample Reflection · Tuesday",
    score: 84,
    emoji: "😄",
    tier: "Strong Day",
    title: "Focused Deep Work with Restorative Recovery",
    excerpt:
      "Finished 3.5 hrs of organic chem, went for a 25-min walk, cooked dinner, and put my phone away before midnight.",
    strength: "Protected morning focus before opening social apps.",
    challenge: "Start the hardest practice set 15 minutes earlier tomorrow.",
    bars: [
      { label: "Intentionality", value: 88 },
      { label: "Discipline", value: 80 },
      { label: "Wellbeing", value: 86 },
    ],
  },
  {
    id: "recovery",
    label: "High Adversity",
    dateLabel: "Sample Reflection · Friday",
    score: 72,
    emoji: "🙂",
    tier: "Decent Day",
    title: "Resilient Effort Through Unexpected Circumstances",
    excerpt:
      "Had to take my mother to the clinic for 4 hours. Missed the gym, but still sent my project update and slept early.",
    strength: "Showed up for family without spiraling into guilt.",
    challenge: "Take a 20-minute morning walk to reset your baseline energy.",
    bars: [
      { label: "Intentionality", value: 76 },
      { label: "Effort vs. Load", value: 85 },
      { label: "Wellbeing", value: 64 },
    ],
  },
];

export const HeroSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const scenario = PREVIEW_SCENARIOS[activeIdx];

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scenario.score / 100) * circumference;

  return (
    <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Proposition (7 cols) */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#665D50]">
              <span className="text-[#9E7447] font-semibold">
                BaBU Daily Reflection Companion
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Created by <strong className="text-[#241F1A] font-semibold">Aarogya Parajuli</strong>
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif-gelasio text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#241F1A] leading-[1.08]">
                Reflect honestly. Score the whole day. Grow steadily.
              </h1>
              <p className="text-base sm:text-lg text-[#544C41] max-w-xl leading-relaxed">
                Turn unfiltered evening thoughts into clear, supportive self-improvement. BaBU evaluates your day as one complete unit—weighing effort, circumstances, rest, and discipline with zero judgment.
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
              <a
                href="#demo"
                className="min-h-[48px] px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#241F1A] text-[#FAF7F2] hover:bg-[#9E7447] transition-colors shadow-sm inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <span>Try Live Sandbox</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://dayscore.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#FFFFFF]/85 text-[#241F1A] hover:bg-[#F2ECE1] transition-colors border border-[#DFD4C1] inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Open dayscore.ai.studio</span>
                <ExternalLink className="w-4 h-4 text-[#9E7447]" />
              </a>
            </div>

            {/* Unboxed Metadata Guarantee Line */}
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#665D50]">
              <span>Free forever</span>
              <span aria-hidden="true">·</span>
              <span>Whole-context evaluation</span>
              <span aria-hidden="true">·</span>
              <span>Zero-shame coaching</span>
            </div>
          </div>

          {/* Right Column: Interactive Sample Evaluation Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF]/95 backdrop-blur-sm rounded-2xl border border-[#E4DACA] shadow-sm p-6 sm:p-7 space-y-5">
              {/* Interactive Scenario Switcher */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EDE5D8]">
                <span className="text-xs font-medium text-[#665D50]">
                  Live Preview
                </span>
                <div className="inline-flex p-1 bg-[#F2ECE1] rounded-lg border border-[#E4DACA]">
                  {PREVIEW_SCENARIOS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        activeIdx === idx
                          ? "bg-[#FFFFFF] text-[#241F1A] shadow-2xs"
                          : "text-[#665D50] hover:text-[#241F1A]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Score Ring & Title */}
              <div className="flex items-center gap-5">
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      stroke="#EDE5D8"
                      strokeWidth="7"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      stroke="#9E7447"
                      strokeWidth="7"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif-gelasio text-2xl font-bold text-[#241F1A] tabular-nums leading-none">
                      {scenario.score}
                    </span>
                    <span className="text-[10px] text-[#665D50] mt-0.5 tabular-nums">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#9E7447] font-semibold">
                    <span>{scenario.tier}</span>
                    <span aria-hidden="true">·</span>
                    <span role="img" aria-label="mood">
                      {scenario.emoji}
                    </span>
                  </div>
                  <h2 className="font-serif-gelasio font-bold text-base sm:text-lg text-[#241F1A] leading-snug">
                    {scenario.title}
                  </h2>
                  <p className="text-xs text-[#665D50]">
                    {scenario.dateLabel}
                  </p>
                </div>
              </div>

              {/* Journal Excerpt */}
              <p className="text-xs text-[#544C41] bg-[#FAF7F2] p-3.5 rounded-xl border border-[#EDE5D8] leading-relaxed italic">
                "{scenario.excerpt}"
              </p>

              {/* Contextual Signal Bars */}
              <div className="space-y-2.5 pt-1">
                {scenario.bars.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#544C41] font-medium">{bar.label}</span>
                      <span className="font-mono-tabular text-[#241F1A] font-medium">
                        {bar.value}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#EDE5D8] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9E7447] rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${bar.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Tomorrow's Challenge Preview */}
              <div className="pt-4 border-t border-[#EDE5D8] space-y-2">
                <div className="flex items-start gap-2.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <p className="text-[#3A332A]">
                    <strong className="font-semibold">Strength:</strong> {scenario.strength}
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-xs">
                  <Target className="w-4 h-4 text-[#9E7447] shrink-0 mt-0.5" />
                  <p className="text-[#3A332A]">
                    <strong className="font-semibold">Tomorrow:</strong> {scenario.challenge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
