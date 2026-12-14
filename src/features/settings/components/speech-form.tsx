"use client";

import { useState, type FormEvent } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { saveSpeechSettings } from "@/features/settings/api";
import { useActionStatus } from "@/features/settings/hooks/use-action-status";
import { useEnglishVoices } from "@/features/settings/hooks/use-english-voices";
import type { SpeechSettings } from "@/features/settings/types";
import { speakText } from "@/lib/speech";
import { Field } from "./field";
import { StatusMessage } from "./status-message";

type SpeechFormProps = {
  speech: SpeechSettings;
};

const PREVIEW_SENTENCE = "Hello! I'm your English coach. Let's practice together.";

export function SpeechForm({ speech }: SpeechFormProps) {
  const [voiceName, setVoiceName] = useState(speech.voiceName);
  const [rate, setRate] = useState(speech.rate);
  const voices = useEnglishVoices();
  const { isRunning, status, run } = useActionStatus();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(() => saveSpeechSettings({ voiceName, rate }), () => "Speech settings saved");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field id="speech-voice" label="Voice" hint="Voices come from your browser and device, so they can differ between devices.">
        <NativeSelect id="speech-voice" value={voiceName} onChange={(event) => setVoiceName(event.target.value)}>
          <option value="">Browser default</option>
          {voices.map((voice) => (
            <option key={voice.name} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field id="speech-rate" label={`Speed: ${rate.toFixed(2)}×`}>
        <input id="speech-rate" type="range" min={0.5} max={1.5} step={0.05} value={rate} onChange={(event) => setRate(Number(event.target.value))} className="w-full accent-primary" />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={isRunning}>
          {isRunning ? "Saving" : "Save speech settings"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => speakText(PREVIEW_SENTENCE, { rate, voiceName })}>
          <Volume2 className="size-5" aria-hidden />
          Preview voice
        </Button>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
