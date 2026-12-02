import { cookies } from "next/headers"
import { deleteSession, SESSION_COOKIE } from "@/lib/server/auth"
import { handle, json } from "@/lib/server/http"

export const POST = handle(async () => {
  const store = await cookies()
  await deleteSession(store.get(SESSION_COOKIE)?.value)
  store.delete(SESSION_COOKIE)
  return json({ ok: true })
})
