import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { ZodError } from "zod";
import { getEnv } from "@/server/config/env";
import { connectDB } from "@/server/db/connect";
import { readAccessToken } from "@/server/auth/request-user";
import { findTokenUser } from "@/server/auth/find-token-user";
import type { UserDocument } from "@/server/models/user.model";
import { AppError, unauthorized } from "./app-error";

type PublicHandler<TContext> = (request: NextRequest, context: TContext) => Promise<Response>;

type AuthHandler<TContext> = (
  request: NextRequest,
  context: TContext & { user: UserDocument },
) => Promise<Response>;

function toErrorResponse(error: unknown): Response {
  // Let Next.js handle its own signals (prerender bail-out, redirect, notFound).
  unstable_rethrow(error);
  if (error instanceof AppError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  if (error instanceof ZodError) {
    const firstIssue = error.issues[0]?.message ?? "Please check your input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }
  console.error(error);
  if (error instanceof Error && error.name.startsWith("Mongo")) {
    return NextResponse.json(
      { error: "We can't reach the database right now. Check MONGODB_URI and try again." },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { error: "Something went wrong on our side. Please try again." },
    { status: 500 },
  );
}

export function publicRoute<TContext>(handler: PublicHandler<TContext>) {
  return async (request: NextRequest, context: TContext) => {
    try {
      await connectDB();
      return await handler(request, context);
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

export function authRoute<TContext>(handler: AuthHandler<TContext>) {
  return async (request: NextRequest, context: TContext) => {
    try {
      // Read the request before anything else, so Next.js never prerenders this route.
      const accessToken = readAccessToken(request);
      if (!accessToken) {
        throw unauthorized();
      }
      await connectDB();
      const user = await findTokenUser("access", accessToken);
      if (!user) {
        throw unauthorized();
      }
      return await handler(request, { ...context, user });
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

export function cronRoute<TContext>(handler: PublicHandler<TContext>) {
  return async (request: NextRequest, context: TContext) => {
    try {
      const cronSecret = getEnv().CRON_SECRET;
      if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
        throw unauthorized("This cron call is not allowed.");
      }
      await connectDB();
      return await handler(request, context);
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}
