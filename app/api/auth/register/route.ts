import { cookies } from "next/headers"
import { createSession, registerUser, sessionCookieOptions, SESSION_COOKIE } from "@/lib/server/auth"
import { handle, HttpError, json, parseBody } from "@/lib/server/http"
import { clientIp, rateLimit } from "@/lib/server/rate-limit"
import { registerSchema } from "@/lib/validation"

export const POST = handle(async (req) => {
  const limit = rateLimit(`register:${clientIp(req)}`, 5, 60 * 60_000)
  if (!limit.ok) throw new HttpError(429, `Too many sign-ups from this network. Try again in ${Math.ceil(limit.retryAfter / 60)} minutes.`)
  const input = await parseBody(req, registerSchema)
  const user = await registerUser(input)
  const { token, expires } = await createSession(user.id)
  ;(await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(expires))
  return json({ user }, 201)
})
