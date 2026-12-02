import Link from "next/link"
import { Eye } from "lucide-react"
import { AdminNav } from "@/components/admin/admin-nav"
import { Logo } from "@/components/shop/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { canEdit } from "@/lib/server/auth"
import { requireAdmin } from "@/lib/server/session"

export const dynamic = "force-dynamic"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin("/admin")
  return (
    <div className="min-h-dvh bg-muted/30 lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden border-r bg-background lg:flex lg:flex-col">
        <div className="flex h-16 items-center px-5"><Logo href="/admin" /></div>
        <AdminNav className="flex-col px-3" />
        <div className="mt-auto space-y-1 border-t p-4 text-sm">
          <p className="truncate font-medium">{user.firstName} {user.lastName}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          <Link href="/" className="mt-2 inline-block text-xs text-primary underline-offset-4 hover:underline">View store →</Link>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <div className="lg:hidden"><Logo href="/admin" /></div>
            <span className="hidden text-sm text-muted-foreground lg:inline">Store admin</span>
            <div className="ml-auto flex items-center gap-1">
              <Link href="/" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground lg:hidden">Store</Link>
              <ThemeToggle />
            </div>
          </div>
          <AdminNav className="overflow-x-auto px-3 pb-2 lg:hidden" />
        </header>
        {!canEdit(user) && (
          <div className="flex items-center gap-2 border-b bg-warning/10 px-4 py-2.5 text-sm sm:px-6">
            <Eye className="size-4 shrink-0 text-warning" />
            You&apos;re using the public demo admin. You can explore everything, but saving changes is disabled.
          </div>
        )}
        <main id="main" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  )
}
