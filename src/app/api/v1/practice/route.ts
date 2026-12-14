import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { createPracticeSet } from "@/server/services/practice.service";
import { createPracticeSchema } from "@/features/practice/schemas";

// Groq usually answers in a few seconds. This allows a slow answer before Vercel stops the call.
export const maxDuration = 30;

export const POST = authRoute(async (request, { user }) => {
  const { lessonSlug } = createPracticeSchema.parse(await request.json());
  const setId = await createPracticeSet(user, lessonSlug);
  return NextResponse.json({ setId });
});
