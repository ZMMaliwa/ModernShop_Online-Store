import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { SESSION_COOKIE, userFromToken, type User } from "./auth"

/** The signed-in user in Server Components, or null. */
export async function getCurrentUser(): Promise<User | null> {
  const store = await cookies()
  return userFromToken(store.get(SESSION_COOKIE)?.value)
}

export async function requireUser(next: string): Promise<User> {
  const user = await getCurrentUser()
  if (!user) redirect(`/auth/login?next=${encodeURIComponent(next)}`)
  return user
}

export async function requireAdmin(next = "/admin"): Promise<User> {
  const user = await requireUser(next)
  if (user.role !== "admin") redirect("/")
  return user
}
