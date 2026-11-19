import React, { useState } from "react";
import {
  Calendar,
  RotateCcw,
  ArrowRight,
  Lightbulb,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { SAMPLE_PRESETS, SamplePreset } from "../data/presets";
import { ScoreResult } from "./ScoreResult";
import { EvaluationResponse } from "../types";

interface InteractiveSandboxSectionProps {
  journal: string;
  setJournal: (val: string) => void;
  date: string;
  setDate: (val: string) => void;
  onEvaluate: () => void;
  isLoading: boolean;
  error: string | null;
  evaluation: EvaluationResponse | null;
  onReset: () => void;
}

export const InteractiveSandboxSection: React.FC<InteractiveSandboxSectionProps> = ({
  journal,
  setJournal,
  date,
  setDate,
  onEvaluate,
  isLoading,
  error,
  evaluation,
  onReset,
}) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);

  const wordCount = journal.trim() ? journal.trim().split(/\s+/).length : 0;
  const charCount = journal.length;

  const handleSelectPreset = (preset: SamplePreset) => {
    setSelectedPresetId(preset.id);
    setJournal(preset.content);
  };

  const handleClear = () => {
    setJournal("");
    setSelectedPresetId(null);
  };

  return (
    <section
      id="demo"
      className="relative z-10 py-20 sm:py-28 bg-[#F2ECE1]/80 backdrop-blur-[2px] border-t border-[#E4DACA]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
            Interactive Reflection Engine
          </span>
          <h2 className="font-serif-gelasio text-3xl sm:text-4xl font-bold text-[#241F1A] tracking-tight">
            Test the DayScore AI Engine
          </h2>
          <p className="text-sm sm:text-base text-[#544C41] leading-relaxed">
            Curious how BaBU reads between the lines? Try a reflection below. To save long-term streaks and squads, visit{" "}
            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#241F1A] font-semibold underline underline-offset-4 hover:text-[#9E7447] transition-colors"
            >
              dayscore.ai.studio
            </a>
            .
          </p>
        </div>

        {/* Input / Evaluation Form */}
        <div className="bg-[#FFFFFF]/95 rounded-2xl border border-[#E4DACA] shadow-sm p-6 sm:p-8 space-y-6">
          {/* Top Controls: Title & Date */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#EDE5D8]">
            <div>
              <h3 className="font-serif-gelasio text-xl font-bold text-[#241F1A]">
                Daily Reflection Sandbox
              </h3>
              <p className="text-xs sm:text-sm text-[#544C41] mt-0.5">
                Write naturally—slang, bullet points, or stream-of-consciousness.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <label
                htmlFor="sandbox-reflection-date"
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#E4DACA] text-xs text-[#544C41] focus-within:border-[#9E7447]"
              >
                <Calendar className="w-3.5 h-3.5 text-[#9E7447]" />
                <input
                  type="date"
                  id="sandbox-reflection-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="bg-transparent border-0 text-[#241F1A] font-medium focus:outline-none text-xs cursor-pointer tabular-nums"
                />
              </label>
            </div>
          </div>

          {/* Preset Selector Buttons */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#544C41]">
              <Lightbulb className="w-3.5 h-3.5 text-[#9E7447]" />
              <span>Load an example day to test:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_PRESETS.map((preset) => {
                const isSelected =
                  selectedPresetId === preset.id && journal === preset.content;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    id={`sandbox-preset-${preset.id}`}
                    onClick={() => handleSelectPreset(preset)}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#241F1A] text-[#FAF7F2] border-[#241F1A] font-semibold"
                        : "bg-[#FAF7F2] text-[#544C41] border-[#E4DACA] hover:bg-[#F2ECE1] hover:text-[#241F1A]"
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span className="ml-1.5 opacity-75">· {preset.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textarea */}
          <div>
            <label htmlFor="sandbox-day-journal" className="sr-only">
              Daily reflection journal
            </label>
            <textarea
              id="sandbox-day-journal"
              rows={6}
              value={journal}
              onChange={(e) => {
                setJournal(e.target.value);
                if (selectedPresetId) setSelectedPresetId(null);
              }}
              disabled={isLoading}
              placeholder={`How did you use your day?\n• What did you study, work on, or accomplish?\n• Where did time slip away (scrolling, games, procrastination)?\n• Any obstacles, family commitments, or mental strain?\n• Did you get enough sleep, exercise, or genuine downtime?`}
              className="w-full px-5 py-4 text-sm text-[#241F1A] placeholder:text-[#8A7F70] bg-[#FAF7F2] rounded-xl border border-[#E4DACA] focus:bg-[#FFFFFF] focus:border-[#9E7447] focus:ring-2 focus:ring-[#9E7447]/20 focus:outline-none transition-colors resize-y leading-relaxed"
            />

            <div className="flex items-center justify-between mt-2.5 px-1 text-xs text-[#665D50] tabular-nums">
              <div className="flex items-center gap-2">
                <span>{wordCount} words</span>
                <span aria-hidden="true">·</span>
                <span>{charCount} characters</span>
              </div>

              {journal.length > 0 && (
                <button
                  type="button"
                  id="sandbox-clear-journal"
                  onClick={handleClear}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#544C41] hover:text-[#241F1A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* Inline Error Alert */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-4 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-xs sm:text-sm text-[#9F1239]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#EDE5D8]">
            <span className="text-xs text-[#665D50]">
              Evaluates context, effort, and recovery with zero judgment.
            </span>

            <button
              type="button"
              id="btn-sandbox-evaluate"
              onClick={onEvaluate}
              disabled={isLoading || journal.trim().length < 5}
              className={`w-full sm:w-auto min-h-[44px] px-7 py-3 rounded-xl font-semibold text-xs tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                isLoading || journal.trim().length < 5
                  ? "bg-[#E4DACA] text-[#7D7264] cursor-not-allowed"
                  : "bg-[#241F1A] text-[#FAF7F2] hover:bg-[#9E7447] shadow-xs"
              }`}
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#FAF7F2]/30 border-t-[#FAF7F2] rounded-full animate-spin" />
                  <span>Analyzing DayScore...</span>
                </>
              ) : (
                <>
                  <span>
                    {evaluation ? "Re-evaluate Sandbox" : "Calculate DayScore"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Score Result */}
        {evaluation && (
          <div className="pt-2 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <h3 className="font-serif-gelasio font-bold text-2xl text-[#241F1A]">
                Sandbox Analysis Results
              </h3>
              <a
                href="https://dayscore.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#9E7447] hover:underline inline-flex items-center gap-1.5"
              >
                <span>Save your score at dayscore.ai.studio</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <ScoreResult
              evaluation={evaluation}
              date={date}
              onReset={onReset}
            />
          </div>
        )}
      </div>
    </section>
  );
};
