import React, { useState } from 'react';
import { sfx } from '../utils/audio';

interface NewMissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddQuest: (quest: {
    title: string;
    category: 'FITNESS' | 'LEARNING' | 'CAREER' | 'FINANCE' | 'MINDFULNESS';
    description: string;
    xpReward: number;
    maxProgress: number;
    unit: string;
  }) => void;
  onAddGoal: (goal: {
    title: string;
    category: 'LEARNING' | 'CAREER' | 'FITNESS' | 'FINANCE';
    description: string;
    xpYield: number;
    daysRemaining: number;
  }) => void;
}

export const NewMissionModal: React.FC<NewMissionModalProps> = ({
  isOpen,
  onClose,
  onAddQuest,
  onAddGoal,
}) => {
  const [missionType, setMissionType] = useState<'quest' | 'goal'>('quest');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'FITNESS' | 'LEARNING' | 'CAREER' | 'FINANCE' | 'MINDFULNESS'>('LEARNING');
  const [xpReward, setXpReward] = useState(75);
  const [targetCount, setTargetCount] = useState(1);
  const [unit, setUnit] = useState('times');
  const [days, setDays] = useState(14);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (missionType === 'quest') {
      onAddQuest({
        title,
        category,
        description: description || `Complete operational objective: ${title}`,
        xpReward,
        maxProgress: Number(targetCount) || 1,
        unit: unit || 'times',
      });
    } else {
      onAddGoal({
        title,
        category: category as 'LEARNING' | 'CAREER' | 'FITNESS' | 'FINANCE',
        description: description || `Master major career/skill directive: ${title}`,
        xpYield: xpReward * 10,
        daysRemaining: Number(days) || 14,
      });
    }

    sfx.playChestOpen();
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0b1326]/80 backdrop-blur-md" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative z-10 glass-panel rounded-2xl p-6 md:p-8 max-w-lg w-full border border-white/10 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#b76dff]/20 border border-[#ddb7ff]/40 flex items-center justify-center text-[#ddb7ff]">
              <span className="material-symbols-outlined text-xl">bolt</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-white">Issue New Directive</h3>
              <p className="text-xs text-[#cfc2d6]">Configure operational objective or long-term target</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-[#cfc2d6] flex items-center justify-center cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Tab selector: Quest vs Goal */}
        <div className="grid grid-cols-2 gap-2 bg-[#171f33] p-1 rounded-xl mb-6 border border-white/5">
          <button
            type="button"
            onClick={() => setMissionType('quest')}
            className={`py-2 px-4 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              missionType === 'quest'
                ? 'bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white shadow-md'
                : 'text-[#cfc2d6] hover:text-white'
            }`}
          >
            DAILY QUEST (XP BOOST)
          </button>
          <button
            type="button"
            onClick={() => setMissionType('goal')}
            className={`py-2 px-4 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
              missionType === 'goal'
                ? 'bg-gradient-to-r from-[#009eb9] to-[#0566d9] text-white shadow-md'
                : 'text-[#cfc2d6] hover:text-white'
            }`}
          >
            MAJOR GOAL (CAMPAIGN)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
              Directive Name
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={missionType === 'quest' ? 'e.g. Read 20 Pages of Tech Book' : 'e.g. Master Deep Learning Architecture'}
              className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#4cd7f6] focus:ring-1 focus:ring-[#4cd7f6]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#4cd7f6]"
              >
                <option value="LEARNING">Learning</option>
                <option value="CAREER">Career</option>
                <option value="FITNESS">Fitness</option>
                <option value="FINANCE">Finance</option>
                <option value="MINDFULNESS">Mindfulness</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
                XP Reward
              </label>
              <input
                type="number"
                min="10"
                max="5000"
                value={xpReward}
                onChange={(e) => setXpReward(Number(e.target.value))}
                className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-2.5 text-[#4cd7f6] font-display font-bold text-sm focus:outline-none focus:border-[#4cd7f6]"
              />
            </div>
          </div>

          {missionType === 'quest' ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
                  Target Target Amount
                </label>
                <input
                  type="number"
                  min="1"
                  value={targetCount}
                  onChange={(e) => setTargetCount(Number(e.target.value))}
                  className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#4cd7f6]"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
                  Unit Label
                </label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="steps, pages, mins"
                  className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#4cd7f6]"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
                Days to Deadline
              </label>
              <input
                type="number"
                min="1"
                max="365"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#4cd7f6]"
              />
            </div>
          )}

          <div>
            <label className="block font-mono text-xs font-bold text-[#cfc2d6] mb-1 uppercase tracking-wider">
              Brief Briefing / Notes
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Operational context or instructions..."
              className="w-full bg-[#131b2e] border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#4cd7f6]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#b76dff] to-[#0566d9] text-white font-mono font-bold text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(183,109,255,0.4)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              DEPLOY DIRECTIVE (+XP)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
