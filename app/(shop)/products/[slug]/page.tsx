import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, Lock, Truck } from "lucide-react"
import { AddToCartPanel } from "@/components/shop/add-to-cart"
import { ProductGrid } from "@/components/shop/product-card"
import { ProductImage } from "@/components/shop/product-image"
import { StockBadge } from "@/components/shop/stock-badge"
import { getProductBySlug, getRelatedProducts } from "@/lib/server/catalog"
import { formatZAR } from "@/lib/money"

export const dynamic = "force-dynamic"
type Params = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await getProductBySlug((await params).slug)
  return p ? { title: p.name, description: p.description.slice(0, 160) } : { title: "Product not found" }
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = await getProductBySlug((await params).slug)
  if (!product) notFound()
  const related = await getRelatedProducts(product)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <li><Link href="/products" className="hover:text-foreground">Shop</Link></li>
          {product.categorySlug && (
            <>
              <ChevronRight className="size-3.5" aria-hidden />
              <li><Link href={`/products?category=${product.categorySlug}`} className="hover:text-foreground">{product.categoryName}</Link></li>
            </>
          )}
          <ChevronRight className="size-3.5" aria-hidden />
          <li aria-current="page" className="truncate text-foreground">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <ProductImage src={product.imageUrl} alt={product.name} eager className="aspect-square rounded-2xl border" />
        <div className="space-y-6 md:py-4">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-tight">{product.name}</h1>
            <p className="tabular text-2xl font-semibold">{formatZAR(product.priceCents)}</p>
            <StockBadge stock={product.stock} className="text-sm" />
          </div>
          <p className="leading-relaxed text-muted-foreground">{product.description}</p>
          <AddToCartPanel product={product} />
          <ul className="grid gap-3 rounded-xl border bg-muted/30 p-4 text-sm">
            <li className="flex gap-3"><Truck className="size-5 shrink-0 text-primary" aria-hidden /> Free delivery on orders over R500, otherwise R65.</li>
            <li className="flex gap-3"><Lock className="size-5 shrink-0 text-primary" aria-hidden /> Secure checkout with PayFast. Prices include 15% VAT.</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related">
          <h2 id="related" className="mb-6 text-2xl font-semibold">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
