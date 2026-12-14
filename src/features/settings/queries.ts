import "server-only";
import { requireSessionUser } from "@/server/auth/session";
import { getSettingsView, getSpeechSettings } from "@/server/services/settings.service";
import type { SettingsView, SpeechSettings } from "./types";

export async function getMySettings(): Promise<SettingsView> {
  const user = await requireSessionUser();
  return getSettingsView(user.id);
}

export async function getMySpeechSettings(): Promise<SpeechSettings> {
  const user = await requireSessionUser();
  return getSpeechSettings(user.id);
}
