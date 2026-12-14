"use client";

import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSpeechRecognition } from "@/features/lesson/hooks/use-speech-recognition";

type AnswerBoxProps = {
  draft: string;
  isDisabled: boolean;
  isSending: boolean;
  onDraftChange: (text: string) => void;
  onHeard: (text: string) => void;
  onSend: () => void;
};

// The learner speaks (the heard words are added to the box) and can fix the text before sending.
export function AnswerBox({ draft, isDisabled, isSending, onDraftChange, onHeard, onSend }: AnswerBoxProps) {
  const { isSupported, isListening, start, stop } = useSpeechRecognition(onHeard);
  return (
    <div className="space-y-3">
      <label htmlFor="exam-answer" className="sr-only">
        Your answer
      </label>
      <textarea
        id="exam-answer"
        rows={3}
        value={draft}
        disabled={isDisabled}
        placeholder={isSupported ? "Press the mic and speak, or type here" : "Type your answer here"}
        onChange={(event) => onDraftChange(event.target.value)}
        className="w-full rounded-lg border border-border bg-input p-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <div className="flex flex-wrap gap-3">
        {isSupported && (
          <Button type="button" variant="secondary" disabled={isDisabled} onClick={isListening ? stop : start}>
            {isListening ? <Square className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
            {isListening ? "Stop" : "Speak"}
          </Button>
        )}
        <Button type="button" disabled={isDisabled || draft.trim() === ""} onClick={onSend}>
          {isSending ? "Sending" : "Send answer"}
        </Button>
      </div>
    </div>
  );
}
