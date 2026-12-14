export type ProfileSettings = {
  name: string;
  email: string;
  timezone: string;
  dailyGoalMinutes: number;
};

export type EmailSettings = {
  remindersEnabled: boolean;
  emailFrom: string;
  hasResendKey: boolean;
  resendKeyHint: string | null;
};

export type AiSettings = {
  groqModel: string;
  hasGroqKey: boolean;
  groqKeyHint: string | null;
  practiceBatchSize: number;
};

export type SpeechSettings = {
  voiceName: string;
  rate: number;
};

export type SettingsView = {
  profile: ProfileSettings;
  email: EmailSettings;
  ai: AiSettings;
  speech: SpeechSettings;
};

export type ConnectionTestResult = {
  message: string;
  models?: string[];
};
