import { baseUrl, handle, HttpError, json, requireApiUser } from "@/lib/server/http"
import { expireStaleOrders, getOrder } from "@/lib/server/orders"
import { buildPaymentForm } from "@/lib/server/payfast"

/** Retry payment for one of your own orders that is still pending (stock still reserved). */
export const POST = handle(async (req, { params }: { params: Promise<{ reference: string }> }) => {
  const user = await requireApiUser(req)
  await expireStaleOrders()
  const order = await getOrder((await params).reference, user)
  if (!order || order.userId !== user.id) throw new HttpError(404, "Order not found.")
  if (order.status !== "pending") throw new HttpError(409, order.status === "cancelled" ? "This order expired and its stock was released. Please place a new order." : "This order is already paid.")
  return json({
    payment: buildPaymentForm(
      { reference: order.reference, totalCents: order.totalCents, itemName: `ModernShop order ${order.reference}`, firstName: user.firstName, lastName: user.lastName, email: user.email },
      baseUrl(req),
    ),
  })
})
