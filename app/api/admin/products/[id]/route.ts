import { deleteProduct, updateProduct } from "@/lib/server/admin"
import { handle, HttpError, idParam, json, parseBody, requireApiAdmin } from "@/lib/server/http"
import { productSchema } from "@/lib/validation"

type Ctx = { params: Promise<{ id: string }> }

export const PUT = handle(async (req, { params }: Ctx) => {
  await requireApiAdmin(req, { write: true })
  const id = idParam((await params).id)
  if (!(await updateProduct(id, await parseBody(req, productSchema)))) throw new HttpError(404, "Product not found.")
  return json({ ok: true })
})

export const DELETE = handle(async (req, { params }: Ctx) => {
  await requireApiAdmin(req, { write: true })
  const result = await deleteProduct(idParam((await params).id))
  if (result === "missing") throw new HttpError(404, "Product not found.")
  return json({ result })
})
