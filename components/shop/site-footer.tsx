import Link from "next/link"
import { Logo } from "./logo"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A portfolio project by Zukisa Maliwa: Next.js, PostgreSQL, secure sessions, real stock control and PayFast payments. Payments run in PayFast&apos;s sandbox, so no real money moves.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Shop</h2>
          <ul className="grid gap-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground" href="/products">All products</Link></li>
            <li><Link className="hover:text-foreground" href="/products?sort=newest">New in</Link></li>
            <li><Link className="hover:text-foreground" href="/cart">Cart</Link></li>
            <li><Link className="hover:text-foreground" href="/account">My orders</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">About</h2>
          <ul className="grid gap-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground" href="/about">How it works</Link></li>
            <li><a className="hover:text-foreground" href="https://github.com/ZMMaliwa/modernshop_online-store">Source on GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          Prices in South African rand, VAT included. Free delivery on orders over R500.
        </p>
      </div>
    </footer>
  )
}
