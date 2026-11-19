import React from "react";
import { ArrowRight } from "lucide-react";

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Write Your Day",
      body: "Use natural language, bullet points, or brief evening notes. BaBU reads everything—from deep study and workouts to unexpected delays—without rigid templates.",
      sampleLabel: "Input",
      sampleContent:
        "\"Studied 3 hours, walked outside, got sidetracked by videos for an hour before wrapping up.\"",
      darkSample: false,
    },
    {
      num: "02",
      title: "Get Your DayScore",
      body: "Receive one calibrated score from 0 to 100 that evaluates the whole day together—highlighting a genuine strength and pinpointing where focus drifted.",
      sampleLabel: "Score · Strong Day",
      sampleContent: "78 / 100",
      darkSample: false,
    },
    {
      num: "03",
      title: "Tomorrow's Challenge",
      body: "Walk away with one realistic, achievable adjustment tailored specifically to your day so momentum compounds naturally without burnout.",
      sampleLabel: "Next Step",
      sampleContent: "\"Start morning revision 15 minutes earlier\"",
      darkSample: true,
    },
  ];

  return (
    <section id="how-it-works" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E4DACA] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
              Daily Routine
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241F1A] tracking-tight">
              Three minutes for clear perspective
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#544C41] max-w-md leading-relaxed">
            Your AI reflection partner reads between the lines to give you calm, honest clarity before you rest.
          </p>
        </div>

        {/* 3-Step Progression */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#FFFFFF]/95 rounded-2xl p-7 border border-[#E4DACA] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="font-serif-gelasio text-4xl font-bold text-[#D5C7B2] block leading-none tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-serif-gelasio font-bold text-2xl text-[#241F1A]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#544C41] leading-relaxed">
                  {step.body}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl text-xs leading-relaxed ${
                  step.darkSample
                    ? "bg-[#241F1A] text-[#FAF7F2]"
                    : "bg-[#FAF7F2] border border-[#EDE5D8] text-[#3A332A]"
                }`}
              >
                <span
                  className={`block text-[11px] font-medium mb-1 ${
                    step.darkSample ? "text-[#DFCFAF]" : "text-[#665D50]"
                  }`}
                >
                  {step.sampleLabel}
                </span>
                <span
                  className={
                    step.num === "02"
                      ? "font-serif-gelasio text-base font-bold tabular-nums text-[#241F1A]"
                      : "italic"
                  }
                >
                  {step.sampleContent}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Action Link */}
        <div className="pt-2 flex justify-center md:justify-start">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#241F1A] hover:text-[#9E7447] underline underline-offset-4 transition-colors"
          >
            <span>Test this three-step loop in the live sandbox below</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
