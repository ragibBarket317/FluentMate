import "server-only";
import { User, type UserDocument } from "@/server/models/user.model";
import { verifyToken, type TokenType } from "./tokens";

// Returns the user only when the token is valid and was not revoked by tokenVersion.
export async function findTokenUser(
  type: TokenType,
  token: string | undefined,
): Promise<UserDocument | null> {
  if (!token) {
    return null;
  }
  const payload = await verifyToken(type, token);
  if (!payload) {
    return null;
  }
  const user = await User.findById(payload.userId);
  if (!user || user.tokenVersion !== payload.tokenVersion) {
    return null;
  }
  return user;
}
