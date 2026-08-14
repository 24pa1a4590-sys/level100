import React, { useState } from 'react';
import { Goal, HeroProfile } from '../types';
import { sfx } from '../utils/audio';

interface GoalsViewProps {
  hero: HeroProfile;
  goals: Goal[];
  onOpenNewMission: () => void;
  onOpenSkillTree: () => void;
  onAdvanceGoal: (goalId: string) => void;
}

export const GoalsView: React.FC<GoalsViewProps> = ({
  hero,
  goals,
  onOpenNewMission,
  onOpenSkillTree,
  onAdvanceGoal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'LEARNING' | 'CAREER' | 'FITNESS' | 'FINANCE'>('ALL');
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  const categories = [
    { id: 'LEARNING', label: 'Learning', desc: 'Master PySpark', icon: 'school', color: '#ddb7ff' },
    { id: 'CAREER', label: 'Career', desc: 'Promotion', icon: 'work', color: '#4cd7f6' },
    { id: 'FITNESS', label: 'Fitness', desc: 'Marathon', icon: 'fitness_center', color: '#ffb4ab' },
    { id: 'FINANCE', label: 'Finance', desc: 'Savings', icon: 'account_balance', color: '#adc6ff' },
  ];

  const filteredGoals =
    selectedCategory === 'ALL'
      ? goals
      : goals.filter((g) => g.category === selectedCategory);

  const currentActiveGoal = filteredGoals[activeGoalIndex] || goals[0];

  const handleCategoryClick = (catId: any) => {
    sfx.playClick();
    setSelectedCategory((prev) => (prev === catId ? 'ALL' : catId));
    setActiveGoalIndex(0);
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset =
    circumference - ((currentActiveGoal?.completionPercentage || 80) / 100) * circumference;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-[#ddb7ff] tracking-tight uppercase drop-shadow-[0_0_20px_rgba(221,183,255,0.4)]">
            MISSION DIRECTIVES
          </h2>
          <p className="font-body text-base text-[#cfc2d6] mt-1">
            Strategic objectives for personal evolution & career ascension.
          </p>
        </div>
        <button
          onClick={() => {
            sfx.playClick();
            onOpenNewMission();
          }}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white font-mono text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(183,109,255,0.4)] flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">add_task</span>
          NEW DIRECTIVE
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Categories Grid & Active Objective Card */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Categories Grid (2x2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`glass-card rounded-2xl p-4 flex items-center gap-4 border-t-2 cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#2d3449] border-t-[#4cd7f6] glow-cyan -translate-y-0.5'
                      : 'hover:bg-white/5 border-t-white/10 hover:border-t-[#ddb7ff]'
                  }`}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-base text-white">{cat.label}</h3>
                    <p className="font-body text-xs text-[#cfc2d6] truncate">{cat.desc}</p>
                  </div>
                  {isSelected && (
                    <span className="material-symbols-outlined text-[#4cd7f6] text-lg">
                      check_circle
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Goal Detail Card */}
          {currentActiveGoal && (
            <div className="glass-panel rounded-3xl p-6 md:p-8 border-t-2 border-t-[#ddb7ff] glow-active relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#b76dff]/15 rounded-full blur-[80px] pointer-events-none" />

              <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-[#ddb7ff] text-sm animate-pulse">
                      local_fire_department
                    </span>
                    <span className="font-mono text-xs text-[#ddb7ff] font-bold uppercase tracking-widest">
                      ACTIVE OBJECTIVE • {currentActiveGoal.category}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl md:text-3xl text-white mb-2">
                    {currentActiveGoal.title}
                  </h3>

                  <p className="font-body text-sm text-[#cfc2d6] mb-6 leading-relaxed">
                    {currentActiveGoal.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="bg-[#171f33]/80 rounded-xl p-3.5 border border-white/10">
                      <span className="block font-mono text-[10px] text-[#cfc2d6] uppercase tracking-wider mb-0.5">
                        XP YIELD
                      </span>
                      <span className="font-display font-bold text-base text-[#4cd7f6]">
                        {currentActiveGoal.xpYield} / {currentActiveGoal.maxXpYield}
                      </span>
                    </div>

                    <div className="bg-[#171f33]/80 rounded-xl p-3.5 border border-white/10">
                      <span className="block font-mono text-[10px] text-[#cfc2d6] uppercase tracking-wider mb-0.5">
                        TIME REMAINING
                      </span>
                      <span className="font-display font-bold text-base text-[#ffb4ab]">
                        {currentActiveGoal.daysRemaining} Days
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        sfx.playClick();
                        onOpenSkillTree();
                      }}
                      className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#842bd2] text-white font-mono text-xs font-bold shadow-[0_0_20px_rgba(221,183,255,0.4)] hover:shadow-[0_0_30px_rgba(221,183,255,0.7)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                    >
                      VIEW SKILL TREE
                    </button>

                    <button
                      onClick={() => {
                        sfx.playXPGain();
                        onAdvanceGoal(currentActiveGoal.id);
                      }}
                      className="py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-bold border border-white/10 transition-all cursor-pointer"
                    >
                      + PROGRESS LOG (+50 XP)
                    </button>
                  </div>
                </div>

                {/* Progress Ring Graphic */}
                <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#4cd7f6"
                      strokeWidth="8"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      style={{
                        transition: 'stroke-dashoffset 0.8s ease-in-out',
                        filter: 'drop-shadow(0 0 10px rgba(76,215,246,0.7))',
                      }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-display font-black text-3xl text-white">
                      {currentActiveGoal.completionPercentage}%
                    </span>
                    <span className="font-mono text-[9px] text-[#4cd7f6] font-bold tracking-widest">
                      COMPLETE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Commander Status & Path to Mastery Timeline */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Commander Status Card */}
          <div className="glass-card rounded-2xl p-5 border-t-2 border-t-[#4cd7f6]/40">
            <h4 className="font-mono text-xs text-[#cfc2d6] uppercase tracking-widest mb-4">
              COMMANDER STATUS
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                <span className="font-body text-sm text-[#dae2fd]">Goals Completed</span>
                <span className="font-display font-bold text-lg text-[#ddb7ff]">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body text-sm text-[#dae2fd]">Current Focus</span>
                <span className="font-mono text-xs text-[#4cd7f6] bg-[#009eb9]/20 border border-[#4cd7f6]/30 px-2.5 py-1 rounded-lg">
                  Data Engineering
                </span>
              </div>
            </div>
          </div>

          {/* Path to Mastery Milestone Timeline */}
          <div className="glass-card rounded-2xl p-5 border-t-2 border-t-white/10 flex-1">
            <h4 className="font-mono text-xs text-[#cfc2d6] uppercase tracking-widest mb-6">
              PATH TO MASTERY
            </h4>

            <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:left-2.5 before:w-0.5 before:bg-gradient-to-b before:from-[#4cd7f6] before:via-[#ddb7ff]/40 before:to-white/10">
              {/* Unlocked Node */}
              <div className="relative group">
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#0b1326] border-2 border-[#4cd7f6] shadow-[0_0_10px_rgba(76,215,246,0.8)] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#4cd7f6]" />
                </div>
                <div className="glass-card p-3.5 rounded-xl border border-[#4cd7f6]/30">
                  <h5 className="font-display font-bold text-sm text-white">SQL Mastery</h5>
                  <p className="font-mono text-xs text-[#4cd7f6]">Unlocked</p>
                </div>
              </div>

              {/* In Progress Node */}
              <div className="relative group">
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#0b1326] border-2 border-[#ddb7ff] shadow-[0_0_12px_rgba(221,183,255,0.7)] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[10px] text-[#ddb7ff]">lock_open</span>
                </div>
                <div className="glass-card p-3.5 rounded-xl border border-[#ddb7ff]/50 glow-active">
                  <h5 className="font-display font-bold text-sm text-white">Data Architecture</h5>
                  <p className="font-mono text-xs text-[#ddb7ff]">In Progress</p>
                </div>
              </div>

              {/* Locked Node */}
              <div className="relative group opacity-60">
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#0b1326] border-2 border-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[10px] text-white/40">lock</span>
                </div>
                <div className="glass-card p-3.5 rounded-xl">
                  <h5 className="font-display font-semibold text-sm text-white">Advanced Analytics</h5>
                  <p className="font-mono text-xs text-[#cfc2d6]">Locked Level 45</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
