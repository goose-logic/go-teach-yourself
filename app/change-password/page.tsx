import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { eq } from "drizzle-orm"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { user } from "@/lib/db/schema"
import { ChangePasswordForm } from "@/components/change-password-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = {
  title: "Set a new password | Go Teach Yourself",
}

export default async function ChangePasswordPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")

  const [row] = await db
    .select({ mustChangePassword: user.mustChangePassword })
    .from(user)
    .where(eq(user.id, session.user.id))
    .limit(1)

  if (!row?.mustChangePassword) redirect("/dashboard")

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-secondary/40 px-4 py-12">
      <p className="mb-8 font-serif text-2xl font-semibold text-foreground">Go Teach Yourself</p>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-balance">Set a new password</CardTitle>
          <CardDescription className="text-pretty">
            You signed in with a temporary password. Choose a new password to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChangePasswordForm />
        </CardContent>
      </Card>
    </main>
  )
}
