"use client";

import type { ReactNode } from "react";
import { SystemProvider } from "@/components/system/SystemProvider";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return <SystemProvider>{children}</SystemProvider>;
}
