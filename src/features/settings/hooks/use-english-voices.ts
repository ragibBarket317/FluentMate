"use client";

import { useSyncExternalStore } from "react";
import { getEnglishVoices } from "@/lib/speech";

// Browsers load voices late and fire "voiceschanged" when they are ready.
function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return () => {};
  }
  window.speechSynthesis.addEventListener("voiceschanged", onChange);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", onChange);
}

let cachedNames: string[] = [];

function getVoiceNames(): string[] {
  const names = getEnglishVoices().map((voice) => `${voice.name}|${voice.lang}`);
  // Return the same array while nothing changed, as useSyncExternalStore requires.
  if (names.join() !== cachedNames.join()) {
    cachedNames = names;
  }
  return cachedNames;
}

const noVoices: string[] = [];

export function useEnglishVoices(): { name: string; lang: string }[] {
  const voiceNames = useSyncExternalStore(subscribe, getVoiceNames, () => noVoices);
  return voiceNames.map((entry) => {
    const [name, lang] = entry.split("|");
    return { name, lang };
  });
}
