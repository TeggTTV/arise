"use client";

import { useMemo } from "react";
import { ChallengeCard } from "@/components/system/ChallengeCard";
import { useSystem } from "@/components/system/SystemProvider";
import { getDailyChallengeWindow, isChallengeLocked } from "@/lib/challenges";

export default function ChallengesPage() {
  const { state, joinChallenge } = useSystem();
  const dailyWindow = useMemo(() => getDailyChallengeWindow(), []);

  return (
    <main className="space-y-5 py-5">
      <section className="space-y-3">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
            Active Challenge
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Join the current seasonal quest line
          </p>
        </div>
        <div className="space-y-4">
          {state.seasonalChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              locked={isChallengeLocked(challenge, state.user.globalLevel)}
              lockText={
                challenge.requiredLevel
                  ? `Unlock at level ${challenge.requiredLevel}`
                  : undefined
              }
              onJoin={
                isChallengeLocked(challenge, state.user.globalLevel)
                  ? undefined
                  : () => joinChallenge(challenge.id)
              }
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <p className="font-display text-lg uppercase tracking-[0.18em] text-foreground">
            Daily Carousel
          </p>
          <p className="text-xs uppercase tracking-[0.16em] text-(--text-muted)">
            Past, present, and next daily challenge
          </p>
        </div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-2">
          {dailyWindow.map((challenge) => {
            const isCurrent = challenge.id === state.dailyChallenge.id;
            const locked = isChallengeLocked(challenge, state.user.globalLevel);

            return (
              <div key={challenge.id} className="min-w-[82%] snap-center sm:min-w-[60%]">
                <ChallengeCard
                  challenge={{
                    ...challenge,
                    joined: isCurrent ? state.dailyChallenge.joined : false,
                  }}
                  compact
                  locked={locked}
                  lockText={locked ? `Unlock at level ${challenge.requiredLevel}` : undefined}
                  onJoin={isCurrent && !locked ? () => joinChallenge(challenge.id) : undefined}
                />
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}