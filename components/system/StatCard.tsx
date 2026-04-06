import { XPBar } from "./XPBar";
import { IconGlyph } from "./IconGlyph";
import { getPrincipleMeta } from "@/lib/principles";
import { getPrincipleLabel } from "@/lib/tasks";
import type { Principle } from "@/lib/types";

type StatCardProps = {
  principle: Principle;
  level: number;
  xp: number;
  xpToNext: number;
  progress: number;
};

export function StatCard({ principle, level, xp, xpToNext, progress }: StatCardProps) {
  const meta = getPrincipleMeta(principle);

  return (
    <div
      className="rounded-3xl border bg-(--bg-surface) p-4"
      style={{
        borderColor: `${meta.color}22`,
        boxShadow: `0 0 24px ${meta.glow}`,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"
          style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
        >
          <IconGlyph name={meta.icon} className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-base uppercase tracking-[0.18em] text-foreground">
            {getPrincipleLabel(principle)}
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Level {level}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <XPBar value={xp} max={xpToNext} accent={meta.color} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-(--text-muted)">
        <span>{Math.round(progress * 100)}% filled</span>
        <span>{xp}/{xpToNext} XP</span>
      </div>
    </div>
  );
}
