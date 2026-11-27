import { DayRecord, EvaluationResponse } from "../types";

export interface ScoreTierInfo {
  tierName: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  ringColor: string;
  trackColor: string;
  gradientBg: string;
  description: string;
}

export function getScoreTier(score: number): ScoreTierInfo {
  if (score >= 90) {
    return {
      tierName: "Exceptional Day",
      badgeBg: "bg-[#ECFDF5] text-[#065F46]",
      badgeText: "text-[#065F46]",
      badgeBorder: "border-[#A7F3D0]",
      ringColor: "#15803D",
      trackColor: "#E4DACA",
      gradientBg: "from-[#F2FBF7] to-[#FFFFFF]",
      description:
        "Demonstrated strong consistency, meaningful progress, discipline, and intentional use of time.",
    };
  }
  if (score >= 75) {
    return {
      tierName: "Strong Day",
      badgeBg: "bg-[#F4EFE6] text-[#7A562E]",
      badgeText: "text-[#7A562E]",
      badgeBorder: "border-[#DFCFAF]",
      ringColor: "#9E7447",
      trackColor: "#E4DACA",
      gradientBg: "from-[#FAF6EF] to-[#FFFFFF]",
      description:
        "Substantial progress and solid habits, with clear foundations to carry into tomorrow.",
    };
  }
  if (score >= 60) {
    return {
      tierName: "Decent Day",
      badgeBg: "bg-[#FEF7E8] text-[#92400E]",
      badgeText: "text-[#92400E]",
      badgeBorder: "border-[#FDE68A]",
      ringColor: "#B45309",
      trackColor: "#E4DACA",
      gradientBg: "from-[#FFFDF7] to-[#FFFFFF]",
      description:
        "Accomplished meaningful things with noticeable inconsistency or distraction to adjust.",
    };
  }
  if (score >= 40) {
    return {
      tierName: "Weak Day",
      badgeBg: "bg-[#FFF4ED] text-[#9A3412]",
      badgeText: "text-[#9A3412]",
      badgeBorder: "border-[#FED7AA]",
      ringColor: "#C2410C",
      trackColor: "#E4DACA",
      gradientBg: "from-[#FFF9F5] to-[#FFFFFF]",
      description:
        "Limited progress or significant distraction, with realistic opportunities for a reset tomorrow.",
    };
  }
  return {
    tierName: "Difficult Day",
    badgeBg: "bg-[#FFF1F2] text-[#9F1239]",
    badgeText: "text-[#9F1239]",
    badgeBorder: "border-[#FECDD3]",
    ringColor: "#BE123C",
    trackColor: "#E4DACA",
    gradientBg: "from-[#FFF8F9] to-[#FFFFFF]",
    description:
      "Challenging conditions or heavy avoidance. A single day's snapshot that you can build up from.",
  };
}

const STORAGE_KEY = "dayscore_history_v1";

export function getSavedHistory(): DayRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DayRecord =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.score === "number" &&
        typeof item.title === "string" &&
        Array.isArray(item.improvements)
    );
  } catch {
    return [];
  }
}

export function saveEvaluationRecord(
  evaluation: EvaluationResponse,
  journal: string,
  date: string
): DayRecord {
  const record: DayRecord = {
    ...evaluation,
    improvements: Array.isArray(evaluation.improvements)
      ? evaluation.improvements
      : [],
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date,
    journal,
    createdAt: Date.now(),
  };

  try {
    const existing = getSavedHistory();
    const updated = [record, ...existing].slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save to local storage", err);
  }

  return record;
}

export function deleteEvaluationRecord(id: string): DayRecord[] {
  try {
    const existing = getSavedHistory();
    const filtered = existing.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return filtered;
  } catch {
    return [];
  }
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore error
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function formatReportText(record: EvaluationResponse, date: string): string {
  const improvements = Array.isArray(record.improvements)
    ? record.improvements
    : [];
  return `DayScore AI Reflection Report
Date: ${date}
Score: ${record.score}/100 ${record.emoji} (${getScoreTier(record.score).tierName})
Title: ${record.title}

Summary:
${record.summary}

Genuine Strength:
${record.strength}

Actionable Improvements:
${improvements.map((imp, idx) => `${idx + 1}. ${imp}`).join("\n")}

Tomorrow's Challenge:
${record.tomorrow_challenge}

Encouragement:
${record.encouragement}

"This is where you are today. You can improve from here."`;
}
