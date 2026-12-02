import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/admin/page-header"
import { SearchForm } from "@/components/admin/search-form"
import { Pagination } from "@/components/pagination"
import { OrderStatusBadge } from "@/components/order-status"
import { expireStaleOrders, listOrders } from "@/lib/server/orders"
import { ORDER_STATUSES, type OrderStatus } from "@/lib/validation"
import { formatZAR } from "@/lib/money"
import { formatDateTime } from "@/lib/dates"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Orders · Admin" }

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; page?: string }> }) {
  const sp = await searchParams
  const status = (ORDER_STATUSES as readonly string[]).includes(sp.status ?? "") ? (sp.status as OrderStatus) : undefined
  await expireStaleOrders()
  const r = await listOrders({ status, q: sp.q, page: Math.max(1, Number(sp.page) || 1) })
  const tab = (s?: OrderStatus) => `/admin/orders?${new URLSearchParams({ ...(s ? { status: s } : {}), ...(sp.q ? { q: sp.q } : {}) })}`
  return (
    <>
      <PageHeader title="Orders" description="Paid orders are ready to ship. Unpaid orders expire after 30 minutes." />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap gap-1" aria-label="Filter by status">
          {[undefined, ...ORDER_STATUSES].map((s) => (
            <Link key={s ?? "all"} href={tab(s)} aria-current={status === s ? "page" : undefined}
              className={cn("rounded-full border px-3 py-1 text-sm capitalize", status === s ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground")}>
              {s ?? "All"}
            </Link>
          ))}
        </nav>
        <SearchForm defaultValue={sp.q} placeholder="Reference, name or email" hidden={{ status }} />
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Order</th>
              <th scope="col" className="px-4 py-3 font-medium">Customer</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Items</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Total</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Placed</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {r.items.map((o) => (
              <tr key={o.id} className="hover:bg-muted/40">
                <td className="px-4 py-3"><Link href={`/admin/orders/${o.reference}`} className="font-mono font-medium hover:underline underline-offset-4">{o.reference}</Link></td>
                <td className="px-4 py-3"><p>{o.customerName}</p><p className="text-xs text-muted-foreground">{o.customerEmail}</p></td>
                <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                <td className="tabular px-4 py-3 text-right">{o.itemCount}</td>
                <td className="tabular px-4 py-3 text-right font-medium">{formatZAR(o.totalCents)}</td>
                <td className="tabular whitespace-nowrap px-4 py-3 text-right text-muted-foreground">{formatDateTime(o.createdAt)}</td>
              </tr>
            ))}
            {!r.items.length && <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">No orders here yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-6"><Pagination page={r.page} pageCount={r.pageCount} hrefFor={(p) => `${tab(status)}&page=${p}`} /></div>
    </>
  )
}
