import React from 'react';
import { ViewTab, HeroProfile } from '../types';
import { sfx } from '../utils/audio';

interface NavigationProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  hero: HeroProfile;
  onOpenNewMission: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  unreadCount?: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onTabChange,
  hero,
  onOpenNewMission,
  soundEnabled,
  onToggleSound,
  unreadCount = 2,
}) => {
  const navItems: Array<{ id: ViewTab; label: string; icon: string; mobileLabel?: string }> = [
    { id: 'home', label: 'Home', icon: 'home', mobileLabel: 'Home' },
    { id: 'goals', label: 'Goals', icon: 'target', mobileLabel: 'Goals' },
    { id: 'quests', label: 'Quests', icon: 'swords', mobileLabel: 'Quests' },
    { id: 'progress', label: 'Progress', icon: 'query_stats', mobileLabel: 'Rank' },
    { id: 'achievements', label: 'Achievements', icon: 'workspace_premium', mobileLabel: 'Trophies' },
    { id: 'rewards', label: 'Rewards', icon: 'redeem', mobileLabel: 'Loot' },
    { id: 'profile', label: 'Profile', icon: 'person', mobileLabel: 'Profile' },
  ];

  const handleTabClick = (tabId: ViewTab) => {
    sfx.playClick();
    onTabChange(tabId);
  };

  return (
    <>
      {/* Mobile Top App Bar */}
      <header className="md:hidden bg-[#0b1326]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(221,183,255,0.1)] fixed top-0 w-full z-50 flex justify-between items-center px-4 h-16">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full border border-[#ddb7ff]/60 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(221,183,255,0.3)]">
            <img
              src={hero.avatarUrl}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="font-display font-black text-sm tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#ddb7ff] to-[#4cd7f6] uppercase">
              DAILY LEVEL UP
            </div>
            <div className="font-mono text-[10px] text-[#4cd7f6] leading-none">
              LVL {hero.level} • {hero.gems} 💎
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute SFX' : 'Enable SFX'}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#ddb7ff] hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-base">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>
          <button
            onClick={() => onTabChange('rewards')}
            className="w-8 h-8 rounded-full bg-[#009eb9]/20 border border-[#4cd7f6]/30 flex items-center justify-center text-[#4cd7f6] relative"
          >
            <span className="material-symbols-outlined text-base">redeem</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#b76dff] text-white rounded-full text-[8px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={onOpenNewMission}
            className="w-8 h-8 rounded-full bg-gradient-to-r from-[#b76dff] to-[#0566d9] flex items-center justify-center text-white shadow-[0_0_10px_rgba(183,109,255,0.5)]"
          >
            <span className="material-symbols-outlined text-base">add</span>
          </button>
        </div>
      </header>

      {/* Desktop Side Navigation Bar */}
      <nav className="hidden md:flex flex-col bg-[#131b2e]/60 backdrop-blur-2xl h-screen w-72 fixed left-0 top-0 z-40 border-r border-white/10 shadow-2xl shadow-black/50 py-8 select-none">
        {/* Commander Profile Head */}
        <div className="px-6 mb-6 flex flex-col items-center text-center">
          <div
            onClick={() => handleTabClick('profile')}
            className="relative cursor-pointer group mb-3"
          >
            <div className="w-20 h-20 rounded-full bg-[#2d3449] overflow-hidden border-2 border-[#ddb7ff] glow-active transition-transform group-hover:scale-105">
              <img
                src={hero.avatarUrl}
                alt="User Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-1 bg-[#171f33] border border-[#ddb7ff] text-[#ddb7ff] font-display font-black text-xs px-2 py-0.5 rounded-md shadow-lg">
              LVL {hero.level}
            </div>
          </div>

          <h1 className="font-display font-extrabold text-base text-[#ddb7ff] tracking-tight uppercase">
            HERO LEVEL {hero.level}
          </h1>
          <p className="font-mono text-xs text-[#4cd7f6] mt-0.5 tracking-wider">
            {hero.className} Class
          </p>
          <div className="flex items-center gap-3 mt-2 font-mono text-[11px] text-[#cfc2d6]">
            <span className="text-[#ffd700] flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px]">diamond</span>
              {hero.gems}
            </span>
            <span className="text-[#4cd7f6] flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px]">bolt</span>
              {hero.powerPercent}% Power
            </span>
            <span className="text-[#ffb4ab] flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px]">local_fire_department</span>
              {hero.streakDays}d
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="px-5 mb-4">
          <button
            onClick={() => {
              sfx.playClick();
              onOpenNewMission();
            }}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#b76dff] via-[#842bd2] to-[#0566d9] text-white font-mono font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(183,109,255,0.4)] hover:shadow-[0_0_30px_rgba(183,109,255,0.7)] hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            NEW MISSION AVAILABLE
          </button>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-mono text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#acedff] border-l-4 border-[#4cd7f6] bg-[#009eb9]/20 shadow-[0_0_15px_rgba(76,215,246,0.15)] translate-x-1'
                    : 'text-[#cfc2d6] hover:text-white hover:bg-white/5 hover:translate-x-1'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] transition-colors ${
                    isActive ? 'text-[#4cd7f6]' : 'text-[#cfc2d6]'
                  }`}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span className="tracking-wider">{item.label}</span>
                {item.id === 'rewards' && unreadCount > 0 && (
                  <span className="ml-auto bg-[#b76dff] text-white text-[10px] px-2 py-0.5 rounded-full font-mono">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer controls: Audio & settings */}
        <div className="px-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#cfc2d6]">
          <button
            onClick={onToggleSound}
            className="flex items-center gap-1.5 hover:text-[#ddb7ff] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
            <span className="font-mono text-[11px]">{soundEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>
          <span className="font-mono text-[10px] text-white/30 tracking-widest">v2.4.0</span>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 pb-safe bg-[#171f33]/90 backdrop-blur-md rounded-t-2xl border-t border-white/15 shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
        {navItems.slice(0, 5).map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#b76dff] text-white shadow-[0_0_15px_rgba(221,183,255,0.5)] scale-105'
                  : 'text-[#cfc2d6] hover:text-white active:scale-90'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-mono text-[10px] mt-0.5 tracking-tight">
                {item.mobileLabel || item.label}
              </span>
            </button>
          );
        })}
        {/* Profile / Rewards quick link for mobile */}
        <button
          onClick={() => handleTabClick('profile')}
          className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 cursor-pointer ${
            currentTab === 'profile'
              ? 'bg-[#b76dff] text-white shadow-[0_0_15px_rgba(221,183,255,0.5)] scale-105'
              : 'text-[#cfc2d6] hover:text-white active:scale-90'
          }`}
        >
          <span
            className="material-symbols-outlined text-[20px]"
            style={currentTab === 'profile' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            person
          </span>
          <span className="font-mono text-[10px] mt-0.5 tracking-tight">Profile</span>
        </button>
      </nav>
    </>
  );
};
