import type { Principle } from "./types";

export const principleMeta: Record<
  Principle,
  {
    label: string;
    color: string;
    glow: string;
    icon: string;
  }
> = {
  physical: {
    label: "Physical",
    color: "#22c55e",
    glow: "rgba(34, 197, 94, 0.35)",
    icon: "Dumbbell",
  },
  social: {
    label: "Social",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.35)",
    icon: "Handshake",
  },
  ambition: {
    label: "Ambition",
    color: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.35)",
    icon: "Crown",
  },
  intellect: {
    label: "Intellect",
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.35)",
    icon: "Brain",
  },
  discipline: {
    label: "Discipline",
    color: "#ef4444",
    glow: "rgba(239, 68, 68, 0.35)",
    icon: "TimerReset",
  },
  mental: {
    label: "Mental",
    color: "#eab308",
    glow: "rgba(234, 179, 8, 0.35)",
    icon: "MoonStar",
  },
};

export function getPrincipleMeta(principle: Principle) {
  return principleMeta[principle];
}
