# ModernShop: full-stack e-commerce store

A complete online store built with **Next.js 15, TypeScript and PostgreSQL**: product catalogue, accounts, a server-priced cart, **PayFast** checkout, stock that can't be oversold, and an admin dashboard on live data.

**Live demo:** _see the link in the repo description_. Payments run in PayFast's **sandbox**, so no real money moves.

| Demo account | Email | Password |
|---|---|---|
| Customer | `customer@modernshop.dev` | `Demo1234!` |
| Admin (read-only) | `admin@modernshop.dev` | `Admin1234!` |

The login page also has one-click demo buttons.

## Features

**Shop**
- Search, category filter, price range, in-stock filter, sorting and pagination, all done in SQL with bound parameters
- Product pages with live stock ("Only 3 left"), related products
- Cart saved on the device; prices are always re-calculated on the server
- Checkout with South African address validation, then a redirect to PayFast
- Order history and an order timeline (placed → paid → shipped → delivered)
- Dark mode, mobile layout, keyboard and screen-reader friendly (labels, focus rings, skip link, live regions)

**Admin** (`/admin`)
- KPIs (paid revenue, orders, average order, customers), 30-day revenue chart, low-stock list and top sellers
- Product create/edit/delete (products in past orders are hidden, not deleted, so order history stays correct)
- Categories, customers, and an order workflow with allowed transitions only; cancelling restocks automatically

## How the important parts work

| Concern | Approach |
|---|---|
| **Prices** | The browser sends only product IDs and quantities. `quoteCart` and `createOrder` read prices from the database, so editing prices in the browser changes nothing. |
| **Overselling** | Each line runs `UPDATE products SET stock = stock - $qty WHERE id = $id AND stock >= $qty` inside one transaction. If any line fails, the whole order rolls back. A test races two buyers for the last items: exactly one wins. |
| **Payments** | Checkout creates a *pending* order (stock reserved) and returns a signed PayFast form. Only PayFast's server-to-server **ITN** can mark an order paid, after checking the MD5 signature, the merchant ID, a call to PayFast's `/eng/query/validate`, and the amount against the database. Paid handling is idempotent. |
| **Abandoned checkouts** | Unpaid orders older than 30 minutes are cancelled and their stock released. |
| **Money** | Integer cents everywhere; VAT-inclusive pricing; free delivery from R500. |
| **Auth** | scrypt password hashes, constant-time compare, random session tokens stored *hashed*, httpOnly SameSite cookies, rate-limited login/sign-up, no open redirects. |
| **Roles** | Admin pages and APIs check the role on the server. The public demo admin is read-only. |
| **Errors** | Every API error is a clean JSON message with field-level validation errors (zod); no stack traces leak. |

## Tech

Next.js 15 (App Router, Server Components, Route Handlers) · React 19 · TypeScript (strict, type errors fail the build) · PostgreSQL (`pg`) · PGlite for zero-setup local dev and tests · zod · Tailwind CSS + shadcn/ui · Recharts · Vitest · GitHub Actions

```
app/(shop)/          storefront pages        lib/server/db.ts        Postgres / PGlite adapter
app/admin/           admin dashboard         lib/server/orders.ts    cart pricing, orders, stock
app/api/             JSON API + PayFast ITN  lib/server/payfast.ts   signing + ITN verification
db/migrations/       SQL schema              lib/server/auth.ts      passwords, sessions, roles
tests/               Vitest suites           lib/server/catalog.ts   search, filters, pagination
```

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000, with a local Postgres (PGlite) set up and seeded automatically
pnpm test       # integration + unit tests against a real Postgres engine
```

To use your own PostgreSQL, copy `.env.example` to `.env.local`, set `DATABASE_URL`, then run `pnpm db:setup`.

## Deploy (free)

1. Create a free Postgres database (Neon or Supabase) and copy its connection string.
2. Import the repo into Vercel and set `DATABASE_URL` and `APP_URL` (your Vercel URL).
3. Deploy. The build runs the migrations and seeds the demo data. PayFast sandbox credentials are built in.

---
Built by **Zukisa Maliwa** · [GitHub](https://github.com/ZMMaliwa)
