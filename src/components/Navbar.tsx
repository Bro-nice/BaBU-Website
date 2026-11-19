import React, { useState, useEffect } from "react";
import { ExternalLink, Menu, X, HelpCircle, History, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenPhilosophy: () => void;
  onOpenHistory: () => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPhilosophy,
  onOpenHistory,
  historyCount,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { href: "#problem", label: "The Problem", number: "01" },
    { href: "#how-it-works", label: "How It Works", number: "02" },
    { href: "#metric", label: "DayScore Metric", number: "03" },
    { href: "#squads", label: "Streaks & Squads", number: "04" },
    { href: "#privacy", label: "Data Privacy", number: "05" },
    { href: "#demo", label: "Live Sandbox", number: "06", highlight: true },
  ];

  return (
    <div className="sticky top-0 z-40">
      <nav className="bg-[#FAF7F2]/85 backdrop-blur-md border-b border-[#E4DACA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#"
            className="font-serif-gelasio font-bold text-xl tracking-tight text-[#241F1A] hover:text-[#9E7447] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7447] rounded-md px-1 -ml-1"
          >
            BaBU <span className="text-[#9E7447] font-sans font-normal text-base">· DayScore</span>
          </a>

          {/* Right Controls: Quick Logs (if available) + Unified Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {historyCount > 0 && (
              <button
                type="button"
                id="btn-quick-nav-history"
                onClick={onOpenHistory}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#544C41] hover:text-[#241F1A] bg-[#F2ECE1]/80 hover:bg-[#EAE1D2] border border-[#E4DACA] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7447]"
                title="View saved reflection logs"
              >
                <History className="w-3.5 h-3.5 text-[#9E7447]" />
                <span className="tabular-nums">Logs ({historyCount})</span>
              </button>
            )}

            <button
              type="button"
              id="btn-nav-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-[#241F1A] hover:text-[#FAF7F2] bg-[#F2ECE1] hover:bg-[#241F1A] transition-colors duration-200 cursor-pointer border border-[#DFD4C1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7447] group"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
            >
              <span className="text-xs font-semibold tracking-wide hidden sm:inline">
                {menuOpen ? "Close" : "Menu"}
              </span>
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-over Navigation Drawer (Unified across Desktop, Tablet & Mobile) */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-16 z-40 bg-[#241F1A]/40 backdrop-blur-xs flex justify-end transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="w-full max-w-md bg-[#FAF7F2] h-[calc(100vh-4rem)] shadow-2xl border-l border-[#E4DACA] flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            aria-label="Site navigation"
          >
            <div className="p-6 sm:p-8 space-y-8">
              {/* Creator Attribution Block (Unboxed Editorial Style) */}
              <div className="pb-6 border-b border-[#E4DACA] flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#665D50] block">
                    Creator & Developer
                  </span>
                  <p className="font-serif-gelasio font-bold text-lg text-[#241F1A] mt-0.5">
                    Aarogya Parajuli
                  </p>
                </div>
                <span className="text-xs font-medium text-[#9E7447] whitespace-nowrap">
                  DayScore Author
                </span>
              </div>

              {/* Navigation Links */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#665D50] tracking-wide block mb-3">
                  Sections
                </span>
                <nav className="flex flex-col divide-y divide-[#EDE5D8]">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-3 rounded-lg transition-colors group ${
                        link.highlight
                          ? "mt-2 bg-[#241F1A] text-[#FAF7F2] hover:bg-[#9E7447] px-4"
                          : "text-[#3A332A] hover:bg-[#F2ECE1] hover:text-[#241F1A]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-mono-tabular text-xs ${
                            link.highlight ? "text-[#DFCFAF]" : "text-[#9E7447]"
                          }`}
                        >
                          {link.number}.
                        </span>
                        <span className="font-serif-gelasio text-base font-medium">
                          {link.label}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${
                          link.highlight ? "text-[#FAF7F2]" : "text-[#665D50]"
                        }`}
                      />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Secondary Tools */}
              <div className="pt-4 border-t border-[#E4DACA] space-y-3">
                <span className="text-xs font-semibold text-[#665D50] block">
                  Resources
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onOpenPhilosophy();
                      setMenuOpen(false);
                    }}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E4DACA] hover:border-[#9E7447] hover:bg-[#F2ECE1] transition-colors text-xs text-[#241F1A] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-[#9E7447]" />
                    <span>Philosophy</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenHistory();
                      setMenuOpen(false);
                    }}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E4DACA] hover:border-[#9E7447] hover:bg-[#F2ECE1] transition-colors text-xs text-[#241F1A] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <History className="w-4 h-4 text-[#9E7447]" />
                    <span className="tabular-nums">Logs ({historyCount})</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Official App Link */}
            <div className="p-6 bg-[#F2ECE1] border-t border-[#E4DACA] space-y-3">
              <a
                href="https://dayscore.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-3 px-6 rounded-xl font-semibold text-xs tracking-wide bg-[#241F1A] text-[#FAF7F2] hover:bg-[#9E7447] transition-colors flex items-center justify-center gap-2"
              >
                <span>Open dayscore.ai.studio</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#DFCFAF]" />
              </a>

              <p className="text-xs text-[#665D50] text-center">
                Crafted by <strong className="text-[#241F1A] font-semibold">Aarogya Parajuli</strong>
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
