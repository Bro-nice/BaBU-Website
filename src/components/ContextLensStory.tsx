import React, { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { soundFx } from "../utils/soundFx";

interface DilemmaScenario {
  id: string;
  label: string;
  journalNote: string;
  checklistView: {
    verdict: string;
    items: { text: string; done: boolean }[];
    blindSpot: string;
  };
  dayScoreView: {
    verdict: string;
    principle: string;
    insight: string;
  };
}

const SCENARIOS: DilemmaScenario[] = [
  {
    id: "circumstance",
    label: "Family Emergency",
    journalNote:
      "\"Planned to study 5 hours today, but had to drive a sick family member to the clinic and wait most of the afternoon. Got 30 minutes of reading done at night.\"",
    checklistView: {
      verdict: "1 / 4 Completed · Streak Broken",
      items: [
        { text: "Study 5 hours", done: false },
        { text: "Evening workout", done: false },
        { text: "Clear inbox", done: false },
        { text: "Read 30 minutes", done: true },
      ],
      blindSpot:
        "Mechanical trackers record a red failure because they cannot understand why your plan changed.",
    },
    dayScoreView: {
      verdict: "Context-Protected",
      principle: "Separates Circumstantial Difficulty from Avoidance",
      insight:
        "BaBU.DayScore never harshly punishes emergencies outside your control. Stepping up for family while still salvaging quiet reading shows composure and genuine effort.",
    },
  },
  {
    id: "rest",
    label: "Necessary Rest",
    journalNote:
      "\"Worked nonstop all week and felt completely drained. Slept 8.5 hours, walked outside without my phone, and watched a movie guilt-free.\"",
    checklistView: {
      verdict: "0 / 3 Targets Hit",
      items: [
        { text: "Ship extra sprint task", done: false },
        { text: "2 hours side study", done: false },
        { text: "Outreach", done: false },
      ],
      blindSpot:
        "Task apps treat restorative sleep and healthy downtime as zero progress.",
    },
    dayScoreView: {
      verdict: "Healthy Balance Honored",
      principle: "Never Punishes Necessary Rest or Healthy Entertainment",
      insight:
        "Sustainable growth depends on recovery. Sleeping properly and enjoying intentional downtime protects your momentum rather than penalizing it.",
    },
  },
  {
    id: "mixed",
    label: "10-Hour Exhaustion",
    journalNote:
      "\"Forced myself to study 10 hours straight while avoiding the toughest assignment I actually needed to finish, slept 4 hours, and felt burned out.\"",
    checklistView: {
      verdict: "100% Study Timer Hit",
      items: [
        { text: "Log 10h desk time", done: true },
        { text: "Zero entertainment", done: true },
      ],
      blindSpot:
        "Counting hours or activities blindly rewards exhaustion and subtle avoidance.",
    },
    dayScoreView: {
      verdict: "Looks Deeper Than Hours",
      principle: "Weighs Intentionality, Priorities & Sleep Together",
      insight:
        "BaBU.DayScore does not award a perfect score simply because you studied. It recognizes avoided priorities and severe sleep loss to guide sustainable pacing.",
    },
  },
];

export const ContextLensStory: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [lensMode, setLensMode] = useState<"checklist" | "dayscore">(
    "dayscore"
  );
  const [showFairnessNote, setShowFairnessNote] = useState(false);

  const scenario = SCENARIOS[scenarioIdx];

  return (
    <section
      id="context-lens"
      className="relative z-10 py-24 sm:py-32 bg-[#F6F3FF] text-[#1B1433] border-y border-[#DFD6FA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#DFD6FA] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#6D4AD6] block">
              01. Context Lens
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1433] tracking-tight leading-tight">
              Why checklists miss the truth of a day
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4C416E] max-w-md leading-relaxed">
            Compare a rigid habit tracker against BaBU.DayScore across real human situations.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFx.playStep();
                  setScenarioIdx(idx);
                }}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  scenarioIdx === idx
                    ? "bg-[#1B1433] text-[#F6F3FF] border-[#1B1433]"
                    : "bg-[#FFFFFF] text-[#4C416E] border-[#DFD6FA] hover:border-[#7C5CE0] hover:text-[#1B1433]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="inline-flex p-1 bg-[#EAE2FC] rounded-xl border border-[#D4C7F7] self-start md:self-auto"
            role="tablist"
            aria-label="Comparison lens mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={lensMode === "checklist"}
              onClick={() => {
                soundFx.playStep();
                setLensMode("checklist");
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                lensMode === "checklist"
                  ? "bg-[#FFFFFF] text-[#1B1433]"
                  : "text-[#4C416E] hover:text-[#1B1433]"
              }`}
            >
              Mechanical Checklist
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={lensMode === "dayscore"}
              onClick={() => {
                soundFx.playStep();
                setLensMode("dayscore");
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                lensMode === "dayscore"
                  ? "bg-[#6D4AD6] text-[#FFFFFF]"
                  : "text-[#4C416E] hover:text-[#1B1433]"
              }`}
            >
              BaBU.DayScore Lens
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#DFD6FA] p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold text-[#6D4AD6] block">
                Your Words
              </span>
              <h3 className="font-serif-gelasio text-2xl font-bold text-[#1B1433]">
                {scenario.label}
              </h3>
              <p className="font-serif-gelasio text-base text-[#362C54] leading-relaxed italic">
                {scenario.journalNote}
              </p>
            </div>
            <p className="text-xs text-[#6E638E] pt-4 border-t border-[#EDE6FF]">
              Both lenses evaluate the exact same day.
            </p>
          </div>

          <div
            className={`lg:col-span-7 rounded-2xl border p-7 sm:p-9 flex flex-col justify-between space-y-6 transition-colors duration-200 ${
              lensMode === "dayscore"
                ? "bg-[#17102E] text-[#F5F2FF] border-[#7C5CE0]/35"
                : "bg-[#FFFFFF] text-[#1B1433] border-[#DFD6FA]"
            }`}
          >
            {lensMode === "checklist" ? (
              <>
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#9F1239]">
                      Checklist Verdict
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#9F1239]">
                      {scenario.checklistView.verdict}
                    </span>
                  </div>

                  <div className="divide-y divide-[#F1ECFA]">
                    {scenario.checklistView.items.map((item) => (
                      <div
                        key={item.text}
                        className="py-3 flex items-center justify-between text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          {item.done ? (
                            <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#BE123C]" />
                          )}
                          <span
                            className={
                              item.done
                                ? "text-[#1B1433]"
                                : "text-[#6E638E] line-through"
                            }
                          >
                            {item.text}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-xs text-[#6E638E]">
                          {item.done ? "Done" : "Missed"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F1ECFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#5E5282] leading-relaxed">
                    {scenario.checklistView.blindSpot}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playDiscover();
                      setLensMode("dayscore");
                    }}
                    className="shrink-0 min-h-[38px] px-4 py-2 rounded-lg text-xs font-semibold bg-[#6D4AD6] text-[#FFFFFF] hover:bg-[#5B3FD1] transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Switch to BaBU.DayScore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#C4B5FD]">
                      BaBU.DayScore Lens
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-[#DDD6FE]">
                      {scenario.dayScoreView.verdict}
                    </span>
                  </div>

                  <h3 className="font-serif-gelasio text-2xl font-bold text-[#FFFFFF] leading-snug">
                    {scenario.dayScoreView.principle}
                  </h3>

                  <p className="text-sm sm:text-base text-[#D3CAEE] leading-relaxed">
                    {scenario.dayScoreView.insight}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#A78BFA]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playStep();
                      setShowFairnessNote((prev) => !prev);
                    }}
                    className="text-left font-medium text-[#C4B5FD] hover:text-[#FFFFFF] underline underline-offset-4 cursor-pointer"
                  >
                    {showFairnessNote
                      ? "Hide fairness principle"
                      : "Read the fairness principle"}
                  </button>

                  <a
                    href="https://dayscore.ai.studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#DDD6FE] hover:text-[#FFFFFF] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Try in BaBU.DayScore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {showFairnessNote && (
                  <p className="text-xs text-[#C4B8E8] pt-2 leading-relaxed">
                    A lower score is simply honest context about one 24-hour snapshot—never a verdict on your character or worth.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
