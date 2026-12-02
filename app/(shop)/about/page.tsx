import type { Metadata } from "next"

export const metadata: Metadata = { title: "How it works" }

const points: [string, string][] = [
  ["Real database", "Products, stock, users, sessions and orders live in PostgreSQL. Money is stored in whole cents, so nothing is lost to rounding."],
  ["Prices come from the server", "The cart in your browser only holds product IDs and quantities. Every price is recalculated from the database at checkout, so edited prices in the browser have no effect."],
  ["No overselling", "Stock is reserved in a single database transaction with a conditional update. If two people try to buy the last item at once, exactly one succeeds."],
  ["Payments with PayFast", "Checkout sends you to PayFast's sandbox. An order is marked paid only when PayFast's server notification passes signature, merchant, amount and validation checks. Unpaid orders release their stock after 30 minutes."],
  ["Secure accounts", "Passwords are hashed with scrypt. Sessions are random tokens stored hashed in the database, sent in httpOnly cookies. Login and sign-up are rate-limited."],
  ["Admin dashboard", "Revenue, orders, low stock and top sellers from live data. Product and category management, and an order workflow (paid → shipped → delivered) with history. The public demo admin is read-only."],
  ["Tested", "Automated tests run on every push with GitHub Actions against a real Postgres engine, including the race for the last item in stock."],
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-semibold">How ModernShop works</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        ModernShop is a portfolio project by Zukisa Maliwa: a complete online store built with Next.js, TypeScript and PostgreSQL. It&apos;s a demo, so no real orders are fulfilled and payments run in PayFast&apos;s sandbox.
      </p>
      <dl className="mt-10 divide-y rounded-xl border bg-card">
        {points.map(([t, d]) => (
          <div key={t} className="grid gap-1 p-5 sm:grid-cols-[200px_1fr] sm:gap-6">
            <dt className="font-medium">{t}</dt>
            <dd className="text-sm leading-relaxed text-muted-foreground">{d}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
