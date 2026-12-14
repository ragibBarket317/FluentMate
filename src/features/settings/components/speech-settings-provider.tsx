"use client";

import type { ReactNode } from "react";
import type { SpeechSettings } from "@/features/settings/types";
import { SpeechSettingsContext } from "@/features/settings/hooks/speech-settings-context";

type SpeechSettingsProviderProps = {
  settings: SpeechSettings;
  children: ReactNode;
};

export function SpeechSettingsProvider({ settings, children }: SpeechSettingsProviderProps) {
  return <SpeechSettingsContext value={settings}>{children}</SpeechSettingsContext>;
}
