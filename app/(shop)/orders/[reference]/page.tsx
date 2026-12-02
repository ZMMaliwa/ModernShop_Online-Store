import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { OrderHeader, OrderItems, OrderTimeline, OrderTotalsCard, ShippingBlock } from "@/components/shop/order-detail"
import { PayAgainButton } from "@/components/shop/pay-again"
import { requireUser } from "@/lib/server/session"
import { getOrder } from "@/lib/server/orders"
import { formatDateTime } from "@/lib/dates"

export const metadata: Metadata = { title: "Order details" }
export const dynamic = "force-dynamic"

export default async function OrderPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params
  const user = await requireUser(`/orders/${reference}`)
  const order = await getOrder(reference, user)
  if (!order || order.userId !== user.id) notFound()

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link href="/account" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> All orders</Link>
      <OrderHeader order={order} />
      <p className="mt-1 text-sm text-muted-foreground">Placed {formatDateTime(order.createdAt)}</p>
      {order.status === "pending" && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-warning/40 bg-warning/10 p-4">
          <p className="text-sm">This order hasn&apos;t been paid yet. Items are held for 30 minutes after ordering.</p>
          <PayAgainButton reference={order.reference} />
        </div>
      )}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-xl border bg-card p-5" aria-labelledby="items-h">
          <h2 id="items-h" className="mb-2 font-semibold">Items</h2>
          <OrderItems order={order} />
          <div className="mt-4 border-t pt-4"><OrderTotalsCard order={order} /></div>
        </section>
        <div className="space-y-6">
          <section className="rounded-xl border bg-card p-5" aria-labelledby="ship-h">
            <h2 id="ship-h" className="mb-3 font-semibold">Delivery to</h2>
            <ShippingBlock order={order} />
          </section>
          <section className="rounded-xl border bg-card p-5" aria-labelledby="hist-h">
            <h2 id="hist-h" className="mb-4 font-semibold">History</h2>
            <OrderTimeline events={order.events} />
          </section>
        </div>
      </div>
    </div>
  )
}
