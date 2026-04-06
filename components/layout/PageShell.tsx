"use client";

import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { useSystem } from "../system/SystemProvider";
import { SystemMessage } from "../system/SystemMessage";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  const pathname = usePathname();
  const { state, dismissNotification } = useSystem();
  const showChrome = pathname !== "/" && pathname !== "/onboarding";
  const activeNotification = state.notifications[0] ?? null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(74,158,255,0.14),transparent_30%),radial-gradient(circle_at_top_right,rgba(139,92,246,0.12),transparent_28%),radial-gradient(circle_at_bottom,rgba(14,14,26,0.86),transparent_44%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-130 flex-col px-4 pb-28 pt-5 sm:px-5">
        <div className="pointer-events-none absolute left-1/2 top-8 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-32 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="fixed right-4 top-4 z-50 flex w-full max-w-[calc(100vw-2rem)] flex-col gap-3 sm:right-5 sm:top-5 sm:max-w-sm">
          <AnimatePresence>
            {activeNotification ? (
              <SystemMessage
                key={activeNotification.id}
                notification={activeNotification}
                onDismiss={() => dismissNotification(activeNotification.id)}
              />
            ) : null}
          </AnimatePresence>
        </div>
        <main className="relative flex-1">{children}</main>
      </div>
      {showChrome ? <BottomNav /> : null}
    </div>
  );
}
