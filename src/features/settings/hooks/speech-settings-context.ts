"use client";

import { createContext, useContext } from "react";
import type { SpeechSettings } from "@/features/settings/types";

export const DEFAULT_SPEECH_SETTINGS: SpeechSettings = { voiceName: "", rate: 0.9 };

export const SpeechSettingsContext = createContext<SpeechSettings>(DEFAULT_SPEECH_SETTINGS);

export function useSpeechSettings(): SpeechSettings {
  return useContext(SpeechSettingsContext);
}
