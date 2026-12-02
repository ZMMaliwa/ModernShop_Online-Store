import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PageHeader } from "@/components/admin/page-header"
import { ProductForm } from "@/components/admin/product-form"
import { getCategories } from "@/lib/server/catalog"
import { canEdit } from "@/lib/server/auth"
import { requireAdmin } from "@/lib/server/session"

export default async function NewProduct() {
  const [user, categories] = await Promise.all([requireAdmin(), getCategories()])
  return (
    <>
      <Link href="/admin/products" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Products</Link>
      <PageHeader title="Add product" />
      <ProductForm categories={categories} readOnly={!canEdit(user)} />
    </>
  )
}
