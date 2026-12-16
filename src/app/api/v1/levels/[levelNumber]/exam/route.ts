import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { badRequest } from "@/server/http/app-error";
import { getExamIntroForUser } from "@/server/services/exam-start.service";

export const GET = authRoute<RouteContext<"/api/v1/levels/[levelNumber]/exam">>(async (_request, { params, user }) => {
  const levelNumber = Number((await params).levelNumber);
  if (!Number.isInteger(levelNumber)) {
    throw badRequest("This level number is not valid.");
  }
  const intro = await getExamIntroForUser(user._id.toString(), levelNumber);
  return NextResponse.json({ intro });
});
