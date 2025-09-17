import type React from "react"
import { getProductById, getRelatedProducts } from "@/lib/products"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { AddToCartButton } from "@/components/add-to-cart-button"
import ProductGrid from "@/components/product-grid"
import { formatCurrency } from "@/lib/utils"
import { Star, Truck, ShieldCheck, ArrowLeft, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id)

  if (!product) {
    notFound()
  }

  const relatedProducts = await getRelatedProducts(product.id, product.categoryId)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to products
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="flex flex-col gap-6">
            <div className="aspect-square overflow-hidden rounded-3xl border shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <Image
                src={product.imageUrl || "/placeholder.svg?height=600&width=600"}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-xl border cursor-pointer hover:border-primary transition-colors shadow-md"
                >
                  <Image
                    src={product.imageUrl || "/placeholder.svg?height=150&width=150"}
                    alt={`${product.name} view ${i}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge categoryId={product.categoryId}>{product.categoryName}</Badge>
                {product.featured && (
                  <span className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                    ⭐ Featured
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(124 reviews)</span>
              </div>
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {formatCurrency(product.price)}
              </p>
            </div>

            <Separator />

            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-semibold text-lg mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800">
                  <Truck className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-300">Free Shipping</p>
                    <p className="text-sm text-green-600 dark:text-green-400">On orders over R500</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800">
                  <ShieldCheck className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-300">30-Day Returns</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">Satisfaction guaranteed</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-6">
              <h2 className="font-semibold text-lg">Product Details</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium">{product.categoryName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-muted-foreground">In Stock:</span>
                  <span className="font-medium">{product.inventory > 0 ? "Yes" : "No"}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-muted-foreground">SKU:</span>
                  <span className="font-medium">{product.id.substring(0, 8).toUpperCase()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-muted-foreground">Shipping:</span>
                  <span className="font-medium">Free</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-8">
              <AddToCartButton product={product} />
              <Button
                variant="outline"
                size="lg"
                className="gap-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors bg-transparent"
              >
                <Heart className="h-5 w-5" />
                Add to Wishlist
              </Button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                You May Also Like
              </h2>
              <p className="text-muted-foreground">Discover more amazing products</p>
            </div>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  )
}

function Badge({ children, categoryId }: { children: React.ReactNode; categoryId: string }) {
  const colors: Record<string, string> = {
    cat_1: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
    cat_2: "bg-gradient-to-r from-green-500 to-emerald-500 text-white",
    cat_3: "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
    cat_4: "bg-gradient-to-r from-red-500 to-pink-500 text-white",
    cat_5: "bg-gradient-to-r from-purple-500 to-violet-500 text-white",
    cat_6: "bg-gradient-to-r from-pink-500 to-rose-500 text-white",
  }

  const colorClass = colors[categoryId] || "bg-gradient-to-r from-gray-500 to-gray-600 text-white"

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${colorClass} shadow-lg`}>
      {children}
    </span>
  )
}
