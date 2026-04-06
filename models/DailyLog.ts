import mongoose, { Schema } from "mongoose";

const dailyLogTaskSchema = new Schema(
  {
    taskId: { type: Schema.Types.ObjectId, required: true, ref: "Task" },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date, default: null },
  },
  { _id: false }
);

const dailyLogSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    date: { type: String, required: true },
    tasks: { type: [dailyLogTaskSchema], default: [] },
    allCompleted: { type: Boolean, default: false },
    streakCounted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

export const DailyLog = mongoose.models.DailyLog || mongoose.model("DailyLog", dailyLogSchema);
