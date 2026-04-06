import type { RankTier } from "./types";

export const rankTiers: RankTier[] = [
  "Copper",
  "Silver",
  "Gold",
  "Platinum",
  "Diamond",
  "Elite",
];

const rankSubLabels = ["IV", "III", "II", "I"];

export function xpRequired(level: number): number {
  return 100 + (level - 1) * 20;
}

export function principleXpRequired(level: number): number {
  return 10 + (level - 1) * 10;
}

export function calculateLevel(totalXp: number): {
  level: number;
  xpInLevel: number;
  xpToNext: number;
  progress: number;
} {
  let level = 1;
  let remainingXp = totalXp;

  while (remainingXp >= xpRequired(level)) {
    remainingXp -= xpRequired(level);
    level += 1;
  }

  const required = xpRequired(level);

  return {
    level,
    xpInLevel: remainingXp,
    xpToNext: required,
    progress: required === 0 ? 0 : remainingXp / required,
  };
}

export function calculatePrincipleLevel(totalXp: number): {
  level: number;
  xpInLevel: number;
  xpToNext: number;
  progress: number;
} {
  let level = 1;
  let remainingXp = totalXp;

  while (remainingXp >= principleXpRequired(level)) {
    remainingXp -= principleXpRequired(level);
    level += 1;
  }

  const required = principleXpRequired(level);

  return {
    level,
    xpInLevel: remainingXp,
    xpToNext: required,
    progress: required === 0 ? 0 : remainingXp / required,
  };
}

export function getRankLabel(level: number): string {
  const tierIndex = Math.min(rankTiers.length - 1, Math.floor((level - 1) / 5));
  const tier = rankTiers[tierIndex];
  const subIndex = Math.min(rankSubLabels.length - 1, (level - 1) % 5);

  if (tier === "Elite") {
    return "The Elite";
  }

  if ((level - 1) % 5 === 4) {
    return `${rankTiers[Math.min(rankTiers.length - 1, tierIndex + 1)]} IV`;
  }

  return `${tier} ${rankSubLabels[subIndex]}`;
}

export function getRankTier(level: number): RankTier {
  return rankTiers[Math.min(rankTiers.length - 1, Math.floor((level - 1) / 5))];
}

export function getAvatarTier(level: number): {
  label: string;
  description: string;
  accent: string;
} {
  if (level <= 10) {
    return {
      label: "Wanderer",
      description: "Civilian clothes and a dormant system",
      accent: "#4a9eff",
    };
  }

  if (level <= 20) {
    return {
      label: "Novice Hunter",
      description: "Basic gear and a first awakened edge",
      accent: "#22c55e",
    };
  }

  if (level <= 35) {
    return {
      label: "Awakened",
      description: "Glowing eyes and the first aura bloom",
      accent: "#06b6d4",
    };
  }

  if (level <= 50) {
    return {
      label: "Skilled Hunter",
      description: "Partial armor with visible mana flow",
      accent: "#8b5cf6",
    };
  }

  if (level <= 70) {
    return {
      label: "Elite Hunter",
      description: "Dark armor and violet wisps",
      accent: "#f5c518",
    };
  }

  if (level <= 90) {
    return {
      label: "Shadow Soldier",
      description: "Shadow particles and dual weapons",
      accent: "#8b5cf6",
    };
  }

  if (level <= 99) {
    return {
      label: "Monarch",
      description: "Full shadow regalia and dramatic glow",
      accent: "#f97316",
    };
  }

  return {
    label: "Shadow Monarch",
    description: "The final form of the System's chosen one",
    accent: "#f5c518",
  };
}
