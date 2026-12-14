import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";
import type { Question } from "@/content/types";
import type { ExamMode, ExamReport, ExamTopic, ExamTurn } from "@/features/exam/types";

// One try at a level exam. Finished tries are the report cards.
export interface LevelExamFields {
  userId: Types.ObjectId;
  levelNumber: number;
  mode: ExamMode;
  status: "in-progress" | "finished";
  // Conversation mode: the talk so far and one topic per examiner message.
  turns: ExamTurn[];
  topics: ExamTopic[];
  // Quiz mode: the questions are saved so the server can grade them again.
  questions: Question[];
  score: number;
  passed: boolean;
  correctCount: number | null;
  totalCount: number | null;
  report: ExamReport | null;
  finishedAt: Date | null;
  createdAt: Date;
}

export type LevelExamDocument = HydratedDocument<LevelExamFields>;

const levelExamSchema = new Schema<LevelExamFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    levelNumber: { type: Number, required: true },
    mode: { type: String, enum: ["conversation", "quiz"], required: true },
    status: { type: String, enum: ["in-progress", "finished"], default: "in-progress" },
    turns: { type: [Object], default: [] },
    topics: { type: [Object], default: [] },
    questions: { type: [Object], default: [] },
    score: { type: Number, default: 0 },
    passed: { type: Boolean, default: false },
    correctCount: { type: Number, default: null },
    totalCount: { type: Number, default: null },
    report: { type: Object, default: null },
    finishedAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

levelExamSchema.index({ userId: 1, status: 1, finishedAt: -1 });

export const LevelExam = (models.LevelExam as Model<LevelExamFields>) || model<LevelExamFields>("LevelExam", levelExamSchema);
