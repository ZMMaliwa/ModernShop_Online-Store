/** Postgres URL: DATABASE_URL, or the names Vercel's Neon/Supabase integrations inject. */
export const databaseUrl = () => process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL_UNPOOLED || ""
