"use client";

import { motion } from "framer-motion";
import type { Notification } from "@/lib/types";
import { IconGlyph } from "./IconGlyph";

type SystemMessageProps = {
  notification: Notification;
  onDismiss: () => void;
};

const toneStyles: Record<Notification["tone"], { accent: string; icon: string }> = {
  info: { accent: "#4a9eff", icon: "Sparkles" },
  success: { accent: "#22c55e", icon: "Target" },
  warning: { accent: "#f97316", icon: "Flame" },
  reward: { accent: "#f5c518", icon: "Crown" },
};

export function SystemMessage({ notification, onDismiss }: SystemMessageProps) {
  const tone = toneStyles[notification.tone];

  return (
    <motion.div
      layout
      initial={{ x: 40, opacity: 0, scale: 0.96 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ x: 50, opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="pointer-events-auto w-full max-w-sm rounded-3xl border bg-(--bg-elevated) p-4 shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
      style={{ borderColor: `${tone.accent}44`, boxShadow: `0 0 26px ${tone.accent}18` }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10"
          style={{ backgroundColor: `${tone.accent}18`, color: tone.accent }}
        >
          <IconGlyph name={tone.icon} className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.18em] text-foreground">
                {notification.title}
              </p>
              <p className="mt-1 text-sm text-(--text-muted)">{notification.message}</p>
            </div>
            <button
              className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-(--text-muted) transition hover:border-white/20 hover:text-foreground"
              onClick={onDismiss}
              type="button"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
