import React, { useState } from 'react';
import { HeroProfile, CareerLogItem, SkillNode } from '../types';
import { sfx } from '../utils/audio';

interface ProfileViewProps {
  hero: HeroProfile;
  careerLog: CareerLogItem[];
  skillNodes: SkillNode[];
  onUpgradeStat: (statKey: 'wis' | 'int' | 'cha' | 'str') => void;
  onUnlockSkill: (skillId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  hero,
  careerLog,
  skillNodes,
  onUpgradeStat,
  onUnlockSkill,
}) => {
  const [activeTab, setActiveTab] = useState<'attributes' | 'skills' | 'career'>('attributes');

  const { wis, int, cha, str } = hero.attributes;

  // Compute 4-axis SVG Radar chart coordinates
  // center = 100, 100. max radius = 70
  // Top: WIS (100, 100 - r * (wis/100))
  // Right: INT (100 + r * (int/100), 100)
  // Bottom: CHA (100, 100 + r * (cha/100))
  // Left: STR (100 - r * (str/100), 100)
  const maxR = 65;
  const pWis = { x: 100, y: 100 - maxR * (wis / 100) };
  const pInt = { x: 100 + maxR * (int / 100), y: 100 };
  const pCha = { x: 100, y: 100 + maxR * (cha / 100) };
  const pStr = { x: 100 - maxR * (str / 100), y: 100 };

  const polygonPoints = `${pWis.x},${pWis.y} ${pInt.x},${pInt.y} ${pCha.x},${pCha.y} ${pStr.x},${pStr.y}`;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Commander Hero Profile Header Card */}
      <section className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden border-t-2 border-t-[#ddb7ff] glow-active">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
          {/* Avatar Container */}
          <div className="relative group">
            <div className="w-28 h-28 rounded-full bg-[#171f33] border-4 border-[#ddb7ff] overflow-hidden shadow-[0_0_35px_rgba(221,183,255,0.6)]">
              <img
                src={hero.avatarUrl}
                alt="Commander"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-2 -right-1 bg-[#222a3d] border border-[#ddb7ff] text-[#ddb7ff] font-display font-black text-xs px-2.5 py-1 rounded-full shadow-lg">
              LVL {hero.level}
            </div>
          </div>

          {/* Bio & Details */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h1 className="font-display font-extrabold text-3xl text-white tracking-tight">
                  {hero.name}
                </h1>
                <p className="font-mono text-sm text-[#4cd7f6] mt-0.5">
                  {hero.className} • {hero.orderTitle}
                </p>
              </div>

              <div className="flex items-center justify-center md:justify-end gap-2">
                <span className="font-mono text-xs text-[#ffd700] bg-[#ffd700]/10 border border-[#ffd700]/30 px-3 py-1 rounded-full font-bold">
                  {hero.gems} 💎 GEMS
                </span>
                <span className="font-mono text-xs text-[#4cd7f6] bg-[#009eb9]/20 border border-[#4cd7f6]/30 px-3 py-1 rounded-full font-bold">
                  {hero.statPoints} AP AVAILABLE
                </span>
              </div>
            </div>

            {/* Level XP Bar */}
            <div className="mt-4">
              <div className="flex justify-between font-mono text-xs text-[#cfc2d6] mb-1.5">
                <span>EXPERIENCE TO LEVEL {hero.level + 1}</span>
                <span className="text-white font-bold">
                  {hero.currentXP.toLocaleString()} / {hero.maxXP.toLocaleString()} XP
                </span>
              </div>
              <div className="h-3 bg-[#0b1326] rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-[#b76dff] to-[#4cd7f6] shadow-[0_0_15px_#ddb7ff] rounded-full transition-all duration-500"
                  style={{ width: `${(hero.currentXP / hero.maxXP) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-white/10 pb-3">
        {[
          { id: 'attributes', label: 'Core Attributes & Radar', icon: 'radar' },
          { id: 'skills', label: 'Skill Mastery Tree', icon: 'account_tree' },
          { id: 'career', label: 'Career Timeline Log', icon: 'timeline' },
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sfx.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#009eb9] text-white shadow-[0_0_15px_rgba(76,215,246,0.3)]'
                  : 'text-[#cfc2d6] hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-base">{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ATTRIBUTES & RADAR */}
      {activeTab === 'attributes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          {/* Attributes Radar Chart (6 cols) */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center">
            <h3 className="font-display font-bold text-xl text-white mb-2 text-center">
              Attribute Matrix
            </h3>
            <p className="font-mono text-xs text-[#cfc2d6] mb-6 text-center">
              Wisdom (WIS), Intellect (INT), Charisma (CHA), Strength (STR)
            </p>

            <div className="relative w-64 h-64 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 200 200">
                {/* Background Grid Rings */}
                {[0.25, 0.5, 0.75, 1].map((scale) => (
                  <polygon
                    key={scale}
                    points={`100,${100 - maxR * scale} ${100 + maxR * scale},100 100,${
                      100 + maxR * scale
                    } ${100 - maxR * scale},100`}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(255,255,255,0.15)" />
                <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(255,255,255,0.15)" />

                {/* Stat Polygon */}
                <polygon
                  points={polygonPoints}
                  fill="rgba(76, 215, 246, 0.25)"
                  stroke="#4cd7f6"
                  strokeWidth="2.5"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(76,215,246,0.6))' }}
                />

                {/* Node Points */}
                <circle cx={pWis.x} cy={pWis.y} r="4" fill="#ddb7ff" />
                <circle cx={pInt.x} cy={pInt.y} r="4" fill="#4cd7f6" />
                <circle cx={pCha.x} cy={pCha.y} r="4" fill="#ffd700" />
                <circle cx={pStr.x} cy={pStr.y} r="4" fill="#ffb4ab" />
              </svg>

              {/* Labels */}
              <div className="absolute top-1 font-mono text-xs font-extrabold text-[#ddb7ff]">
                WIS {wis}
              </div>
              <div className="absolute right-1 font-mono text-xs font-extrabold text-[#4cd7f6]">
                INT {int}
              </div>
              <div className="absolute bottom-1 font-mono text-xs font-extrabold text-[#ffd700]">
                CHA {cha}
              </div>
              <div className="absolute left-1 font-mono text-xs font-extrabold text-[#ffb4ab]">
                STR {str}
              </div>
            </div>
          </div>

          {/* Stat Points Upgrade Controls (6 cols) */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 md:p-8 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Stat Allocation</h3>
                <p className="font-mono text-xs text-[#cfc2d6]">
                  Available Attribute Points: <span className="text-[#4cd7f6] font-bold">{hero.statPoints}</span>
                </p>
              </div>
            </div>

            {[
              {
                key: 'wis' as const,
                name: 'Wisdom (WIS)',
                value: wis,
                desc: 'Focus resilience & mindfulness capacity',
                color: '#ddb7ff',
              },
              {
                key: 'int' as const,
                name: 'Intellect (INT)',
                value: int,
                desc: 'Coding speed & architectural problem solving',
                color: '#4cd7f6',
              },
              {
                key: 'cha' as const,
                name: 'Charisma (CHA)',
                value: cha,
                desc: 'Leadership, teamwork & communication yield',
                color: '#ffd700',
              },
              {
                key: 'str' as const,
                name: 'Strength (STR)',
                value: str,
                desc: 'Physical stamina, workouts & endurance',
                color: '#ffb4ab',
              },
            ].map((stat) => (
              <div
                key={stat.key}
                className="glass-card p-4 rounded-2xl border border-white/5 flex items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-sm text-white">{stat.name}</h4>
                    <span className="font-mono text-xs font-bold" style={{ color: stat.color }}>
                      {stat.value} / 100
                    </span>
                  </div>
                  <p className="font-body text-xs text-[#cfc2d6] mt-0.5">{stat.desc}</p>
                </div>

                <button
                  onClick={() => {
                    sfx.playXPGain();
                    onUpgradeStat(stat.key);
                  }}
                  disabled={hero.statPoints <= 0 || stat.value >= 100}
                  className="w-10 h-10 rounded-xl bg-[#b76dff]/20 border border-[#ddb7ff]/40 text-[#ddb7ff] hover:bg-[#b76dff] hover:text-white font-mono text-base font-bold flex items-center justify-center transition-all disabled:opacity-30 cursor-pointer"
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SKILL TREE */}
      {activeTab === 'skills' && (
        <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 animate-fadeIn">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Class Skill Mastery Tree</h3>
            <p className="font-body text-sm text-[#cfc2d6] mt-1">
              Unlock neurological perks, passive stat boosters, and operational buffs with XP.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillNodes.map((skill) => {
              const isUnlocked = skill.status === 'unlocked';
              const isAvailable = skill.status === 'available';

              return (
                <div
                  key={skill.id}
                  className={`glass-card rounded-2xl p-5 border transition-all duration-300 ${
                    isUnlocked
                      ? 'border-[#4cd7f6] bg-[#009eb9]/20 shadow-[0_0_20px_rgba(76,215,246,0.3)]'
                      : isAvailable
                      ? 'border-[#ddb7ff] hover:bg-[#2d3449]/80'
                      : 'border-white/10 opacity-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isUnlocked
                          ? 'bg-[#4cd7f6] text-[#0b1326]'
                          : isAvailable
                          ? 'bg-[#ddb7ff]/20 text-[#ddb7ff]'
                          : 'bg-[#171f33] text-white/40'
                      }`}
                    >
                      <span className="material-symbols-outlined text-2xl">{skill.icon}</span>
                    </div>

                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        isUnlocked
                          ? 'bg-[#4cd7f6]/30 text-[#4cd7f6]'
                          : isAvailable
                          ? 'bg-[#ddb7ff]/20 text-[#ddb7ff]'
                          : 'bg-white/5 text-white/40'
                      }`}
                    >
                      {skill.status}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base text-white mb-1">{skill.title}</h4>
                  <p className="font-body text-xs text-[#cfc2d6] mb-4">{skill.description}</p>

                  {isUnlocked ? (
                    <div className="text-center py-2 bg-[#009eb9]/30 rounded-xl text-[#4cd7f6] font-mono text-xs font-bold border border-[#4cd7f6]/30">
                      ACTIVE PERK
                    </div>
                  ) : isAvailable ? (
                    <button
                      onClick={() => {
                        sfx.playChestOpen();
                        onUnlockSkill(skill.id);
                      }}
                      className="w-full py-2 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white font-mono text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer"
                    >
                      UNLOCK ({skill.costXP} XP)
                    </button>
                  ) : (
                    <div className="text-center py-2 bg-[#171f33] rounded-xl text-[#cfc2d6] font-mono text-xs border border-white/5">
                      Req. Level {skill.levelReq}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CAREER LOG */}
      {activeTab === 'career' && (
        <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 animate-fadeIn">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Commander Ascension History</h3>
            <p className="font-body text-sm text-[#cfc2d6] mt-1">
              Historical timeline of major promotions, certificates, and life milestones.
            </p>
          </div>

          <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:left-2.5 before:w-0.5 before:bg-gradient-to-b before:from-[#4cd7f6] before:via-[#ddb7ff] before:to-transparent">
            {careerLog.map((log) => (
              <div key={log.id} className="relative group">
                <div
                  className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-[#0b1326] border-2 flex items-center justify-center shadow-md"
                  style={{ borderColor: log.color }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: log.color }} />
                </div>

                <div className="glass-card p-4 rounded-2xl border border-white/10 hover:bg-[#2d3449]/70 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4 className="font-display font-bold text-base text-white">{log.title}</h4>
                    <span className="font-mono text-xs text-[#4cd7f6]">{log.date}</span>
                  </div>
                  <p className="font-body text-sm text-[#cfc2d6]">{log.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
