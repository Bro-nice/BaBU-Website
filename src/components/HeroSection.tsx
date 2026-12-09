import React, { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { soundFx } from "../utils/soundFx";

interface ShowcasePreview {
  id: string;
  label: string;
  score: number;
  emoji: string;
  tier: string;
  title: string;
  excerpt: string;
  challenge: string;
}

const SHOWCASE_PREVIEWS: ShowcasePreview[] = [
  {
    id: "balanced",
    label: "Balanced",
    score: 84,
    emoji: "😄",
    tier: "Strong Day",
    title: "Focused Deep Work with Restorative Balance",
    excerpt:
      "Studied 4 hours, went for a run, helped out at home, and slept well without feeling burned out.",
    challenge: "Begin tomorrow's priority block before checking notifications.",
  },
  {
    id: "detour",
    label: "Detour",
    score: 73,
    emoji: "🙂",
    tier: "Decent Day",
    title: "Resilient Effort Through Unexpected Detours",
    excerpt:
      "Had to accompany a sick relative to the clinic all afternoon, then salvaged 30 quiet minutes of review.",
    challenge: "Keep tomorrow's opening 20 minutes light to re-enter flow.",
  },
  {
    id: "recovery",
    label: "Rest",
    score: 80,
    emoji: "👍",
    tier: "Strong Day",
    title: "Intentional Recovery Before Exhaustion",
    excerpt:
      "Stepped away from screens after a demanding week, slept 8.5 hours, walked outside, and cooked dinner.",
    challenge: "Carry this restored clarity into one 45-minute morning session.",
  },
];

export const HeroSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const preview = SHOWCASE_PREVIEWS[activeIdx];

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (preview.score / 100) * circumference;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 5).toFixed(2)),
      ry: Number((x * 5).toFixed(2)),
    });
  };

  return (
    <section
      id="horizon"
      className="relative pt-20 pb-24 sm:pt-28 sm:pb-36 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-[#7C5CE0]/15 blur-[130px]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Minimal Editorial Hero */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <p className="text-xs font-medium text-[#B8AED8]">
              BaBU.DayScore · Crafted by{" "}
              <strong className="text-[#F7F4FF] font-semibold">
                Aarogya Parajuli
              </strong>
            </p>

            <div className="space-y-5">
              <h1 className="font-serif-gelasio text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F7F4FF] leading-[1.06]">
                One honest score for the whole story of your day.
              </h1>
              <p className="text-base sm:text-lg text-[#C9BFE6] max-w-xl leading-relaxed">
                Your day is more than a checklist. BaBU.DayScore reads your unfiltered reflection—weighing effort, circumstances, rest, and discipline—to guide steady growth without shame.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-2">
              <a
                href="https://dayscore.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playDiscover()}
                className="min-h-[48px] px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#F5F2FF] text-[#120E22] hover:bg-[#DDD6FE] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <span>Explore BaBU.DayScore</span>
                <ExternalLink className="w-4 h-4 text-[#5B3FD1]" />
              </a>

              <a
                href="#context-lens"
                onClick={() => soundFx.playStep()}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#C4B5FD] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                <span>Explore the journey</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Minimalist 3D-Tilt Lavender Preview */}
          <div
            className="lg:col-span-5"
            style={{ perspective: "1100px" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="bg-[#151029]/90 backdrop-blur-md rounded-2xl border border-[#A78BFA]/20 p-7 sm:p-8 space-y-6 transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Clean Segmented Switcher */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#A78BFA]/12">
                <span className="text-xs text-[#A79BC8]">Preview</span>
                <div className="inline-flex p-1 bg-[#0D091A] rounded-lg border border-[#A78BFA]/15">
                  {SHOWCASE_PREVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        soundFx.playStep();
                        setActiveIdx(idx);
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        activeIdx === idx
                          ? "bg-[#7C5CE0] text-[#FFFFFF]"
                          : "text-[#A79BC8] hover:text-[#F5F2FF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Score Ring & Title */}
              <div className="flex items-center gap-5">
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      stroke="rgba(167, 139, 250, 0.15)"
                      strokeWidth="6"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      stroke="#A78BFA"
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif-gelasio text-2xl font-bold text-[#F7F4FF] tabular-nums leading-none">
                      {preview.score}
                    </span>
                    <span className="text-[10px] text-[#A79BC8] mt-0.5 tabular-nums">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#C4B5FD] font-semibold">
                    <span>{preview.tier}</span>
                    <span aria-hidden="true">·</span>
                    <span role="img" aria-label={preview.tier}>
                      {preview.emoji}
                    </span>
                  </div>
                  <h2 className="font-serif-gelasio font-bold text-lg text-[#F7F4FF] leading-snug">
                    {preview.title}
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#D5CCE8] leading-relaxed italic">
                "{preview.excerpt}"
              </p>

              <div className="pt-4 border-t border-[#A78BFA]/12 flex items-center justify-between gap-4 text-xs">
                <span className="text-[#B8AED8] line-clamp-1">
                  Next: {preview.challenge}
                </span>
                <a
                  href="https://dayscore.ai.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C4B5FD] hover:text-[#FFFFFF] inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <span>Try App</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
