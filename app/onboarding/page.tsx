"use client";

import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { OnboardingStep } from "@/components/onboarding/OnboardingStep";
import { useSystem } from "@/components/system/SystemProvider";
import type { OnboardingAnswers } from "@/lib/types";
import { classifyUser } from "@/lib/classify";

type StepKey = keyof OnboardingAnswers;

type StepConfig = {
  key: StepKey;
  title: string;
  question: string;
  options: Array<{ label: string; value: string }>;
};

const steps: StepConfig[] = [
  {
    key: "activity",
    title: "Step 1 — Activity Level",
    question: "How physically active are you right now?",
    options: [
      { label: "Sedentary (little to no exercise)", value: "Sedentary (little to no exercise)" },
      { label: "Lightly Active (1–2x/week)", value: "Lightly Active (1–2x/week)" },
      { label: "Moderately Active (3–4x/week)", value: "Moderately Active (3–4x/week)" },
      { label: "Very Active (5+x/week)", value: "Very Active (5+x/week)" },
    ],
  },
  {
    key: "sleep",
    title: "Step 2 — Sleep",
    question: "What's your current sleep situation?",
    options: [
      { label: "Less than 6 hours, irregular", value: "Less than 6 hours, irregular" },
      { label: "Around 6–7 hours", value: "Around 6–7 hours" },
      { label: "Around 7–8 hours", value: "Around 7–8 hours" },
      { label: "8+ hours, consistent", value: "8+ hours, consistent" },
    ],
  },
  {
    key: "goal",
    title: "Step 3 — Primary Goal",
    question: "What do you most want to improve?",
    options: [
      { label: "Physical strength and fitness", value: "Physical strength and fitness" },
      { label: "Mental clarity and focus", value: "Mental clarity and focus" },
      { label: "Social confidence", value: "Social confidence" },
      { label: "Discipline and consistency", value: "Discipline and consistency" },
      { label: "All of the above", value: "All of the above" },
    ],
  },
  {
    key: "wakeTime",
    title: "Step 4 — Wake Time",
    question: "What time do you usually wake up?",
    options: [
      { label: "Before 6:00 AM", value: "Before 6:00 AM" },
      { label: "6:00 – 7:30 AM", value: "6:00 – 7:30 AM" },
      { label: "7:30 – 9:00 AM", value: "7:30 – 9:00 AM" },
      { label: "After 9:00 AM", value: "After 9:00 AM" },
    ],
  },
  {
    key: "experience",
    title: "Step 5 — Experience",
    question: "Have you tried self-improvement apps before?",
    options: [
      { label: "Yes, and I stuck with them", value: "Yes, and I stuck with them" },
      { label: "Yes, but I always quit", value: "Yes, but I always quit" },
      { label: "No, this is my first time", value: "No, this is my first time" },
    ],
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { state, completeOnboarding } = useSystem();
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    activity: "",
    sleep: "",
    goal: "",
    wakeTime: "",
    experience: "",
  });

  const currentStep = steps[stepIndex];
  const archetype = useMemo(() => {
    const filledAnswers = Object.values(answers).every(Boolean);
    if (!filledAnswers) {
      return state.user.archetype;
    }

    return classifyUser(answers);
  }, [answers, state.user.archetype]);

  function handleSelect(value: string) {
    const nextAnswers = { ...answers, [currentStep.key]: value } as OnboardingAnswers;
    setAnswers(nextAnswers);

    if (stepIndex === steps.length - 1) {
      completeOnboarding(nextAnswers);
      router.push("/home");
      return;
    }

    setDirection(1);
    setStepIndex((current) => current + 1);
  }

  function handleBack() {
    if (stepIndex === 0) {
      router.push("/");
      return;
    }

    setDirection(-1);
    setStepIndex((current) => current - 1);
  }

  return (
    <main className="flex min-h-[calc(100vh-2.5rem)] flex-col justify-between py-5">
      <div className="space-y-6">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          <button
            className="rounded-full border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[var(--text-primary)]"
            onClick={handleBack}
            type="button"
          >
            {stepIndex === 0 ? "Exit" : "Back"}
          </button>
          <span>
            Archetype: <span className="text-[var(--text-primary)]">{archetype}</span>
          </span>
        </div>

        <AnimatePresence mode="wait">
          <OnboardingStep
            key={currentStep.key}
            direction={direction}
            onSelect={handleSelect}
            options={currentStep.options}
            question={currentStep.question}
            selected={answers[currentStep.key]}
            step={stepIndex + 1}
            title={currentStep.title}
            totalSteps={steps.length}
          />
        </AnimatePresence>
      </div>

      <div className="rounded-[1.5rem] border border-white/10 bg-[var(--bg-surface)] p-4 text-sm leading-6 text-[var(--text-muted)]">
        Answers are used to generate your initial daily quest pool and calibration profile.
      </div>
    </main>
  );
}