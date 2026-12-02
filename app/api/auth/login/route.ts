import { cookies } from "next/headers"
import { authenticate, createSession, sessionCookieOptions, SESSION_COOKIE } from "@/lib/server/auth"
import { handle, HttpError, json, parseBody } from "@/lib/server/http"
import { clientIp, rateLimit } from "@/lib/server/rate-limit"
import { loginSchema } from "@/lib/validation"

export const POST = handle(async (req) => {
  const input = await parseBody(req, loginSchema)
  // Slow down password guessing: 10 attempts per 15 minutes per IP and email.
  const limit = rateLimit(`login:${clientIp(req)}:${input.email}`, 10, 15 * 60_000)
  if (!limit.ok) throw new HttpError(429, `Too many attempts. Try again in ${Math.ceil(limit.retryAfter / 60)} minutes.`)
  const user = await authenticate(input.email, input.password)
  const { token, expires } = await createSession(user.id)
  ;(await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(expires))
  return json({ user })
})
