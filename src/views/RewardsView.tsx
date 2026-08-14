import React, { useState } from 'react';
import { HeroProfile, RewardChest, InventoryItem, LootHistoryItem } from '../types';
import { sfx } from '../utils/audio';

interface RewardsViewProps {
  hero: HeroProfile;
  chests: RewardChest[];
  inventory: InventoryItem[];
  lootHistory: LootHistoryItem[];
  onOpenChest: (chestId: string) => void;
  onUseItem: (itemId: string) => void;
  onBuyChestWithGems?: () => void;
}

export const RewardsView: React.FC<RewardsViewProps> = ({
  hero,
  chests,
  inventory,
  lootHistory,
  onOpenChest,
  onUseItem,
}) => {
  const [selectedInventoryTab, setSelectedInventoryTab] = useState<'all' | 'boosts' | 'badges'>('all');
  const [itemUseFeedback, setItemUseFeedback] = useState<string | null>(null);

  const handleUse = (item: InventoryItem) => {
    sfx.playChestOpen();
    onUseItem(item.id);
    setItemUseFeedback(`Activated ${item.name}!`);
    setTimeout(() => setItemUseFeedback(null), 2500);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Toast feedback */}
      {itemUseFeedback && (
        <div className="fixed top-20 right-6 z-[99] bg-[#171f33] border-2 border-[#4cd7f6] text-white px-5 py-3 rounded-2xl shadow-[0_0_25px_rgba(76,215,246,0.6)] flex items-center gap-3 animate-fadeIn">
          <span className="material-symbols-outlined text-[#4cd7f6]">bolt</span>
          <span className="font-display font-bold text-sm">{itemUseFeedback}</span>
        </div>
      )}

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-[#ffd700] tracking-tight uppercase drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]">
            LOOT VAULT & REWARDS
          </h1>
          <p className="font-body text-base text-[#cfc2d6] mt-1">
            Claim tactical consumables, gem vaults, and login streak caches.
          </p>
        </div>

        {/* Currency summary */}
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 rounded-2xl flex items-center gap-2 border border-[#ffd700]/30">
            <span className="material-symbols-outlined text-[#ffd700]">diamond</span>
            <span className="font-display font-bold text-white text-sm">{hero.gems} GEMS</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-2xl flex items-center gap-2 border border-[#4cd7f6]/30">
            <span className="material-symbols-outlined text-[#4cd7f6]">bolt</span>
            <span className="font-display font-bold text-white text-sm">{hero.gold} CYBER CREDITS</span>
          </div>
        </div>
      </header>

      {/* Available Chests Row */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <span className="material-symbols-outlined text-[#ffd700] text-2xl">redeem</span>
          <h2 className="font-display font-bold text-xl text-white">Daily & Weekly Caches</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                    ? 'border-white/10 opacity-70'
                    : 'border-white/10'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#ffd700]/15 border border-[#ffd700]/40 flex items-center justify-center text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                    <span className="material-symbols-outlined text-4xl">
                      {isOpened ? 'lock_open' : isReady ? 'redeem' : 'lock'}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      isReady
                        ? 'bg-[#ffd700] text-[#0b1326]'
                        : isOpened
                        ? 'bg-white/10 text-[#cfc2d6]'
                        : 'bg-[#222a3d] text-[#cfc2d6]'
                    }`}
                  >
                    {chest.type.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-1">{chest.title}</h3>
                <p className="font-body text-xs text-[#cfc2d6] mb-6">{chest.subtitle}</p>

                {isReady ? (
                  <button
                    onClick={() => onOpenChest(chest.id)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#b76dff] text-[#0b1326] font-display font-extrabold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    CLAIM CACHE
                  </button>
                ) : isOpened ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-xl bg-[#171f33] text-[#cfc2d6] font-mono text-xs text-center border border-white/5 opacity-80"
                  >
                    COLLECTED
                  </button>
                ) : (
                  <div className="w-full py-3 rounded-xl bg-[#171f33] text-[#cfc2d6] font-mono text-xs text-center border border-white/5 flex items-center justify-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">lock</span>
                    {chest.requirementText}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Grid: Inventory (8 cols) + Recent Loot History (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inventory System */}
        <section className="lg:col-span-8 glass-panel rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#4cd7f6]">backpack</span>
                <h3 className="font-display font-bold text-xl text-white">Commander Inventory</h3>
              </div>
              <p className="font-mono text-xs text-[#cfc2d6]">
                Tactical boosters and consumable buffs
              </p>
            </div>

            <div className="bg-[#171f33] p-1 rounded-xl flex border border-white/10">
              <button
                onClick={() => setSelectedInventoryTab('all')}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedInventoryTab === 'all'
                    ? 'bg-[#b76dff] text-white shadow-md'
                    : 'text-[#cfc2d6] hover:text-white'
                }`}
              >
                ALL ITEMS
              </button>
              <button
                onClick={() => setSelectedInventoryTab('boosts')}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedInventoryTab === 'boosts'
                    ? 'bg-[#b76dff] text-white shadow-md'
                    : 'text-[#cfc2d6] hover:text-white'
                }`}
              >
                BOOSTS
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {inventory.map((item) => (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col justify-between hover:bg-[#2d3449]/80 transition-all group"
              >
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#009eb9]/20 border border-[#4cd7f6]/40 flex items-center justify-center text-[#4cd7f6] shrink-0">
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-display font-bold text-base text-white">{item.name}</h4>
                      <span className="font-mono text-xs text-[#4cd7f6] bg-[#009eb9]/20 px-2 py-0.5 rounded-full font-bold">
                        x{item.count}
                      </span>
                    </div>
                    <p className="font-body text-xs text-[#cfc2d6] mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-white/10">
                  <span className="font-mono text-[10px] text-[#ffd700] uppercase font-bold tracking-wider">
                    {item.rarity}
                  </span>
                  <button
                    onClick={() => handleUse(item)}
                    disabled={item.count <= 0}
                    className="py-1.5 px-4 rounded-xl bg-[#4cd7f6]/20 hover:bg-[#4cd7f6]/40 text-[#4cd7f6] hover:text-white font-mono text-xs font-bold border border-[#4cd7f6]/40 transition-all disabled:opacity-40 cursor-pointer"
                  >
                    ACTIVATE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Loot Drops History */}
        <section className="lg:col-span-4 glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-[#ddb7ff]">history</span>
            <h3 className="font-display font-bold text-lg text-white">Loot Activity Log</h3>
          </div>

          <div className="space-y-3">
            {lootHistory.map((history) => (
              <div
                key={history.id}
                className="glass-card p-3.5 rounded-xl border border-white/5 flex items-center gap-3 hover:bg-white/5 transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${history.color}20`, color: history.color }}
                >
                  <span className="material-symbols-outlined text-xl">{history.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-semibold text-xs text-white truncate">
                    {history.title}
                  </h4>
                  <p className="font-mono text-[10px] text-[#cfc2d6]">{history.source}</p>
                </div>
                <span className="font-mono text-[10px] text-[#4cd7f6] shrink-0">
                  {history.timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
