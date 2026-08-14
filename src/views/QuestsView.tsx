import React, { useState } from 'react';
import { HeroProfile, Quest, Goal } from '../types';
import { sfx } from '../utils/audio';

interface QuestsViewProps {
  hero: HeroProfile;
  quests: Quest[];
  goals: Goal[];
  onToggleQuest: (questId: string) => void;
  onIncrementProgress: (questId: string, amount: number) => void;
  onOpenNewMission: () => void;
  onOpenGoalDetail: (goalId: string) => void;
}

export const QuestsView: React.FC<QuestsViewProps> = ({
  hero,
  quests,
  goals,
  onToggleQuest,
  onIncrementProgress,
  onOpenNewMission,
  onOpenGoalDetail,
}) => {
  const [selectedGoalTab, setSelectedGoalTab] = useState<string>('LEARNING');

  const mainGoal = goals.find((g) => g.category === selectedGoalTab) || goals[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-[#ddb7ff] tracking-tight uppercase drop-shadow-[0_0_20px_rgba(221,183,255,0.4)]">
            ACTIVE DIRECTIVES
          </h1>
          <p className="font-body text-base text-[#cfc2d6] mt-1">
            Your current operational objectives and long-term targets.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-2 border border-[#4cd7f6]/40">
            <span className="material-symbols-outlined text-[#4cd7f6]">military_tech</span>
            <span className="font-display font-bold text-white text-sm">
              {hero.totalXP.toLocaleString()} XP
            </span>
          </div>
          <button
            onClick={() => {
              sfx.playClick();
              onOpenNewMission();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white font-mono text-xs font-bold shadow-[0_0_15px_rgba(183,109,255,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            + ADD DIRECTIVE
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Column: Daily Quests & Ascension Path (8 cols) */}
        <div className="xl:col-span-8 space-y-6">
          {/* Section: Daily Quests */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-[#adc6ff] text-2xl">swords</span>
              <h2 className="font-display font-bold text-xl text-[#adc6ff]">Daily Quests</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#adc6ff]/40 to-transparent ml-2" />
            </div>

            <div className="space-y-4">
              {quests.map((quest) => {
                const percent = Math.min(100, Math.round((quest.currentProgress / quest.maxProgress) * 100));

                return (
                  <div
                    key={quest.id}
                    className={`glass-panel rounded-2xl p-6 relative overflow-hidden transition-all duration-200 ${
                      quest.completed
                        ? 'opacity-80 border-l-4 border-l-[#4cd7f6]'
                        : 'border-l-4 border-l-[#4cd7f6] hover:bg-[#2d3449]/70 shadow-lg'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="bg-[#009eb9]/20 text-[#4cd7f6] border border-[#4cd7f6]/30 font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                            {quest.category}
                          </span>
                          <span className="font-mono text-xs text-[#cfc2d6]">
                            Daily Reset: {quest.resetTime || '4h 12m'}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-white">
                          {quest.title}
                        </h3>
                        <p className="font-body text-sm text-[#cfc2d6] mt-0.5">
                          {quest.description}
                        </p>
                      </div>

                      <div className="text-right sm:self-start">
                        <span className="font-display font-extrabold text-xl text-[#ddb7ff] drop-shadow-[0_0_8px_rgba(221,183,255,0.6)]">
                          +{quest.xpReward} XP
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar & Counter */}
                    <div className="mt-4">
                      <div className="flex justify-between font-mono text-xs text-[#cfc2d6] mb-1.5">
                        <span className="font-bold tracking-wider">PROGRESS</span>
                        <span className="font-bold text-white">
                          {quest.currentProgress.toLocaleString()} / {quest.maxProgress.toLocaleString()} {quest.unit}
                        </span>
                      </div>

                      <div className="h-2.5 bg-[#0b1326] rounded-full overflow-hidden relative border border-white/5">
                        <div
                          className="h-full bg-[#4cd7f6] rounded-full transition-all duration-500 shadow-[0_0_10px_#4cd7f6]"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex justify-end gap-3">
                      {!quest.completed ? (
                        <>
                          <button
                            onClick={() => {
                              sfx.playXPGain();
                              onIncrementProgress(quest.id, Math.ceil(quest.maxProgress / 4));
                            }}
                            className="bg-[#31394d] hover:bg-[#31394d]/80 text-white font-mono text-xs font-bold px-4 py-2 rounded-xl border border-white/10 transition-all cursor-pointer"
                          >
                            + STEP PROGRESS
                          </button>
                          <button
                            onClick={() => {
                              sfx.playQuestComplete();
                              onToggleQuest(quest.id);
                            }}
                            className="bg-gradient-to-r from-[#b76dff] to-[#842bd2] text-white font-mono text-xs font-bold px-5 py-2 rounded-xl shadow-[0_0_15px_rgba(221,183,255,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                          >
                            SYNC DATA / COMPLETE
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 text-[#4cd7f6] font-mono text-xs font-bold py-1">
                          <span className="material-symbols-outlined text-base">check_circle</span>
                          DIRECTIVE COMPLETED
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Section: Ascension Path (Horizontal Level Milestones) */}
          <section className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-[#ddb7ff] text-2xl">route</span>
              <h2 className="font-display font-bold text-xl text-[#ddb7ff]">Ascension Path</h2>
            </div>

            <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle at 50% 50%, #b76dff 0%, transparent 70%)',
                }}
              />

              <div className="relative z-10 flex flex-wrap md:flex-nowrap items-center justify-between gap-6 py-4">
                {/* Node Lvl 41 Flag */}
                <div className="flex flex-col items-center gap-2 z-10">
                  <div className="w-14 h-14 rounded-full bg-[#171f33] border-2 border-white/20 flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-[#cfc2d6]">flag</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#cfc2d6]">Lvl 41</span>
                </div>

                {/* Connecting Line 1 */}
                <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-white/20 to-[#ddb7ff] relative rounded-full">
                  <div className="absolute inset-0 bg-[#ddb7ff] shadow-[0_0_10px_#ddb7ff]" />
                </div>

                {/* Milestone Star */}
                <div className="flex flex-col items-center gap-2 z-10">
                  <div className="w-12 h-12 rounded-full bg-[#b76dff]/30 border-2 border-[#ddb7ff] flex items-center justify-center glow-active">
                    <span
                      className="material-symbols-outlined text-[#ddb7ff]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </div>
                </div>

                {/* Connecting Line 2 */}
                <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-[#ddb7ff] to-[#4cd7f6] relative rounded-full">
                  <div className="absolute inset-0 bg-[#4cd7f6] shadow-[0_0_10px_#4cd7f6]" />
                </div>

                {/* Node 42 (Current) */}
                <div className="flex flex-col items-center gap-2 z-20 relative">
                  <div className="absolute -inset-3 bg-[#4cd7f6]/25 rounded-full blur-lg animate-pulse" />
                  <div className="w-20 h-20 rounded-full bg-[#171f33] border-2 border-[#4cd7f6] flex items-center justify-center shadow-[0_0_25px_rgba(76,215,246,0.8)] relative cursor-pointer hover:scale-105 transition-transform">
                    <span className="font-display font-black text-3xl text-white">42</span>
                  </div>
                  <span className="font-mono text-xs font-extrabold text-[#4cd7f6] tracking-wider">
                    CURRENT
                  </span>
                </div>

                {/* Connecting Line 3 */}
                <div className="hidden md:block flex-1 h-1 bg-[#2d3449] rounded-full" />

                {/* Locked Node */}
                <div className="flex flex-col items-center gap-2 z-10 opacity-60">
                  <div className="w-12 h-12 rounded-full bg-[#171f33] border-2 border-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white/50">lock</span>
                  </div>
                </div>

                {/* Connecting Line 4 */}
                <div className="hidden md:block flex-1 h-1 bg-[#2d3449] rounded-full" />

                {/* Node Lvl 43 Trophy */}
                <div className="flex flex-col items-center gap-2 z-10 opacity-70">
                  <div className="w-14 h-14 rounded-full bg-[#171f33] border-2 border-white/20 flex items-center justify-center shadow-lg">
                    <span className="material-symbols-outlined text-[#cfc2d6]">workspace_premium</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#cfc2d6]">Lvl 43</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: My Goals (4 cols) */}
        <div className="xl:col-span-4 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-[#4cd7f6] text-2xl">track_changes</span>
            <h2 className="font-display font-bold text-xl text-[#4cd7f6]">My Goals</h2>
          </div>

          {/* Goal Category Toggle Chips */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'LEARNING', label: 'Learning', icon: 'school', color: '#4cd7f6' },
              { id: 'CAREER', label: 'Career', icon: 'work', color: '#adc6ff' },
              { id: 'FITNESS', label: 'Fitness', icon: 'fitness_center', color: '#ddb7ff' },
              { id: 'FINANCE', label: 'Finance', icon: 'payments', color: '#34d399' },
            ].map((cat) => {
              const isSelected = selectedGoalTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    sfx.playClick();
                    setSelectedGoalTab(cat.id);
                  }}
                  className={`glass-card p-3.5 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#4cd7f6] bg-[#009eb9]/20 shadow-[0_0_15px_rgba(76,215,246,0.3)]'
                      : 'hover:bg-white/5 border-white/5'
                  }`}
                >
                  <span className="material-symbols-outlined" style={{ color: cat.color }}>
                    {cat.icon}
                  </span>
                  <span className="font-mono text-xs font-bold text-white">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Goal Highlight Card */}
          {mainGoal && (
            <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-[#4cd7f6]/30 glow-cyan">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-9xl text-[#4cd7f6]">school</span>
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-[#009eb9]/30 text-[#4cd7f6] font-mono text-[10px] font-bold px-2.5 py-1 rounded-md border border-[#4cd7f6]/30">
                    {mainGoal.category}
                  </span>
                  <div className="flex items-center gap-1 text-[#cfc2d6] font-mono text-xs">
                    <span className="material-symbols-outlined text-sm">timer</span>
                    {mainGoal.daysRemaining}D REMAINING
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-2xl text-white mb-4">
                  {mainGoal.title}
                </h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between font-mono text-xs mb-1.5">
                      <span className="text-[#4cd7f6] font-bold">COMPLETION</span>
                      <span className="text-white font-bold">{mainGoal.completionPercentage}%</span>
                    </div>
                    <div className="h-2.5 bg-[#0b1326] rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-[#4cd7f6] shadow-[0_0_10px_#4cd7f6] rounded-full transition-all duration-500"
                        style={{ width: `${mainGoal.completionPercentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-end pt-4 border-t border-white/10">
                    <div>
                      <p className="font-mono text-[10px] text-[#cfc2d6] uppercase tracking-wider mb-0.5">
                        XP YIELD
                      </p>
                      <p className="font-display font-bold text-lg text-white">
                        {mainGoal.xpYield}
                        <span className="text-[#cfc2d6] text-sm font-normal"> / {mainGoal.maxXpYield}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => onOpenGoalDetail(mainGoal.id)}
                      className="w-10 h-10 rounded-full bg-[#222a3d] border border-white/20 flex items-center justify-center hover:bg-[#4cd7f6]/20 hover:border-[#4cd7f6] hover:text-[#4cd7f6] transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Queued Upcoming Goal */}
          <div
            onClick={() => onOpenGoalDetail('sql-patterns')}
            className="glass-card rounded-2xl p-4 flex items-center gap-4 opacity-75 hover:opacity-100 hover:bg-[#2d3449]/70 transition-all cursor-pointer border border-white/5"
          >
            <div className="w-12 h-12 rounded-xl bg-[#171f33] flex items-center justify-center border border-white/10 text-[#adc6ff]">
              <span className="material-symbols-outlined text-2xl">terminal</span>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-white">
                Advanced SQL Patterns
              </h4>
              <p className="font-mono text-xs text-[#cfc2d6]">QUEUED • 0% COMPLETE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
