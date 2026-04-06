"use client";

import { motion } from "framer-motion";
import type { ChallengeCard as ChallengeCardType } from "@/lib/types";
import { formatDateRange, formatTimeRemaining } from "@/lib/date";
import { getChallengeAccent } from "@/lib/challenges";
import { IconGlyph } from "./IconGlyph";
import { getPrincipleMeta } from "@/lib/principles";

type ChallengeCardProps = {
  challenge: ChallengeCardType;
  onJoin?: () => void;
  compact?: boolean;
  locked?: boolean;
  lockText?: string;
};

export function ChallengeCard({ challenge, onJoin, compact = false, locked = false, lockText }: ChallengeCardProps) {
  const accent = getChallengeAccent(challenge.category);
  const principle = getPrincipleMeta(challenge.category);

  return (
    <motion.article
      layout
      className="overflow-hidden rounded-3xl border border-white/10 bg-(--bg-surface)"
      style={{ boxShadow: `0 0 26px ${accent}22` }}
    >
      <div
        className="relative overflow-hidden px-4 py-4"
        style={{ background: challenge.coverImage }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_60%)]" />
        <div className="relative flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-white/90">
              <IconGlyph name={principle.icon} className="h-3.5 w-3.5" />
              {principle.label}
            </div>
            <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.18em] text-white">
              {challenge.title}
            </h3>
            <p className="mt-2 max-w-md text-sm text-white/80">{challenge.description}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/20 px-3 py-2 text-right text-[10px] uppercase tracking-[0.18em] text-white/85">
            <div>{formatTimeRemaining(challenge.endDate)}</div>
            <div className="mt-0.5">Remaining</div>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-(--text-muted)">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
            {formatDateRange(challenge.startDate, challenge.endDate)}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
            {challenge.metric}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
            +{challenge.xpReward} XP
          </span>
          <span
            className={`rounded-full border px-2.5 py-1 ${challenge.joined ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-white/10 bg-white/5"}`}
          >
            {locked ? "Locked" : challenge.joined ? "Joined" : "Available"}
          </span>
        </div>
        {!compact ? (
          <div className="grid gap-2">
            {challenge.leaderboard.slice(0, 3).map((entry, index) => (
              <div
                key={entry.userId}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-[10px] uppercase text-white/80">
                    {index + 1}
                  </span>
                    <span className="text-foreground">{entry.displayName}</span>
                </div>
                <span className="text-(--text-muted)">
                  {entry.value} {challenge.unit}
                </span>
              </div>
            ))}
          </div>
        ) : null}
        {onJoin ? (
          <button
            className={`w-full rounded-2xl border px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition ${challenge.joined ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : locked ? "cursor-not-allowed border-white/10 bg-white/5 text-(--text-muted)" : "border-white/10 bg-(--bg-elevated) text-foreground hover:border-white/20"}`}
            onClick={onJoin}
            disabled={locked}
            type="button"
          >
            {locked ? lockText ?? "Locked" : challenge.joined ? "Joined" : "Join Challenge"}
          </button>
        ) : locked && lockText ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm uppercase tracking-[0.18em] text-(--text-muted)">
            {lockText}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
