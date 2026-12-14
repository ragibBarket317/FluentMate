import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/server/db/connect";
import { toSessionUser, type SessionUser } from "@/server/mappers/user.mapper";
import { ACCESS_COOKIE } from "./cookies";
import { findTokenUser } from "./find-token-user";

export const requireSessionUser = cache(async (): Promise<SessionUser> => {
  const accessToken = (await cookies()).get(ACCESS_COOKIE)?.value;
  // Check the cookie before touching the database, so a logged-out visit stays cheap.
  if (!accessToken) {
    redirect("/login");
  }
  await connectDB();
  const user = await findTokenUser("access", accessToken);
  if (!user) {
    redirect("/login");
  }
  return toSessionUser(user);
});
