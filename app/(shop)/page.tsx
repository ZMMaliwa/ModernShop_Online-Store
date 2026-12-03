import Link from "next/link"
import { ArrowRight, Lock, RotateCcw, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductGrid } from "@/components/shop/product-card"
import { ProductImage } from "@/components/shop/product-image"
import { getCategories, getFeaturedProducts } from "@/lib/server/catalog"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const [featured, categories] = await Promise.all([getFeaturedProducts(8), getCategories()])
  return (
    <>
      <section className="border-b bg-gradient-to-b from-accent/60 to-background">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground"><span className="size-1.5 rounded-full bg-primary" aria-hidden /> Delivered across South Africa</p>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl">Everyday essentials, thoughtfully chosen.</h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Tech, home, fashion and more, with live stock levels, secure checkout through PayFast and order tracking from your account.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/products">Shop all products <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/products?sort=newest">New in</Link></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3" aria-hidden>
            {featured.slice(0, 4).map((p, i) => (
              <ProductImage key={p.id} src={p.imageUrl} alt="" eager className={`aspect-square rounded-3xl shadow-xl shadow-black/5 ring-1 ring-black/5 ${i % 2 ? "translate-y-6" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" aria-labelledby="cat-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id="cat-heading" className="text-2xl font-semibold">Shop by category</h2>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.filter((c) => c.productCount > 0).map((c) => (
            <li key={c.id}>
              <Link href={`/products?category=${c.slug}`} className="group block overflow-hidden rounded-xl border bg-card">
                <ProductImage src={c.imageUrl} alt="" className="aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.03]" />
                <div className="flex items-center justify-between p-3">
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="tabular text-xs text-muted-foreground">{c.productCount}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6" aria-labelledby="feat-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id="feat-heading" className="text-2xl font-semibold">Featured</h2>
          <Link href="/products" className="text-sm font-medium text-primary underline-offset-4 hover:underline">View all</Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="border-t bg-muted/30">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {[
            { icon: Truck, title: "Free delivery over R500", text: "Flat R65 courier fee on smaller orders." },
            { icon: Lock, title: "Secure PayFast checkout", text: "Card, EFT and more, handled by PayFast." },
            { icon: RotateCcw, title: "Stock held while you pay", text: "Your items are reserved for 30 minutes." },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><Icon className="size-5" /></span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
