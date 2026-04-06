"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, House, Swords, UserRound } from "lucide-react";

const tabs = [
  { href: "/home", label: "Home", icon: House },
  { href: "/challenges", label: "Challenges", icon: Swords },
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/8 bg-[rgba(8,8,16,0.92)] px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur-xl">
      <div className="mx-auto grid max-w-[520px] grid-cols-4 gap-2">
        {tabs.map((tab) => {
          const active = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              className={`flex flex-col items-center gap-1 rounded-2xl border px-2.5 py-3 text-[10px] uppercase tracking-[0.16em] transition ${active ? "border-blue-400/30 bg-blue-400/10 text-blue-200" : "border-transparent text-[var(--text-muted)] hover:border-white/10 hover:bg-white/[0.03] hover:text-[var(--text-primary)]"}`}
              href={tab.href}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
