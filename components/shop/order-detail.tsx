import Link from "next/link"
import { OrderStatusBadge, statusLabel } from "@/components/order-status"
import { ProductImage } from "./product-image"
import { OrderTotals } from "./order-summary"
import { formatZAR } from "@/lib/money"
import { formatDateTime } from "@/lib/dates"
import type { OrderDetail } from "@/lib/server/orders"
import type { OrderStatus } from "@/lib/validation"
import { cn } from "@/lib/utils"

export function OrderTimeline({ events }: { events: OrderDetail["events"] }) {
  return (
    <ol className="relative space-y-5 border-l pl-6">
      {events.map((e, i) => (
        <li key={i} className="relative">
          <span className={cn("absolute -left-[31px] top-1 size-3 rounded-full border-2 border-background", i === events.length - 1 ? "bg-primary" : "bg-muted-foreground/40")} aria-hidden />
          <p className="text-sm font-medium">{statusLabel(e.status as OrderStatus)}</p>
          <p className="text-sm text-muted-foreground">{e.note}</p>
          <time className="text-xs text-muted-foreground" dateTime={e.createdAt}>{formatDateTime(e.createdAt)}</time>
        </li>
      ))}
    </ol>
  )
}

export function OrderItems({ order, linkProducts = true }: { order: OrderDetail; linkProducts?: boolean }) {
  return (
    <ul className="divide-y">
      {order.items.map((i, idx) => (
        <li key={idx} className="flex items-center gap-4 py-3">
          <ProductImage src={i.imageUrl ?? ""} alt="" className="size-14 shrink-0 rounded-md" />
          <div className="min-w-0 flex-1">
            {linkProducts && i.slug ? (
              <Link href={`/products/${i.slug}`} className="font-medium hover:underline underline-offset-4">{i.productName}</Link>
            ) : (
              <p className="font-medium">{i.productName}</p>
            )}
            <p className="tabular text-sm text-muted-foreground">{i.quantity} × {formatZAR(i.unitPriceCents)}</p>
          </div>
          <p className="tabular font-medium">{formatZAR(i.quantity * i.unitPriceCents)}</p>
        </li>
      ))}
    </ul>
  )
}

export function OrderHeader({ order }: { order: OrderDetail }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="text-2xl font-semibold sm:text-3xl">Order <span className="font-mono text-[0.9em]">{order.reference}</span></h1>
      <OrderStatusBadge status={order.status} />
    </div>
  )
}

export function ShippingBlock({ order }: { order: OrderDetail }) {
  const s = order.shipping
  return (
    <address className="text-sm not-italic leading-relaxed text-muted-foreground">
      <span className="font-medium text-foreground">{s.name}</span><br />
      {s.line1}<br />{s.city}, {s.postal}<br />{s.province}<br />{s.phone}
    </address>
  )
}

export function OrderTotalsCard({ order }: { order: OrderDetail }) {
  return <OrderTotals subtotalCents={order.subtotalCents} shippingCents={order.shippingCents} totalCents={order.totalCents} />
}
