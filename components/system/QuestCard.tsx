"use client";

import { motion } from "framer-motion";
import type { DailyTask } from "@/lib/types";
import { getPrincipleMeta } from "@/lib/principles";
import { IconGlyph } from "./IconGlyph";

type QuestCardProps = {
  task: DailyTask;
  onToggle: () => void;
};

export function QuestCard({ task, onToggle }: QuestCardProps) {
  const meta = getPrincipleMeta(task.principle);

  return (
    <motion.label
      layout
      whileTap={{ scale: 0.985 }}
      className="flex cursor-pointer items-start gap-3 rounded-3xl border border-white/10 bg-(--bg-surface) p-4 transition hover:border-white/18"
      style={{ boxShadow: task.completed ? `0 0 20px ${meta.glow}` : undefined }}
    >
      <input
        checked={task.completed}
        className="sr-only"
        onChange={onToggle}
        type="checkbox"
      />
      <div
        className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10"
        style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
      >
        <IconGlyph name={task.icon} className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className={`font-medium text-foreground ${task.completed ? "line-through opacity-60" : ""}`}
            >
              {task.title}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-(--text-muted)">
              {meta.label} · {task.xpGlobal} XP
            </p>
          </div>
          <span
            className={`mt-1 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${task.completed ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-white/10 bg-white/5 text-(--text-muted)"}`}
          >
            {task.completed ? "Completed" : "Complete"}
          </span>
        </div>
      </div>
    </motion.label>
  );
}
