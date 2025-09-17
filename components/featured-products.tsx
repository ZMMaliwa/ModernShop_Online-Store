import ProductGrid from "@/components/product-grid"

interface Product {
  id: string
  name: string
  price: number
  imageUrl?: string
  categoryName: string
  inventory: number
  featured?: boolean
}

interface FeaturedProductsProps {
  products: Product[]
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return <ProductGrid products={products} />
}
