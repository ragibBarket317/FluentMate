import { SignJWT, jwtVerify } from "jose";

// No "server-only" here: proxy.ts also uses this file.

export type TokenType = "access" | "refresh";

export type TokenPayload = {
  userId: string;
  tokenVersion: number;
};

const ACCESS_TOKEN_LIFETIME = "15m";
const REFRESH_TOKEN_LIFETIME = "30d";

function getSecret(type: TokenType): Uint8Array {
  const secret =
    type === "access" ? process.env.JWT_ACCESS_SECRET : process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error(`JWT secret for ${type} tokens is missing`);
  }
  return new TextEncoder().encode(secret);
}

export async function signToken(type: TokenType, payload: TokenPayload): Promise<string> {
  return new SignJWT({ ver: payload.tokenVersion, type })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime(type === "access" ? ACCESS_TOKEN_LIFETIME : REFRESH_TOKEN_LIFETIME)
    .sign(getSecret(type));
}

export async function verifyToken(type: TokenType, token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(type));
    if (payload.type !== type || !payload.sub || typeof payload.ver !== "number") {
      return null;
    }
    return { userId: payload.sub, tokenVersion: payload.ver };
  } catch {
    return null;
  }
}

export async function signTokenPair(payload: TokenPayload) {
  const accessToken = await signToken("access", payload);
  const refreshToken = await signToken("refresh", payload);
  return { accessToken, refreshToken };
}
