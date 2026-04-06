"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import type { ReactNode } from "react";
import { buildOnboardingUser, createInitialSystemState, rebuildForToday, getTodayKey } from "@/lib/mock-state";
import { calculateLevel, calculatePrincipleLevel, getRankLabel } from "@/lib/xp";
import type { Archetype, Notification, OnboardingAnswers, SystemState } from "@/lib/types";
import { buildDailyTasks } from "@/lib/tasks";
import { getCurrentDailyChallenge } from "@/lib/challenges";
import { getAchievementById, getUnlockedAchievements } from "@/lib/achievements";

type SystemContextValue = {
  state: SystemState;
  completeTask: (taskId: string) => void;
  completeOnboarding: (answers: OnboardingAnswers) => void;
  joinChallenge: (challengeId: string) => void;
  dismissNotification: (notificationId: string) => void;
  hydrated: boolean;
};

const STORAGE_KEY = "arise.system.state.v1";

const SystemContext = createContext<SystemContextValue | null>(null);

type Action =
  | { type: "hydrate"; state: SystemState }
  | { type: "complete-task"; taskId: string }
  | { type: "complete-onboarding"; answers: OnboardingAnswers }
  | { type: "join-challenge"; challengeId: string }
  | { type: "dismiss-notification"; notificationId: string }
  | { type: "clear-notifications" };

function createNotification(title: string, message: string, tone: Notification["tone"]): Notification {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title,
    message,
    tone,
  };
}

function syncAchievements(state: SystemState): { user: SystemState["user"]; notifications: Notification[] } {
  const newAchievements = getUnlockedAchievements(state.user);

  if (!newAchievements.length) {
    return { user: state.user, notifications: [] };
  }

  const unlocks = newAchievements.map((achievement) => ({
    id: achievement.id,
    unlockedAt: achievement.unlockedAt,
  }));

  const mergedUser = {
    ...state.user,
    achievements: [...state.user.achievements, ...unlocks],
  };

  return {
    user: mergedUser,
    notifications: unlocks.map((achievement) => {
      const definition = getAchievementById(achievement.id);

      return createNotification(
        "Achievement unlocked",
        definition ? definition.title : achievement.id.replace(/-/g, " "),
        "reward"
      );
    }),
  };
}

function reducer(state: SystemState, action: Action): SystemState {
  switch (action.type) {
    case "hydrate": {
      return action.state;
    }
    case "complete-task": {
      const task = state.dailyTasks.find((item) => item.id === action.taskId);

      if (!task || task.completed) {
        return state;
      }

      const todayKey = getTodayKey();
      const beforeGlobalLevel = state.user.globalLevel;
      const beforeRank = state.user.rank;
      const beforePrincipleLevel = state.user.principles[task.principle].level;

      const updatedTasks = state.dailyTasks.map((item) =>
        item.id === action.taskId
          ? { ...item, completed: true, completedAt: new Date().toISOString() }
          : item
      );

      const totalGlobalXp = state.user.globalXp + task.xpGlobal;
      const globalProgress = calculateLevel(totalGlobalXp);
      const principleBlock = state.user.principles[task.principle];
      const totalPrincipleXp = principleBlock.xp + task.xpPrinciple;
      const principleProgress = calculatePrincipleLevel(totalPrincipleXp);
      const allCompleted = updatedTasks.every((item) => item.completed);
      const completedTaskCount = state.user.stats.totalTasksCompleted + 1;
      const wakeTaskCompletions =
        state.user.stats.wakeTaskCompletions +
        (task.title.toLowerCase().includes("wake up") ? 1 : 0);
      const socialTaskCompletions =
        state.user.stats.socialTaskCompletions + (task.principle === "social" ? 1 : 0);
      const fullCompletionDays =
        state.user.stats.fullCompletionDays + (allCompleted ? 1 : 0);
      const streak = allCompleted && state.user.lastCompletedDay !== todayKey ? state.user.streak + 1 : state.user.streak;

      const nextState: SystemState = {
        ...state,
        dailyTasks: updatedTasks,
        user: {
          ...state.user,
          globalXp: totalGlobalXp,
          globalLevel: globalProgress.level,
          rank: getRankLabel(globalProgress.level),
          streak,
          lastCompletedDay: allCompleted ? todayKey : state.user.lastCompletedDay,
          principles: {
            ...state.user.principles,
            [task.principle]: {
              level: principleProgress.level,
              xp: totalPrincipleXp,
            },
          },
          stats: {
            ...state.user.stats,
            totalTasksCompleted: completedTaskCount,
            wakeTaskCompletions,
            socialTaskCompletions,
            fullCompletionDays,
          },
        },
        notifications: [
          ...state.notifications,
          createNotification("Quest complete", task.title, "success"),
        ],
      };

      const progressNotifications: Notification[] = [];

      if (globalProgress.level > beforeGlobalLevel) {
        progressNotifications.push(
          createNotification("LEVEL UP", `Global level reached ${globalProgress.level}.`, "reward")
        );
      }

      if (nextState.user.rank !== beforeRank) {
        progressNotifications.push(
          createNotification("RANK UP", `New rank: ${nextState.user.rank}.`, "reward")
        );
      }

      if (principleProgress.level > beforePrincipleLevel) {
        progressNotifications.push(
          createNotification(
            `${task.principle} leveled`,
            `${task.principle} reached level ${principleProgress.level}.`,
            "info"
          )
        );
      }

      if (allCompleted) {
        progressNotifications.push(
          createNotification("Day complete", `Streak advanced to ${streak}.`, "reward")
        );
      }

      const achievementSync = syncAchievements({
        ...nextState,
        notifications: [],
      });

      return {
        ...nextState,
        user: achievementSync.user,
        notifications: [...nextState.notifications, ...progressNotifications, ...achievementSync.notifications],
      };
    }
    case "complete-onboarding": {
      const onboardingUser = buildOnboardingUser(state.user, action.answers);
      const refreshed = {
        ...state,
        user: onboardingUser,
        dailyTasks: buildDailyTasks(onboardingUser.archetype as Archetype, getTodayKey()),
        dailyChallenge: {
          ...getCurrentDailyChallenge(),
          joined: false,
        },
        notifications: [
          ...state.notifications,
          createNotification("System calibrated", "Your quest pool has been tuned.", "info"),
        ],
      };

      const achievementSync = syncAchievements(refreshed);

      return {
        ...refreshed,
        user: achievementSync.user,
        notifications: [...refreshed.notifications, ...achievementSync.notifications],
      };
    }
    case "join-challenge": {
      const seasonalChallenges = state.seasonalChallenges.map((challenge) =>
        challenge.id === action.challengeId ? { ...challenge, joined: true } : challenge
      );

      const dailyChallenge =
        state.dailyChallenge.id === action.challengeId
          ? { ...state.dailyChallenge, joined: true }
          : state.dailyChallenge;

      return {
        ...state,
        seasonalChallenges,
        dailyChallenge,
        notifications: [
          ...state.notifications,
          createNotification("Challenge joined", "A challenge was added to your roster.", "success"),
        ],
      };
    }
    case "dismiss-notification": {
      return {
        ...state,
        notifications: state.notifications.filter((notification) => notification.id !== action.notificationId),
      };
    }
    case "clear-notifications": {
      return {
        ...state,
        notifications: [],
      };
    }
    default:
      return state;
  }
}

export function SystemProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialSystemState);
  const [hydrated, setHydrated] = useState(false);
  const [activeNotificationId, setActiveNotificationId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as SystemState;
        dispatch({ type: "hydrate", state: rebuildForToday(parsed) });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const { notifications: _notifications, ...persisted } = state;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  }, [state, hydrated]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (!state.notifications.length) {
      setActiveNotificationId(null);
      return;
    }

    const firstNotification = state.notifications[0];

    if (activeNotificationId !== firstNotification.id) {
      setActiveNotificationId(firstNotification.id);
    }

    const autoDismissDelay = firstNotification.tone === "reward" ? 4800 : 3200;
    const timeoutId = window.setTimeout(() => {
      dispatch({ type: "dismiss-notification", notificationId: firstNotification.id });
      setActiveNotificationId(null);
    }, autoDismissDelay);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [activeNotificationId, state.notifications, hydrated]);

  const value = useMemo<SystemContextValue>(
    () => ({
      state,
      completeTask: (taskId) => dispatch({ type: "complete-task", taskId }),
      completeOnboarding: (answers) => dispatch({ type: "complete-onboarding", answers }),
      joinChallenge: (challengeId) => dispatch({ type: "join-challenge", challengeId }),
      dismissNotification: (notificationId) =>
        dispatch({ type: "dismiss-notification", notificationId }),
      hydrated,
    }),
    [hydrated, state]
  );

  return <SystemContext.Provider value={value}>{children}</SystemContext.Provider>;
}

export function useSystem() {
  const context = useContext(SystemContext);

  if (!context) {
    throw new Error("useSystem must be used within SystemProvider.");
  }

  return context;
}
