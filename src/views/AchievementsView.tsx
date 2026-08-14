import React, { useState } from 'react';
import { Achievement, RewardChest } from '../types';
import { sfx } from '../utils/audio';

interface AchievementsViewProps {
  achievements: Achievement[];
  chests: RewardChest[];
  onOpenChest: (chestId: string) => void;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  achievements,
  chests,
  onOpenChest,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Trophies' },
    { id: 'streak', label: 'Streak' },
    { id: 'coding', label: 'Coding' },
    { id: 'fitness', label: 'Fitness' },
    { id: 'goals', label: 'Directives' },
  ];

  const filtered =
    activeCategory === 'all'
      ? achievements
      : achievements.filter((a) => a.category === activeCategory);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-[#ddb7ff] tracking-tight uppercase drop-shadow-[0_0_20px_rgba(221,183,255,0.4)]">
            HALL OF LEGENDS
          </h1>
          <p className="font-body text-base text-[#cfc2d6] mt-1">
            Showcase of earned badges, valor commendations, and milestone trophies.
          </p>
        </div>

        <div className="glass-card px-5 py-2.5 rounded-2xl flex items-center gap-3 border border-[#ffd700]/30">
          <span className="material-symbols-outlined text-[#ffd700] text-2xl">workspace_premium</span>
          <div>
            <span className="block font-mono text-[10px] text-[#cfc2d6] uppercase">TROPHY PROGRESS</span>
            <span className="font-display font-black text-base text-white">
              {unlockedCount} / {achievements.length} UNLOCKED
            </span>
          </div>
        </div>
      </header>

      {/* Loot & Rewards Section */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-[#ffd700] text-2xl">inventory_2</span>
          <h2 className="font-display font-bold text-xl text-white">Claimable Loot & Chests</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chests.map((chest) => {
            const isReady = chest.status === 'ready';
            const isOpened = chest.status === 'opened';

            return (
              <div
                key={chest.id}
                className={`glass-panel rounded-3xl p-6 relative overflow-hidden border transition-all duration-300 ${
                  isReady
                    ? 'border-[#ffd700] glow-gold hover:-translate-y-1'
                    : isOpened
                    ? 'border-white/10 opacity-60'
                    : 'border-white/10 opacity-75'
                }`}
              >
                {/* Chest Icon / Graphic */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#ffd700]/10 border border-[#ffd700]/30 flex items-center justify-center text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.2)]">
                    <span className="material-symbols-outlined text-4xl">
                      {isOpened ? 'lock_open' : isReady ? 'redeem' : 'lock'}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      isReady
                        ? 'bg-[#ffd700] text-[#0b1326] shadow-[0_0_10px_#ffd700]'
                        : isOpened
                        ? 'bg-white/10 text-[#cfc2d6]'
                        : 'bg-[#222a3d] text-[#cfc2d6]'
                    }`}
                  >
                    {chest.status}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-1">{chest.title}</h3>
                <p className="font-body text-xs text-[#cfc2d6] mb-6">{chest.subtitle}</p>

                {isReady ? (
                  <button
                    onClick={() => {
                      sfx.playChestOpen();
                      onOpenChest(chest.id);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#ffb700] to-[#b76dff] text-[#0b1326] font-display font-extrabold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(255,215,0,0.5)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    OPEN NOW (+LOOT)
                  </button>
                ) : isOpened ? (
                  <div className="w-full py-2.5 rounded-xl bg-[#171f33] text-[#cfc2d6] font-mono text-xs text-center border border-white/5">
                    CLAIMED TODAY
                  </div>
                ) : (
                  <div className="w-full py-2.5 rounded-xl bg-[#171f33] text-[#cfc2d6] font-mono text-xs text-center border border-white/5 flex items-center justify-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">lock</span>
                    {chest.requirementText}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {filterTabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sfx.playClick();
                  setActiveCategory(tab.id);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#009eb9] text-white shadow-[0_0_12px_rgba(76,215,246,0.4)]'
                    : 'text-[#cfc2d6] hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const tierColor =
              item.tier === 'diamond'
                ? '#4cd7f6'
                : item.tier === 'gold'
                ? '#ffd700'
                : item.tier === 'silver'
                ? '#adc6ff'
                : '#cfc2d6';

            return (
              <div
                key={item.id}
                className={`glass-card rounded-3xl p-6 relative overflow-hidden border transition-all duration-200 ${
                  item.unlocked
                    ? 'border-white/15 hover:border-[#ddb7ff] hover:bg-[#2d3449]/70'
                    : 'border-white/5 opacity-50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border"
                    style={{
                      backgroundColor: `${tierColor}15`,
                      borderColor: `${tierColor}40`,
                      color: tierColor,
                    }}
                  >
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-base text-white">{item.title}</h3>
                      {item.unlocked ? (
                        <span className="material-symbols-outlined text-[#4cd7f6] text-lg">
                          check_circle
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-white/30 text-lg">lock</span>
                      )}
                    </div>
                    <p className="font-body text-xs text-[#cfc2d6] leading-relaxed">
                      {item.description}
                    </p>
                    {item.unlockedDate && (
                      <span className="block font-mono text-[10px] text-[#4cd7f6] mt-2">
                        Unlocked: {item.unlockedDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
