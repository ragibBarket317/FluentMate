"use client";

import { Volume2 } from "lucide-react";
import { useSpeechSettings } from "@/features/settings/hooks/speech-settings-context";
import { speakText } from "@/lib/speech";

type WordPlayButtonProps = {
  word: string;
};

export function WordPlayButton({ word }: WordPlayButtonProps) {
  const { rate, voiceName } = useSpeechSettings();
  return (
    <button
      type="button"
      aria-label={`Play ${word}`}
      onClick={() => speakText(word, { rate, voiceName })}
      className="rounded-lg p-2 text-primary outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Volume2 className="size-5" aria-hidden />
    </button>
  );
}
