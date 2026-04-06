import type { LucideIcon } from "lucide-react";
import {
  AlarmClockCheck,
  Ban,
  BarChart3,
  BookOpenText,
  Brain,
  ChevronRight,
  Crown,
  Droplets,
  Dumbbell,
  FileText,
  Flame,
  Footprints,
  GraduationCap,
  Handshake,
  House,
  MessageCircleMore,
  MoonStar,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Swords,
  StretchHorizontal,
  Target,
  TimerReset,
  UserRound,
  Users,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  AlarmClockCheck,
  Ban,
  BarChart3,
  BookOpenText,
  Brain,
  ChevronRight,
  Crown,
  Droplets,
  Dumbbell,
  FileText,
  Flame,
  Footprints,
  GraduationCap,
  Handshake,
  House,
  MessageCircleMore,
  MoonStar,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Swords,
  StretchHorizontal,
  Target,
  TimerReset,
  UserRound,
  Users,
};

type IconGlyphProps = {
  name: string;
  className?: string;
};

export function IconGlyph({ name, className }: IconGlyphProps) {
  const Icon = iconMap[name] ?? Sparkles;

  return <Icon aria-hidden="true" className={className} />;
}
