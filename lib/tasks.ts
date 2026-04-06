import type { Archetype, DailyTask, Principle } from "./types";
import { hashDateKey, makeSlug } from "./date";

type TaskTemplate = Omit<DailyTask, "id" | "completed" | "completedAt">;

const noviceTasks: TaskTemplate[] = [
  {
    title: "Walk for 20 minutes",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "Footprints",
  },
  {
    title: "Sleep before midnight",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "MoonStar",
  },
  {
    title: "Drink 8 glasses of water",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "Droplets",
  },
  {
    title: "Read for 15 minutes",
    principle: "intellect",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "BookOpenText",
  },
  {
    title: "Write 3 things you're grateful for",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "NotebookPen",
  },
  {
    title: "Message one friend today",
    principle: "social",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "MessageCircleMore",
  },
  {
    title: "No social media for 2 hours",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "novice",
    icon: "Ban",
  },
];

const awakenedTasks: TaskTemplate[] = [
  {
    title: "Work out for 30 minutes",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "Dumbbell",
  },
  {
    title: "Wake up at your set time",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "AlarmClockCheck",
  },
  {
    title: "Read for 30 minutes",
    principle: "intellect",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "BookOpenText",
  },
  {
    title: "Meditate for 10 minutes",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "Brain",
  },
  {
    title: "Study or learn something new",
    principle: "intellect",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "GraduationCap",
  },
  {
    title: "Limit screen time to 3 hours",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "TimerReset",
  },
  {
    title: "Reach out to someone new",
    principle: "social",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "awakened",
    icon: "Handshake",
  },
];

const hunterTasks: TaskTemplate[] = [
  {
    title: "Work out for 1 hour",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "Dumbbell",
  },
  {
    title: "Wake up at 7:00 AM or earlier",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "AlarmClockCheck",
  },
  {
    title: "Cold shower",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "Snowflake",
  },
  {
    title: "Meditate for 15 minutes",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "Brain",
  },
  {
    title: "Complete a learning module",
    principle: "intellect",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "GraduationCap",
  },
  {
    title: "No phone for first hour of day",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "TimerReset",
  },
  {
    title: "Initiate a meaningful conversation",
    principle: "social",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "hunter",
    icon: "MessageCircleMore",
  },
];

const eliteTasks: TaskTemplate[] = [
  {
    title: "Work out for 1.5 hours",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "Dumbbell",
  },
  {
    title: "Wake up at 6:00 AM or earlier",
    principle: "discipline",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "AlarmClockCheck",
  },
  {
    title: "Cold shower + 10 min stretch",
    principle: "physical",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "StretchHorizontal",
  },
  {
    title: "Meditate for 20 minutes",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "Brain",
  },
  {
    title: "Deep work session (2 hours, no distraction)",
    principle: "intellect",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "FileText",
  },
  {
    title: "Journal and reflect on the day",
    principle: "mental",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "NotebookPen",
  },
  {
    title: "Network or engage in community",
    principle: "social",
    xpGlobal: 10,
    xpPrinciple: 5,
    archetype: "elite",
    icon: "Users",
  },
];

const pools: Record<Archetype, TaskTemplate[]> = {
  novice: noviceTasks,
  awakened: awakenedTasks,
  hunter: hunterTasks,
  elite: eliteTasks,
};

const taskCounts: Record<Archetype, number> = {
  novice: 4,
  awakened: 4,
  hunter: 5,
  elite: 5,
};

export function getTaskPool(archetype: Archetype): TaskTemplate[] {
  return pools[archetype];
}

export function buildDailyTasks(
  archetype: Archetype,
  dateKey: string
): DailyTask[] {
  const pool = pools[archetype];
  const rotation = hashDateKey(`${dateKey}:${archetype}`) % pool.length;
  const rotated = [...pool.slice(rotation), ...pool.slice(0, rotation)];

  return rotated.slice(0, taskCounts[archetype]).map((task, index) => ({
    ...task,
    id: `${dateKey}-${archetype}-${index}-${makeSlug(task.title)}`,
    completed: false,
    completedAt: null,
  }));
}

export function getPrincipleLabel(principle: Principle): string {
  return principle.charAt(0).toUpperCase() + principle.slice(1);
}
