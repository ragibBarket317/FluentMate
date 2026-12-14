import "server-only";
import { User, type UserDocument } from "@/server/models/user.model";
import { UserSettings, type UserSettingsDocument } from "@/server/models/user-settings.model";
import { decryptSecret, encryptSecret } from "@/server/config/crypto";
import { toSettingsView } from "@/server/mappers/settings.mapper";
import { notFound } from "@/server/http/app-error";
import type { GroqConfig } from "@/server/ai/groq-client";
import type { AiSettingsInput, EmailSettingsInput, ProfileInput, SpeechSettingsInput } from "@/features/settings/schemas";
import type { SettingsView, SpeechSettings } from "@/features/settings/types";

export async function getUserSettings(userId: string): Promise<UserSettingsDocument> {
  const existing = await UserSettings.findOne({ userId });
  return existing ?? UserSettings.create({ userId });
}

async function loadUser(userId: string): Promise<UserDocument> {
  const user = await User.findById(userId);
  if (!user) {
    throw notFound("We couldn't find your account. Please log in again.");
  }
  return user;
}

export async function getSettingsView(userId: string): Promise<SettingsView> {
  const [user, settings] = await Promise.all([loadUser(userId), getUserSettings(userId)]);
  return toSettingsView(user, settings);
}

export async function getSpeechSettings(userId: string): Promise<SpeechSettings> {
  const settings = await getUserSettings(userId);
  return { voiceName: settings.speechVoice, rate: settings.speechRate };
}

export async function updateProfile(user: UserDocument, input: ProfileInput): Promise<SettingsView> {
  user.name = input.name;
  user.timezone = input.timezone;
  user.dailyGoalMinutes = input.dailyGoalMinutes;
  await user.save();
  return toSettingsView(user, await getUserSettings(user._id.toString()));
}

// Empty key = keep the saved one. A new key replaces it. removeKey deletes it.
function applyKey(newKey: string | undefined, removeKey: boolean | undefined) {
  if (removeKey) {
    return { encrypted: null, last4: null };
  }
  if (newKey) {
    return { encrypted: encryptSecret(newKey), last4: newKey.slice(-4) };
  }
  return null;
}

export async function updateEmailSettings(user: UserDocument, input: EmailSettingsInput): Promise<SettingsView> {
  const settings = await getUserSettings(user._id.toString());
  settings.emailRemindersEnabled = input.remindersEnabled;
  settings.emailFrom = input.emailFrom;
  const key = applyKey(input.resendApiKey, input.removeKey);
  if (key) {
    settings.resendKeyEncrypted = key.encrypted;
    settings.resendKeyLast4 = key.last4;
  }
  await settings.save();
  return toSettingsView(user, settings);
}

export async function updateAiSettings(user: UserDocument, input: AiSettingsInput): Promise<SettingsView> {
  const settings = await getUserSettings(user._id.toString());
  settings.groqModel = input.groqModel;
  settings.practiceBatchSize = input.practiceBatchSize;
  const key = applyKey(input.groqApiKey, input.removeKey);
  if (key) {
    settings.groqKeyEncrypted = key.encrypted;
    settings.groqKeyLast4 = key.last4;
  }
  await settings.save();
  return toSettingsView(user, settings);
}

export async function updateSpeechSettings(user: UserDocument, input: SpeechSettingsInput): Promise<SettingsView> {
  const settings = await getUserSettings(user._id.toString());
  settings.speechVoice = input.voiceName;
  settings.speechRate = input.rate;
  await settings.save();
  return toSettingsView(user, settings);
}

export function readSavedKey(encrypted: string | null): string | null {
  return encrypted ? decryptSecret(encrypted) : null;
}

// The user's own Groq key and model, or null when no key is saved.
export async function getGroqConfig(userId: string): Promise<GroqConfig | null> {
  const settings = await getUserSettings(userId);
  const apiKey = readSavedKey(settings.groqKeyEncrypted);
  return apiKey ? { apiKey, model: settings.groqModel } : null;
}
