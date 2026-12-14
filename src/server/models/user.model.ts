import "server-only";
import { Schema, model, models, type HydratedDocument, type Model } from "mongoose";

export interface UserFields {
  name: string;
  email: string;
  passwordHash: string;
  timezone: string;
  dailyGoalMinutes: number;
  totalXp: number;
  practicePoints: number;
  currentStreak: number;
  longestStreak: number;
  lastGoalDate: string | null;
  streakFreezes: number;
  freezeWeek: string | null;
  tokenVersion: number;
  createdAt: Date;
  updatedAt: Date;
}

export type UserDocument = HydratedDocument<UserFields>;

const userSchema = new Schema<UserFields>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    timezone: { type: String, default: "Asia/Dhaka" },
    dailyGoalMinutes: { type: Number, default: 45 },
    totalXp: { type: Number, default: 0 },
    practicePoints: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastGoalDate: { type: String, default: null },
    streakFreezes: { type: Number, default: 1 },
    freezeWeek: { type: String, default: null },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const User = (models.User as Model<UserFields>) || model<UserFields>("User", userSchema);
