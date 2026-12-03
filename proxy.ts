import { NextResponse, type NextRequest } from "next/server"
import { auth } from "@/lib/auth"

// Users whose password was reset by an admin must choose a new one before
// they can use any signed-in page.
export async function proxy(req: NextRequest) {
  const session = await auth.api.getSession({ headers: req.headers })
  const mustChange = (session?.user as { mustChangePassword?: boolean } | undefined)?.mustChangePassword

  if (mustChange) {
    return NextResponse.redirect(new URL("/change-password", req.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/new/:path*",
    "/course/:path*",
    "/sessions/:path*",
    "/specialists/:path*",
    "/submissions/:path*",
  ],
}
