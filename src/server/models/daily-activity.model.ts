import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";

export interface DailyActivityFields {
  userId: Types.ObjectId;
  date: string;
  practiceSeconds: number;
  lessonsPassed: number;
  perfectLessons: number;
  bossesBeaten: number;
  speakCorrect: number;
  buildCorrect: number;
  listenCorrect: number;
  goalReached: boolean;
  completedQuestIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type DailyActivityDocument = HydratedDocument<DailyActivityFields>;

const dailyActivitySchema = new Schema<DailyActivityFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true },
    practiceSeconds: { type: Number, default: 0 },
    lessonsPassed: { type: Number, default: 0 },
    perfectLessons: { type: Number, default: 0 },
    bossesBeaten: { type: Number, default: 0 },
    speakCorrect: { type: Number, default: 0 },
    buildCorrect: { type: Number, default: 0 },
    listenCorrect: { type: Number, default: 0 },
    goalReached: { type: Boolean, default: false },
    completedQuestIds: { type: [String], default: [] },
  },
  { timestamps: true },
);

dailyActivitySchema.index({ userId: 1, date: 1 }, { unique: true });

export const DailyActivity =
  (models.DailyActivity as Model<DailyActivityFields>) ||
  model<DailyActivityFields>("DailyActivity", dailyActivitySchema);
