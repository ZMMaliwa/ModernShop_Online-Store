import { createHash, randomBytes } from "node:crypto"
import { getDb } from "./db"
import { hashPassword, verifyPassword } from "./passwords"
import { DEMO_ADMIN } from "./seed"

export const SESSION_COOKIE = "ms_session"
const SESSION_DAYS = 30

export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: "customer" | "admin"
}

export class AuthError extends Error {
  constructor(message: string, public status = 401) {
    super(message)
  }
}

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex")

export const sessionCookieOptions = (expires: Date) => ({
  httpOnly: true, // not readable from JavaScript, so XSS can't steal it
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const, // not sent on cross-site POSTs (CSRF protection)
  path: "/",
  expires,
})

type UserRow = { id: number; email: string; first_name: string; last_name: string; role: User["role"] }
const toUser = (r: UserRow): User => ({ id: r.id, email: r.email, firstName: r.first_name, lastName: r.last_name, role: r.role })

/** Create a session and return the raw token for the cookie. Only its hash is stored. */
export async function createSession(userId: number): Promise<{ token: string; expires: Date }> {
  const token = randomBytes(32).toString("base64url")
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const db = await getDb()
  await db.query("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)", [sha256(token), userId, expires])
  return { token, expires }
}

export async function userFromToken(token: string | undefined | null): Promise<User | null> {
  if (!token) return null
  const db = await getDb()
  const { rows } = await db.query<UserRow>(
    `SELECT u.id, u.email, u.first_name, u.last_name, u.role
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)],
  )
  return rows[0] ? toUser(rows[0]) : null
}

export async function deleteSession(token: string | undefined | null) {
  if (!token) return
  const db = await getDb()
  await db.query("DELETE FROM sessions WHERE token_hash = $1", [sha256(token)])
}

/** Read the session cookie from a raw Request (used by API route handlers, and easy to test). */
export function tokenFromRequest(req: Request): string | null {
  const cookie = req.headers.get("cookie") ?? ""
  const match = cookie.split(/;\s*/).find((c) => c.startsWith(SESSION_COOKIE + "="))
  return match ? decodeURIComponent(match.slice(SESSION_COOKIE.length + 1)) : null
}

export const userFromRequest = (req: Request) => userFromToken(tokenFromRequest(req))

// A fixed hash to verify against when the email doesn't exist, so "unknown email" and
// "wrong password" take the same time and attackers can't discover registered emails.
let dummyHash: Promise<string> | null = null

export async function authenticate(email: string, password: string): Promise<User> {
  const db = await getDb()
  const { rows } = await db.query<UserRow & { password_hash: string }>(
    "SELECT id, email, first_name, last_name, role, password_hash FROM users WHERE email = $1",
    [email.trim().toLowerCase()],
  )
  dummyHash ??= hashPassword("not-a-real-password")
  const ok = await verifyPassword(password, rows[0]?.password_hash ?? (await dummyHash))
  if (!rows[0] || !ok) throw new AuthError("Incorrect email or password.")
  return toUser(rows[0])
}

export async function registerUser(input: { email: string; password: string; firstName: string; lastName: string }): Promise<User> {
  const db = await getDb()
  const hash = await hashPassword(input.password)
  const { rows } = await db.query<UserRow>(
    `INSERT INTO users (email, password_hash, first_name, last_name) VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email, first_name, last_name, role`,
    [input.email.trim().toLowerCase(), hash, input.firstName.trim(), input.lastName.trim()],
  )
  if (!rows[0]) throw new AuthError("An account with this email already exists.", 409)
  return toUser(rows[0])
}

/**
 * The public demo admin can look around the admin area but not change anything,
 * so visitors can't vandalise the live demo. Set DEMO_ADMIN_CAN_EDIT=true to lift this.
 */
export function canEdit(user: User): boolean {
  return user.role === "admin" && (user.email !== DEMO_ADMIN.email || process.env.DEMO_ADMIN_CAN_EDIT === "true")
}
