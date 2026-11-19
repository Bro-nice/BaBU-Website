import React from "react";
import { ExternalLink } from "lucide-react";

interface LandingFooterProps {
  onOpenPhilosophy: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onOpenPhilosophy,
}) => {
  return (
    <footer className="relative z-10 bg-[#1B1713] text-[#C8BFB5] border-t border-[#2E2720] py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#2E2720]">
          {/* Brand */}
          <div className="space-y-2.5 max-w-sm">
            <span className="font-serif-gelasio font-bold text-lg text-[#FAF7F2] block">
              BaBU{" "}
              <span className="text-[#DFCFAF] font-sans font-normal text-sm">
                · DayScore
              </span>
            </span>
            <p className="text-xs text-[#A89E92] leading-relaxed">
              An intelligent daily reflection and self-improvement companion built to help you understand your days honestly and improve sustainably.
            </p>
          </div>

          {/* Nav & Quick Links */}
          <div className="flex flex-wrap gap-10 text-xs">
            <div className="space-y-2.5">
              <span className="font-semibold text-[#FAF7F2] block">
                Product
              </span>
              <ul className="space-y-2 text-[#B5A999]">
                <li>
                  <a
                    href="https://dayscore.ai.studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF7F2] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>dayscore.ai.studio</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#metric"
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    Scoring Metric
                  </a>
                </li>
                <li>
                  <a
                    href="#demo"
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    Live Sandbox
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <span className="font-semibold text-[#FAF7F2] block">
                Principles
              </span>
              <ul className="space-y-2 text-[#B5A999]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenPhilosophy}
                    className="hover:text-[#FAF7F2] text-left cursor-pointer transition-colors"
                  >
                    Evaluation Philosophy
                  </button>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    Data Privacy & Ownership
                  </a>
                </li>
                <li>
                  <span className="text-[#8E8478]">Zero-Shame Guarantee</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Creator Credit */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9E9488]">
          <p>
            © {new Date().getFullYear()} DayScore AI · Designed & Developed by{" "}
            <strong className="text-[#FAF7F2] font-semibold">
              Aarogya Parajuli
            </strong>
          </p>
          <p>
            Official App:{" "}
            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFCFAF] hover:underline font-semibold ml-1"
            >
              dayscore.ai.studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
