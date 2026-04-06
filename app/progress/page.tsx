"use client";

import { useMemo } from "react";
import { HexRadar } from "@/components/system/HexRadar";
import { StatCard } from "@/components/system/StatCard";
import { useSystem } from "@/components/system/SystemProvider";
import { calculatePrincipleLevel } from "@/lib/xp";
import { principleMeta } from "@/lib/principles";

const principles = ["physical", "social", "ambition", "intellect", "discipline", "mental"] as const;

export default function ProgressPage() {
  const { state } = useSystem();

  const stats = useMemo(
    () =>
      principles.map((principle) => {
        const progress = calculatePrincipleLevel(state.user.principles[principle].xp);

        return {
          principle,
          level: progress.level,
          xp: progress.xpInLevel,
          xpToNext: progress.xpToNext,
          progress: progress.progress,
        };
      }),
    [state.user.principles]
  );

  return (
    <main className="space-y-5 py-5">
      <HexRadar user={state.user} />

      <section className="grid gap-3 sm:grid-cols-2">
        {stats.map((item) => (
          <StatCard
            key={item.principle}
            level={item.level}
            progress={item.progress}
            principle={item.principle}
            xp={item.xp}
            xpToNext={item.xpToNext}
          />
        ))}
      </section>

      <section className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
              Principle Totals
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
              Current distribution across the six pillars
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {principles.map((principle) => {
            const meta = principleMeta[principle];
            const block = state.user.principles[principle];

            return (
              <div key={principle} className="rounded-2xl border border-white/8 bg-white/3 p-3">
                <p className="text-[10px] uppercase tracking-[0.16em] text-(--text-muted)">
                  {meta.label}
                </p>
                <p className="mt-2 font-display text-2xl text-foreground">{block.level}</p>
                <p className="mt-1 text-xs text-(--text-muted)">{block.xp} XP</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}