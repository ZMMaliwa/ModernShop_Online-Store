import { baseUrl, handle, HttpError, json, parseBody, requireApiUser } from "@/lib/server/http"
import { createOrder } from "@/lib/server/orders"
import { buildPaymentForm } from "@/lib/server/payfast"
import { clientIp, rateLimit } from "@/lib/server/rate-limit"
import { checkoutSchema } from "@/lib/validation"

/** Create a pending order (stock reserved) and return the signed PayFast form for the browser to submit. */
export const POST = handle(async (req) => {
  const user = await requireApiUser(req)
  if (!rateLimit(`checkout:${user.id}:${clientIp(req)}`, 10, 10 * 60_000).ok) throw new HttpError(429, "Too many checkout attempts. Please wait a few minutes.")
  const { items, shipping } = await parseBody(req, checkoutSchema)
  const order = await createOrder(user, items, shipping)
  const payment = buildPaymentForm(
    { reference: order.reference, totalCents: order.totalCents, itemName: `ModernShop order ${order.reference}`, firstName: user.firstName, lastName: user.lastName, email: user.email },
    baseUrl(req),
  )
  return json({ reference: order.reference, payment }, 201)
})
