import type { Archetype, OnboardingAnswers } from "./types";

const activityScore: Record<string, number> = {
  "Sedentary (little to no exercise)": 0,
  "Lightly Active (1–2x/week)": 1,
  "Moderately Active (3–4x/week)": 2,
  "Very Active (5+x/week)": 3,
};

const sleepScore: Record<string, number> = {
  "Less than 6 hours, irregular": 0,
  "Around 6–7 hours": 1,
  "Around 7–8 hours": 2,
  "8+ hours, consistent": 3,
};

const experienceScore: Record<string, number> = {
  "No, this is my first time": 0,
  "Yes, but I always quit": 1,
  "Yes, and I stuck with them": 2,
};

export function classifyUser(answers: OnboardingAnswers): Archetype {
  let score = 0;

  score += activityScore[answers.activity] ?? 0;
  score += sleepScore[answers.sleep] ?? 0;
  score += experienceScore[answers.experience] ?? 0;

  if (score <= 2) {
    return "novice";
  }

  if (score <= 4) {
    return "awakened";
  }

  if (score <= 6) {
    return "hunter";
  }

  return "elite";
}
