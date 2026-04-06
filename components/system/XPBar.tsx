"use client";

import { motion } from "framer-motion";

type XPBarProps = {
  value: number;
  max: number;
  accent?: string;
  className?: string;
  label?: string;
};

export function XPBar({ value, max, accent = "#4a9eff", className, label }: XPBarProps) {
  const percentage = max <= 0 ? 0 : Math.min(100, Math.round((value / max) * 100));

  return (
    <div className={className}>
      {label ? (
        <div className="mb-2 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-(--text-muted)">
          <span className="truncate">{label}</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px]">
            {value}/{max} XP
          </span>
        </div>
      ) : null}
      <div className="relative h-4 overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        <motion.div
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.7 }}
          className="absolute inset-y-0 left-0 overflow-hidden rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accent} 0%, color-mix(in srgb, ${accent} 68%, white) 100%)`,
            boxShadow: `0 0 22px ${accent}50`,
          }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,255,255,0.16), rgba(255,255,255,0)), linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0))",
            backgroundSize: "120px 100%, 100% 100%",
          }}
        />
      </div>
    </div>
  );
}
