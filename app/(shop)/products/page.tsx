import type { Metadata } from "next"
import Link from "next/link"
import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FiltersPanel } from "@/components/shop/filters-panel"
import { CatalogFilters, SortSelect } from "@/components/shop/catalog-filters"
import { ProductGrid } from "@/components/shop/product-card"
import { Pagination } from "@/components/pagination"
import { EmptyState } from "@/components/empty-state"
import { getCategories, listProducts, SORTS, type Sort } from "@/lib/server/catalog"

export const metadata: Metadata = { title: "Shop" }
export const dynamic = "force-dynamic"

type SP = Promise<Record<string, string | string[] | undefined>>
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ""
const rand = (v: string) => (v && Number.isFinite(Number(v)) && Number(v) >= 0 ? Math.round(Number(v) * 100) : undefined)

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const q = one(sp.q).slice(0, 100)
  const category = one(sp.category)
  const sortRaw = one(sp.sort)
  const sort: Sort = sortRaw in SORTS ? (sortRaw as Sort) : "featured"
  const page = Math.max(1, Number.parseInt(one(sp.page)) || 1)

  const [result, categories] = await Promise.all([
    listProducts({ q, category: category || undefined, sort, page, pageSize: 12, minPriceCents: rand(one(sp.min)), maxPriceCents: rand(one(sp.max)), inStock: one(sp.instock) === "1" }),
    getCategories(),
  ])
  const current = categories.find((c) => c.slug === category)
  const hrefFor = (p: number) => {
    const next = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (typeof v === "string" && k !== "page" ? [[k, v]] : [])))
    if (p > 1) next.set("page", String(p))
    return `/products?${next.toString()}`
  }
  const from = (result.page - 1) * result.pageSize + 1

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <header className="mb-8 space-y-1">
        <h1 className="text-3xl font-semibold">{current?.name ?? (q ? `Results for “${q}”` : "All products")}</h1>
        <p className="text-muted-foreground">{current?.description || "Browse the full catalogue. Stock levels are live."}</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:self-start">
          <FiltersPanel activeCount={["q", "category", "min", "max", "instock"].filter((k) => one(sp[k])).length}>
            <CatalogFilters categories={categories.filter((c) => c.productCount > 0 || c.slug === category)} />
          </FiltersPanel>
        </aside>
        <section aria-live="polite">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="tabular text-sm text-muted-foreground">
              {result.total === 0 ? "No products" : `Showing ${from}–${from + result.items.length - 1} of ${result.total}`}
            </p>
            <SortSelect />
          </div>
          {result.items.length ? (
            <div className="space-y-10">
              <ProductGrid products={result.items} />
              <Pagination page={result.page} pageCount={result.pageCount} hrefFor={hrefFor} />
            </div>
          ) : (
            <EmptyState icon={SearchX} title="No products match" action={<Button asChild variant="outline"><Link href="/products">Clear filters</Link></Button>}>
              Try a different search term, widen the price range or pick another category.
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  )
}
