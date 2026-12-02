import type { Metadata } from "next"
import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/admin/page-header"
import { SearchForm } from "@/components/admin/search-form"
import { Pagination } from "@/components/pagination"
import { ProductImage } from "@/components/shop/product-image"
import { listProducts } from "@/lib/server/catalog"
import { formatZAR } from "@/lib/money"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Products · Admin" }

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const sp = await searchParams
  const page = Math.max(1, Number(sp.page) || 1)
  const r = await listProducts({ q: sp.q, page, pageSize: 20, includeInactive: true, sort: "name" })
  return (
    <>
      <PageHeader title="Products" description={`${r.total} product${r.total === 1 ? "" : "s"}`} actions={<Button asChild><Link href="/admin/products/new"><Plus /> Add product</Link></Button>} />
      <div className="mb-4"><SearchForm defaultValue={sp.q} placeholder="Search products" /></div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Product</th>
              <th scope="col" className="px-4 py-3 font-medium">Category</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Price</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Stock</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {r.items.map((p) => (
              <tr key={p.id} className="hover:bg-muted/40">
                <td className="px-4 py-2.5">
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 font-medium hover:underline underline-offset-4">
                    <ProductImage src={p.imageUrl} alt="" className="size-10 shrink-0 rounded-md" />
                    <span className="line-clamp-1">{p.name}</span>
                  </Link>
                </td>
                <td className="px-4 py-2.5 text-muted-foreground">{p.categoryName ?? "—"}</td>
                <td className="tabular px-4 py-2.5 text-right">{formatZAR(p.priceCents)}</td>
                <td className={cn("tabular px-4 py-2.5 text-right font-medium", p.stock === 0 ? "text-destructive" : p.stock <= 10 && "text-warning")}>{p.stock}</td>
                <td className="px-4 py-2.5">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs", p.active ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>{p.active ? "Active" : "Hidden"}</span>
                  {p.featured && <span className="ml-1.5 rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">Featured</span>}
                </td>
              </tr>
            ))}
            {!r.items.length && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">No products match “{sp.q}”.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-6"><Pagination page={r.page} pageCount={r.pageCount} hrefFor={(p) => `/admin/products?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), page: String(p) })}`} /></div>
    </>
  )
}
