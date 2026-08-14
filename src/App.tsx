import React, { useState, useEffect } from 'react';
import {
  ViewTab,
  HeroProfile,
  Quest,
  Goal,
  Achievement,
  RewardChest,
  InventoryItem,
  LootHistoryItem,
  CareerLogItem,
  SkillNode,
} from './types';
import {
  INITIAL_HERO,
  INITIAL_QUESTS,
  INITIAL_GOALS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_CHESTS,
  INITIAL_INVENTORY,
  INITIAL_LOOT_HISTORY,
  INITIAL_CAREER_LOG,
  INITIAL_SKILL_NODES,
} from './data/initialData';
import { sfx } from './utils/audio';
import { CosmicBackground } from './components/CosmicBackground';
import { Navigation } from './components/Navigation';
import { LevelUpModal } from './components/LevelUpModal';
import { NewMissionModal } from './components/NewMissionModal';
import { HomeView } from './views/HomeView';
import { GoalsView } from './views/GoalsView';
import { QuestsView } from './views/QuestsView';
import { ProgressView } from './views/ProgressView';
import { AchievementsView } from './views/AchievementsView';
import { RewardsView } from './views/RewardsView';
import { ProfileView } from './views/ProfileView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('home');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Core RPG States with LocalStorage fallback
  const [hero, setHero] = useState<HeroProfile>(() => {
    const saved = localStorage.getItem('daily_levelup_hero');
    return saved ? JSON.parse(saved) : INITIAL_HERO;
  });

  const [quests, setQuests] = useState<Quest[]>(() => {
    const saved = localStorage.getItem('daily_levelup_quests');
    return saved ? JSON.parse(saved) : INITIAL_QUESTS;
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('daily_levelup_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('daily_levelup_achievements');
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  const [chests, setChests] = useState<RewardChest[]>(() => {
    const saved = localStorage.getItem('daily_levelup_chests');
    return saved ? JSON.parse(saved) : INITIAL_CHESTS;
  });

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('daily_levelup_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [lootHistory, setLootHistory] = useState<LootHistoryItem[]>(() => {
    const saved = localStorage.getItem('daily_levelup_loot_history');
    return saved ? JSON.parse(saved) : INITIAL_LOOT_HISTORY;
  });

  const [careerLog] = useState<CareerLogItem[]>(INITIAL_CAREER_LOG);
  const [skillNodes, setSkillNodes] = useState<SkillNode[]>(INITIAL_SKILL_NODES);

  // Modal dialog states
  const [isLevelUpOpen, setIsLevelUpOpen] = useState(false);
  const [levelUpData, setLevelUpData] = useState({ newLevel: 42, rewardXP: 500, rewardGems: 5 });
  const [isNewMissionOpen, setIsNewMissionOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('daily_levelup_hero', JSON.stringify(hero));
  }, [hero]);

  useEffect(() => {
    localStorage.setItem('daily_levelup_quests', JSON.stringify(quests));
  }, [quests]);

  useEffect(() => {
    localStorage.setItem('daily_levelup_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('daily_levelup_chests', JSON.stringify(chests));
  }, [chests]);

  useEffect(() => {
    localStorage.setItem('daily_levelup_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('daily_levelup_loot_history', JSON.stringify(lootHistory));
  }, [lootHistory]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sfx.enabled = next;
    if (next) sfx.playClick();
  };

  // XP addition and Level up engine
  const addXP = (amount: number) => {
    setHero((prev) => {
      let newCurrent = prev.currentXP + amount;
      let newTotal = prev.totalXP + amount;
      let newLevel = prev.level;
      let newMax = prev.maxXP;
      let newStatPoints = prev.statPoints;
      let newGems = prev.gems;
      let leveledUp = false;

      while (newCurrent >= newMax) {
        newCurrent -= newMax;
        newLevel += 1;
        newMax = Math.round(newMax * 1.15);
        newStatPoints += 1;
        newGems += 5;
        leveledUp = true;
      }

      if (leveledUp) {
        setLevelUpData({ newLevel, rewardXP: 500, rewardGems: 5 });
        setIsLevelUpOpen(true);
      }

      return {
        ...prev,
        currentXP: newCurrent,
        maxXP: newMax,
        totalXP: newTotal,
        level: newLevel,
        statPoints: newStatPoints,
        gems: newGems,
      };
    });
  };

  // Toggle Quest Complete
  const handleToggleQuest = (questId: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId) {
          const nextCompleted = !q.completed;
          if (nextCompleted) {
            sfx.playQuestComplete();
            addXP(q.xpReward);
            return {
              ...q,
              completed: true,
              currentProgress: q.maxProgress,
            };
          } else {
            return {
              ...q,
              completed: false,
            };
          }
        }
        return q;
      })
    );
  };

  // Increment Quest Progress
  const handleIncrementQuestProgress = (questId: string, amount: number) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId && !q.completed) {
          const nextProg = Math.min(q.maxProgress, q.currentProgress + amount);
          const isDone = nextProg >= q.maxProgress;
          if (isDone) {
            sfx.playQuestComplete();
            addXP(q.xpReward);
          }
          return {
            ...q,
            currentProgress: nextProg,
            completed: isDone,
          };
        }
        return q;
      })
    );
  };

  // Advance Goal Progress
  const handleAdvanceGoal = (goalId: string) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id === goalId) {
          const nextPercent = Math.min(100, g.completionPercentage + 10);
          const nextXpYield = Math.min(g.maxXpYield, g.xpYield + 50);
          addXP(50);
          return {
            ...g,
            completionPercentage: nextPercent,
            xpYield: nextXpYield,
          };
        }
        return g;
      })
    );
  };

  // Open Chest / Claim Loot
  const handleOpenChest = (chestId: string) => {
    const targetChest = chests.find((c) => c.id === chestId);
    if (!targetChest || targetChest.status !== 'ready') return;

    const loot = targetChest.lootTable || { xp: 200, gems: 3 };

    // Update chest status
    setChests((prev) =>
      prev.map((c) => (c.id === chestId ? { ...c, status: 'opened' } : c))
    );

    // Give rewards
    addXP(loot.xp);
    setHero((prev) => ({ ...prev, gems: prev.gems + loot.gems }));

    // Add loot history item
    setLootHistory((prev) => [
      {
        id: `lh-${Date.now()}`,
        title: `+${loot.xp} XP & ${loot.gems} Gems`,
        source: targetChest.title,
        timestamp: 'Just now',
        icon: 'redeem',
        color: '#ffd700',
      },
      ...prev,
    ]);
  };

  // Use consumable item
  const handleUseItem = (itemId: string) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === itemId && item.count > 0) {
          return { ...item, count: item.count - 1 };
        }
        return item;
      })
    );
    addXP(100);
  };

  // Stat point allocation
  const handleUpgradeStat = (statKey: 'wis' | 'int' | 'cha' | 'str') => {
    if (hero.statPoints <= 0) return;
    setHero((prev) => ({
      ...prev,
      statPoints: prev.statPoints - 1,
      attributes: {
        ...prev.attributes,
        [statKey]: Math.min(100, prev.attributes[statKey] + 5),
      },
    }));
  };

  // Skill unlocking
  const handleUnlockSkill = (skillId: string) => {
    const skill = skillNodes.find((s) => s.id === skillId);
    if (!skill || skill.status !== 'available') return;

    if (hero.currentXP < skill.costXP && hero.totalXP < skill.costXP) {
      alert(`Requires ${skill.costXP} XP to unlock this master skill perk!`);
      return;
    }

    setSkillNodes((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, status: 'unlocked' } : s))
    );
    setHero((prev) => ({ ...prev, statPoints: prev.statPoints + 1 }));
  };

  // Create custom quest
  const handleAddQuest = (newQ: {
    title: string;
    category: 'FITNESS' | 'LEARNING' | 'CAREER' | 'FINANCE' | 'MINDFULNESS';
    description: string;
    xpReward: number;
    maxProgress: number;
    unit: string;
  }) => {
    const created: Quest = {
      id: `quest-${Date.now()}`,
      title: newQ.title,
      category: newQ.category,
      description: newQ.description,
      xpReward: newQ.xpReward,
      currentProgress: 0,
      maxProgress: newQ.maxProgress,
      unit: newQ.unit,
      completed: false,
      resetTime: '23h 59m',
    };
    setQuests((prev) => [created, ...prev]);
  };

  // Create custom goal
  const handleAddGoal = (newG: {
    title: string;
    category: 'LEARNING' | 'CAREER' | 'FITNESS' | 'FINANCE';
    description: string;
    xpYield: number;
    daysRemaining: number;
  }) => {
    const created: Goal = {
      id: `goal-${Date.now()}`,
      title: newG.title,
      category: newG.category,
      description: newG.description,
      xpYield: 0,
      maxXpYield: newG.xpYield,
      daysRemaining: newG.daysRemaining,
      completionPercentage: 0,
      status: 'active',
      milestones: [
        { id: `m-${Date.now()}-1`, title: 'Initial Sprint', status: 'in-progress' },
        { id: `m-${Date.now()}-2`, title: 'Final Validation', status: 'locked' },
      ],
    };
    setGoals((prev) => [created, ...prev]);
  };

  const readyChestsCount = chests.filter((c) => c.status === 'ready').length;

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd] relative selection:bg-[#b76dff]/30 selection:text-[#ddb7ff]">
      {/* Interactive WebGL Shader Cosmic Background */}
      <CosmicBackground />

      {/* Navigation Layer */}
      <Navigation
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        hero={hero}
        onOpenNewMission={() => setIsNewMissionOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        unreadCount={readyChestsCount}
      />

      {/* Main Content Area */}
      <main className="relative z-10 md:ml-72 pt-20 md:pt-8 pb-28 md:pb-12 px-4 sm:px-8 max-w-7xl">
        {currentTab === 'home' && (
          <HomeView
            hero={hero}
            quests={quests}
            onToggleQuest={handleToggleQuest}
            onOpenNewMission={() => setIsNewMissionOpen(true)}
            onViewAllQuests={() => setCurrentTab('quests')}
            onViewSkillTree={() => setCurrentTab('profile')}
          />
        )}

        {currentTab === 'goals' && (
          <GoalsView
            hero={hero}
            goals={goals}
            onOpenNewMission={() => setIsNewMissionOpen(true)}
            onOpenSkillTree={() => setCurrentTab('profile')}
            onAdvanceGoal={handleAdvanceGoal}
          />
        )}

        {currentTab === 'quests' && (
          <QuestsView
            hero={hero}
            quests={quests}
            goals={goals}
            onToggleQuest={handleToggleQuest}
            onIncrementProgress={handleIncrementQuestProgress}
            onOpenNewMission={() => setIsNewMissionOpen(true)}
            onOpenGoalDetail={() => setCurrentTab('goals')}
          />
        )}

        {currentTab === 'progress' && (
          <ProgressView
            hero={hero}
            onTriggerLevelUpDemo={() => {
              setLevelUpData({ newLevel: hero.level + 1, rewardXP: 500, rewardGems: 5 });
              setIsLevelUpOpen(true);
            }}
          />
        )}

        {currentTab === 'achievements' && (
          <AchievementsView
            achievements={achievements}
            chests={chests}
            onOpenChest={handleOpenChest}
          />
        )}

        {currentTab === 'rewards' && (
          <RewardsView
            hero={hero}
            chests={chests}
            inventory={inventory}
            lootHistory={lootHistory}
            onOpenChest={handleOpenChest}
            onUseItem={handleUseItem}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileView
            hero={hero}
            careerLog={careerLog}
            skillNodes={skillNodes}
            onUpgradeStat={handleUpgradeStat}
            onUnlockSkill={handleUnlockSkill}
          />
        )}
      </main>

      {/* Level Up Celebration Popup */}
      <LevelUpModal
        isOpen={isLevelUpOpen}
        onClose={() => setIsLevelUpOpen(false)}
        newLevel={levelUpData.newLevel}
        rewardXP={levelUpData.rewardXP}
        rewardGems={levelUpData.rewardGems}
      />

      {/* New Mission Creation Dialog */}
      <NewMissionModal
        isOpen={isNewMissionOpen}
        onClose={() => setIsNewMissionOpen(false)}
        onAddQuest={handleAddQuest}
        onAddGoal={handleAddGoal}
      />
    </div>
  );
}

