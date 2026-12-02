import { userFromRequest } from "@/lib/server/auth"
import { handle, json } from "@/lib/server/http"

export const dynamic = "force-dynamic"
export const GET = handle(async (req) => json({ user: await userFromRequest(req) }))
