import type { AchievementUnlock, UserState } from "./types";

export type AchievementDefinition = {
  id: string;
  title: string;
  description: string;
  tier: "Bronze" | "Silver" | "Gold";
  icon: string;
  meets: (user: UserState) => boolean;
};

export const achievementCatalog: AchievementDefinition[] = [
  {
    id: "iron-will-1",
    title: "Iron Will I",
    description: "Reach a 3-day streak.",
    tier: "Bronze",
    icon: "Flame",
    meets: (user) => user.streak >= 3,
  },
  {
    id: "iron-will-2",
    title: "Iron Will II",
    description: "Reach a 7-day streak.",
    tier: "Silver",
    icon: "Flame",
    meets: (user) => user.streak >= 7,
  },
  {
    id: "iron-will-3",
    title: "Iron Will III",
    description: "Reach a 30-day streak.",
    tier: "Gold",
    icon: "Flame",
    meets: (user) => user.streak >= 30,
  },
  {
    id: "early-bird-1",
    title: "Early Bird I",
    description: "Complete the wake-up task 5 times.",
    tier: "Bronze",
    icon: "AlarmClockCheck",
    meets: (user) => user.stats.wakeTaskCompletions >= 5,
  },
  {
    id: "early-bird-2",
    title: "Early Bird II",
    description: "Complete the wake-up task 20 times.",
    tier: "Silver",
    icon: "AlarmClockCheck",
    meets: (user) => user.stats.wakeTaskCompletions >= 20,
  },
  {
    id: "connector",
    title: "The Connector",
    description: "Complete 10 social tasks.",
    tier: "Silver",
    icon: "Handshake",
    meets: (user) => user.stats.socialTaskCompletions >= 10,
  },
  {
    id: "arise",
    title: "Arise",
    description: "Complete onboarding.",
    tier: "Bronze",
    icon: "Sparkles",
    meets: (user) => user.stats.onboardingCompleted,
  },
  {
    id: "first-blood",
    title: "First Blood",
    description: "Complete your very first task.",
    tier: "Bronze",
    icon: "Target",
    meets: (user) => user.stats.totalTasksCompleted >= 1,
  },
  {
    id: "shadow-step",
    title: "Shadow Step",
    description: "Reach level 10.",
    tier: "Silver",
    icon: "Swords",
    meets: (user) => user.globalLevel >= 10,
  },
  {
    id: "monarch",
    title: "Monarch",
    description: "Reach level 50.",
    tier: "Gold",
    icon: "Crown",
    meets: (user) => user.globalLevel >= 50,
  },
  {
    id: "disciplined",
    title: "Disciplined",
    description: "Raise Discipline to level 5.",
    tier: "Silver",
    icon: "TimerReset",
    meets: (user) => user.principles.discipline.level >= 5,
  },
  {
    id: "untouchable",
    title: "Untouchable",
    description: "Complete every task for 7 days straight.",
    tier: "Gold",
    icon: "ShieldCheck",
    meets: (user) => user.stats.fullCompletionDays >= 7,
  },
];

export function getUnlockedAchievements(user: UserState): AchievementUnlock[] {
  const unlockedIds = new Set(user.achievements.map((achievement) => achievement.id));

  return achievementCatalog
    .filter((achievement) => achievement.meets(user) && !unlockedIds.has(achievement.id))
    .map((achievement) => ({
      id: achievement.id,
      unlockedAt: new Date().toISOString(),
    }));
}

export function getAchievementById(id: string): AchievementDefinition | undefined {
  return achievementCatalog.find((achievement) => achievement.id === id);
}
