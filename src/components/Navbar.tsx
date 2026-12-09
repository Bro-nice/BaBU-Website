import React, { useState, useEffect } from "react";
import {
  ExternalLink,
  Menu,
  X,
  HelpCircle,
  ArrowRight,
  Volume2,
  VolumeX,
} from "lucide-react";

interface NavbarProps {
  onOpenPhilosophy: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPhilosophy,
  soundEnabled,
  onToggleSound,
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

  const chapters = [
    { href: "#horizon", label: "Overview", number: "00" },
    { href: "#context-lens", label: "Context Lens", number: "01" },
    { href: "#constellation", label: "Eight Dimensions", number: "02" },
    { href: "#diorama", label: "Inside BaBU.DayScore", number: "03" },
  ];

  return (
    <div className="sticky top-0 z-40">
      <nav className="bg-[#0B0816]/85 backdrop-blur-md border-b border-[#A78BFA]/12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#horizon"
            className="font-serif-gelasio font-bold text-lg sm:text-xl tracking-tight text-[#F7F4FF] hover:text-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] rounded-md px-1 -ml-1"
          >
            BaBU.DayScore
          </a>

          {/* Right Controls: Direct App Launch + 3-Line Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#7C5CE0] hover:bg-[#8B6CE8] text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <span>Open App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              id="btn-nav-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] px-2.5 rounded-lg text-[#EDE9FE] hover:text-[#FFFFFF] hover:bg-[#19142B] transition-colors duration-200 cursor-pointer border border-[#A78BFA]/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Minimal Slide-Over Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-16 z-40 bg-[#05030B]/65 backdrop-blur-xs flex justify-end transition-opacity"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="w-full max-w-sm bg-[#120E22] h-[calc(100vh-4rem)] shadow-2xl border-l border-[#A78BFA]/18 flex flex-col justify-between overflow-y-auto text-[#F5F2FF]"
            onClick={(e) => e.stopPropagation()}
            aria-label="Site navigation"
          >
            <div className="p-6 sm:p-8 space-y-8">
              {/* Creator Line */}
              <div className="pb-5 border-b border-[#A78BFA]/15">
                <span className="text-xs text-[#A79BC8] block">Created by</span>
                <p className="font-serif-gelasio font-bold text-lg text-[#F7F4FF] mt-0.5">
                  Aarogya Parajuli
                </p>
              </div>

              {/* Chapters */}
              <nav className="flex flex-col divide-y divide-[#A78BFA]/10">
                {chapters.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 text-[#DFD8F5] hover:text-[#FFFFFF] transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono-tabular text-xs text-[#A78BFA]">
                        {link.number}.
                      </span>
                      <span className="font-serif-gelasio text-base font-medium">
                        {link.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#A79BC8] transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                ))}
              </nav>

              {/* Secondary Tools */}
              <div className="pt-4 border-t border-[#A78BFA]/15 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onOpenPhilosophy();
                    setMenuOpen(false);
                  }}
                  className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-[#1A1430] border border-[#A78BFA]/20 hover:border-[#A78BFA]/45 transition-colors text-xs text-[#F5F2FF] font-medium flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#C4B5FD]" />
                  <span>Evaluation Guide</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={soundEnabled ? "Mute audio" : "Enable audio"}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#1A1430] border border-[#A78BFA]/20 hover:border-[#A78BFA]/45 transition-colors text-xs text-[#F5F2FF] font-medium flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#C4B5FD]" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[#A79BC8]" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Official App Launch */}
            <div className="p-6 bg-[#0B0816] border-t border-[#A78BFA]/15 space-y-3">
              <a
                href="https://dayscore.ai.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] py-3 px-6 rounded-xl font-semibold text-xs tracking-wide bg-[#F5F2FF] text-[#120E22] hover:bg-[#DDD6FE] transition-colors flex items-center justify-center gap-2"
              >
                <span>Get Started at dayscore.ai.studio</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#5B3FD1]" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
