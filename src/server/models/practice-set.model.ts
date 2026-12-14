import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";
import type { Question } from "@/content/types";

// One set of AI-written practice questions for one lesson. Sets are saved so a page refresh keeps them.
export interface PracticeSetFields {
  userId: Types.ObjectId;
  lessonSlug: string;
  questions: Question[];
  // Practice time counts only the first time a set is finished, so one set can't fill the daily goal twice.
  finishedAt: Date | null;
  createdAt: Date;
}

export type PracticeSetDocument = HydratedDocument<PracticeSetFields>;

const practiceSetSchema = new Schema<PracticeSetFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    lessonSlug: { type: String, required: true },
    questions: { type: [Object], required: true },
    finishedAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

practiceSetSchema.index({ userId: 1, lessonSlug: 1, createdAt: -1 });

export const PracticeSet =
  (models.PracticeSet as Model<PracticeSetFields>) || model<PracticeSetFields>("PracticeSet", practiceSetSchema);
