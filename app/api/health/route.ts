import { getDb } from "@/lib/server/db"

export const dynamic = "force-dynamic"
export async function GET() {
  try {
    await (await getDb()).query("SELECT 1")
    return new Response(JSON.stringify({ ok: true }), { headers: { "Content-Type": "application/json" } })
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 503, headers: { "Content-Type": "application/json" } })
  }
}
