import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { soundFx } from "../utils/soundFx";

const DIMENSIONS = [
  {
    name: "Productivity",
    angle: 0,
    question: "Did you make meaningful progress toward important goals?",
    nuance:
      "Values real substance over busywork—checking trivial tasks never outranks moving a meaningful priority forward.",
  },
  {
    name: "Consistency",
    angle: 45,
    question: "Did you follow through on what you intended?",
    nuance:
      "Honors steady showing up across shifting weeks without demanding mechanical perfection.",
  },
  {
    name: "Effort",
    angle: 90,
    question: "How much genuine effort did you show given your circumstances?",
    nuance:
      "Ninety focused minutes on an exhausting day can represent deeper commitment than an effortless afternoon.",
  },
  {
    name: "Discipline",
    angle: 135,
    question: "Did you manage impulses and digital distractions reasonably well?",
    nuance:
      "Highlights behaviors honestly so you can adjust—never labeling your identity.",
  },
  {
    name: "Time Usage",
    angle: 180,
    question: "Was your time used with conscious intention?",
    nuance:
      "Separates intentional leisure from hours lost to unplanned autopilot scrolling.",
  },
  {
    name: "Growth",
    angle: 225,
    question: "Did you learn, reflect, or refine a skill today?",
    nuance:
      "Captures curiosity, practice, and honest reflection alongside formal output.",
  },
  {
    name: "Healthy Balance",
    angle: 270,
    question: "Did the day include appropriate sleep, movement, and rest?",
    nuance:
      "Restorative sleep and physical care anchor sustainable performance.",
  },
  {
    name: "Growth Mindset",
    angle: 315,
    question: "Did you own setbacks honestly and look toward tomorrow?",
    nuance:
      "Acknowledging friction cleanly opens the door to realistic improvement.",
  },
];

const TIER_SPECTRUM = [
  {
    range: "90–100",
    sample: 93,
    emoji: "🔥",
    label: "Exceptional Day",
    summary:
      "Rare alignment of consistency, meaningful progress, discipline, and restorative balance.",
  },
  {
    range: "75–89",
    sample: 82,
    emoji: "😄",
    label: "Strong Day",
    summary:
      "Substantial progress and healthy habits, paired with small areas to refine tomorrow.",
  },
  {
    range: "60–74",
    sample: 68,
    emoji: "🙂",
    label: "Decent Day",
    summary:
      "Meaningful accomplishments alongside noticeable inconsistency or unexpected headwinds.",
  },
  {
    range: "40–59",
    sample: 49,
    emoji: "🌱",
    label: "Weak Day",
    summary:
      "Limited progress or heavy distraction, framed calmly as reversible patterns—never failure.",
  },
  {
    range: "0–39",
    sample: 32,
    emoji: "💪",
    label: "Very Difficult Day",
    summary:
      "Heavy avoidance or overwhelming obstacles—met with encouragement and a grounded reset.",
  },
];

export const ConstellationSection: React.FC = () => {
  const [selectedDimIdx, setSelectedDimIdx] = useState(0);
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);
  const [showCoreNote, setShowCoreNote] = useState(false);

  const activeDim = DIMENSIONS[selectedDimIdx];
  const activeTier = TIER_SPECTRUM[selectedTierIdx];

  return (
    <section
      id="constellation"
      className="relative z-10 py-24 sm:py-32 bg-[#0E0A1D]/92 text-[#F5F2FF]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#A78BFA]/15 pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#C4B5FD] block">
              02. Eight Dimensions
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F4FF] tracking-tight leading-tight">
              Evaluated as one complete day
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B8AED8] max-w-md leading-relaxed">
            BaBU.DayScore never scores tasks one by one. Select any dimension to see how your narrative is understood.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Minimalist Orbital Wheel + Clean Text Index */}
          <div className="lg:col-span-7 bg-[#151029]/90 rounded-2xl border border-[#A78BFA]/18 p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 260 260"
                  className="w-56 h-56 sm:w-60 sm:h-60 select-none"
                  role="img"
                  aria-label="Interactive eight-dimension BaBU.DayScore orbital ring"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="94"
                    fill="none"
                    stroke="rgba(167, 139, 250, 0.2)"
                    strokeWidth="1.25"
                    strokeDasharray="5 7"
                    className="animate-orbit-dash"
                  />

                  {DIMENSIONS.map((dim, idx) => {
                    const rad = ((dim.angle - 90) * Math.PI) / 180;
                    const nx = 130 + Math.cos(rad) * 94;
                    const ny = 130 + Math.sin(rad) * 94;
                    const isSelected = idx === selectedDimIdx;
                    return (
                      <line
                        key={`line-${dim.name}`}
                        x1="130"
                        y1="130"
                        x2={nx}
                        y2={ny}
                        stroke={
                          isSelected
                            ? "#C4B5FD"
                            : "rgba(167, 139, 250, 0.14)"
                        }
                        strokeWidth={isSelected ? 1.75 : 1}
                      />
                    );
                  })}

                  {/* Clickable Center Core */}
                  <g
                    onClick={() => {
                      soundFx.playDiscover();
                      setShowCoreNote((prev) => !prev);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        soundFx.playDiscover();
                        setShowCoreNote((prev) => !prev);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label="Toggle BaBU.DayScore core note"
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r="33"
                      fill={showCoreNote ? "#7C5CE0" : "#1D1636"}
                      stroke="#C4B5FD"
                      strokeWidth="1.75"
                    />
                    <text
                      x="130"
                      y="134"
                      textAnchor="middle"
                      fill="#F7F4FF"
                      className="font-serif-gelasio text-[13px] font-bold pointer-events-none"
                    >
                      0–100
                    </text>
                  </g>

                  {DIMENSIONS.map((dim, idx) => {
                    const rad = ((dim.angle - 90) * Math.PI) / 180;
                    const nx = 130 + Math.cos(rad) * 94;
                    const ny = 130 + Math.sin(rad) * 94;
                    const isSelected = idx === selectedDimIdx;
                    return (
                      <g
                        key={dim.name}
                        onClick={() => {
                          soundFx.playStep();
                          setSelectedDimIdx(idx);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            soundFx.playStep();
                            setSelectedDimIdx(idx);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Select ${dim.name}`}
                        className="cursor-pointer focus:outline-none"
                      >
                        {isSelected && (
                          <circle
                            cx={nx}
                            cy={ny}
                            r="16"
                            fill="rgba(167, 139, 250, 0.2)"
                          />
                        )}
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isSelected ? 10 : 7}
                          fill={isSelected ? "#F5F2FF" : "#251C44"}
                          stroke={isSelected ? "#7C5CE0" : "#A78BFA"}
                          strokeWidth="1.75"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Dimension Detail + Clean 2-col Selector */}
              <div className="md:col-span-6 space-y-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-[#C4B5FD] block">
                    Active Dimension
                  </span>
                  <h3 className="font-serif-gelasio text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                    {activeDim.name}
                  </h3>
                  <p className="text-sm text-[#DDD6FE] leading-relaxed">
                    {activeDim.question}
                  </p>
                  <p className="text-xs text-[#B8AED8] leading-relaxed">
                    {activeDim.nuance}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-3 border-t border-[#A78BFA]/12">
                  {DIMENSIONS.map((dim, idx) => (
                    <button
                      key={dim.name}
                      type="button"
                      onClick={() => {
                        soundFx.playStep();
                        setSelectedDimIdx(idx);
                      }}
                      className={`text-left py-1 text-xs transition-colors cursor-pointer whitespace-nowrap ${
                        idx === selectedDimIdx
                          ? "text-[#FFFFFF] font-semibold underline underline-offset-4 decoration-[#A78BFA]"
                          : "text-[#A79BC8] hover:text-[#F5F2FF]"
                      }`}
                    >
                      {dim.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {showCoreNote && (
              <p className="text-xs text-[#D3CAEE] pt-4 border-t border-[#A78BFA]/12 leading-relaxed">
                Designed by Aarogya Parajuli so daily reflection reads like calm, honest coaching—never a cold grading rubric.
              </p>
            )}
          </div>

          {/* Right: Minimal Score Spectrum Explorer */}
          <div className="lg:col-span-5 bg-[#151029]/90 rounded-2xl border border-[#A78BFA]/18 p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#C4B5FD]">
                  Score Spectrum
                </span>
                <span className="font-mono-tabular text-xs text-[#A79BC8]">
                  0 – 100
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1 p-1 bg-[#0E0A1D] rounded-xl border border-[#A78BFA]/15">
                {TIER_SPECTRUM.map((tier, idx) => (
                  <button
                    key={tier.range}
                    type="button"
                    onClick={() => {
                      soundFx.playStep();
                      setSelectedTierIdx(idx);
                    }}
                    className={`py-2 px-1 rounded-lg text-[11px] font-mono-tabular font-semibold transition-colors cursor-pointer ${
                      idx === selectedTierIdx
                        ? "bg-[#7C5CE0] text-[#FFFFFF]"
                        : "text-[#B8AED8] hover:text-[#FFFFFF]"
                    }`}
                  >
                    {tier.range}
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-[#0E0A1D] border border-[#A78BFA]/18 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono-tabular text-xs text-[#C4B5FD] block">
                      {activeTier.range}
                    </span>
                    <h4 className="font-serif-gelasio text-xl font-bold text-[#F7F4FF] mt-0.5">
                      {activeTier.label}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 font-serif-gelasio text-3xl font-bold text-[#FFFFFF] tabular-nums">
                    <span>{activeTier.sample}</span>
                    <span
                      role="img"
                      aria-label={activeTier.label}
                      className="text-2xl"
                    >
                      {activeTier.emoji}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#D3CAEE] leading-relaxed">
                  {activeTier.summary}
                </p>

                <p className="font-serif-gelasio text-xs italic text-[#C4B5FD] pt-3 border-t border-[#A78BFA]/12">
                  "This is where you are today. You can improve from here."
                </p>
              </div>
            </div>

            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-5 py-3 rounded-xl text-xs font-semibold bg-[#F5F2FF] text-[#120E22] hover:bg-[#DDD6FE] transition-colors flex items-center justify-center gap-2"
            >
              <span>Open BaBU.DayScore</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#5B3FD1]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
