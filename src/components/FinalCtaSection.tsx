import React, { useState } from "react";
import { ExternalLink, Copy, Check } from "lucide-react";

import { copyTextToClipboard } from "../utils/scoreHelpers";

export const FinalCtaSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const appUrl = "https://dayscore.ai.studio";

  const handleCopyUrl = async () => {
    const copiedOk = await copyTextToClipboard(appUrl);
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="relative z-10 py-24 sm:py-28 bg-[#241F1A] text-[#FAF7F2] overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
        <span className="text-xs font-semibold text-[#DFCFAF] tracking-wide block">
          Begin Your Reflection Habit
        </span>

        <div className="space-y-4 max-w-2xl mx-auto">
          <h2 className="font-serif-gelasio text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF7F2] leading-tight">
            Your First DayScore Awaits
          </h2>
          <p className="text-base sm:text-lg text-[#D5C9B9] leading-relaxed font-serif-gelasio italic">
            Visit{" "}
            <strong className="text-[#FAF7F2] font-sans font-semibold not-italic">
              dayscore.ai.studio
            </strong>{" "}
            today. Write one honest reflection, get your calibrated score, and see what shifts tomorrow.
          </p>
        </div>

        {/* Single Dominant Launch Action */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl text-sm font-semibold bg-[#FAF7F2] text-[#241F1A] hover:bg-[#DFCFAF] transition-colors shadow-md inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
          >
            <span>Start for Free at dayscore.ai.studio</span>
            <ExternalLink className="w-4 h-4 text-[#7A562E]" />
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl text-xs font-mono-tabular text-[#E8DFD3] bg-[#332C25] hover:bg-[#41382F] border border-[#4E4338] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
            title="Copy app URL"
          >
            <span>{appUrl}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#86EFAC]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#DFCFAF]" />
            )}
          </button>
        </div>

        <p className="text-xs text-[#B5A999] pt-1">
          Free forever · No credit card required · Works in any browser
        </p>
      </div>
    </section>
  );
};
