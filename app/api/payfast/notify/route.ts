import { cancelOrder, getOrderIdByReference, markOrderPaid } from "@/lib/server/orders"
import { verifyItn } from "@/lib/server/payfast"

/**
 * PayFast ITN webhook. PayFast retries until it gets a 200, so we answer 200 once
 * the message is handled (or safely ignorable), and 400 for anything that fails checks.
 */
export async function POST(req: Request) {
  const raw = await req.text()
  const result = await verifyItn(raw)
  if (!result.valid || !result.reference) {
    console.warn("PayFast ITN rejected:", result.reason)
    return new Response("Invalid notification", { status: 400 })
  }
  try {
    if (result.status === "COMPLETE") {
      await markOrderPaid(result.reference, result.paymentRef ?? "", result.amountCents ?? 0)
    } else if (result.status === "CANCELLED" || result.status === "FAILED") {
      const id = await getOrderIdByReference(result.reference)
      if (id) await cancelOrder(id, `Payment ${result.status.toLowerCase()} at PayFast; stock released.`)
    }
    return new Response("OK")
  } catch (e) {
    console.error("PayFast ITN handling failed:", e)
    return new Response("Could not process", { status: 400 })
  }
}
