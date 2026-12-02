import { NextResponse } from "next/server"
import { ZodError, type z, type ZodTypeAny } from "zod"
import { fieldErrors } from "../validation"
import { AuthError, canEdit, userFromRequest, type User } from "./auth"
import { CheckoutError } from "./orders"

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status })

export class HttpError extends Error {
  constructor(public status: number, message: string, public fields?: Record<string, string>) {
    super(message)
  }
}

export async function parseBody<S extends ZodTypeAny>(req: Request, schema: S): Promise<z.output<S>> {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    throw new HttpError(400, "Request body must be JSON.")
  }
  return schema.parse(body)
}

export async function requireApiUser(req: Request): Promise<User> {
  const user = await userFromRequest(req)
  if (!user) throw new HttpError(401, "Please sign in.")
  return user
}

/** Admins only. The public demo admin can look around but not change data. */
export async function requireApiAdmin(req: Request, { write = false } = {}): Promise<User> {
  const user = await requireApiUser(req)
  if (user.role !== "admin") throw new HttpError(403, "Admins only.")
  if (write && !canEdit(user)) throw new HttpError(403, "The demo admin account is read-only. Changes are disabled on the public demo.")
  return user
}

/** Wrap a route handler so every error becomes a clean JSON response, never a stack trace. */
export function handle<A extends unknown[]>(fn: (req: Request, ...args: A) => Promise<Response>) {
  return async (req: Request, ...args: A): Promise<Response> => {
    try {
      return await fn(req, ...args)
    } catch (e) {
      if (e instanceof ZodError) return json({ error: "Please check the highlighted fields.", fields: fieldErrors(e) }, 422)
      if (e instanceof HttpError) return json({ error: e.message, fields: e.fields }, e.status)
      if (e instanceof AuthError) return json({ error: e.message }, e.status)
      if (e instanceof CheckoutError) return json({ error: e.message, details: e.details }, e.status)
      console.error(e)
      return json({ error: "Something went wrong on our side. Please try again." }, 500)
    }
  }
}

export const idParam = (raw: string) => {
  const id = Number(raw)
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(404, "Not found.")
  return id
}

/** The public URL of this site, for PayFast's return/notify links. Set APP_URL in production. */
export function baseUrl(req: Request) {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "")
  // On Vercel, use the stable production domain so PayFast links never point at a preview URL.
  if (process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  const u = new URL(req.url)
  const proto = req.headers.get("x-forwarded-proto") ?? u.protocol.replace(":", "")
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? u.host
  return `${proto}://${host}`
}
