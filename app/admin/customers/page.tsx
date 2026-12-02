import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/page-header"
import { SearchForm } from "@/components/admin/search-form"
import { listCustomers } from "@/lib/server/admin"
import { formatZAR } from "@/lib/money"
import { formatDate } from "@/lib/dates"

export const metadata: Metadata = { title: "Customers · Admin" }

export default async function AdminCustomers({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const customers = await listCustomers(q)
  return (
    <>
      <PageHeader title="Customers" description={`${customers.length} customer${customers.length === 1 ? "" : "s"}${q ? " found" : ""}`} />
      <div className="mb-4"><SearchForm defaultValue={q} placeholder="Name or email" /></div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Customer</th>
              <th scope="col" className="px-4 py-3 font-medium">Joined</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Paid orders</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Total spent</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-muted/40">
                <td className="px-4 py-3"><p className="font-medium">{c.name}</p><p className="text-xs text-muted-foreground">{c.email}</p></td>
                <td className="tabular px-4 py-3 text-muted-foreground">{formatDate(c.joinedAt)}</td>
                <td className="tabular px-4 py-3 text-right">{c.orders}</td>
                <td className="tabular px-4 py-3 text-right font-medium">{formatZAR(c.spentCents)}</td>
              </tr>
            ))}
            {!customers.length && <tr><td colSpan={4} className="px-4 py-12 text-center text-muted-foreground">No customers found.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  )
}
