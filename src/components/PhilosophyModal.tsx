import React, { useEffect } from "react";
import { X, CheckCircle, Heart, Scale, Compass, Layers } from "lucide-react";

interface PhilosophyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhilosophyModal: React.FC<PhilosophyModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const dimensions = [
    {
      name: "Productivity",
      desc: "Did you make meaningful progress toward important goals?",
    },
    {
      name: "Consistency",
      desc: "Did you follow through on your intentions?",
    },
    {
      name: "Effort",
      desc: "How much genuine effort did you demonstrate relative to circumstances?",
    },
    {
      name: "Discipline",
      desc: "Did you manage distractions and impulses reasonably well?",
    },
    {
      name: "Time Usage",
      desc: "Was time spent with conscious intention?",
    },
    {
      name: "Growth",
      desc: "Did you learn, reflect, or push your boundaries?",
    },
    {
      name: "Healthy Balance",
      desc: "Did the day include restorative sleep, movement, and wellbeing?",
    },
    {
      name: "Growth Mindset",
      desc: "Did you acknowledge mistakes honestly and seek to improve?",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="How DayScore AI Evaluates Your Day"
    >
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div
          className="fixed inset-0 bg-[#241F1A]/50 backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />

        <div className="relative bg-[#FAF7F2] rounded-2xl border border-[#E4DACA] shadow-2xl max-w-2xl w-full p-6 sm:p-8 z-10 text-[#3A332A]">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4DACA]">
            <div>
              <span className="text-xs font-semibold text-[#9E7447] block mb-1">
                Evaluation Framework
              </span>
              <h3 className="font-serif-gelasio text-xl sm:text-2xl font-bold text-[#241F1A]">
                How DayScore AI Evaluates Your Day
              </h3>
              <p className="text-xs sm:text-sm text-[#544C41] mt-1">
                A sustainable, fair, and supportive framework for realistic self-improvement.
              </p>
            </div>

            <button
              type="button"
              id="btn-close-philosophy"
              onClick={onClose}
              aria-label="Close philosophy modal"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#544C41] hover:text-[#241F1A] hover:bg-[#F2ECE1] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-6 max-h-[68vh] overflow-y-auto pr-1 text-sm">
            {/* Core Principle */}
            <div className="p-5 rounded-xl bg-[#F2ECE1] border border-[#E4DACA]">
              <h4 className="font-semibold text-[#241F1A] flex items-center gap-2 text-xs tracking-wide">
                <Compass className="w-4 h-4 text-[#9E7447]" />
                <span>The Fundamental Evaluation Principle</span>
              </h4>
              <p className="text-xs sm:text-sm text-[#3A332A] mt-2 leading-relaxed">
                DayScore AI evaluates your day based on the relationship between your{" "}
                <strong>
                  responsibilities, intentions, effort, behavior, circumstances, and personal growth
                </strong>
                . It evaluates the day as <strong>one complete unit</strong> rather than mechanically adding up tasks or arbitrarily punishing rest.
              </p>
            </div>

            {/* Context & Fairness */}
            <div className="space-y-3">
              <h4 className="font-serif-gelasio font-bold text-[#241F1A] flex items-center gap-2 text-base">
                <Scale className="w-4 h-4 text-[#9E7447]" />
                <span>Fairness & Context Matters</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E4DACA]">
                  <span className="font-semibold text-[#241F1A] block mb-1">
                    Deliberate Avoidance
                  </span>
                  <p className="text-[#544C41] leading-relaxed">
                    Knowing an exam or deadline is due tomorrow while choosing to scroll social media for hours instead. This reflects honestly in your score.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E4DACA]">
                  <span className="font-semibold text-[#241F1A] block mb-1">
                    Circumstantial Difficulty
                  </span>
                  <p className="text-[#544C41] leading-relaxed">
                    Caring for a sick family member, handling sudden emergencies, or acute fatigue. You are never harshly penalized for events outside your control.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E4DACA]">
                  <span className="font-semibold text-[#241F1A] block mb-1">
                    Necessary Rest
                  </span>
                  <p className="text-[#544C41] leading-relaxed">
                    Sleeping 8 hours and taking restorative breaks is healthy human maintenance, never penalized as unproductive.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E4DACA]">
                  <span className="font-semibold text-[#241F1A] block mb-1">
                    Healthy Entertainment
                  </span>
                  <p className="text-[#544C41] leading-relaxed">
                    Relaxing with games, films, or hobbies in balance is a natural part of a sustainable routine.
                  </p>
                </div>
              </div>
            </div>

            {/* 8 Dimensions */}
            <div className="space-y-3">
              <h4 className="font-serif-gelasio font-bold text-[#241F1A] flex items-center gap-2 text-base">
                <Layers className="w-4 h-4 text-[#9E7447]" />
                <span>The 8 Evaluation Dimensions</span>
              </h4>
              <div className="divide-y divide-[#EDE5D8] bg-[#FFFFFF] rounded-xl border border-[#E4DACA] px-4">
                {dimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="flex items-start gap-2.5 py-3 text-xs"
                  >
                    <CheckCircle className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#241F1A]">
                        {dim.name}:
                      </span>{" "}
                      <span className="text-[#544C41]">{dim.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Zero-shame pledge */}
            <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E4DACA]">
              <h4 className="font-semibold text-[#241F1A] flex items-center gap-2 text-xs tracking-wide">
                <Heart className="w-4 h-4 text-[#BE123C]" />
                <span>Zero-Shame Promise</span>
              </h4>
              <p className="text-xs text-[#544C41] mt-2 leading-relaxed">
                DayScore AI never insults, shames, or emotionally punishes you. A lower score is simply honest information about one 24-hour cycle—never a judgment of your worth. Every score communicates:{" "}
                <em className="text-[#241F1A]">
                  "This is where you are today. You can improve from here."
                </em>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4DACA] flex justify-end">
            <button
              type="button"
              id="btn-got-it-philosophy"
              onClick={onClose}
              className="min-h-[42px] px-6 py-2.5 rounded-xl text-xs font-semibold text-[#FAF7F2] bg-[#241F1A] hover:bg-[#9E7447] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
