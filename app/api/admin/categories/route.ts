import { createCategory } from "@/lib/server/admin"
import { handle, json, parseBody, requireApiAdmin } from "@/lib/server/http"
import { categorySchema } from "@/lib/validation"

export const POST = handle(async (req) => {
  await requireApiAdmin(req, { write: true })
  return json(await createCategory(await parseBody(req, categorySchema)), 201)
})
