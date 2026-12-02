"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { LayoutDashboard, LogOut, Menu, Package, Search, ShoppingBag, User as UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { Logo } from "./logo"
import { useCart } from "./cart-provider"
import { cn } from "@/lib/utils"

type HeaderUser = { firstName: string; email: string; role: "customer" | "admin" } | null

export function SiteHeader({ user, categories }: { user: HeaderUser; categories: { slug: string; name: string }[] }) {
  const { count, ready } = useCart()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/")
    router.refresh()
  }

  const nav = [
    { href: "/products", label: "Shop all" },
    ...categories.slice(0, 3).map((c) => ({ href: `/products?category=${c.slug}`, label: c.name })),
  ]

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="text-left">Browse</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 grid gap-1" aria-label="Mobile">
              <Link onClick={() => setOpen(false)} href="/products" className="rounded-md px-3 py-2.5 font-medium hover:bg-muted">Shop all</Link>
              {categories.map((c) => (
                <Link key={c.slug} onClick={() => setOpen(false)} href={`/products?category=${c.slug}`} className="rounded-md px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {c.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Logo />

        <nav className="ml-2 hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn("whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground", pathname === n.href && "text-foreground")}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <form action="/products" role="search" className="ml-auto hidden w-full max-w-[16rem] md:block">
          <label htmlFor="site-search" className="sr-only">Search products</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input id="site-search" name="q" type="search" placeholder="Search products" className="h-9 rounded-full bg-muted/60 pl-9" />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button asChild variant="ghost" size="icon" className="md:hidden" aria-label="Search">
            <Link href="/products"><Search /></Link>
          </Button>
          <ThemeToggle />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu"><UserIcon /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-sm font-medium">Hi, {user.firstName}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/account"><Package /> My orders</Link></DropdownMenuItem>
                {user.role === "admin" && (
                  <DropdownMenuItem asChild><Link href="/admin"><LayoutDashboard /> Admin dashboard</Link></DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={logout}><LogOut /> Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href={`/auth/login?next=${encodeURIComponent(pathname)}`}>Sign in</Link>
            </Button>
          )}
          <Button asChild variant="ghost" size="icon" className="relative" aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
            <Link href="/cart">
              <ShoppingBag />
              {ready && count > 0 && (
                <span className="tabular absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
