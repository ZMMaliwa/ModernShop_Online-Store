import Link from "next/link"
import type { Product } from "@/lib/server/catalog"
import { formatZAR } from "@/lib/money"
import { ProductImage } from "./product-image"
import { QuickAdd } from "./add-to-cart"
import { StockBadge } from "./stock-badge"

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm shadow-black/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.06]">
      <Link href={`/products/${product.slug}`} className="block focus-visible:ring-inset" aria-label={product.name}>
        <ProductImage src={product.imageUrl} alt="" className="aspect-square transition-transform duration-300 group-hover:scale-[1.02]" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.categoryName && <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.categoryName}</p>}
        <h3 className="line-clamp-2 font-medium leading-snug">
          <Link href={`/products/${product.slug}`} className="hover:underline underline-offset-4">{product.name}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="tabular font-semibold">{formatZAR(product.priceCents)}</p>
          <StockBadge stock={product.stock} />
        </div>
        <QuickAdd product={product} />
      </div>
    </article>
  )
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
