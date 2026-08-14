import React, { useState } from 'react';
import { HeroProfile } from '../types';
import { sfx } from '../utils/audio';

interface ProgressViewProps {
  hero: HeroProfile;
  onTriggerLevelUpDemo: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ hero, onTriggerLevelUpDemo }) => {
  const [chartView, setChartView] = useState<'week' | 'month'>('week');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  const weeklyData = [
    { label: 'MON', xp: 450 },
    { label: 'TUE', xp: 620 },
    { label: 'WED', xp: 380 },
    { label: 'THU', xp: 850 },
    { label: 'FRI', xp: 920 },
    { label: 'SAT', xp: 1100 },
    { label: 'SUN', xp: 740 },
  ];

  const monthlyData = [
    { label: 'W1', xp: 3800 },
    { label: 'W2', xp: 4900 },
    { label: 'W3', xp: 5600 },
    { label: 'W4', xp: 6800 },
  ];

  const currentChartData = chartView === 'week' ? weeklyData : monthlyData;
  const maxXp = Math.max(...currentChartData.map((d) => d.xp));

  const odysseyNodes = [
    {
      level: 1,
      title: 'The Awakening',
      subtitle: 'Completed Nov 2025',
      status: 'completed',
      icon: 'done_all',
    },
    {
      level: hero.level,
      title: `${hero.className} Ascent`,
      subtitle: '65% to Level ' + (hero.level + 1),
      status: 'current',
      icon: 'bolt',
    },
    {
      level: 20,
      title: 'Grandmaster Rank',
      subtitle: 'Requires 45,000 XP',
      status: 'locked',
      icon: 'military_tech',
    },
    {
      level: 50,
      title: 'Cyber Legend Vanguard',
      subtitle: 'Final Transcendence',
      status: 'locked',
      icon: 'crown',
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-[#ddb7ff] tracking-tight uppercase drop-shadow-[0_0_20px_rgba(221,183,255,0.4)]">
            ODYSSEY PROGRESS
          </h1>
          <p className="font-body text-base text-[#cfc2d6] mt-1">
            Global XP telemetry, historical velocity, and milestone roadmap.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sfx.playClick();
              onTriggerLevelUpDemo();
            }}
            className="px-4 py-2.5 rounded-xl bg-[#ffd700]/15 border border-[#ffd700]/40 text-[#ffd700] font-mono text-xs font-bold hover:bg-[#ffd700]/25 transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(255,215,0,0.3)]"
          >
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            SIMULATE LEVEL UP
          </button>
        </div>
      </header>

      {/* Hero Odyssey Map Card */}
      <section className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden border-t-2 border-t-[#ddb7ff] glow-active">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <span className="font-mono text-xs text-[#ddb7ff] font-bold uppercase tracking-widest block mb-1">
              CAMPAIGN MAP • SECTOR 7
            </span>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Hero Evolution Roadmap
            </h2>
          </div>
          <div className="glass-card px-5 py-2.5 rounded-2xl flex items-center gap-3 border border-[#4cd7f6]/40">
            <span className="material-symbols-outlined text-[#4cd7f6] text-2xl">toll</span>
            <div>
              <span className="block font-mono text-[10px] text-[#cfc2d6] uppercase">TOTAL ACCUMULATED</span>
              <span className="font-display font-black text-lg text-white">
                {hero.totalXP.toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>

        {/* Milestone Node Progression Track */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {odysseyNodes.map((node, i) => {
            const isCompleted = node.status === 'completed';
            const isCurrent = node.status === 'current';

            return (
              <div
                key={node.level}
                className={`glass-card rounded-2xl p-5 relative border transition-all duration-300 ${
                  isCurrent
                    ? 'border-[#4cd7f6] bg-[#009eb9]/20 shadow-[0_0_25px_rgba(76,215,246,0.35)] -translate-y-1'
                    : isCompleted
                    ? 'border-[#ddb7ff]/40 bg-[#171f33]/80'
                    : 'border-white/5 opacity-60'
                }`}
              >
                {/* Node Icon Indicator */}
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display font-black text-base shadow-lg ${
                      isCurrent
                        ? 'bg-[#4cd7f6] text-[#0b1326] shadow-[0_0_20px_#4cd7f6]'
                        : isCompleted
                        ? 'bg-[#b76dff]/30 text-[#ddb7ff] border border-[#ddb7ff]/50'
                        : 'bg-[#171f33] text-white/40 border border-white/10'
                    }`}
                  >
                    {node.level}
                  </div>

                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      isCurrent
                        ? 'bg-[#4cd7f6]/30 text-[#4cd7f6] border border-[#4cd7f6]/40'
                        : isCompleted
                        ? 'bg-[#ddb7ff]/20 text-[#ddb7ff]'
                        : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {node.status}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-white mb-1">{node.title}</h3>
                <p className="font-mono text-xs text-[#cfc2d6]">{node.subtitle}</p>

                {isCurrent && (
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <div className="w-full bg-[#0b1326] h-1.5 rounded-full overflow-hidden">
                      <div className="h-full bg-[#4cd7f6] rounded-full w-[65%]" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Analytics Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* XP Velocity Chart (8 cols) */}
        <section className="lg:col-span-8 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6]">insights</span>
                <h3 className="font-display font-bold text-xl text-white">XP Velocity Telemetry</h3>
              </div>
              <p className="font-mono text-xs text-[#cfc2d6] mt-0.5">
                Output tracking across recent training cycles
              </p>
            </div>

            {/* Toggle View: Week / Month */}
            <div className="bg-[#171f33] p-1 rounded-xl flex border border-white/10">
              <button
                onClick={() => {
                  sfx.playClick();
                  setChartView('week');
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  chartView === 'week'
                    ? 'bg-[#009eb9] text-white shadow-md'
                    : 'text-[#cfc2d6] hover:text-white'
                }`}
              >
                7 DAYS
              </button>
              <button
                onClick={() => {
                  sfx.playClick();
                  setChartView('month');
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  chartView === 'month'
                    ? 'bg-[#009eb9] text-white shadow-md'
                    : 'text-[#cfc2d6] hover:text-white'
                }`}
              >
                4 WEEKS
              </button>
            </div>
          </div>

          {/* Interactive Bar Chart Graphic */}
          <div className="h-56 flex items-end justify-between gap-3 pt-8 px-2">
            {currentChartData.map((bar, idx) => {
              const heightPercent = Math.max(15, Math.round((bar.xp / maxXp) * 100));
              const isHovered = hoveredBarIndex === idx;

              return (
                <div
                  key={bar.label}
                  onMouseEnter={() => setHoveredBarIndex(idx)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                  className="flex-1 flex flex-col items-center gap-2 group relative cursor-pointer"
                >
                  {/* Floating tooltip */}
                  {isHovered && (
                    <div className="absolute -top-10 bg-[#222a3d] border border-[#ddb7ff] text-[#ddb7ff] font-mono font-bold text-xs px-2.5 py-1 rounded-md shadow-xl whitespace-nowrap z-20 animate-fadeIn">
                      +{bar.xp} XP
                    </div>
                  )}

                  {/* The bar */}
                  <div className="w-full max-w-[48px] bg-[#171f33] rounded-t-xl overflow-hidden relative h-44 flex items-end">
                    <div
                      className={`w-full rounded-t-xl transition-all duration-500 relative ${
                        isHovered
                          ? 'bg-[#ddb7ff] shadow-[0_0_20px_#ddb7ff]'
                          : 'bg-gradient-to-t from-[#0566d9] to-[#4cd7f6]'
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>

                  <span className="font-mono text-xs font-bold text-[#cfc2d6] group-hover:text-white">
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quest Completion & Active Streak (4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          {/* Donut Metric: 75% Quests */}
          <div className="glass-panel rounded-3xl p-6 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs text-[#cfc2d6] uppercase tracking-wider block mb-1">
                COMPLETION RATE
              </span>
              <h4 className="font-display font-extrabold text-2xl text-white">75% Quests</h4>
              <p className="font-mono text-xs text-[#4cd7f6] mt-1">18 of 24 objectives logged</p>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-[#4cd7f6] border-t-transparent flex items-center justify-center shadow-[0_0_15px_rgba(76,215,246,0.5)]">
              <span className="font-display font-black text-sm text-white">75%</span>
            </div>
          </div>

          {/* Active Streak Card */}
          <div className="glass-panel rounded-3xl p-6 flex items-center justify-between border-t-2 border-t-[#ffb4ab]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🔥</span>
                <span className="font-mono text-xs text-[#ffb4ab] font-bold uppercase tracking-wider">
                  ACTIVE STREAK
                </span>
              </div>
              <h4 className="font-display font-extrabold text-2xl text-white">{hero.streakDays} Days</h4>
              <p className="font-mono text-xs text-[#ffd700] mt-1">1.25x XP Multiplier Active</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#ffb4ab]/20 border border-[#ffb4ab]/40 flex items-center justify-center text-[#ffb4ab]">
              <span className="material-symbols-outlined text-3xl">local_fire_department</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
