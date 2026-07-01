import type { Config } from "drizzle-kit";
import { config } from "dotenv";

// Load the Neon connection string for `drizzle-kit push`.
config({ path: ".env.local" });
config();

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
} satisfies Config;
