import { IconGlyph } from "./IconGlyph";

type AchievementBadgeProps = {
  title: string;
  description: string;
  tier: "Bronze" | "Silver" | "Gold";
  icon: string;
  unlockedAt?: string | null;
  unlocked: boolean;
};

const tierAccent: Record<AchievementBadgeProps["tier"], string> = {
  Bronze: "#b87333",
  Silver: "#cbd5e1",
  Gold: "#f5c518",
};

export function AchievementBadge({
  title,
  description,
  tier,
  icon,
  unlocked,
  unlockedAt,
}: AchievementBadgeProps) {
  const accent = tierAccent[tier];

  return (
    <div
      className={`rounded-3xl border p-4 ${unlocked ? "bg-(--bg-surface)" : "border-white/6 bg-white/3"}`}
      style={{
        borderColor: unlocked ? `${accent}33` : undefined,
        boxShadow: unlocked ? `0 0 20px ${accent}14` : undefined,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10"
          style={{ backgroundColor: unlocked ? `${accent}20` : "rgba(255,255,255,0.04)", color: unlocked ? accent : "#6b6b80" }}
        >
          <IconGlyph name={icon} className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="truncate text-sm font-semibold text-foreground">{title}</h3>
            <span
              className="rounded-full border px-2 py-1 text-[10px] uppercase tracking-[0.16em]"
              style={{ borderColor: `${accent}33`, color: accent }}
            >
              {tier}
            </span>
          </div>
          <p className="mt-1 text-xs text-(--text-muted)">{description}</p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-(--text-muted)">
            {unlocked ? `Unlocked ${unlockedAt ? new Date(unlockedAt).toLocaleDateString() : "today"}` : "Locked"}
          </p>
        </div>
      </div>
    </div>
  );
}
