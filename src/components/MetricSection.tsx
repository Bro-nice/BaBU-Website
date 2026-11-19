import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const MetricSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dimensions" | "tiers">("dimensions");

  const dimensions = [
    { title: "Productivity", desc: "Meaningful progress toward important responsibilities and goals." },
    { title: "Consistency", desc: "Following through on commitments and keeping active promises." },
    { title: "Genuine Effort", desc: "Hard work demonstrated relative to unique daily obstacles." },
    { title: "Discipline", desc: "Managing impulses, scrolling urges, and distractions." },
    { title: "Time Usage", desc: "Intentionality of hours spent across tasks, study, and leisure." },
    { title: "Growth", desc: "Active learning, skills refinement, reflection, and adaptation." },
    { title: "Healthy Balance", desc: "Rest, physical activity, nutrition, and mental rejuvenation." },
    { title: "Growth Mindset", desc: "Owning setbacks and turning friction into stepping stones." },
  ];

  const tiers = [
    {
      range: "90–100",
      label: "Exceptional Day",
      barWidth: "96%",
      accent: "bg-[#241F1A]",
      desc: "Superb consistency, high discipline, deep intentionality, and proper recovery.",
    },
    {
      range: "75–89",
      label: "Strong Day",
      barWidth: "82%",
      accent: "bg-[#9E7447]",
      desc: "Substantial progress and healthy momentum, with modest room for polish.",
    },
    {
      range: "60–74",
      label: "Decent Day",
      barWidth: "67%",
      accent: "bg-[#B69168]",
      desc: "Accomplished key tasks, though paired with noticeable distraction or delay.",
    },
    {
      range: "40–59",
      label: "Weak Day",
      barWidth: "48%",
      accent: "bg-[#C7B299]",
      desc: "Limited intentional progress or significant avoidance; clear recovery paths ahead.",
    },
    {
      range: "0–39",
      label: "Very Difficult Day",
      barWidth: "24%",
      accent: "bg-[#DFD4C1]",
      desc: "Severe inconsistency or overwhelming obstacles. Zero judgment—fresh start tomorrow.",
    },
  ];

  const principles = [
    {
      title: "Reads between the lines",
      body: "Goes deeper than keyword counting—distinguishing studying through exhaustion from casual procrastination.",
    },
    {
      title: "Spots subtle blind spots",
      body: "Reveals hidden drains over time, from late-afternoon energy slumps to morning phone placement.",
    },
    {
      title: "Rewards effort, not perfection",
      body: "Rest is honored, resilience under adversity is respected, and punitive grading is never used.",
    },
  ];

  return (
    <section
      id="metric"
      className="relative z-10 py-20 sm:py-28 bg-[#F2ECE1]/80 backdrop-blur-[2px] border-y border-[#E4DACA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
            Holistic Intelligence
          </span>
          <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241F1A] tracking-tight">
            Your Personal Growth Metric
          </h2>
          <p className="text-sm sm:text-base text-[#544C41] leading-relaxed">
            Unlike rigid task checklists, DayScore synthesizes the complete narrative of your day to measure what genuinely matters.
          </p>
        </div>

        {/* 3 Top-Rule Editorial Principles (Distinct from Card Grids) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {principles.map((p, i) => (
            <div
              key={p.title}
              className={`pt-5 border-t-2 ${
                i === 0 ? "border-[#241F1A]" : "border-[#C7B299]"
              } space-y-2.5`}
            >
              <h3 className="font-serif-gelasio font-bold text-xl text-[#241F1A]">
                {p.title}
              </h3>
              <p className="text-sm text-[#544C41] leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Interactive Score Engine Breakdown */}
        <div className="bg-[#FFFFFF]/95 rounded-2xl border border-[#E4DACA] p-6 sm:p-10 shadow-xs space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EDE5D8] pb-6">
            <div className="space-y-1">
              <h3 className="font-serif-gelasio font-bold text-2xl text-[#241F1A]">
                Behind the Score Engine
              </h3>
              <p className="text-xs sm:text-sm text-[#544C41]">
                Evaluated as one unified 24-hour cycle, calibrated from 0 to 100.
              </p>
            </div>

            <div
              className="inline-flex p-1 bg-[#F2ECE1] rounded-xl border border-[#E4DACA] self-start sm:self-auto"
              role="tablist"
              aria-label="Score engine breakdown"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "dimensions"}
                onClick={() => setActiveTab("dimensions")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === "dimensions"
                    ? "bg-[#241F1A] text-[#FAF7F2] shadow-2xs"
                    : "text-[#544C41] hover:text-[#241F1A]"
                }`}
              >
                8 Dimensions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "tiers"}
                onClick={() => setActiveTab("tiers")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === "tiers"
                    ? "bg-[#241F1A] text-[#FAF7F2] shadow-2xs"
                    : "text-[#544C41] hover:text-[#241F1A]"
                }`}
              >
                Scoring Tiers
              </button>
            </div>
          </div>

          {activeTab === "dimensions" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dimensions.map((dim) => (
                <div
                  key={dim.title}
                  className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EDE5D8] space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9E7447] shrink-0" />
                    <h4 className="font-semibold text-xs text-[#241F1A]">
                      {dim.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#544C41] leading-relaxed">
                    {dim.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#EDE5D8]">
              {tiers.map((tier) => (
                <div
                  key={tier.range}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-4 min-w-[240px]">
                    <span className="font-mono-tabular text-sm font-semibold text-[#241F1A] w-16 shrink-0">
                      {tier.range}
                    </span>
                    <div className="flex-1 max-w-[110px] h-2 bg-[#F2ECE1] rounded-full overflow-hidden hidden sm:block">
                      <div
                        className={`h-full rounded-full ${tier.accent}`}
                        style={{ width: tier.barWidth }}
                      />
                    </div>
                    <span className="font-serif-gelasio font-bold text-[#241F1A] text-sm whitespace-nowrap">
                      {tier.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#544C41] md:text-right max-w-lg leading-relaxed">
                    {tier.desc}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
