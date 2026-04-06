import { getAvatarTier } from "@/lib/xp";
import { Sparkles } from "lucide-react";

type AvatarFrameProps = {
  displayName: string;
  level: number;
  rank: string;
};

function initials(displayName: string): string {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

export function AvatarFrame({ displayName, level, rank }: AvatarFrameProps) {
  const tier = getAvatarTier(level);
  const initialsLabel = initials(displayName) || "HZ";

  return (
    <div className="relative flex w-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-(--bg-surface) px-6 py-7 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
      <div
        className="absolute inset-0 rounded-[2rem] opacity-70"
        style={{
          background: `radial-gradient(circle at top, ${tier.accent}20, transparent 58%)`,
        }}
      />
      <div className="relative flex items-center justify-center">
        <div
          className="hex-frame flex h-36 w-36 items-center justify-center border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(10,10,18,0.7))] text-4xl font-semibold text-foreground shadow-[inset_0_0_30px_rgba(255,255,255,0.05)]"
          style={{ boxShadow: `0 0 28px ${tier.accent}33, inset 0 0 30px rgba(255,255,255,0.05)` }}
        >
          {initialsLabel}
        </div>
        <div
          className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[var(--bg-elevated)]"
          style={{ boxShadow: `0 0 18px ${tier.accent}55` }}
        >
          <Sparkles className="h-4 w-4" style={{ color: tier.accent }} />
        </div>
      </div>
      <div className="relative mt-5 text-center">
        <p className="font-display text-2xl uppercase tracking-[0.18em] text-foreground">
          {displayName}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-(--text-muted)">
          Level {level} · {rank}
        </p>
        <p className="mt-3 text-sm text-(--text-muted)">{tier.description}</p>
      </div>
    </div>
  );
}
