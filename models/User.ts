import mongoose, { Schema } from "mongoose";

const principleBlockSchema = new Schema(
  {
    level: { type: Number, required: true, default: 1 },
    xp: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const userSchema = new Schema(
  {
    displayName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    archetype: {
      type: String,
      enum: ["novice", "awakened", "hunter", "elite"],
      required: true,
    },
    onboardingAnswers: { type: Schema.Types.Mixed, default: null },
    onboardingComplete: { type: Boolean, default: false },
    globalXp: { type: Number, default: 0 },
    globalLevel: { type: Number, default: 1 },
    rank: { type: String, default: "Copper IV" },
    streak: { type: Number, default: 0 },
    lastCompletedDay: { type: String, default: null },
    principles: {
      physical: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
      social: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
      ambition: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
      intellect: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
      discipline: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
      mental: { type: principleBlockSchema, default: () => ({ level: 1, xp: 0 }) },
    },
    achievements: {
      type: [
        {
          id: { type: String, required: true },
          unlockedAt: { type: Date, required: true },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.models.User || mongoose.model("User", userSchema);
