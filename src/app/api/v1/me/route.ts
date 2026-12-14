import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { toSessionUser } from "@/server/mappers/user.mapper";

export const GET = authRoute(async (_request, { user }) => {
  return NextResponse.json({ user: toSessionUser(user) });
});
