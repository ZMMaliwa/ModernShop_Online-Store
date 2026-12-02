import { createProduct } from "@/lib/server/admin"
import { handle, json, parseBody, requireApiAdmin } from "@/lib/server/http"
import { productSchema } from "@/lib/validation"

export const POST = handle(async (req) => {
  await requireApiAdmin(req, { write: true })
  return json(await createProduct(await parseBody(req, productSchema)), 201)
})
