import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";

export interface LessonProgressFields {
  userId: Types.ObjectId;
  lessonSlug: string;
  bestScore: number;
  lastScore: number;
  attempts: number;
  passed: boolean;
  passedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type LessonProgressDocument = HydratedDocument<LessonProgressFields>;

const lessonProgressSchema = new Schema<LessonProgressFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    lessonSlug: { type: String, required: true },
    bestScore: { type: Number, default: 0 },
    lastScore: { type: Number, default: 0 },
    attempts: { type: Number, default: 0 },
    passed: { type: Boolean, default: false },
    passedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

lessonProgressSchema.index({ userId: 1, lessonSlug: 1 }, { unique: true });

export const LessonProgress =
  (models.LessonProgress as Model<LessonProgressFields>) ||
  model<LessonProgressFields>("LessonProgress", lessonProgressSchema);
