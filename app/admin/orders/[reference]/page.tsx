import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { OrderActions } from "@/components/admin/order-actions"
import { OrderHeader, OrderItems, OrderTimeline, OrderTotalsCard, ShippingBlock } from "@/components/shop/order-detail"
import { canEdit } from "@/lib/server/auth"
import { getOrder } from "@/lib/server/orders"
import { requireAdmin } from "@/lib/server/session"
import { formatDateTime } from "@/lib/dates"

export default async function AdminOrder({ params }: { params: Promise<{ reference: string }> }) {
  const user = await requireAdmin()
  const order = await getOrder((await params).reference, user)
  if (!order) notFound()
  return (
    <>
      <Link href="/admin/orders" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Orders</Link>
      <OrderHeader order={order} />
      <p className="mt-1 text-sm text-muted-foreground">
        Placed {formatDateTime(order.createdAt)} by {order.customerName} ({order.customerEmail})
        {order.paymentRef && <> · PayFast ref <span className="font-mono">{order.paymentRef}</span></>}
      </p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="rounded-xl border bg-card p-5" aria-labelledby="act-h">
            <h2 id="act-h" className="mb-3 font-semibold">Update status</h2>
            <OrderActions orderId={order.id} status={order.status} readOnly={!canEdit(user)} />
          </section>
          <section className="rounded-xl border bg-card p-5" aria-labelledby="items-h">
            <h2 id="items-h" className="mb-2 font-semibold">Items</h2>
            <OrderItems order={order} linkProducts={false} />
            <div className="mt-4 border-t pt-4"><OrderTotalsCard order={order} /></div>
          </section>
        </div>
        <div className="space-y-6">
          <section className="rounded-xl border bg-card p-5"><h2 className="mb-3 font-semibold">Ship to</h2><ShippingBlock order={order} /></section>
          <section className="rounded-xl border bg-card p-5"><h2 className="mb-4 font-semibold">History</h2><OrderTimeline events={order.events} /></section>
        </div>
      </div>
    </>
  )
}
