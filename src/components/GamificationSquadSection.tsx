import React from "react";
import { Flame, Trophy, Users, Share2, HeartHandshake, ArrowRight } from "lucide-react";

export const GamificationSquadSection: React.FC = () => {
  const streakWeek = [
    { day: "Mon", score: 74 },
    { day: "Tue", score: 81 },
    { day: "Wed", score: 69 },
    { day: "Thu", score: 85 },
    { day: "Fri", score: 78 },
    { day: "Sat", score: 88 },
    { day: "Sun", score: 91 },
  ];

  const squadStandings = [
    { name: "Maya R.", streak: "19d", avg: 86 },
    { name: "Aarogya P.", streak: "14d", avg: 83 },
    { name: "Devon K.", streak: "11d", avg: 79 },
  ];

  return (
    <section id="squads" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E4DACA] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
              Habit Psychology
            </span>
            <h2 className="font-serif-gelasio text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241F1A] tracking-tight">
              Consistency Built on Momentum
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#544C41] max-w-md leading-relaxed">
            Supportive mechanics centered on positive reinforcement, honest streaks, and peer accountability without toxic hustle culture.
          </p>
        </div>

        {/* 2-Column Showcase: Streaks & Friendly Leaderboards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Streaks Card with 7-day Visual */}
          <div className="bg-[#FFFFFF]/95 rounded-2xl p-7 sm:p-8 border border-[#E4DACA] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] border border-[#FFEDD5] flex items-center justify-center text-[#C2410C]">
                  <Flame className="w-5 h-5" />
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[#9E7447]">
                  7-Day Streak Example
                </span>
              </div>
              <h3 className="font-serif-gelasio font-bold text-2xl text-[#241F1A]">
                Unbreakable Streaks
              </h3>
              <p className="text-sm text-[#544C41] leading-relaxed">
                Show up each evening for two minutes to close the loop on your day, spot weekly patterns, and keep steady momentum alive.
              </p>
            </div>

            <div className="grid grid-cols-7 gap-2 pt-4 border-t border-[#EDE5D8]">
              {streakWeek.map((entry) => (
                <div
                  key={entry.day}
                  className="bg-[#FAF7F2] border border-[#EDE5D8] rounded-lg py-2.5 text-center space-y-1"
                >
                  <span className="text-[11px] text-[#665D50] block">
                    {entry.day}
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#241F1A] block">
                    {entry.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboards Card with Peer Preview */}
          <div className="bg-[#FFFFFF]/95 rounded-2xl p-7 sm:p-8 border border-[#E4DACA] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FEFCE8] border border-[#FEF08A] flex items-center justify-center text-[#A16207]">
                  <Trophy className="w-5 h-5" />
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[#9E7447]">
                  Weekly Consistency
                </span>
              </div>
              <h3 className="font-serif-gelasio font-bold text-2xl text-[#241F1A]">
                Friendly Leaderboards
              </h3>
              <p className="text-sm text-[#544C41] leading-relaxed">
                Encourage friends and study partners through shared follow-through. Rankings highlight steady reflection and self-care—not burnout hours.
              </p>
            </div>

            <div className="divide-y divide-[#EDE5D8] pt-2 border-t border-[#EDE5D8]">
              {squadStandings.map((member, idx) => (
                <div
                  key={member.name}
                  className="py-2.5 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tabular text-[#9E7447] font-semibold w-4">
                      {idx + 1}.
                    </span>
                    <span className="font-medium text-[#241F1A]">
                      {member.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono-tabular text-[#544C41]">
                    <span>{member.streak} streak</span>
                    <span className="font-semibold text-[#241F1A]">
                      {member.avg} avg
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Squads Highlight Panel */}
        <div className="bg-[#FFFFFF]/95 rounded-2xl border border-[#E4DACA] p-7 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2.5">
              <span className="text-xs font-semibold text-[#9E7447] tracking-wide block">
                Social Accountability
              </span>
              <h3 className="font-serif-gelasio text-2xl sm:text-3xl font-bold text-[#241F1A]">
                Grow With Your Squad
              </h3>
              <p className="text-sm text-[#544C41] leading-relaxed">
                Solitary habits fade quietly. Invite classmates, friends, or study partners into shared circles built around encouragement.
              </p>
            </div>

            <a
              href="https://dayscore.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#241F1A] text-[#FAF7F2] hover:bg-[#9E7447] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap self-start lg:self-auto"
            >
              <span>Join a Squad at dayscore.ai.studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#EDE5D8]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#241F1A]">
                <Share2 className="w-4 h-4 text-[#9E7447]" />
                <h4 className="font-serif-gelasio font-bold text-base">
                  Share Wins Together
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[#544C41] leading-relaxed">
                Post breakthrough moments, study milestones, and healthy habits to keep your circle inspired.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#241F1A]">
                <HeartHandshake className="w-4 h-4 text-[#9E7447]" />
                <h4 className="font-serif-gelasio font-bold text-base">
                  Accountability That Feels Good
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[#544C41] leading-relaxed">
                Real support from real peers—gentle nudges when someone hits an uphill week, with zero pressure.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#241F1A]">
                <Users className="w-4 h-4 text-[#9E7447]" />
                <h4 className="font-serif-gelasio font-bold text-base">
                  Celebrate Milestones
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[#544C41] leading-relaxed">
                Every honest reflection counts. Turn daily consistency into a quiet, shared achievement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
