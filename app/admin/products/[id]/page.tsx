import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { PageHeader } from "@/components/admin/page-header"
import { ProductForm } from "@/components/admin/product-form"
import { getCategories, getProductById } from "@/lib/server/catalog"
import { canEdit } from "@/lib/server/auth"
import { requireAdmin } from "@/lib/server/session"

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  const [user, categories, product] = await Promise.all([requireAdmin(), getCategories(), Number.isInteger(id) ? getProductById(id) : null])
  if (!product) notFound()
  return (
    <>
      <Link href="/admin/products" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Products</Link>
      <PageHeader
        title={product.name}
        actions={product.active ? <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline">View in store <ExternalLink className="size-3.5" /></Link> : undefined}
      />
      <ProductForm product={product} categories={categories} readOnly={!canEdit(user)} />
    </>
  )
}
