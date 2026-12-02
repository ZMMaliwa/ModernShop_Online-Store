"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { formatZAR } from "@/lib/money"

export function RevenueChart({ data }: { data: { day: string; revenueCents: number; orders: number }[] }) {
  const rows = data.map((d) => ({ ...d, rand: d.revenueCents / 100, label: new Date(d.day + "T00:00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "short" }) }))
  return (
    <div className="h-64" role="img" aria-label="Daily revenue for the last 30 days">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} interval={4} stroke="hsl(var(--muted-foreground))" />
          <YAxis tickLine={false} axisLine={false} fontSize={11} width={56} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => (v >= 1000 ? `R${Math.round(v / 1000)}k` : `R${v}`)} />
          <Tooltip
            cursor={{ fill: "hsl(var(--muted))" }}
            contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
            formatter={(_v, _n, item) => [`${formatZAR(item.payload.revenueCents)} · ${item.payload.orders} order${item.payload.orders === 1 ? "" : "s"}`, "Revenue"]}
          />
          <Bar dataKey="rand" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
