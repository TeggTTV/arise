"use client";

import { useMemo } from "react";
import { useSystem } from "@/components/system/SystemProvider";
import { AvatarFrame } from "@/components/system/AvatarFrame";
import { RankBadge } from "@/components/system/RankBadge";
import { XPBar } from "@/components/system/XPBar";
import { QuestCard } from "@/components/system/QuestCard";
import { StreakRow } from "@/components/system/StreakRow";
import { ChallengeCard } from "@/components/system/ChallengeCard";
import { calculateLevel } from "@/lib/xp";

export default function HomePage() {
  const { state, completeTask, joinChallenge } = useSystem();

  const globalProgress = useMemo(() => calculateLevel(state.user.globalXp), [state.user.globalXp]);
  const remainingTasks = state.dailyTasks.filter((task) => !task.completed);

  return (
    <main className="space-y-5 py-5">
      <section className="space-y-4">
        <AvatarFrame displayName={state.user.displayName} level={state.user.globalLevel} rank={state.user.rank} />

        <div className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-xl uppercase tracking-[0.18em] text-foreground">
                Level {state.user.globalLevel}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-(--text-muted)">
                {state.user.globalXp} global XP
              </p>
            </div>
            <RankBadge rank={state.user.rank} level={state.user.globalLevel} />
          </div>
          <div className="mt-4">
            <XPBar
              accent="#4a9eff"
              label="Global rank"
              max={globalProgress.xpToNext}
              value={globalProgress.xpInLevel}
            />
          </div>
        </div>

        <StreakRow streak={state.user.streak} />
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
              Daily Quests
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
              {remainingTasks.length} remaining
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-(--text-muted)">
            {state.user.archetype}
          </span>
        </div>

        <div className="space-y-3">
          {state.dailyTasks.map((task) => (
            <QuestCard key={task.id} onToggle={() => completeTask(task.id)} task={task} />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
            Daily Challenge
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Join to append a bonus quest to today
          </p>
        </div>
        <ChallengeCard challenge={state.dailyChallenge} compact onJoin={() => joinChallenge(state.dailyChallenge.id)} />
      </section>
    </main>
  );
}