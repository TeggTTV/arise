import { getRankTier } from "@/lib/xp";

type RankBadgeProps = {
  rank: string;
  level: number;
};

const rankAccent: Record<string, string> = {
  Copper: "#b87333",
  Silver: "#b8c4d1",
  Gold: "#f5c518",
  Platinum: "#7dd3fc",
  Diamond: "#8b5cf6",
  Elite: "#ef4444",
};

export function RankBadge({ rank, level }: RankBadgeProps) {
  const tier = getRankTier(level);
  const accent = rankAccent[tier];

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]"
      style={{
        borderColor: `${accent}33`,
        color: accent,
        boxShadow: `0 0 18px ${accent}22`,
      }}
    >
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
      <span>{rank}</span>
    </div>
  );
}
