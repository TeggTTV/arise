import { classifyUser } from "./classify";
import { buildDailyTasks } from "./tasks";
import { getCurrentDailyChallenge, getSeasonalChallenges } from "./challenges";
import { getRankLabel, calculateLevel, calculatePrincipleLevel } from "./xp";
import { formatDateKey } from "./date";
import type { OnboardingAnswers, SystemState, UserState } from "./types";

const defaultAnswers: OnboardingAnswers = {
  activity: "Sedentary (little to no exercise)",
  sleep: "Less than 6 hours, irregular",
  goal: "Discipline and consistency",
  wakeTime: "After 9:00 AM",
  experience: "No, this is my first time",
};

function createPrincipleBlock() {
  return {
    level: 1,
    xp: 0,
  };
}

export function createInitialUser(now = new Date()): UserState {
  const globalProgress = calculateLevel(0);
  const archetype = classifyUser(defaultAnswers);

  return {
    displayName: "Hunter Zero",
    username: "shadow-zero",
    archetype,
    onboardingAnswers: null,
    onboardingComplete: false,
    globalXp: 0,
    globalLevel: globalProgress.level,
    rank: getRankLabel(globalProgress.level),
    streak: 0,
    lastCompletedDay: null,
    principles: {
      physical: createPrincipleBlock(),
      social: createPrincipleBlock(),
      ambition: createPrincipleBlock(),
      intellect: createPrincipleBlock(),
      discipline: createPrincipleBlock(),
      mental: createPrincipleBlock(),
    },
    achievements: [],
    stats: {
      totalTasksCompleted: 0,
      wakeTaskCompletions: 0,
      socialTaskCompletions: 0,
      fullCompletionDays: 0,
      onboardingCompleted: false,
    },
    createdAt: now.toISOString(),
  };
}

export function createInitialSystemState(now = new Date()): SystemState {
  const user = createInitialUser(now);
  const dateKey = formatDateKey(now);

  return {
    user,
    dailyTasks: buildDailyTasks(user.archetype, dateKey),
    seasonalChallenges: getSeasonalChallenges(),
    dailyChallenge: getCurrentDailyChallenge(now),
    notifications: [],
  };
}

export function buildOnboardingUser(
  currentUser: UserState,
  answers: OnboardingAnswers
): UserState {
  const archetype = classifyUser(answers);
  const nextUser: UserState = {
    ...currentUser,
    archetype,
    onboardingAnswers: answers,
    onboardingComplete: true,
    stats: {
      ...currentUser.stats,
      onboardingCompleted: true,
    },
  };

  return nextUser;
}

export function isDifferentDay(knownDay: string | null, now = new Date()): boolean {
  return knownDay !== formatDateKey(now);
}

export function getTodayKey(now = new Date()): string {
  return formatDateKey(now);
}

export function rebuildForToday(state: SystemState, now = new Date()): SystemState {
  const dateKey = formatDateKey(now);
  const shouldResetStreak = state.user.lastCompletedDay !== dateKey && state.dailyTasks.some((task) => !task.completed);
  const user = shouldResetStreak ? { ...state.user, streak: 0 } : state.user;

  return {
    ...state,
    user: {
      ...user,
      lastCompletedDay: null,
    },
    dailyTasks: buildDailyTasks(user.archetype, dateKey),
    dailyChallenge: {
      ...getCurrentDailyChallenge(now),
      joined: false,
    },
    notifications: [],
  };
}
