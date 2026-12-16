import { cookies } from "next/headers";
import { createSignedSessionToken, verifySignedSessionToken } from "@/lib/auth/crypto";
import { findUserById } from "@/lib/db/store";
import type { UserProfile } from "@/lib/types";

export const SESSION_COOKIE_NAME = "rri_session";

export async function getCurrentUser(): Promise<UserProfile | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const payload = verifySignedSessionToken(rawToken);
  if (!payload) return null;
  return findUserById(payload.userId);
}

export async function setSessionCookie(user: UserProfile): Promise<void> {
  const cookieStore = await cookies();
  const token = createSignedSessionToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
