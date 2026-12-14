import "server-only";
import { Schema, Types, model, models, type HydratedDocument, type Model } from "mongoose";

// API keys are stored encrypted (server/config/crypto.ts), never as plain text.
export interface UserSettingsFields {
  userId: Types.ObjectId;
  emailRemindersEnabled: boolean;
  emailFrom: string;
  resendKeyEncrypted: string | null;
  resendKeyLast4: string | null;
  groqModel: string;
  groqKeyEncrypted: string | null;
  groqKeyLast4: string | null;
  practiceBatchSize: number;
  speechVoice: string;
  speechRate: number;
}

export type UserSettingsDocument = HydratedDocument<UserSettingsFields>;

export const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
export const DEFAULT_PRACTICE_BATCH_SIZE = 5;
export const DEFAULT_EMAIL_FROM = "FluentMate <onboarding@resend.dev>";

const userSettingsSchema = new Schema<UserSettingsFields>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  emailRemindersEnabled: { type: Boolean, default: true },
  emailFrom: { type: String, default: DEFAULT_EMAIL_FROM },
  resendKeyEncrypted: { type: String, default: null },
  resendKeyLast4: { type: String, default: null },
  groqModel: { type: String, default: DEFAULT_GROQ_MODEL },
  groqKeyEncrypted: { type: String, default: null },
  groqKeyLast4: { type: String, default: null },
  practiceBatchSize: { type: Number, default: DEFAULT_PRACTICE_BATCH_SIZE },
  speechVoice: { type: String, default: "" },
  speechRate: { type: Number, default: 0.9 },
});

export const UserSettings =
  (models.UserSettings as Model<UserSettingsFields>) ||
  model<UserSettingsFields>("UserSettings", userSettingsSchema);
