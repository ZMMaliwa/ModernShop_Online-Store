import { z } from "zod"
import { handle, json, parseBody } from "@/lib/server/http"
import { quoteCart } from "@/lib/server/orders"
import { MAX_QTY_PER_ITEM } from "@/lib/money"

const schema = z.object({
  items: z.array(z.object({ productId: z.number().int().positive(), quantity: z.number().int().min(1).max(MAX_QTY_PER_ITEM) })).max(50),
})

export const POST = handle(async (req) => {
  const { items } = await parseBody(req, schema)
  return json(await quoteCart(items))
})
