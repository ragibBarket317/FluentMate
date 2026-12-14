import "server-only";
import { badRequest } from "@/server/http/app-error";

const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

export type GroqConfig = {
  apiKey: string;
  model: string;
};

type GroqModelList = {
  data: { id: string }[];
};

async function readGroqError(response: Response): Promise<string> {
  if (response.status === 401) {
    return "Groq didn't accept this API key. Check the key in the Groq console and save it again.";
  }
  if (response.status === 429) {
    return "Groq's free limit is used up for now. Try again in a little while.";
  }
  return `Groq answered with an error (${response.status}). Try again later.`;
}

// All Groq calls go through this file, server side only.
export async function listGroqModels(apiKey: string): Promise<string[]> {
  let response: Response;
  try {
    response = await fetch(`${GROQ_BASE_URL}/models`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: "no-store",
    });
  } catch {
    throw badRequest("We couldn't reach Groq. Check your internet connection and try again.");
  }
  if (!response.ok) {
    throw badRequest(await readGroqError(response));
  }
  const body = (await response.json()) as GroqModelList;
  return body.data.map((groqModel) => groqModel.id).sort();
}

type GroqMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type GroqChatReply = {
  choices: { message: { content: string | null } }[];
};

// Asks Groq for a JSON answer. The caller must still check the shape with Zod.
export async function askGroqForJson(config: GroqConfig, messages: GroqMessage[]): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${GROQ_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
  } catch {
    throw badRequest("We couldn't reach Groq. Check your internet connection and try again.");
  }
  if (!response.ok) {
    throw badRequest(await readGroqError(response));
  }
  const reply = (await response.json()) as GroqChatReply;
  try {
    return JSON.parse(reply.choices[0]?.message.content ?? "");
  } catch {
    throw badRequest("Groq's answer was not readable. Please try again.");
  }
}
