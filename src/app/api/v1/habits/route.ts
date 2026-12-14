import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getHabitSummary } from "@/server/services/habit.service";

export const GET = authRoute(async (_request, { user }) => {
  const summary = await getHabitSummary(user._id.toString());
  return NextResponse.json({ summary });
});
