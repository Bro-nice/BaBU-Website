import React from "react";
import { TrendingUp, HeartPulse, Route, Gift, Zap, Compass } from "lucide-react";

export const EvolvesAndCommunitySection: React.FC = () => {
  const mentorshipItems = [
    {
      icon: TrendingUp,
      title: "Real-Time Coaching",
      body: "Adapts to your pace and energy across seasons—whether ramping up for exams or recovering from exhaustion.",
    },
    {
      icon: HeartPulse,
      title: "Academic + Mental Health",
      body: "Sustainable achievement requires restorative sleep, physical movement, emotional clarity, and self-compassion.",
    },
    {
      icon: Route,
      title: "Adaptive Growth Paths",
      body: "As your semesters and priorities shift, BaBU adjusts tomorrow's challenges to match your real commitments.",
    },
  ];

  const communityHighlights = [
    {
      icon: Gift,
      title: "Free Forever",
      body: "No credit card or paywall—open access to honest daily reflection.",
    },
    {
      icon: Zap,
      title: "Zero Friction",
      body: "Write naturally in under three minutes at dayscore.ai.studio.",
    },
    {
      icon: Compass,
      title: "Context-First Engine",
      body: "Evaluates effort, intent, and obstacles—not mechanical checklists.",
    },
  ];

  return (
    <section className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Adaptive Mentorship */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
              Adaptive Mentorship
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl font-bold text-[#241F1A] tracking-tight">
              An AI mentor that grows alongside you
            </h2>
            <p className="text-sm sm:text-base text-[#544C41] leading-relaxed">
              Static journaling prompts repeat the same stale questions. BaBU shifts its guidance as your life, workload, and goals evolve.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {mentorshipItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FFFFFF]/95 rounded-2xl p-6 border border-[#E4DACA] space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FAF7F2] border border-[#EDE5D8] flex items-center justify-center text-[#9E7447]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif-gelasio font-bold text-lg text-[#241F1A]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#544C41] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Community Guarantee Strip */}
        <div className="bg-[#FFFFFF]/95 rounded-2xl border border-[#E4DACA] p-7 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EDE5D8] pb-6">
            <div className="space-y-1.5">
              <h3 className="font-serif-gelasio text-2xl sm:text-3xl font-bold text-[#241F1A]">
                Built for students and lifelong learners
              </h3>
              <p className="text-sm text-[#544C41]">
                Thousands of learners use daily reflection to build steadier focus and kinder self-accountability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF7F2] border border-[#EDE5D8] flex items-center justify-center shrink-0 text-[#9E7447]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif-gelasio font-bold text-base text-[#241F1A]">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#544C41] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
