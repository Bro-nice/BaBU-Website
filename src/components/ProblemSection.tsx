import React from "react";

export const ProblemSection: React.FC = () => {
  const frictionPoints = [
    {
      index: "01",
      tag: "No Feedback Loop",
      title: "You journal, yet patterns stay invisible",
      body: "Pouring thoughts into a blank notebook creates a stack of unreviewed entries. Without thoughtful synthesis, subtle energy leaks and recurring triggers quietly repeat week after week.",
    },
    {
      index: "02",
      tag: "Zero Context Awareness",
      title: "Habit checklists treat humans like machines",
      body: "Rigid streak apps give you a cold zero if an unexpected family obligation or illness disrupts your schedule. That mechanical grading creates guilt instead of durable resilience.",
    },
    {
      index: "03",
      tag: "Missing Guidance",
      title: "Raw tracking offers no concrete next step",
      body: "Knowing you scrolled for two hours doesn't tell you how to restructure tomorrow morning. Real progress needs a calm, non-judgmental mentor that translates reflection into one realistic adjustment.",
    },
  ];

  return (
    <section
      id="problem"
      className="relative z-10 py-20 sm:py-28 bg-[#F2ECE1]/80 backdrop-blur-[2px] border-y border-[#E4DACA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Thesis */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
              The Reality Check
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl font-bold text-[#241F1A] tracking-tight leading-tight">
              Why existing reflection tools leave potential untapped
            </h2>
            <p className="text-sm sm:text-base text-[#544C41] leading-relaxed">
              Most students and builders genuinely want to improve, yet rigid trackers reduce nuanced human days into binary pass-or-fail checkboxes.
            </p>
          </div>

          {/* Right Editorial Numbered List */}
          <div className="lg:col-span-7 bg-[#FFFFFF]/95 rounded-2xl border border-[#E4DACA] divide-y divide-[#EDE5D8] px-6 sm:px-8">
            {frictionPoints.map((item) => (
              <div key={item.index} className="py-7 sm:py-8 space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tabular text-xs font-semibold text-[#9E7447]">
                    {item.index}. {item.tag}
                  </span>
                </div>
                <h3 className="font-serif-gelasio font-bold text-xl sm:text-2xl text-[#241F1A] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#544C41] leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
