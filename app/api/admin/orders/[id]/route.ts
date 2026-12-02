import { handle, idParam, json, parseBody, requireApiAdmin } from "@/lib/server/http"
import { updateOrderStatus } from "@/lib/server/orders"
import { orderStatusSchema } from "@/lib/validation"

export const PATCH = handle(async (req, { params }: { params: Promise<{ id: string }> }) => {
  await requireApiAdmin(req, { write: true })
  const { status, note } = await parseBody(req, orderStatusSchema)
  return json(await updateOrderStatus(idParam((await params).id), status, note))
})
