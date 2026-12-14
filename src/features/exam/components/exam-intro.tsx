import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EXAM_PASS_SCORE, EXAM_TURN_COUNT } from "../lib/exam-rules";
import type { ExamIntroInfo } from "../types";

type ExamIntroProps = {
  intro: ExamIntroInfo;
  isStarting: boolean;
  errorMessage: string | null;
  onStart: () => void;
};

export function ExamIntro({ intro, isStarting, errorMessage, onStart }: ExamIntroProps) {
  return (
    <Card className="neon-glow mx-auto max-w-2xl space-y-5">
      <div className="flex items-center gap-3">
        <Mic className="size-8 text-accent" aria-hidden />
        <h1 className="font-display text-3xl tracking-wide">
          Level {intro.levelNumber} exam: {intro.levelTitle}
        </h1>
      </div>
      {intro.hasGroqKey ? (
        <p className="bangla leading-relaxed">
          এটা একটা স্পিকিং ইন্টারভিউ। এক্সামিনার তোমাকে {EXAM_TURN_COUNT}টা প্রশ্ন করবে, মাঝে দুবার তুমিও প্রশ্ন করবে। প্রশ্ন আসবে এই লেভেলের সব মডিউল থেকে, প্রতিবার আলাদা। শেষে AI পুরো কথোপকথন দেখে রিপোর্ট কার্ড বানাবে।
        </p>
      ) : (
        <p className="bangla leading-relaxed">
          Groq key সেভ করা নেই, তাই এবার কুইজ ভার্সন আসবে। স্পিকিং ইন্টারভিউ দিতে Settings-এ Groq key দিয়ে আসো।
        </p>
      )}
      <ul className="bangla list-disc space-y-1 pl-5 text-sm text-muted-foreground">
        <li>পাস মার্ক {EXAM_PASS_SCORE}%। পাস করলে পরের লেভেল খুলবে আর ২০০ XP পাবে (প্রথমবার)।</li>
        <li>মাইক চালু করে ইংরেজিতে বলো। Chrome বা Edge ভালো কাজ করে। না হলে টাইপ করেও উত্তর দেওয়া যাবে।</li>
        <li>টেস্টের মাঝে কেউ ভুল ধরবে না। ভুলগুলো রিপোর্ট কার্ডে থাকবে।</li>
      </ul>
      {errorMessage && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      )}
      <Button size="lg" disabled={isStarting} onClick={onStart}>
        {isStarting ? "Starting" : "Start exam"}
      </Button>
    </Card>
  );
}
