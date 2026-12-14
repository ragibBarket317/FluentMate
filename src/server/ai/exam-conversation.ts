import "server-only";
import { badRequest } from "@/server/http/app-error";
import { normalizeText } from "@/features/lesson/lib/normalize";
import { buildExaminerSystemPrompt, buildScoringSystemPrompt, buildTranscript, buildTurnInstruction, toSpokenText } from "@/features/exam/lib/build-exam-prompts";
import { examinerReplySchema, examReportSchema } from "@/features/exam/schemas";
import type { ExamReport, ExamTopic, ExamTurn } from "@/features/exam/types";
import { askGroqForJson, type GroqConfig } from "./groq-client";

type AskExaminerInput = {
  config: GroqConfig;
  cefr: string;
  levelTitle: string;
  turns: ExamTurn[];
  turnNumber: number;
  topic: ExamTopic;
};

// The examiner's next message. The conversation so far is sent as chat history.
export async function askExaminer({ config, cefr, levelTitle, turns, turnNumber, topic }: AskExaminerInput): Promise<string> {
  const history = turns.map((turn) => ({
    role: turn.role === "examiner" ? ("assistant" as const) : ("user" as const),
    content: turn.role === "learner" ? toSpokenText(turn.text) : turn.text,
  }));
  const reply = await askGroqForJson(config, [
    { role: "system", content: buildExaminerSystemPrompt(cefr, levelTitle) },
    ...history,
    { role: "user", content: `Instruction for your next message (the learner did not say this): ${buildTurnInstruction({ turnNumber, topic })}` },
  ]);
  const parsed = examinerReplySchema.safeParse(reply);
  if (!parsed.success) {
    throw badRequest("The examiner didn't answer clearly. Please try again.");
  }
  return parsed.data.reply;
}

type ScoreConversationInput = {
  config: GroqConfig;
  cefr: string;
  turns: ExamTurn[];
  topics: ExamTopic[];
};

export async function scoreConversation({ config, cefr, turns, topics }: ScoreConversationInput): Promise<ExamReport> {
  const reply = await askGroqForJson(config, [
    { role: "system", content: buildScoringSystemPrompt(cefr, topics) },
    { role: "user", content: buildTranscript(turns) },
  ]);
  const parsed = examReportSchema.safeParse(reply);
  if (!parsed.success) {
    throw badRequest("We couldn't read the score from Groq. Please press finish again.");
  }
  // Drop mistakes that differ only by punctuation or capital letters. Speech recognition never gives those.
  const realMistakes = parsed.data.mistakes.filter((mistake) => normalizeText(mistake.said) !== normalizeText(mistake.better));
  return { ...parsed.data, mistakes: realMistakes.slice(0, 5) };
}
