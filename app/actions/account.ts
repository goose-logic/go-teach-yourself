"use server"

import { headers } from "next/headers"
import { and, eq } from "drizzle-orm"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { account, user } from "@/lib/db/schema"

export async function updatePasswordAfterReset(
  newPassword: string,
  confirmPassword: string,
): Promise<{ ok: boolean; error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { ok: false, error: "Your session has expired. Please sign in again." }

  if (typeof newPassword !== "string" || newPassword.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters." }
  }
  if (newPassword.length > 128) {
    return { ok: false, error: "Password must be 128 characters or fewer." }
  }
  if (newPassword !== confirmPassword) {
    return { ok: false, error: "Passwords do not match." }
  }

  const userId = session.user.id
  const ctx = await auth.$context
  const hash = await ctx.password.hash(newPassword)

  const updated = await db
    .update(account)
    .set({ password: hash, updatedAt: new Date() })
    .where(and(eq(account.userId, userId), eq(account.providerId, "credential")))
    .returning({ id: account.id })

  if (updated.length === 0) {
    return { ok: false, error: "No password login found for this account." }
  }

  await db
    .update(user)
    .set({ mustChangePassword: false, updatedAt: new Date() })
    .where(eq(user.id, userId))

  return { ok: true }
}
