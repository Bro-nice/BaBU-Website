import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  Target,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { EvaluationResponse } from "../types";
import { getScoreTier, formatReportText, copyTextToClipboard } from "../utils/scoreHelpers";

interface ScoreResultProps {
  evaluation: EvaluationResponse;
  date: string;
  onReset: () => void;
}

export const ScoreResult: React.FC<ScoreResultProps> = ({
  evaluation,
  date,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);
  const [challengeAccepted, setChallengeAccepted] = useState(false);

  const tier = getScoreTier(evaluation.score);

  const handleCopy = async () => {
    const text = formatReportText(evaluation, date);
    const copiedOk = await copyTextToClipboard(text);
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (evaluation.score / 100) * circumference;

  return (
    <div className="bg-[#FFFFFF] rounded-2xl border border-[#E4DACA] shadow-sm overflow-hidden">
      {/* Top Banner with Score Gauge */}
      <div
        className={`p-6 sm:p-8 bg-gradient-to-b ${tier.gradientBg} border-b border-[#EDE5D8]`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* Gauge & Tier Info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
              <svg
                className="w-32 h-32 transform -rotate-90"
                viewBox="0 0 132 132"
              >
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke={tier.trackColor}
                  strokeWidth="9"
                  fill="transparent"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke={tier.ringColor}
                  strokeWidth="9"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-serif-gelasio text-3xl font-bold text-[#241F1A] tabular-nums leading-none">
                  {evaluation.score}
                </span>
                <span className="font-mono-tabular text-[10px] text-[#665D50] mt-1">
                  / 100
                </span>
                <span
                  className="text-lg mt-0.5 leading-none"
                  role="img"
                  aria-label="day mood"
                >
                  {evaluation.emoji}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`font-semibold px-2.5 py-0.5 rounded-md border ${tier.badgeBg} ${tier.badgeBorder}`}
                >
                  {tier.tierName}
                </span>
                <span aria-hidden="true" className="text-[#9E9282]">
                  ·
                </span>
                <span className="font-mono-tabular text-[#665D50]">{date}</span>
              </div>

              <h4 className="font-serif-gelasio text-xl sm:text-2xl font-bold text-[#241F1A] leading-snug">
                {evaluation.title}
              </h4>

              <p className="text-xs sm:text-sm text-[#544C41] max-w-md leading-relaxed">
                {tier.description}
              </p>
            </div>
          </div>

          {/* Copy Report Button */}
          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
            <button
              type="button"
              id="btn-copy-report"
              onClick={handleCopy}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#241F1A] bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#E4DACA] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" />
                  <span className="text-[#15803D]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#9E7447]" />
                  <span>Copy Report</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Body: Summary & Breakdown */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Day Overview */}
        <div className="space-y-2">
          <h5 className="text-xs font-semibold text-[#665D50] tracking-wide">
            Day Overview & Context
          </h5>
          <p className="text-sm text-[#241F1A] leading-relaxed bg-[#FAF7F2] p-5 rounded-xl border border-[#EDE5D8]">
            {evaluation.summary}
          </p>
        </div>

        {/* Highlight: Genuine Strength */}
        <div className="p-5 rounded-xl bg-[#F2FBF7] border border-[#CBEAD9]">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#15803D] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h5 className="text-xs font-semibold text-[#065F46]">
                Genuine Strength Demonstrated Today
              </h5>
              <p className="text-sm font-medium text-[#14532D] leading-relaxed">
                {evaluation.strength}
              </p>
            </div>
          </div>
        </div>

        {/* Specific Actionable Improvements */}
        <div className="space-y-3">
          <h5 className="text-xs font-semibold text-[#665D50] flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#9E7447]" />
            <span>High-Impact Opportunities for Tomorrow</span>
          </h5>

          <div className="divide-y divide-[#EDE5D8] bg-[#FAF7F2] rounded-xl border border-[#EDE5D8] px-4 sm:px-5">
            {(Array.isArray(evaluation.improvements) ? evaluation.improvements : []).map((improvement, index) => (
              <div
                key={index}
                className="flex items-start gap-3.5 py-3.5"
              >
                <span className="font-mono-tabular w-6 h-6 rounded-md bg-[#241F1A] text-[#FAF7F2] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="text-xs sm:text-sm text-[#241F1A] leading-relaxed">
                  {improvement}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tomorrow's Realistic Challenge */}
        <div className="p-5 sm:p-6 rounded-xl bg-[#241F1A] text-[#FAF7F2]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#9E7447] text-[#FAF7F2] flex items-center justify-center shrink-0 mt-0.5">
                <Target className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#DFCFAF] block">
                  Tomorrow's Realistic Challenge
                </span>
                <p className="text-sm font-medium text-[#FAF7F2] leading-relaxed">
                  {evaluation.tomorrow_challenge}
                </p>
              </div>
            </div>

            <button
              type="button"
              id="btn-accept-challenge"
              onClick={() => setChallengeAccepted(!challengeAccepted)}
              className={`min-h-[40px] shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                challengeAccepted
                  ? "bg-[#9E7447] text-[#FFFFFF]"
                  : "bg-[#383129] hover:bg-[#4A4136] text-[#FAF7F2] border border-[#544A3E]"
              }`}
            >
              {challengeAccepted ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Goal Accepted</span>
                </>
              ) : (
                <span>Accept Goal</span>
              )}
            </button>
          </div>
        </div>

        {/* Supportive Closing */}
        <div className="pt-4 border-t border-[#EDE5D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-serif-gelasio text-sm text-[#241F1A] italic">
              "{evaluation.encouragement}"
            </p>
            <p className="text-xs text-[#665D50]">
              This is where you are today. You can improve from here.
            </p>
          </div>

          <button
            type="button"
            id="btn-evaluate-another"
            onClick={onReset}
            className="min-h-[40px] shrink-0 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#241F1A] bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#E4DACA] transition-colors cursor-pointer whitespace-nowrap"
          >
            Reflect on Another Day
          </button>
        </div>
      </div>
    </div>
  );
};
