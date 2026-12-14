import "server-only";
import { askExaminer } from "@/server/ai/exam-conversation";
import { LevelExam } from "@/server/models/level-exam.model";
import type { UserDocument } from "@/server/models/user.model";
import { badRequest } from "@/server/http/app-error";
import { EXAM_TURN_COUNT } from "@/features/exam/lib/exam-rules";
import type { ExamTurnReply } from "@/features/exam/types";
import { findExamLevel } from "./exam-start.service";
import { findOwned } from "./ownership";
import { getGroqConfig } from "./settings.service";

type ExamTurnInput = {
  examId: string;
  text: string;
  answerSeconds: number;
};

// Saves the learner's answer and returns the examiner's next message (null after the last answer).
// Both are saved together, so a Groq error leaves the exam as it was and the learner can send the answer again.
export async function submitExamTurn(user: UserDocument, { examId, text, answerSeconds }: ExamTurnInput): Promise<ExamTurnReply> {
  const userId = user._id.toString();
  const exam = await findOwned(LevelExam, examId, userId);
  const lastTurn = exam.turns[exam.turns.length - 1];
  if (exam.mode !== "conversation" || exam.status !== "in-progress" || lastTurn?.role !== "examiner") {
    throw badRequest("This exam can't take another answer. Start a new exam from the level map.");
  }

  const learnerTurn = { role: "learner" as const, text, answerSeconds };
  const turnsWithAnswer = [...exam.turns, learnerTurn];
  const answerCount = turnsWithAnswer.filter((turn) => turn.role === "learner").length;
  if (answerCount >= EXAM_TURN_COUNT) {
    exam.turns = turnsWithAnswer;
    await exam.save();
    return { examinerText: null };
  }

  const config = await getGroqConfig(userId);
  if (!config) {
    throw badRequest("Your Groq key is missing. Save it in Settings and try again.");
  }
  const level = findExamLevel(exam.levelNumber);
  const turnNumber = answerCount + 1;
  const examinerText = await askExaminer({
    config,
    cefr: level.cefr,
    levelTitle: level.title,
    turns: turnsWithAnswer,
    turnNumber,
    topic: exam.topics[turnNumber - 1],
  });
  exam.turns = [...turnsWithAnswer, { role: "examiner", text: examinerText }];
  await exam.save();
  return { examinerText };
}
