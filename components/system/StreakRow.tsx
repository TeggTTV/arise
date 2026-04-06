type StreakRowProps = {
  streak: number;
};

const weekLabels = ["M", "T", "W", "T", "F", "S", "S"];

export function StreakRow({ streak }: StreakRowProps) {
  const filledCount = Math.min(7, streak);

  return (
    <div className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-display text-base uppercase tracking-[0.18em] text-foreground">
            Streak
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Consecutive complete days
          </p>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl text-foreground">{streak}</div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-(--text-muted)">days</div>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {weekLabels.map((label, index) => {
          const active = index >= 7 - filledCount;

          return (
            <div
              key={`${label}-${index}`}
              className={`flex flex-col items-center rounded-2xl border px-2 py-3 text-xs uppercase tracking-[0.16em] ${active ? "border-blue-400/30 bg-blue-400/10 text-blue-200" : "border-white/8 bg-white/[0.03] text-[var(--text-muted)]"}`}
            >
              <span>{label}</span>
              <span className="mt-1 text-[10px]">{active ? "✓" : "·"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
