export type Principle =
  | "physical"
  | "social"
  | "ambition"
  | "intellect"
  | "discipline"
  | "mental";

export type Archetype = "novice" | "awakened" | "hunter" | "elite";

export type RankTier =
  | "Copper"
  | "Silver"
  | "Gold"
  | "Platinum"
  | "Diamond"
  | "Elite";

export type OnboardingAnswers = {
  activity: string;
  sleep: string;
  goal: string;
  wakeTime: string;
  experience: string;
};

export type PrincipleProgress = {
  level: number;
  xp: number;
};

export type AchievementUnlock = {
  id: string;
  unlockedAt: string;
};

export type UserStats = {
  totalTasksCompleted: number;
  wakeTaskCompletions: number;
  socialTaskCompletions: number;
  fullCompletionDays: number;
  onboardingCompleted: boolean;
};

export type UserState = {
  displayName: string;
  username: string;
  archetype: Archetype;
  onboardingAnswers: OnboardingAnswers | null;
  onboardingComplete: boolean;
  globalXp: number;
  globalLevel: number;
  rank: string;
  streak: number;
  lastCompletedDay: string | null;
  principles: Record<Principle, PrincipleProgress>;
  achievements: AchievementUnlock[];
  stats: UserStats;
  createdAt: string;
};

export type DailyTask = {
  id: string;
  title: string;
  principle: Principle;
  xpGlobal: number;
  xpPrinciple: number;
  archetype: Archetype;
  icon: string;
  completed: boolean;
  completedAt: string | null;
};

export type ChallengeEntry = {
  userId: string;
  displayName: string;
  value: number;
  joinedAt: string;
};

export type ChallengeCard = {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  startDate: string;
  endDate: string;
  metric: string;
  unit: string;
  category: Principle;
  xpReward: number;
  requiredLevel?: number;
  leaderboard: ChallengeEntry[];
  joined: boolean;
  isDaily: boolean;
};

export type NotificationTone = "info" | "success" | "warning" | "reward";

export type Notification = {
  id: string;
  title: string;
  message: string;
  tone: NotificationTone;
};

export type SystemState = {
  user: UserState;
  dailyTasks: DailyTask[];
  seasonalChallenges: ChallengeCard[];
  dailyChallenge: ChallengeCard;
  notifications: Notification[];
};
