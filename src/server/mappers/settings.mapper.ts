import "server-only";
import type { UserDocument } from "@/server/models/user.model";
import type { UserSettingsDocument } from "@/server/models/user-settings.model";
import type { SettingsView } from "@/features/settings/types";

function toKeyHint(last4: string | null): string | null {
  return last4 ? `••••${last4}` : null;
}

// Keys never leave the server. The browser only sees whether a key is saved and its last 4 characters.
export function toSettingsView(user: UserDocument, settings: UserSettingsDocument): SettingsView {
  return {
    profile: {
      name: user.name,
      email: user.email,
      timezone: user.timezone,
      dailyGoalMinutes: user.dailyGoalMinutes,
    },
    email: {
      remindersEnabled: settings.emailRemindersEnabled,
      emailFrom: settings.emailFrom,
      hasResendKey: settings.resendKeyEncrypted !== null,
      resendKeyHint: toKeyHint(settings.resendKeyLast4),
    },
    ai: {
      groqModel: settings.groqModel,
      hasGroqKey: settings.groqKeyEncrypted !== null,
      groqKeyHint: toKeyHint(settings.groqKeyLast4),
      practiceBatchSize: settings.practiceBatchSize,
    },
    speech: {
      voiceName: settings.speechVoice,
      rate: settings.speechRate,
    },
  };
}
