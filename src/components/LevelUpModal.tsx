import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { sfx } from '../utils/audio';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
  rewardXP?: number;
  rewardGems?: number;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  onClose,
  newLevel,
  rewardXP = 500,
  rewardGems = 5,
}) => {
  useEffect(() => {
    if (isOpen) {
      sfx.playLevelUp();
      // Trigger cyberpunk themed confetti burst
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ddb7ff', '#4cd7f6', '#ffd700', '#842bd2'],
      });

      const timeout = setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
          colors: ['#4cd7f6', '#ddb7ff'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
          colors: ['#ffd700', '#ddb7ff'],
        });
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0b1326]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 glass-panel rounded-2xl p-8 max-w-md w-full border-t border-t-[#ddb7ff] text-center glow-active animate-[pulse-glow-purple_2s_infinite]">
        {/* Ambient Ping Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          <div className="absolute top-4 left-4 w-2.5 h-2.5 bg-[#ddb7ff] rounded-full animate-ping" />
          <div
            className="absolute bottom-10 right-8 w-3 h-3 bg-[#4cd7f6] rounded-full animate-ping"
            style={{ animationDelay: '0.5s' }}
          />
          <div
            className="absolute top-1/2 left-8 w-2 h-2 bg-[#ffd700] rounded-full animate-ping"
            style={{ animationDelay: '1s' }}
          />
        </div>

        {/* Level Emblem */}
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#ddb7ff] via-[#b76dff] to-[#842bd2] p-1.5 shadow-[0_0_50px_rgba(221,183,255,0.8)]">
          <div className="w-full h-full bg-[#0b1326] rounded-full flex items-center justify-center border-4 border-[#ddb7ff]">
            <span className="font-display font-black text-5xl text-[#ddb7ff] drop-shadow-[0_0_15px_rgba(221,183,255,0.8)]">
              {newLevel}
            </span>
          </div>
        </div>

        <h2 className="font-display text-3xl font-extrabold text-white mb-2 tracking-tight">
          ✨ LEVEL UP! ✨
        </h2>
        <p className="font-display text-lg text-[#ddb7ff] font-semibold mb-6">
          LEVEL {newLevel} UNLOCKED
        </p>

        {/* Reward Stats Box */}
        <div className="bg-[#171f33]/80 rounded-xl p-4 mb-8 border border-white/10 shadow-inner">
          <p className="font-mono text-xs font-bold text-[#cfc2d6] mb-3 tracking-widest uppercase">
            REWARDS GAINED:
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-[#4cd7f6] bg-[#009eb9]/20 px-4 py-1.5 rounded-full border border-[#4cd7f6]/30">
              <span className="material-symbols-outlined text-base">toll</span>
              <span className="font-display font-bold text-sm">+{rewardXP} XP</span>
            </div>
            <div className="flex items-center gap-2 text-[#ffd700] bg-[#ffd700]/15 px-4 py-1.5 rounded-full border border-[#ffd700]/30">
              <span className="material-symbols-outlined text-base">diamond</span>
              <span className="font-display font-bold text-sm">{rewardGems} Gems</span>
            </div>
          </div>
        </div>

        {/* Claim Action */}
        <button
          onClick={() => {
            sfx.playClick();
            onClose();
          }}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#842bd2] text-white font-display font-bold text-base tracking-wider uppercase shadow-[0_0_30px_rgba(221,183,255,0.5)] hover:brightness-110 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
        >
          CLAIM REWARD
        </button>
      </div>
    </div>
  );
};
