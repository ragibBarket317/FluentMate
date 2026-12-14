import { normalizeText } from "@/features/lesson/lib/normalize";
import { LEARNER_ASKS_TURNS } from "./exam-rules";
import type { ExamTopic, ExamTurn } from "../types";

type TurnInstructionInput = {
  turnNumber: number;
  topic: ExamTopic;
};

export function buildExaminerSystemPrompt(cefr: string, levelTitle: string): string {
  return [
    `You are a friendly English examiner in a spoken test for a Bangla-speaking learner. The level is "${levelTitle}" (CEFR ${cefr}).`,
    "Write exactly what you would say aloud: 1 to 3 short, simple sentences. No lists, no emojis, no markdown.",
    "Ask or answer one thing at a time. Use simple everyday words that fit the level.",
    "The learner's words come from speech recognition, so they have no punctuation or capital letters. Never mention this.",
    "Never correct the learner's mistakes during the test. If the answer is unclear, ask them kindly to say it again.",
    'Reply with JSON only: {"reply":"what you say"}.',
  ].join("\n");
}

// The plan for each examiner message: who asks, and about which topic.
export function buildTurnInstruction({ turnNumber, topic }: TurnInstructionInput): string {
  const topicLine = `Topic: ${topic.moduleTitle} (${topic.goal}). Example sentences: ${topic.sampleSentences.join(" | ")}`;
  if (turnNumber === 1) {
    return `Start the test. Greet the learner warmly and ask one easy warm-up question. ${topicLine}`;
  }
  const reaction = LEARNER_ASKS_TURNS.includes(turnNumber - 1)
    ? "The learner just asked you a question: answer it naturally in one or two sentences first."
    : "React to the learner's last answer in a few words first.";
  if (LEARNER_ASKS_TURNS.includes(turnNumber)) {
    return `${reaction} Then invite the learner to ask YOU a question about this topic, for example "Now you ask me something about...". ${topicLine}`;
  }
  return `${reaction} Then ask one new question about this topic. ${topicLine}`;
}

export function buildScoringSystemPrompt(cefr: string, topics: ExamTopic[]): string {
  const topicNames = Array.from(new Set(topics.map((topic) => topic.moduleTitle))).join(", ");
  return [
    `You are an English teacher scoring a spoken test of a Bangla-speaking learner at CEFR ${cefr}.`,
    "The transcript is raw speech recognition output, so it has no punctuation and no capital letters at all.",
    "Never score down or list a mistake about punctuation, capital letters, commas, full stops, question marks or spelling. Ignore small recognition glitches too. Judge only grammar, word choice and what was said.",
    "Score each skill from 0 to 100, fair but honest:",
    "grammar = correct sentences and verb forms for this level; vocabulary = suitable words and range;",
    "fluency = complete natural answers (not one word) and reasonable answer speed (answerSeconds);",
    `topicCoverage = how well the answers stayed on the questions and used the level's topics: ${topicNames}.`,
    "Write the comment in short, friendly Bangla (2 or 3 sentences): one strength and one thing to practise.",
    "List up to 5 real mistakes the learner made: what they said, a better version, and a short Bangla reason.",
    'Reply with JSON only: {"scores":{"grammar":0,"vocabulary":0,"fluency":0,"topicCoverage":0},"comment":"...","mistakes":[{"said":"...","better":"...","why":"..."}]}.',
  ].join("\n");
}

// Learner text is normalized (no punctuation, lower case) so the AI sees what speech recognition really gives.
export function toSpokenText(text: string): string {
  return normalizeText(text);
}

export function buildTranscript(turns: ExamTurn[]): string {
  return turns
    .map((turn) => {
      if (turn.role === "examiner") {
        return `Examiner: ${turn.text}`;
      }
      return `Learner (answerSeconds ${Math.round(turn.answerSeconds ?? 0)}): ${toSpokenText(turn.text)}`;
    })
    .join("\n");
}

