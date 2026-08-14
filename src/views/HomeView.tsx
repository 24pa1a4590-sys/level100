import React, { useState } from 'react';
import { HeroProfile, Quest } from '../types';
import { ThreeHeroAvatar } from '../components/ThreeHeroAvatar';
import { sfx } from '../utils/audio';

interface HomeViewProps {
  hero: HeroProfile;
  quests: Quest[];
  onToggleQuest: (questId: string) => void;
  onOpenNewMission: () => void;
  onViewAllQuests: () => void;
  onViewSkillTree: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  hero,
  quests,
  onToggleQuest,
  onOpenNewMission,
  onViewAllQuests,
}) => {
  const [floatingXP, setFloatingXP] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

  const handleQuestClick = (quest: Quest, e: React.MouseEvent) => {
    if (!quest.completed) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const id = Date.now();
      setFloatingXP((prev) => [
        ...prev,
        {
          id,
          text: `+${quest.xpReward} XP`,
          x: rect.left + rect.width / 2,
          y: rect.top,
        },
      ]);

      setTimeout(() => {
        setFloatingXP((prev) => prev.filter((item) => item.id !== id));
      }, 1500);
    }
    onToggleQuest(quest.id);
  };

  const progressPercent = Math.min(100, Math.round((hero.currentXP / hero.maxXP) * 100));
  // SVG circular circumference for r=70 is ~440
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Floating XP notifications */}
      {floatingXP.map((fx) => (
        <div
          key={fx.id}
          className="fixed pointer-events-none z-[99] text-[#4cd7f6] font-display font-black text-xl drop-shadow-[0_0_12px_#4cd7f6] animate-floatUp"
          style={{ left: fx.x, top: fx.y }}
        >
          {fx.text}
        </div>
      ))}

      {/* Hero Welcome Banner */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight flex items-center gap-3">
            GOOD MORNING <span className="inline-block animate-wave origin-bottom-right">👋</span>
          </h2>
          <p className="font-display text-lg text-[#4cd7f6] font-semibold mt-1">
            Ready to Level Up?
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-2 border border-[#4cd7f6]/30">
            <span className="material-symbols-outlined text-[#4cd7f6]">military_tech</span>
            <span className="font-display font-bold text-white text-sm">
              {hero.totalXP.toLocaleString()} TOTAL XP
            </span>
          </div>
          <button
            onClick={() => {
              sfx.playClick();
              onOpenNewMission();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white font-mono text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(183,109,255,0.4)] flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            NEW QUEST
          </button>
        </div>
      </header>

      {/* Main Grid: Avatar & Progress (Left 8 cols) + Daily Quests (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Center Hero Avatar & Level Progress */}
        <section className="lg:col-span-8 glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center relative min-h-[460px] overflow-hidden group">
          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#4cd7f6]/10 rounded-full blur-[90px] pointer-events-none group-hover:bg-[#ddb7ff]/15 transition-all duration-700" />

          {/* Interactive 3D Avatar Centerpiece */}
          <div className="relative w-64 h-64 flex items-center justify-center mb-6">
            {/* SVG Circular XP Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="8"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="#4cd7f6"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 1s ease-in-out',
                  filter: 'drop-shadow(0 0 10px rgba(76,215,246,0.8))',
                }}
              />
            </svg>

            {/* 3D Canvas / Avatar Container */}
            <div className="w-48 h-48 rounded-full overflow-hidden relative z-10 shadow-[0_0_40px_rgba(76,215,246,0.25)] bg-[#0b1326]/60 border border-white/10">
              <ThreeHeroAvatar size="md" interactive={true} />
            </div>

            {/* Level Badge Pill */}
            <div className="absolute -bottom-3 bg-[#222a3d] border border-[#ddb7ff]/60 px-5 py-1.5 rounded-full z-20 shadow-[0_0_20px_rgba(221,183,255,0.6)]">
              <span className="font-display font-black text-sm text-[#ddb7ff] tracking-wider uppercase">
                LEVEL {hero.level}
              </span>
            </div>
          </div>

          {/* XP Progress Label */}
          <div className="text-center mb-6 z-10">
            <p className="font-mono text-xs text-[#cfc2d6] uppercase tracking-widest mb-1">
              CURRENT PROGRESS ({progressPercent}%)
            </p>
            <p className="font-display font-extrabold text-2xl text-white tracking-tight">
              {hero.currentXP.toLocaleString()}{' '}
              <span className="text-[#cfc2d6] text-base font-normal">/ {hero.maxXP.toLocaleString()} XP</span>
            </p>
          </div>

          {/* Quick Stats Bento: Streak & Power */}
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md z-10">
            <div className="flex-1 glass-card p-4 rounded-2xl text-center flex flex-col items-center justify-center hover:bg-[#2d3449]/70 transition-all border border-white/5">
              <span className="text-2xl mb-1.5 animate-bounce" style={{ animationDuration: '2.5s' }}>
                🔥
              </span>
              <span className="font-display font-bold text-lg text-white">
                {hero.streakDays} DAY
              </span>
              <span className="font-mono text-[10px] text-[#cfc2d6] uppercase tracking-wider mt-0.5">
                ACTIVE STREAK
              </span>
            </div>

            <div className="flex-1 glass-card p-4 rounded-2xl text-center flex flex-col items-center justify-center hover:bg-[#2d3449]/70 transition-all border border-white/5">
              <span className="text-2xl mb-1.5 animate-pulse text-[#4cd7f6]">⚡</span>
              <span className="font-display font-bold text-lg text-[#4cd7f6]">
                {hero.powerPercent}%
              </span>
              <span className="font-mono text-[10px] text-[#cfc2d6] uppercase tracking-wider mt-0.5">
                TODAY'S POWER
              </span>
            </div>
          </div>
        </section>

        {/* Right Column: Daily Quests */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ddb7ff] text-xl">swords</span>
              <h3 className="font-display font-bold text-lg text-white tracking-wide">
                DAILY QUESTS
              </h3>
            </div>
            <button
              onClick={onViewAllQuests}
              className="font-mono text-xs text-[#ddb7ff] hover:text-white transition-colors cursor-pointer"
            >
              VIEW ALL
            </button>
          </div>

          {/* Quest Cards */}
          <div className="space-y-3.5">
            {quests.map((quest) => {
              const borderTopColor =
                quest.category === 'FITNESS'
                  ? 'border-t-[#4cd7f6]'
                  : quest.category === 'LEARNING'
                  ? 'border-t-[#ddb7ff]'
                  : 'border-t-[#adc6ff]';

              const progress = Math.min(100, Math.round((quest.currentProgress / quest.maxProgress) * 100));

              return (
                <div
                  key={quest.id}
                  onClick={(e) => handleQuestClick(quest, e)}
                  className={`glass-card rounded-2xl p-4 relative overflow-hidden group cursor-pointer transition-all duration-200 border-t-2 ${borderTopColor} ${
                    quest.completed
                      ? 'opacity-70 bg-[#171f33]/40'
                      : 'hover:bg-[#2d3449]/80 hover:translate-x-1 shadow-lg'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="pr-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-[#cfc2d6] font-bold">
                          {quest.category}
                        </span>
                        {quest.completed && (
                          <span className="font-mono text-[9px] text-[#4cd7f6] font-bold">COMPLETED</span>
                        )}
                      </div>
                      <h4
                        className={`font-display font-semibold text-sm ${
                          quest.completed ? 'line-through text-[#cfc2d6]' : 'text-white'
                        }`}
                      >
                        {quest.title}
                      </h4>
                      <p className="font-mono text-xs text-[#ddb7ff] font-bold mt-1">
                        +{quest.xpReward} XP
                      </p>
                    </div>

                    {/* Completion Checkbox Ring */}
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        quest.completed
                          ? 'border-[#4cd7f6] bg-[#009eb9]/30 text-[#4cd7f6] shadow-[0_0_12px_rgba(76,215,246,0.6)]'
                          : 'border-white/20 group-hover:border-[#ddb7ff] group-hover:text-[#ddb7ff]'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-sm transition-opacity ${
                          quest.completed ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                        }`}
                      >
                        check
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-[#0b1326] h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 rounded-full ${
                        quest.completed
                          ? 'bg-[#4cd7f6] w-full'
                          : quest.category === 'FITNESS'
                          ? 'bg-[#4cd7f6]'
                          : 'bg-[#ddb7ff]'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Add Quest Button */}
          <button
            onClick={() => {
              sfx.playClick();
              onOpenNewMission();
            }}
            className="w-full py-3 rounded-xl border border-dashed border-white/20 text-[#cfc2d6] font-mono text-xs font-bold hover:border-[#ddb7ff] hover:text-[#ddb7ff] hover:bg-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            CUSTOM QUEST
          </button>
        </section>
      </div>
    </div>
  );
};
