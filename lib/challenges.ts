import type { ChallengeCard, Principle } from "./types";
import { formatDateKey, hashDateKey } from "./date";

const winterArcLeaderboard = [
  { userId: "u-1", displayName: "Ash", value: 42.1, joinedAt: "2026-03-29T06:00:00.000Z" },
  { userId: "u-2", displayName: "Noct", value: 36.8, joinedAt: "2026-03-30T06:20:00.000Z" },
  { userId: "u-3", displayName: "Vanta", value: 31.4, joinedAt: "2026-04-01T05:30:00.000Z" },
];

const dailyChallengeCatalog: ChallengeCard[] = [
  {
    id: "stoic-mind",
    title: "The Stoic",
    description: "Hold the line with a short meditation and a clean morning start.",
    coverImage:
      "linear-gradient(135deg, rgba(74,158,255,0.45), rgba(20,20,40,0.92)), radial-gradient(circle at top right, rgba(255,255,255,0.14), transparent 55%)",
    startDate: "2026-04-05T00:00:00.000Z",
    endDate: "2026-04-06T00:00:00.000Z",
    metric: "Minutes Meditated",
    unit: "minutes",
    category: "mental",
    xpReward: 25,
    leaderboard: [
      { userId: "d-1", displayName: "Aster", value: 22, joinedAt: "2026-04-05T04:30:00.000Z" },
      { userId: "d-2", displayName: "Lumen", value: 18, joinedAt: "2026-04-05T04:40:00.000Z" },
      { userId: "d-3", displayName: "Iris", value: 12, joinedAt: "2026-04-05T05:10:00.000Z" },
    ],
    joined: false,
    isDaily: true,
  },
  {
    id: "iron-sprint",
    title: "Iron Sprint",
    description: "Build momentum with a focused training burst and no excuses.",
    coverImage:
      "linear-gradient(135deg, rgba(34,197,94,0.42), rgba(14,14,26,0.94)), radial-gradient(circle at top right, rgba(255,255,255,0.12), transparent 60%)",
    startDate: "2026-04-05T00:00:00.000Z",
    endDate: "2026-04-06T00:00:00.000Z",
    metric: "Minutes Trained",
    unit: "minutes",
    category: "physical",
    xpReward: 25,
    leaderboard: [
      { userId: "d-4", displayName: "Kairo", value: 65, joinedAt: "2026-04-05T05:00:00.000Z" },
      { userId: "d-5", displayName: "Nova", value: 52, joinedAt: "2026-04-05T05:20:00.000Z" },
      { userId: "d-6", displayName: "Rune", value: 44, joinedAt: "2026-04-05T05:45:00.000Z" },
    ],
    joined: false,
    isDaily: true,
  },
  {
    id: "silent-blade",
    title: "Silent Blade",
    description: "A daily reminder that focus is a weapon.",
    coverImage:
      "linear-gradient(135deg, rgba(139,92,246,0.4), rgba(8,8,16,0.96)), radial-gradient(circle at top left, rgba(245,197,24,0.18), transparent 55%)",
    startDate: "2026-04-05T00:00:00.000Z",
    endDate: "2026-04-06T00:00:00.000Z",
    metric: "Deep Work Minutes",
    unit: "minutes",
    category: "discipline",
    xpReward: 25,
    leaderboard: [
      { userId: "d-7", displayName: "Shade", value: 140, joinedAt: "2026-04-05T06:00:00.000Z" },
      { userId: "d-8", displayName: "Echo", value: 120, joinedAt: "2026-04-05T06:25:00.000Z" },
      { userId: "d-9", displayName: "Nyx", value: 95, joinedAt: "2026-04-05T06:45:00.000Z" },
    ],
    joined: false,
    isDaily: true,
  },
];

const seasonalChallenges: ChallengeCard[] = [
  {
    id: "winter-arc",
    title: "Winter Arc",
    description: "Outlast the season. Keep showing up, even when the world feels still.",
    coverImage:
      "linear-gradient(135deg, rgba(74,158,255,0.38), rgba(20,20,40,0.96)), radial-gradient(circle at top left, rgba(255,255,255,0.16), transparent 60%)",
    startDate: "2026-03-20T00:00:00.000Z",
    endDate: "2026-04-20T00:00:00.000Z",
    metric: "Miles Run",
    unit: "miles",
    category: "physical",
    xpReward: 150,
    requiredLevel: 20,
    leaderboard: winterArcLeaderboard,
    joined: false,
    isDaily: false,
  },
  {
    id: "shadow-formation",
    title: "Shadow Formation",
    description: "A locked-in ritual for discipline, training, and recovery.",
    coverImage:
      "linear-gradient(135deg, rgba(245,197,24,0.34), rgba(14,14,26,0.96)), radial-gradient(circle at top right, rgba(139,92,246,0.18), transparent 58%)",
    startDate: "2026-04-01T00:00:00.000Z",
    endDate: "2026-05-01T00:00:00.000Z",
    metric: "Completion Score",
    unit: "pts",
    category: "discipline",
    xpReward: 200,
    leaderboard: [
      { userId: "c-1", displayName: "Ash", value: 320, joinedAt: "2026-04-01T06:00:00.000Z" },
      { userId: "c-2", displayName: "Vanta", value: 280, joinedAt: "2026-04-02T06:15:00.000Z" },
      { userId: "c-3", displayName: "Nox", value: 240, joinedAt: "2026-04-03T06:30:00.000Z" },
    ],
    joined: false,
    isDaily: false,
  },
];

export function getSeasonalChallenges(): ChallengeCard[] {
  return seasonalChallenges.map((challenge) => ({
    ...challenge,
    leaderboard: challenge.leaderboard.map((entry) => ({ ...entry })),
  }));
}

export function getCurrentDailyChallenge(date = new Date()): ChallengeCard {
  const index = hashDateKey(formatDateKey(date)) % dailyChallengeCatalog.length;
  const challenge = dailyChallengeCatalog[index];

  return {
    ...challenge,
    leaderboard: challenge.leaderboard.map((entry) => ({ ...entry })),
  };
}

export function getDailyChallengeWindow(date = new Date()): ChallengeCard[] {
  const index = hashDateKey(formatDateKey(date)) % dailyChallengeCatalog.length;
  const previous = dailyChallengeCatalog[(index - 1 + dailyChallengeCatalog.length) % dailyChallengeCatalog.length];
  const current = dailyChallengeCatalog[index];
  const next = dailyChallengeCatalog[(index + 1) % dailyChallengeCatalog.length];

  return [previous, current, next].map((challenge) => ({
    ...challenge,
    leaderboard: challenge.leaderboard.map((entry) => ({ ...entry })),
  }));
}

export function getChallengeAccent(category: Principle): string {
  switch (category) {
    case "physical":
      return "#22c55e";
    case "social":
      return "#06b6d4";
    case "ambition":
      return "#8b5cf6";
    case "intellect":
      return "#f97316";
    case "discipline":
      return "#ef4444";
    case "mental":
    default:
      return "#eab308";
  }
}

export function isChallengeLocked(challenge: ChallengeCard, level: number): boolean {
  return typeof challenge.requiredLevel === "number" && level < challenge.requiredLevel;
}
