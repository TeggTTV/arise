import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "./providers";
import { PageShell } from "@/components/layout/PageShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arise",
  description: "A dark mobile-first self-improvement System inspired by Solo Leveling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable} h-full antialiased`}>
      <body className="min-h-full bg-(--bg-base) font-body text-foreground">
        <Providers>
          <PageShell>{children}</PageShell>
        </Providers>
      </body>
    </html>
  );
}
