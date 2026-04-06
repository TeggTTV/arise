"use client";

import { motion } from "framer-motion";
import { OptionButton } from "./OptionButton";

type Option = {
  label: string;
  value: string;
};

type OnboardingStepProps = {
  step: number;
  totalSteps: number;
  title: string;
  question: string;
  options: Option[];
  selected: string;
  onSelect: (value: string) => void;
  direction?: 1 | -1;
};

export function OnboardingStep({
  step,
  totalSteps,
  title,
  question,
  options,
  selected,
  onSelect,
  direction = 1,
}: OnboardingStepProps) {
  return (
    <motion.section
      key={step}
      initial={{ x: direction > 0 ? 48 : -48, opacity: 0, filter: "blur(6px)" }}
      animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ x: direction > 0 ? -48 : 48, opacity: 0, filter: "blur(6px)" }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
        <span>{title}</span>
        <span>
          {step}/{totalSteps}
        </span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: totalSteps }, (_, index) => (
          <span
            key={index}
            className={`h-2 flex-1 rounded-full ${index < step ? "bg-blue-400" : "bg-white/10"}`}
          />
        ))}
      </div>
      <div className="space-y-2">
        <h1 className="font-display text-3xl uppercase tracking-[0.16em] text-[var(--text-primary)]">
          {question}
        </h1>
        <p className="text-sm leading-6 text-[var(--text-muted)]">
          The System uses this calibration to tune your first quest set.
        </p>
      </div>
      <div className="space-y-3">
        {options.map((option) => (
          <OptionButton
            key={option.value}
            label={option.label}
            selected={selected === option.value}
            onSelect={() => onSelect(option.value)}
          />
        ))}
      </div>
    </motion.section>
  );
}
