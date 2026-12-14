"use client";

import { Mic, Square } from "lucide-react";
import type { SpeakQuestion as SpeakQuestionData } from "@/content/types";
import { Button } from "@/components/ui/button";
import { useSpeechRecognition } from "@/features/lesson/hooks/use-speech-recognition";
import { ListenButtons } from "./listen-buttons";
import type { QuestionProps } from "./question-props";
import { WordMatches } from "./word-matches";

export function SpeakQuestion({ question, answer, isChecked, onAnswer }: QuestionProps<SpeakQuestionData>) {
  const { isSupported, isListening, start, stop } = useSpeechRecognition(onAnswer);
  const transcript = typeof answer === "string" ? answer : null;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Say it out loud</p>
        <h2 className="text-2xl font-semibold">{question.sentence}</h2>
        <p className="bangla text-muted-foreground">{question.bangla}</p>
      </div>
      <ListenButtons text={question.sentence} />
      {isSupported ? (
        <Button type="button" size="lg" disabled={isChecked} onClick={isListening ? stop : start}>
          {isListening ? <Square className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
          {isListening ? "Stop" : "Start speaking"}
        </Button>
      ) : (
        <div className="space-y-2">
          <p className="bangla text-sm text-muted-foreground">
            এই ব্রাউজারে মাইক চেক কাজ করে না (Chrome বা Edge ব্যবহার করো)। জোরে বলে নিচের বাটন চাপো।
          </p>
          <Button type="button" variant="secondary" disabled={isChecked} onClick={() => onAnswer(question.sentence)}>
            I said it
          </Button>
        </div>
      )}
      {transcript !== null && isSupported && <WordMatches sentence={question.sentence} transcript={transcript} />}
    </div>
  );
}
