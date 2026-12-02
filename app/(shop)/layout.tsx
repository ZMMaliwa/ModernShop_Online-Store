import { SiteHeader } from "@/components/shop/site-header"
import { SiteFooter } from "@/components/shop/site-footer"
import { getCurrentUser } from "@/lib/server/session"
import { getCategories } from "@/lib/server/catalog"

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const [user, categories] = await Promise.all([getCurrentUser(), getCategories()])
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow">
        Skip to content
      </a>
      <SiteHeader user={user} categories={categories.filter((c) => c.productCount > 0).map((c) => ({ slug: c.slug, name: c.name }))} />
      <main id="main" className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
