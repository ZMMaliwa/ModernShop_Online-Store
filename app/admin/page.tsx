import type { Metadata } from "next"
import Link from "next/link"
import { AlertTriangle } from "lucide-react"
import { PageHeader } from "@/components/admin/page-header"
import { RevenueChart } from "@/components/admin/revenue-chart"
import { OrderStatusBadge } from "@/components/order-status"
import { getDashboardStats } from "@/lib/server/admin"
import { listOrders } from "@/lib/server/orders"
import { formatZAR } from "@/lib/money"
import { formatDate } from "@/lib/dates"

export const metadata: Metadata = { title: "Admin dashboard" }

export default async function AdminDashboard() {
  const [s, recent] = await Promise.all([getDashboardStats(), listOrders({ pageSize: 6 })])
  const kpis = [
    { label: "Revenue (paid)", value: formatZAR(s.revenueCents) },
    { label: "Paid orders", value: s.paidOrders.toLocaleString() },
    { label: "Average order", value: formatZAR(s.averageOrderCents) },
    { label: "Customers", value: s.customers.toLocaleString() },
  ]
  const toShip = s.statusCounts.paid ?? 0
  return (
    <>
      <PageHeader title="Dashboard" description="Live figures from the store database." />
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{k.label}</dt>
            <dd className="tabular mt-1 text-2xl font-semibold">{k.value}</dd>
          </div>
        ))}
      </dl>

      {toShip > 0 && (
        <Link href="/admin/orders?status=paid" className="mt-4 flex items-center justify-between rounded-xl border border-primary/30 bg-accent p-4 text-sm text-accent-foreground hover:bg-accent/80">
          <span><strong className="tabular">{toShip}</strong> paid order{toShip === 1 ? " is" : "s are"} waiting to be shipped.</span>
          <span className="font-medium">Review →</span>
        </Link>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <section className="rounded-xl border bg-card p-5" aria-labelledby="rev-h">
          <h2 id="rev-h" className="mb-4 font-semibold">Revenue, last 30 days</h2>
          {s.daily.some((d) => d.revenueCents > 0) ? (
            <RevenueChart data={s.daily} />
          ) : (
            <div className="grid h-64 place-items-center rounded-lg border border-dashed text-center text-sm text-muted-foreground">
              No paid orders in the last 30 days yet.<br />Paid orders appear here as soon as PayFast confirms them.
            </div>
          )}
        </section>
        <section className="rounded-xl border bg-card p-5" aria-labelledby="low-h">
          <h2 id="low-h" className="mb-4 flex items-center gap-2 font-semibold"><AlertTriangle className="size-4 text-warning" /> Low stock</h2>
          {s.lowStock.length ? (
            <ul className="divide-y text-sm">
              {s.lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2">
                  <Link href={`/admin/products/${p.id}`} className="truncate hover:underline underline-offset-4">{p.name}</Link>
                  <span className={`tabular shrink-0 font-medium ${p.stock === 0 ? "text-destructive" : "text-warning"}`}>{p.stock} left</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Every product has more than 10 in stock.</p>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <section className="rounded-xl border bg-card" aria-labelledby="recent-h">
          <div className="flex items-center justify-between p-5 pb-3">
            <h2 id="recent-h" className="font-semibold">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary underline-offset-4 hover:underline">All orders</Link>
          </div>
          {recent.items.length ? (
            <ul className="divide-y border-t">
              {recent.items.map((o) => (
                <li key={o.id}>
                  <Link href={`/admin/orders/${o.reference}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-muted/50">
                    <span className="font-mono">{o.reference}</span>
                    <span className="text-muted-foreground">{o.customerName}</span>
                    <OrderStatusBadge status={o.status} />
                    <span className="tabular ml-auto font-medium">{formatZAR(o.totalCents)}</span>
                    <span className="tabular w-24 text-right text-muted-foreground">{formatDate(o.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 pb-5 text-sm text-muted-foreground">No orders yet. Place one from the store with the demo customer.</p>
          )}
        </section>
        <section className="rounded-xl border bg-card p-5" aria-labelledby="top-h">
          <h2 id="top-h" className="mb-4 font-semibold">Top sellers</h2>
          {s.topProducts.length ? (
            <ol className="space-y-3 text-sm">
              {s.topProducts.map((p, i) => (
                <li key={p.name} className="flex items-center gap-3">
                  <span className="tabular grid size-6 shrink-0 place-items-center rounded-full bg-muted text-xs">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate">{p.name}</span>
                  <span className="tabular text-muted-foreground">{p.units} sold</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">Appears once orders are paid.</p>
          )}
        </section>
      </div>
    </>
  )
}
