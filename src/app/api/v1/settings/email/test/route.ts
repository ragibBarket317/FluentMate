import { NextResponse } from "next/server";
import { authRoute } from "@/server/http/api-handler";
import { sendTestEmail } from "@/server/services/connection-test.service";

export const POST = authRoute(async (_request, { user }) => {
  const result = await sendTestEmail(user);
  return NextResponse.json({ result });
});
