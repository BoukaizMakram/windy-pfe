import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;

/**
 * Drizzle client bound to Neon. `null` when DATABASE_URL is not configured,
 * which lets the data-access layer fall back to the in-code seed (read-only).
 */
export const db = url ? drizzle(neon(url), { schema }) : null;

export type Database = ReturnType<typeof drizzle<typeof schema>>;

export const isDbConfigured = Boolean(url);
