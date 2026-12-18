import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { pgConnectionString } from "./url";

// A regular pg Pool over Neon's pooled connection string works on any Node
// host and supports transactions. One pool per process; reused across dev hot
// reloads.
const globalForDb = globalThis as unknown as { pgPool?: Pool };

function createDb() {
  const pool = globalForDb.pgPool ?? new Pool({ connectionString: pgConnectionString(process.env.DATABASE_URL), max: 10 });
  if (process.env.NODE_ENV !== "production") globalForDb.pgPool = pool;
  return drizzle(pool, { schema });
}

type Database = ReturnType<typeof createDb>;
let instance: Database | undefined;

/**
 * Created on first use, not on import: `next build` imports every route to
 * read its config, and hosts like Vercel may build without DATABASE_URL.
 */
export const db = new Proxy({} as Database, {
  get(_target, prop) {
    instance ??= createDb();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});

export * from "./schema";
