import { deleteCategory, updateCategory } from "@/lib/server/admin"
import { handle, HttpError, idParam, json, parseBody, requireApiAdmin } from "@/lib/server/http"
import { categorySchema } from "@/lib/validation"

type Ctx = { params: Promise<{ id: string }> }

export const PUT = handle(async (req, { params }: Ctx) => {
  await requireApiAdmin(req, { write: true })
  if (!(await updateCategory(idParam((await params).id), await parseBody(req, categorySchema)))) throw new HttpError(404, "Category not found.")
  return json({ ok: true })
})

export const DELETE = handle(async (req, { params }: Ctx) => {
  await requireApiAdmin(req, { write: true })
  const result = await deleteCategory(idParam((await params).id))
  if (result === "missing") throw new HttpError(404, "Category not found.")
  if (result === "in-use") throw new HttpError(409, "This category still has products. Move or delete them first.")
  return json({ result })
})
