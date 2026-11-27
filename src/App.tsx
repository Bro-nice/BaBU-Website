import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { MetricSection } from "./components/MetricSection";
import { GamificationSquadSection } from "./components/GamificationSquadSection";
import { DataPrivacySection } from "./components/DataPrivacySection";
import { EvolvesAndCommunitySection } from "./components/EvolvesAndCommunitySection";
import { InteractiveSandboxSection } from "./components/InteractiveSandboxSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { LandingFooter } from "./components/LandingFooter";
import { HistoryDrawer } from "./components/HistoryDrawer";
import { PhilosophyModal } from "./components/PhilosophyModal";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { DayRecord, EvaluationResponse } from "./types";
import {
  getSavedHistory,
  saveEvaluationRecord,
  deleteEvaluationRecord,
  clearAllHistory,
} from "./utils/scoreHelpers";
import { evaluateLocally } from "./utils/clientEvaluator";

export default function App() {
  const [journal, setJournal] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentEvaluation, setCurrentEvaluation] =
    useState<EvaluationResponse | null>(null);
  const [history, setHistory] = useState<DayRecord[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPhilosophyOpen, setIsPhilosophyOpen] = useState(false);

  useEffect(() => {
    setHistory(getSavedHistory());
  }, []);

  const handleEvaluate = async () => {
    const trimmed = journal.trim();
    if (!trimmed || trimmed.length < 5) {
      setError(
        "Please describe your day with a bit more detail (at least a few words)."
      );
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      let data: EvaluationResponse;

      if (window.location.protocol === "file:") {
        await new Promise((resolve) => setTimeout(resolve, 350));
        data = evaluateLocally(trimmed, date);
      } else {
        try {
          const response = await fetch("/api/evaluate", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              journal: trimmed,
              date,
            }),
          });

          const contentType = response.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            // Static host (e.g. GitHub Pages) returned HTML 404/405
            data = evaluateLocally(trimmed, date);
          } else {
            const json = await response.json();
            if (!response.ok) {
              throw new Error(
                json.error || "Failed to evaluate your day. Please try again."
              );
            }
            data = json;
          }
        } catch (fetchErr: any) {
          // If backend endpoint is unreachable (static HTML hosting / offline), fall back cleanly
          if (
            fetchErr instanceof TypeError ||
            fetchErr?.name === "SyntaxError"
          ) {
            data = evaluateLocally(trimmed, date);
          } else {
            throw fetchErr;
          }
        }
      }

      setCurrentEvaluation(data);

      const savedRecord = saveEvaluationRecord(data, trimmed, date);
      setHistory((prev) => [
        savedRecord,
        ...prev.filter((p) => p.id !== savedRecord.id),
      ]);
    } catch (err: any) {
      console.error("Evaluation error:", err);
      let errorMsg =
        err.message ||
        "An unexpected error occurred while communicating with DayScore AI.";
      try {
        const parsed = JSON.parse(errorMsg);
        if (parsed?.error?.message) {
          errorMsg = parsed.error.message;
        }
      } catch {
        // Not a JSON string
      }
      setError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryRecord = (record: DayRecord) => {
    setCurrentEvaluation({
      score: record.score,
      emoji: record.emoji,
      title: record.title,
      summary: record.summary,
      strength: record.strength,
      improvements: record.improvements,
      tomorrow_challenge: record.tomorrow_challenge,
      encouragement: record.encouragement,
    });
    setJournal(record.journal);
    setDate(record.date);
    setError(null);
    setIsHistoryOpen(false);

    setTimeout(() => {
      const demoElem = document.getElementById("demo");
      if (demoElem) {
        demoElem.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleDeleteHistoryRecord = (id: string) => {
    const updated = deleteEvaluationRecord(id);
    setHistory(updated);
  };

  const handleClearAllHistory = () => {
    clearAllHistory();
    setHistory([]);
  };

  const handleResetEvaluation = () => {
    setCurrentEvaluation(null);
    setJournal("");
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3A332A] font-sans selection:bg-[#9E7447] selection:text-white flex flex-col relative overflow-x-hidden">
      {/* Interactive live ambient canvas background */}
      <InteractiveBackground />

      {/* Top Navigation */}
      <Navbar
        onOpenPhilosophy={() => setIsPhilosophyOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
      />

      {/* Main Landing Page Content */}
      <main className="flex-1 relative z-10">
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <MetricSection />
        <GamificationSquadSection />
        <DataPrivacySection />
        <EvolvesAndCommunitySection />
        <InteractiveSandboxSection
          journal={journal}
          setJournal={(val) => {
            setJournal(val);
            if (error) setError(null);
          }}
          date={date}
          setDate={setDate}
          onEvaluate={handleEvaluate}
          isLoading={isLoading}
          error={error}
          evaluation={currentEvaluation}
          onReset={handleResetEvaluation}
        />
        <FinalCtaSection />
      </main>

      <LandingFooter onOpenPhilosophy={() => setIsPhilosophyOpen(true)} />

      <PhilosophyModal
        isOpen={isPhilosophyOpen}
        onClose={() => setIsPhilosophyOpen(false)}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectRecord={handleSelectHistoryRecord}
        onDeleteRecord={handleDeleteHistoryRecord}
        onClearAll={handleClearAllHistory}
      />
    </div>
  );
}
