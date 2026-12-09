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
      aria-label="How BaBU.DayScore Evaluates Your Day"
    >
      <div className="flex items-center justify-center min-h-screen px-4 py-8">
        <div
          className="fixed inset-0 bg-[#05030B]/70 backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />

        <div className="relative bg-[#151029] rounded-2xl border border-[#A78BFA]/25 shadow-2xl max-w-2xl w-full p-6 sm:p-8 z-10 text-[#F5F2FF]">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#A78BFA]/15">
            <div>
              <span className="text-xs font-semibold text-[#C4B5FD] block mb-1">
                Evaluation Guide
              </span>
              <h3 className="font-serif-gelasio text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                How BaBU.DayScore Evaluates Your Day
              </h3>
              <p className="text-xs sm:text-sm text-[#B8AED8] mt-1">
                A fair, context-aware framework for realistic daily self-improvement.
              </p>
            </div>

            <button
              type="button"
              id="btn-close-philosophy"
              onClick={onClose}
              aria-label="Close evaluation guide"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#B8AED8] hover:text-[#FFFFFF] hover:bg-[#231B42] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 space-y-6 max-h-[68vh] overflow-y-auto pr-1 text-sm">
            {/* Core Principle */}
            <div className="p-5 rounded-xl bg-[#0E0A1D] border border-[#A78BFA]/20">
              <h4 className="font-semibold text-[#FFFFFF] flex items-center gap-2 text-xs tracking-wide">
                <Compass className="w-4 h-4 text-[#C4B5FD]" />
                <span>The Fundamental Principle</span>
              </h4>
              <p className="text-xs sm:text-sm text-[#D3CAEE] mt-2 leading-relaxed">
                BaBU.DayScore evaluates your day based on the relationship between your{" "}
                <strong className="text-[#FFFFFF]">
                  responsibilities, intentions, effort, behavior, circumstances, and personal growth
                </strong>
                . It evaluates the day as{" "}
                <strong className="text-[#FFFFFF]">one complete unit</strong>{" "}
                rather than adding up tasks or punishing necessary rest.
              </p>
            </div>

            {/* Context & Fairness */}
            <div className="space-y-3">
              <h4 className="font-serif-gelasio font-bold text-[#FFFFFF] flex items-center gap-2 text-base">
                <Scale className="w-4 h-4 text-[#C4B5FD]" />
                <span>Fairness & Context Matters</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#1A1434] border border-[#A78BFA]/15">
                  <span className="font-semibold text-[#FFFFFF] block mb-1">
                    Deliberate Avoidance
                  </span>
                  <p className="text-[#C4B8E8] leading-relaxed">
                    Knowing an exam or deadline is due while choosing to scroll social feeds for hours instead reflects honestly in your score.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#1A1434] border border-[#A78BFA]/15">
                  <span className="font-semibold text-[#FFFFFF] block mb-1">
                    Circumstantial Difficulty
                  </span>
                  <p className="text-[#C4B8E8] leading-relaxed">
                    Caring for a sick family member, sudden emergencies, or acute fatigue are never harshly penalized.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#1A1434] border border-[#A78BFA]/15">
                  <span className="font-semibold text-[#FFFFFF] block mb-1">
                    Necessary Rest
                  </span>
                  <p className="text-[#C4B8E8] leading-relaxed">
                    Sleeping 8 hours and taking restorative breaks is healthy maintenance, never treated as unproductive.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#1A1434] border border-[#A78BFA]/15">
                  <span className="font-semibold text-[#FFFFFF] block mb-1">
                    Healthy Entertainment
                  </span>
                  <p className="text-[#C4B8E8] leading-relaxed">
                    Relaxing with games, films, or hobbies in balance is part of a sustainable life.
                  </p>
                </div>
              </div>
            </div>

            {/* 8 Dimensions */}
            <div className="space-y-3">
              <h4 className="font-serif-gelasio font-bold text-[#FFFFFF] flex items-center gap-2 text-base">
                <Layers className="w-4 h-4 text-[#C4B5FD]" />
                <span>The 8 Evaluation Dimensions</span>
              </h4>
              <div className="divide-y divide-[#A78BFA]/15 bg-[#1A1434] rounded-xl border border-[#A78BFA]/15 px-4">
                {dimensions.map((dim) => (
                  <div
                    key={dim.name}
                    className="flex items-start gap-2.5 py-3 text-xs"
                  >
                    <CheckCircle className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#FFFFFF]">
                        {dim.name}:
                      </span>{" "}
                      <span className="text-[#C4B8E8]">{dim.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Zero-shame pledge */}
            <div className="p-5 rounded-xl bg-[#0E0A1D] border border-[#A78BFA]/20">
              <h4 className="font-semibold text-[#FFFFFF] flex items-center gap-2 text-xs tracking-wide">
                <Heart className="w-4 h-4 text-[#F9A8D4]" />
                <span>Zero-Shame Promise</span>
              </h4>
              <p className="text-xs text-[#C4B8E8] mt-2 leading-relaxed">
                BaBU.DayScore never insults, shames, or emotionally punishes you. A lower score is simply honest information about one 24-hour cycle—never a judgment of your worth:{" "}
                <em className="text-[#FFFFFF]">
                  "This is where you are today. You can improve from here."
                </em>
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#A78BFA]/15 flex justify-end">
            <button
              type="button"
              id="btn-got-it-philosophy"
              onClick={onClose}
              className="min-h-[42px] px-6 py-2.5 rounded-xl text-xs font-semibold text-[#120E22] bg-[#F5F2FF] hover:bg-[#DDD6FE] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
