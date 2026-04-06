"use client";

import Link from "next/link";
import { ArrowRight, Flame, Sparkles, Swords } from "lucide-react";
import { useSystem } from "@/components/system/SystemProvider";
import { RankBadge } from "@/components/system/RankBadge";

const launchPoints = [
  { label: "6 principles", icon: Sparkles },
  { label: "Daily quests", icon: Swords },
  { label: "Rank growth", icon: Flame },
];

export default function Page() {
  const { state } = useSystem();
  const ctaHref = state.user.onboardingComplete ? "/home" : "/onboarding";
  const ctaLabel = state.user.onboardingComplete ? "Enter the System" : "Begin Awakening";

  return (
    <main className="flex min-h-[calc(100vh-2.5rem)] flex-col justify-between gap-10 py-5">
      <section className="space-y-8">
        <div className="space-y-3 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-blue-200">
            <span className="h-2 w-2 rounded-full bg-blue-300" />
            System Online
          </div>
          <h1 className="font-display text-[clamp(4rem,18vw,7rem)] leading-none tracking-[0.2em] text-foreground">
            ARISE
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-6 text-(--text-muted)">
            A mobile-first discipline engine that turns daily actions into XP, rank progression,
            and a System you can feel.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="grid gap-3 sm:grid-cols-3">
            {launchPoints.map((point) => (
              <div
                key={point.label}
                className="rounded-2xl border border-white/10 bg-white/3 p-4 text-left"
              >
                <point.icon className="h-5 w-5 text-blue-300" />
                <p className="mt-3 text-sm font-medium text-foreground">{point.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-(--bg-surface) p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
                Hunter Zero
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-(--text-muted)">
                Single-user session · mock auth V1
              </p>
            </div>
            <RankBadge rank={state.user.rank} level={state.user.globalLevel} />
          </div>
          <p className="mt-4 text-sm leading-6 text-(--text-muted)">
            The System assigns your first quests after calibration. Complete the onboarding to
            tune task intensity and unlock your archetype.
          </p>
        </div>
      </section>

      <div className="space-y-3 pb-2">
        <Link
          className="flex items-center justify-center gap-2 rounded-full bg-(--blue-glow) px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_28px_rgba(74,158,255,0.28)] transition hover:-translate-y-px"
          href={ctaHref}
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          className="flex items-center justify-center rounded-full border border-white/10 bg-white/3 px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-white/20"
          href="/progress"
        >
          Preview Progress
        </Link>
      </div>
    </main>
  );
}
