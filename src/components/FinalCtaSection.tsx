import React, { useState } from "react";
import { ExternalLink, Copy, Check } from "lucide-react";
import { copyTextToClipboard } from "../utils/clipboard";
import { soundFx } from "../utils/soundFx";

export const FinalCtaSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const appUrl = "https://dayscore.ai.studio";

  const handleCopyUrl = async () => {
    soundFx.playStep();
    const copiedOk = await copyTextToClipboard(appUrl);
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="launch"
      className="relative z-10 py-28 sm:py-36 bg-[#0E0A1D]/95 text-[#F5F2FF] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] rounded-full bg-[#7C5CE0]/18 blur-[120px]"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        <div className="space-y-4">
          <span className="text-xs font-semibold text-[#C4B5FD] block">
            BaBU.DayScore
          </span>
          <h2 className="font-serif-gelasio text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F4FF] leading-tight">
            Your First BaBU.DayScore Awaits
          </h2>
          <p className="text-base sm:text-lg text-[#C9BFE6] leading-relaxed font-serif-gelasio italic">
            Open{" "}
            <strong className="text-[#FFFFFF] font-sans font-semibold not-italic">
              dayscore.ai.studio
            </strong>
            , describe your day honestly, and receive one clear reflection to carry into tomorrow.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playDiscover()}
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl text-sm font-semibold bg-[#F5F2FF] text-[#120E22] hover:bg-[#DDD6FE] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
          >
            <span>Get Started at dayscore.ai.studio</span>
            <ExternalLink className="w-4 h-4 text-[#5B3FD1]" />
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl text-xs font-mono-tabular text-[#E6E0F5] bg-[#191330] hover:bg-[#241C44] border border-[#A78BFA]/20 transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
            title="Copy BaBU.DayScore app URL"
          >
            <span>{appUrl}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#A7F3D0]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#C4B5FD]" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
