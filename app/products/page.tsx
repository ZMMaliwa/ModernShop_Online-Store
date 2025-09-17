import { getProducts } from "@/lib/products"
import { getCategories } from "@/lib/categories"
import ProductGrid from "@/components/product-grid"
import ProductFilters from "@/components/product-filters"
import { Suspense } from "react"
import { ProductsPageSkeleton } from "@/components/skeletons"

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const categoryId = typeof searchParams.category === "string" ? searchParams.category : undefined
  const minPrice = typeof searchParams.minPrice === "string" ? Number.parseFloat(searchParams.minPrice) : undefined
  const maxPrice = typeof searchParams.maxPrice === "string" ? Number.parseFloat(searchParams.maxPrice) : undefined
  const sort = typeof searchParams.sort === "string" ? searchParams.sort : undefined
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined

  const categories = await getCategories()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
      {/* Hero Section */}
      <div className="relative py-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=400&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative container px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            All Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our complete collection of premium products at affordable prices starting from R29
          </p>
        </div>
      </div>

      <div className="container px-4 py-8 md:px-6">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full lg:w-80 shrink-0">
            <div className="sticky top-4">
              <ProductFilters categories={categories} />
            </div>
          </aside>
          <div className="flex-1">
            <Suspense fallback={<ProductsPageSkeleton />}>
              <ProductList
                categoryId={categoryId}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sort={sort}
                search={search}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}

async function ProductList({
  categoryId,
  minPrice,
  maxPrice,
  sort,
  search,
}: {
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  search?: string
}) {
  const products = await getProducts({ categoryId, minPrice, maxPrice, sort, search })

  return <ProductGrid products={products} />
}
