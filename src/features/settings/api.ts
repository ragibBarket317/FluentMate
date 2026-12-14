import { apiRequest } from "@/lib/api-client";
import type {
  AiSettingsInput,
  ChangePasswordInput,
  EmailSettingsInput,
  ProfileInput,
  SpeechSettingsInput,
} from "./schemas";
import type { ConnectionTestResult, SettingsView } from "./types";

type SettingsResponse = { settings: SettingsView };
type TestResponse = { result: ConnectionTestResult };

function patchSettings(section: string, input: unknown): Promise<SettingsResponse> {
  return apiRequest<SettingsResponse>(`/settings/${section}`, { method: "PATCH", body: JSON.stringify(input) });
}

export const saveProfile = (input: ProfileInput) => patchSettings("profile", input);
export const saveEmailSettings = (input: EmailSettingsInput) => patchSettings("email", input);
export const saveAiSettings = (input: AiSettingsInput) => patchSettings("ai", input);
export const saveSpeechSettings = (input: SpeechSettingsInput) => patchSettings("speech", input);

export async function sendTestEmailRequest(): Promise<ConnectionTestResult> {
  return (await apiRequest<TestResponse>("/settings/email/test", { method: "POST" })).result;
}

export async function testGroqRequest(): Promise<ConnectionTestResult> {
  return (await apiRequest<TestResponse>("/settings/ai/test", { method: "POST" })).result;
}

export function changePasswordRequest(input: ChangePasswordInput): Promise<{ ok: boolean }> {
  return apiRequest<{ ok: boolean }>("/auth/change-password", { method: "POST", body: JSON.stringify(input) });
}
