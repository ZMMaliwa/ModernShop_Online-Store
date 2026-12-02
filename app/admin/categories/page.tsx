import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/page-header"
import { CategoryManager } from "@/components/admin/category-manager"
import { getCategories } from "@/lib/server/catalog"
import { canEdit } from "@/lib/server/auth"
import { requireAdmin } from "@/lib/server/session"

export const metadata: Metadata = { title: "Categories · Admin" }

export default async function AdminCategories() {
  const [user, categories] = await Promise.all([requireAdmin(), getCategories()])
  return (
    <>
      <PageHeader title="Categories" description="Categories with products can't be deleted until their products are moved." />
      <CategoryManager categories={categories} readOnly={!canEdit(user)} />
    </>
  )
}
