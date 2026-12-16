import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { getReportCards } from "@/server/services/exam-report.service";

export const GET = authRoute(async (_request, { user }) => {
  const cards = await getReportCards(user._id.toString());
  return NextResponse.json({ cards });
});
