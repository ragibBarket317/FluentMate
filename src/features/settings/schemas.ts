import { z } from "zod";
import { isValidTimeZone } from "./lib/timezone";

export const DAILY_GOAL_OPTIONS = [15, 20, 30, 45, 60, 90] as const;

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name needs at least 2 letters.").max(60, "Name is too long."),
  timezone: z.string().refine(isValidTimeZone, "Please pick a timezone from the list."),
  dailyGoalMinutes: z.coerce.number().int().min(10, "Daily goal must be at least 10 minutes.").max(180, "Daily goal can be at most 180 minutes."),
});

// An empty key field means "keep the saved key". removeKey deletes it.
const apiKeyField = z.string().trim().max(200, "This key looks too long.").optional();

export const emailSettingsSchema = z.object({
  remindersEnabled: z.boolean(),
  emailFrom: z.string().trim().min(3, "Please enter a sender address.").max(120),
  resendApiKey: apiKeyField,
  removeKey: z.boolean().optional(),
});

export const MIN_PRACTICE_BATCH_SIZE = 3;
export const MAX_PRACTICE_BATCH_SIZE = 10;

export const aiSettingsSchema = z.object({
  groqModel: z.string().trim().min(1, "Please enter a model name.").max(100),
  practiceBatchSize: z.coerce
    .number()
    .int("Questions per practice set must be a whole number.")
    .min(MIN_PRACTICE_BATCH_SIZE, `A practice set needs at least ${MIN_PRACTICE_BATCH_SIZE} questions.`)
    .max(MAX_PRACTICE_BATCH_SIZE, `A practice set can have at most ${MAX_PRACTICE_BATCH_SIZE} questions.`),
  groqApiKey: apiKeyField,
  removeKey: z.boolean().optional(),
});

export const speechSettingsSchema = z.object({
  voiceName: z.string().max(200),
  rate: z.number().min(0.5, "Speed must be at least 0.5.").max(1.5, "Speed can be at most 1.5."),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Please enter your current password."),
  newPassword: z.string().min(8, "New password needs at least 8 characters."),
});

export type ProfileInput = z.infer<typeof profileSchema>;
export type EmailSettingsInput = z.infer<typeof emailSettingsSchema>;
export type AiSettingsInput = z.infer<typeof aiSettingsSchema>;
export type SpeechSettingsInput = z.infer<typeof speechSettingsSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
