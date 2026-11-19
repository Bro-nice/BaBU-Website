import React from "react";
import { Cloud, Download, WifiOff } from "lucide-react";

export const DataPrivacySection: React.FC = () => {
  const pillars = [
    {
      icon: Cloud,
      title: "Auto-Syncs to Google Drive",
      body: "Your journal stays backed up inside your own private cloud. No proprietary lock-in; every entry remains in your hands.",
    },
    {
      icon: Download,
      title: "Download Anytime",
      body: "Export your complete reflection history, daily scores, and coaching notes as clean JSON, Markdown, or PDF in one click.",
    },
    {
      icon: WifiOff,
      title: "Works Offline",
      body: "Reflect anywhere—on flights, commutes, or in deep focus mode. Drafts save locally and sync seamlessly once you reconnect.",
    },
  ];

  return (
    <section
      id="privacy"
      className="relative z-10 py-20 sm:py-28 bg-[#F2ECE1]/80 backdrop-blur-[2px] border-y border-[#E4DACA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DFD4C1] pb-8">
          <div className="max-w-xl space-y-3">
            <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
              Data Sovereignty
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241F1A] tracking-tight">
              Your Data. Your Rules.
            </h2>
          </div>
          <p className="font-serif-gelasio text-base sm:text-lg text-[#544C41] italic max-w-md">
            Your reflections belong solely to you—never sold, never locked away.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#FFFFFF]/95 rounded-2xl p-7 border border-[#E4DACA] space-y-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#EDE5D8] flex items-center justify-center text-[#9E7447]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-gelasio font-bold text-xl text-[#241F1A]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#544C41] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
