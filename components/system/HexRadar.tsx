"use client";

import { useEffect, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import type { UserState } from "@/lib/types";
import { principleMeta } from "@/lib/principles";

type HexRadarProps = {
  user: UserState;
};

const radarPrinciples = [
  "physical",
  "social",
  "ambition",
  "intellect",
  "discipline",
  "mental",
] as const;

export function HexRadar({ user }: HexRadarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = radarPrinciples.map((principle) => {
    const block = user.principles[principle];

    return {
      subject: principleMeta[principle].label,
      value: Math.min(100, block.level * 16 + Math.round((block.xp / Math.max(1, block.level * 10)) * 16)),
    };
  });

  return (
    <div className="rounded-3xl border border-white/10 bg-(--bg-surface) p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
            <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
            Hex Radar
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Principle balance
          </p>
        </div>
      </div>
      <div className="h-[310px] w-full">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data} outerRadius="72%">
              <PolarGrid gridType="polygon" stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#e8e8f0", fontSize: 11, fontWeight: 600 }}
              />
              <Radar
                dataKey="value"
                stroke="#4a9eff"
                fill="#4a9eff"
                fillOpacity={0.28}
              />
            </RadarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-[1.5rem] border border-white/8 bg-white/3 text-xs uppercase tracking-[0.18em] text-(--text-muted)">
            Calibrating radar
          </div>
        )}
      </div>
    </div>
  );
}
