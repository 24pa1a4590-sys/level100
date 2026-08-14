export type ViewTab = 'home' | 'goals' | 'quests' | 'progress' | 'achievements' | 'rewards' | 'profile';

export interface HeroAttributes {
  wis: number;
  int: number;
  cha: number;
  str: number;
}

export interface HeroProfile {
  name: string;
  className: string;
  orderTitle: string;
  level: number;
  currentXP: number;
  maxXP: number;
  totalXP: number;
  powerPercent: number;
  streakDays: number;
  gems: number;
  gold: number;
  statPoints: number;
  attributes: HeroAttributes;
  avatarUrl: string;
}

export interface Quest {
  id: string;
  title: string;
  category: 'FITNESS' | 'LEARNING' | 'CAREER' | 'FINANCE' | 'MINDFULNESS';
  description: string;
  xpReward: number;
  currentProgress: number;
  maxProgress: number;
  unit: string;
  completed: boolean;
  resetTime: string;
}

export interface Milestone {
  id: string;
  title: string;
  status: 'unlocked' | 'in-progress' | 'locked';
  levelRequired?: number;
  xpYield?: string;
}

export interface Goal {
  id: string;
  title: string;
  category: 'LEARNING' | 'CAREER' | 'FITNESS' | 'FINANCE';
  description: string;
  xpYield: number;
  maxXpYield: number;
  daysRemaining: number;
  completionPercentage: number;
  status: 'active' | 'queued' | 'completed';
  milestones: Milestone[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'streak' | 'coding' | 'fitness' | 'goals' | 'special';
  unlocked: boolean;
  unlockedDate?: string;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
}

export interface RewardChest {
  id: string;
  title: string;
  subtitle: string;
  type: 'daily' | 'weekly' | 'mystery';
  status: 'ready' | 'locked' | 'opened';
  requirementText: string;
  costGems?: number;
  currentDays?: number;
  targetDays?: number;
  imageUrl: string;
  lootTable?: {
    xp: number;
    gems: number;
    itemName?: string;
  };
}

export interface InventoryItem {
  id: string;
  name: string;
  count: number;
  icon: string;
  color: 'tertiary' | 'primary' | 'secondary' | 'gold';
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  description: string;
}

export interface LootHistoryItem {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  icon: string;
  color: string;
}

export interface CareerLogItem {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  color: string;
}

export interface SkillNode {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  status: 'unlocked' | 'available' | 'locked';
  costXP: number;
  levelReq: number;
  description: string;
  branch: 'root' | 'focus' | 'grit' | 'calm';
}
