"use client";

import { useMemo } from "react";
import { AchievementBadge } from "@/components/system/AchievementBadge";
import { AvatarFrame } from "@/components/system/AvatarFrame";
import { RankBadge } from "@/components/system/RankBadge";
import { XPBar } from "@/components/system/XPBar";
import { useSystem } from "@/components/system/SystemProvider";
import { achievementCatalog } from "@/lib/achievements";
import { calculateLevel } from "@/lib/xp";

export default function ProfilePage() {
  const { state } = useSystem();
  const globalProgress = useMemo(() => calculateLevel(state.user.globalXp), [state.user.globalXp]);
  const unlockMap = useMemo(
    () => new Map(state.user.achievements.map((achievement) => [achievement.id, achievement.unlockedAt])),
    [state.user.achievements]
  );

  return (
    <main className="space-y-5 py-5">
      <AvatarFrame displayName={state.user.displayName} level={state.user.globalLevel} rank={state.user.rank} />

      <section className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
              Rank Progress
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
              {state.user.rank} · Level {state.user.globalLevel}
            </p>
          </div>
          <RankBadge rank={state.user.rank} level={state.user.globalLevel} />
        </div>
        <div className="mt-4">
          <XPBar accent="#f5c518" label="Rank climb" max={globalProgress.xpToNext} value={globalProgress.xpInLevel} />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-(--bg-surface) p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-(--text-muted)">Streak</p>
          <p className="mt-2 font-display text-3xl text-foreground">{state.user.streak}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-(--bg-surface) p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-(--text-muted)">Tasks</p>
          <p className="mt-2 font-display text-3xl text-foreground">
            {state.user.stats.totalTasksCompleted}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-(--bg-surface) p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-(--text-muted)">Wake-ups</p>
          <p className="mt-2 font-display text-3xl text-foreground">
            {state.user.stats.wakeTaskCompletions}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-(--bg-surface) p-4">
          <p className="text-[10px] uppercase tracking-[0.16em] text-(--text-muted)">Social</p>
          <p className="mt-2 font-display text-3xl text-foreground">
            {state.user.stats.socialTaskCompletions}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
            Achievements
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Unlocks appear automatically when conditions are met
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {achievementCatalog.map((achievement) => {
            const unlockedAt = unlockMap.get(achievement.id) ?? null;
            const unlocked = Boolean(unlockedAt);

            return (
              <AchievementBadge
                key={achievement.id}
                description={achievement.description}
                icon={achievement.icon}
                tier={achievement.tier}
                title={achievement.title}
                unlocked={unlocked}
                unlockedAt={unlockedAt}
              />
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4 text-sm text-(--text-muted)">
        Profile state persists locally for V1. In a connected build, this screen will read from the
        MongoDB user document and update achievement timestamps server-side.
      </section>
    </main>
  );
}