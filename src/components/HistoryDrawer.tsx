import React, { useState, useEffect } from "react";
import { X, Trash2, Calendar, ArrowRight } from "lucide-react";
import { DayRecord } from "../types";
import { getScoreTier } from "../utils/scoreHelpers";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: DayRecord[];
  onSelectRecord: (record: DayRecord) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectRecord,
  onDeleteRecord,
  onClearAll,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const averageScore = history.length
    ? Math.round(
        history.reduce((acc, curr) => acc + curr.score, 0) / history.length
      )
    : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Reflection History">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#241F1A]/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
        <div className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#E4DACA] shadow-2xl flex flex-col text-[#3A332A]">
          {/* Drawer Header */}
          <div className="p-5 sm:p-6 border-b border-[#E4DACA] flex items-center justify-between bg-[#FFFFFF]">
            <div>
              <h3 className="font-serif-gelasio text-lg font-bold text-[#241F1A]">
                Reflection History
              </h3>
              <p className="text-xs text-[#665D50] tabular-nums">
                {history.length} saved reflection{history.length === 1 ? "" : "s"} on this device
              </p>
            </div>

            <button
              type="button"
              id="btn-close-history-drawer"
              onClick={onClose}
              aria-label="Close reflection history"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#544C41] hover:text-[#241F1A] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Stats Banner */}
          {history.length > 0 && (
            <div className="p-4 bg-[#F2ECE1] border-b border-[#E4DACA] grid grid-cols-2 gap-3">
              <div className="bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E4DACA] text-center">
                <span className="text-xs text-[#665D50] block">
                  Total Reflections
                </span>
                <span className="font-serif-gelasio text-2xl font-bold text-[#241F1A] mt-0.5 block tabular-nums">
                  {history.length}
                </span>
              </div>

              <div className="bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E4DACA] text-center">
                <span className="text-xs text-[#665D50] block">
                  Average DayScore
                </span>
                <span className="font-serif-gelasio text-2xl font-bold text-[#9E7447] mt-0.5 block tabular-nums">
                  {averageScore}/100
                </span>
              </div>
            </div>
          )}

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
            {history.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#E4DACA] text-[#9E7447] flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-5 h-5" />
                </div>
                <h4 className="font-serif-gelasio text-base font-bold text-[#241F1A]">
                  No reflections saved yet
                </h4>
                <p className="text-xs text-[#544C41] mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Evaluate your first day in the sandbox to start tracking your daily scores, strengths, and realistic challenges.
                </p>
              </div>
            ) : (
              history.map((item) => {
                const tier = getScoreTier(item.score);
                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-[#E4DACA] bg-[#FFFFFF] hover:border-[#9E7447] transition-colors group space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span role="img" aria-label="mood">
                          {item.emoji}
                        </span>
                        <span className="font-mono-tabular font-medium text-[#544C41]">
                          {item.date}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border tabular-nums ${tier.badgeBg} ${tier.badgeBorder}`}
                        >
                          {item.score}/100
                        </span>

                        <button
                          type="button"
                          id={`btn-delete-${item.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteRecord(item.id);
                          }}
                          title="Delete entry"
                          aria-label={`Delete reflection from ${item.date}`}
                          className="p-1.5 rounded-md text-[#7D7264] hover:text-[#9F1239] hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-serif-gelasio text-sm font-bold text-[#241F1A] line-clamp-1">
                        {item.title}
                      </h5>
                      <p className="text-xs text-[#544C41] line-clamp-2 mt-1 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      id={`btn-view-${item.id}`}
                      onClick={() => {
                        onSelectRecord(item);
                        onClose();
                      }}
                      className="w-full min-h-[36px] flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#241F1A] bg-[#FAF7F2] hover:bg-[#F2ECE1] border border-[#EDE5D8] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>View Full Report</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9E7447]" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Drawer Footer */}
          {history.length > 0 && (
            <div className="p-4 border-t border-[#E4DACA] bg-[#FFFFFF] flex items-center justify-between gap-3">
              {!confirmClear ? (
                <button
                  type="button"
                  id="btn-clear-all-history"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs text-[#665D50] hover:text-[#9F1239] transition-colors inline-flex items-center gap-1.5 cursor-pointer font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All Logs</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll();
                      setConfirmClear(false);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#9F1239] text-[#FFFFFF] hover:bg-[#881337] transition-colors cursor-pointer"
                  >
                    Confirm Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#544C41] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-[#241F1A] bg-[#F2ECE1] hover:bg-[#E4DACA] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
