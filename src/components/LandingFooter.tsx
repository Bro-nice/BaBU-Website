import React from "react";
import { ExternalLink } from "lucide-react";

interface LandingFooterProps {
  onOpenPhilosophy: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onOpenPhilosophy,
}) => {
  return (
    <footer className="relative z-10 bg-[#080511] text-[#C4B8E8] border-t border-[#A78BFA]/12 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#A78BFA]/12">
          <div className="space-y-2 max-w-sm">
            <span className="font-serif-gelasio font-bold text-lg text-[#F7F4FF] block">
              BaBU.DayScore
            </span>
            <p className="text-xs text-[#9C8EC2] leading-relaxed">
              An intelligent daily reflection companion built to help you understand your whole day honestly without shame.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-xs">
            <div className="space-y-2.5">
              <span className="font-semibold text-[#F7F4FF] block">
                Explore
              </span>
              <ul className="space-y-2 text-[#A79BC8]">
                <li>
                  <a
                    href="#horizon"
                    className="hover:text-[#F7F4FF] transition-colors"
                  >
                    Overview
                  </a>
                </li>
                <li>
                  <a
                    href="#context-lens"
                    className="hover:text-[#F7F4FF] transition-colors"
                  >
                    Context Lens
                  </a>
                </li>
                <li>
                  <a
                    href="#constellation"
                    className="hover:text-[#F7F4FF] transition-colors"
                  >
                    Eight Dimensions
                  </a>
                </li>
                <li>
                  <a
                    href="#diorama"
                    className="hover:text-[#F7F4FF] transition-colors"
                  >
                    Inside BaBU.DayScore
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <span className="font-semibold text-[#F7F4FF] block">
                Application
              </span>
              <ul className="space-y-2 text-[#A79BC8]">
                <li>
                  <a
                    href="https://dayscore.ai.studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7F4FF] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>dayscore.ai.studio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPhilosophy}
                    className="hover:text-[#F7F4FF] text-left cursor-pointer transition-colors"
                  >
                    Evaluation Guide
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8E81B5]">
          <p>
            © {new Date().getFullYear()} BaBU.DayScore · Designed & Built by{" "}
            <strong className="text-[#F7F4FF] font-semibold">
              Aarogya Parajuli
            </strong>
          </p>
          <a
            href="https://dayscore.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4B5FD] hover:underline font-semibold"
          >
            dayscore.ai.studio
          </a>
        </div>
      </div>
    </footer>
  );
};
