import mongoose, { Schema } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    principle: {
      type: String,
      enum: ["physical", "social", "ambition", "intellect", "discipline", "mental"],
      required: true,
    },
    xpGlobal: { type: Number, default: 10 },
    xpPrinciple: { type: Number, default: 5 },
    archetype: {
      type: String,
      enum: ["novice", "awakened", "hunter", "elite"],
      required: true,
    },
    icon: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const Task = mongoose.models.Task || mongoose.model("Task", taskSchema);
