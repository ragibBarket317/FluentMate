import { z } from "zod";

export const createPracticeSchema = z.object({
  lessonSlug: z.string().trim().min(1, "Pick a lesson first.").max(100),
});

const text = z.string().trim().min(1).max(300);
const options = z.array(z.string().trim().min(1).max(200)).min(2).max(4);

// The shapes Groq may send. They match the Question types in content/types.ts.
const choiceQuestionSchema = z
  .object({ type: z.literal("choice"), prompt: text, options, answerIndex: z.number().int().min(0), explain: text })
  .refine((question) => question.answerIndex < question.options.length);

const listenQuestionSchema = z
  .object({ type: z.literal("listen"), audioText: text, prompt: text, options, answerIndex: z.number().int().min(0), explain: text })
  .refine((question) => question.answerIndex < question.options.length);

const buildQuestionSchema = z.object({
  type: z.literal("build"),
  bangla: text,
  answers: z.array(text).min(1).max(5),
  explain: text,
});

const speakQuestionSchema = z.object({ type: z.literal("speak"), sentence: text, bangla: text });

export const generatedQuestionSchema = z.discriminatedUnion("type", [
  choiceQuestionSchema,
  listenQuestionSchema,
  buildQuestionSchema,
  speakQuestionSchema,
]);

export const generatedBatchSchema = z.object({ questions: z.array(z.unknown()) });
