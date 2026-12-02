import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, Clock, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AutoRefresh, ClearCart } from "@/components/shop/auto-refresh"
import { requireUser } from "@/lib/server/session"
import { getOrder } from "@/lib/server/orders"
import { formatZAR } from "@/lib/money"

export const metadata: Metadata = { title: "Order received" }
export const dynamic = "force-dynamic"

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const ref = (await searchParams).order ?? ""
  const user = await requireUser(`/checkout/success?order=${encodeURIComponent(ref)}`)
  const order = ref ? await getOrder(ref, user) : null

  const paid = order && ["paid", "shipped", "delivered"].includes(order.status)
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      {order && <ClearCart />}
      {!order ? (
        <>
          <XCircle className="mx-auto mb-4 size-12 text-muted-foreground" />
          <h1 className="text-2xl font-semibold">We couldn&apos;t find that order</h1>
        </>
      ) : paid ? (
        <>
          <CheckCircle2 className="mx-auto mb-4 size-12 text-success" />
          <h1 className="text-3xl font-semibold">Thank you! Payment received.</h1>
          <p className="mt-3 text-muted-foreground">Order <span className="font-mono">{order.reference}</span> for <span className="tabular">{formatZAR(order.totalCents)}</span> is confirmed. We&apos;ll prepare it for delivery.</p>
        </>
      ) : order.status === "cancelled" ? (
        <>
          <XCircle className="mx-auto mb-4 size-12 text-destructive" />
          <h1 className="text-2xl font-semibold">This order was cancelled</h1>
          <p className="mt-3 text-muted-foreground">The payment didn&apos;t go through, so the items were released back into stock.</p>
        </>
      ) : (
        <>
          <AutoRefresh />
          <Clock className="mx-auto mb-4 size-12 animate-pulse text-warning" />
          <h1 className="text-2xl font-semibold">Confirming your payment…</h1>
          <p className="mt-3 text-muted-foreground" aria-live="polite">
            PayFast is notifying us about order <span className="font-mono">{order.reference}</span>. This page updates by itself and usually takes a few seconds.
          </p>
        </>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {order && <Button asChild><Link href={`/orders/${order.reference}`}>View order</Link></Button>}
        <Button asChild variant="outline"><Link href="/products">Keep shopping</Link></Button>
      </div>
    </div>
  )
}
