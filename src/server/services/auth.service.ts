import "server-only";
import { User, type UserDocument } from "@/server/models/user.model";
import { checkPassword, hashPassword } from "@/server/auth/password";
import { signTokenPair } from "@/server/auth/tokens";
import { findTokenUser } from "@/server/auth/find-token-user";
import { badRequest, conflict, unauthorized } from "@/server/http/app-error";
import type { LoginInput, SignupInput } from "@/features/auth/schemas";
import type { ChangePasswordInput } from "@/features/settings/schemas";

function createTokensFor(user: UserDocument) {
  return signTokenPair({ userId: user._id.toString(), tokenVersion: user.tokenVersion });
}

export async function signup(input: SignupInput) {
  const existingUser = await User.findOne({ email: input.email.toLowerCase() });
  if (existingUser) {
    throw conflict("This email already has an account. Try logging in.");
  }
  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash: await hashPassword(input.password),
  });
  return { user, tokens: await createTokensFor(user) };
}

export async function login(input: LoginInput) {
  const user = await User.findOne({ email: input.email.toLowerCase() });
  const passwordMatches = user ? await checkPassword(input.password, user.passwordHash) : false;
  if (!user || !passwordMatches) {
    throw unauthorized("Email or password is wrong. Please try again.");
  }
  return { user, tokens: await createTokensFor(user) };
}

export async function refreshTokens(refreshToken: string | undefined) {
  const user = await findTokenUser("refresh", refreshToken);
  if (!user) {
    throw unauthorized("Your session has ended. Please log in again.");
  }
  return createTokensFor(user);
}

export async function logoutEverywhere(user: UserDocument): Promise<void> {
  user.tokenVersion += 1;
  await user.save();
}

// Changing the password logs out every other device. The current device gets fresh tokens.
export async function changePassword(user: UserDocument, input: ChangePasswordInput) {
  const passwordMatches = await checkPassword(input.currentPassword, user.passwordHash);
  if (!passwordMatches) {
    throw badRequest("Your current password is wrong. Please try again.");
  }
  user.passwordHash = await hashPassword(input.newPassword);
  user.tokenVersion += 1;
  await user.save();
  return createTokensFor(user);
}
