import { z } from "zod";

export const completeLessonSchema = z.object({
  answers: z.array(z.union([z.number().int().min(0), z.string().max(500)])).max(50),
  durationSeconds: z.number().min(0).max(24 * 60 * 60).default(0),
});

export type CompleteLessonInput = z.infer<typeof completeLessonSchema>;
