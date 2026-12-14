"use client";

import { Snail, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSpeechSettings } from "@/features/settings/hooks/speech-settings-context";
import { speakText } from "@/lib/speech";

type ListenButtonsProps = {
  text: string;
};

const SLOW_FACTOR = 0.65;

export function ListenButtons({ text }: ListenButtonsProps) {
  const { rate, voiceName } = useSpeechSettings();
  return (
    <div className="flex gap-3">
      <Button type="button" variant="primary" onClick={() => speakText(text, { rate, voiceName })}>
        <Volume2 className="size-5" aria-hidden />
        Play
      </Button>
      <Button type="button" variant="secondary" onClick={() => speakText(text, { rate: rate * SLOW_FACTOR, voiceName })}>
        <Snail className="size-5" aria-hidden />
        Slow
      </Button>
    </div>
  );
}
