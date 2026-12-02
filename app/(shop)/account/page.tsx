import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"
import { OrderStatusBadge } from "@/components/order-status"
import { requireUser } from "@/lib/server/session"
import { listOrdersForUser } from "@/lib/server/orders"
import { formatZAR } from "@/lib/money"
import { formatDate } from "@/lib/dates"

export const metadata: Metadata = { title: "My account" }
export const dynamic = "force-dynamic"

export default async function AccountPage() {
  const user = await requireUser("/account")
  const orders = await listOrdersForUser(user.id)
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Hi, {user.firstName}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </header>
      <h2 className="mb-4 text-lg font-semibold">Your orders</h2>
      {orders.length ? (
        <ul className="divide-y rounded-xl border bg-card">
          {orders.map((o) => (
            <li key={o.id}>
              <Link href={`/orders/${o.reference}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/50">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-medium">{o.reference}</span>
                    <OrderStatusBadge status={o.status} />
                  </div>
                  <p className="tabular mt-1 text-sm text-muted-foreground">
                    {formatDate(o.createdAt)} · {o.itemCount} item{o.itemCount === 1 ? "" : "s"}
                  </p>
                </div>
                <span className="tabular font-semibold">{formatZAR(o.totalCents)}</span>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={Package} title="No orders yet" action={<Button asChild><Link href="/products">Start shopping</Link></Button>}>
          When you place an order, you can track it here.
        </EmptyState>
      )}
    </div>
  )
}
