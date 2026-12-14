import { z } from "zod";

export const startExamSchema = z.object({
  levelNumber: z.number().int().min(1).max(12),
});

export const examTurnSchema = z.object({
  text: z.string().trim().min(1, "Say or type your answer first.").max(600, "Please keep your answer shorter."),
  answerSeconds: z.number().min(0).max(600).default(0),
});

const score = z.number().min(0).max(100);

export const examReportSchema = z.object({
  scores: z.object({ grammar: score, vocabulary: score, fluency: score, topicCoverage: score }),
  comment: z.string().trim().min(1).max(600),
  mistakes: z
    .array(
      z.object({
        said: z.string().trim().min(1).max(300),
        better: z.string().trim().min(1).max(300),
        why: z.string().trim().min(1).max(300),
      }),
    )
    .default([]),
});

export const examinerReplySchema = z.object({
  reply: z.string().trim().min(1).max(500),
});
