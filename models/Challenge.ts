import mongoose, { Schema } from "mongoose";

const leaderboardEntrySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
    displayName: { type: String, required: true },
    value: { type: Number, required: true },
    joinedAt: { type: Date, required: true },
  },
  { _id: false }
);

const challengeSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    coverImage: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    metric: { type: String, required: true },
    unit: { type: String, required: true },
    category: {
      type: String,
      enum: ["physical", "social", "ambition", "intellect", "discipline", "mental"],
      required: true,
    },
    xpReward: { type: Number, required: true },
    requiredLevel: { type: Number, default: null },
    isDaily: { type: Boolean, default: false },
    entries: { type: [leaderboardEntrySchema], default: [] },
  },
  {
    timestamps: true,
  }
);

export const Challenge = mongoose.models.Challenge || mongoose.model("Challenge", challengeSchema);
