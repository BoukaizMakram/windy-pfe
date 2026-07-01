import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../lib/db/schema";
import { seedDatabase } from "../lib/db/seed-db";

// Load env from .env.local first, then .env as a fallback.
config({ path: ".env.local" });
config();

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error(
      "\n✗ DATABASE_URL manquant. Copiez .env.example vers .env.local et renseignez la chaîne Neon.\n",
    );
    process.exit(1);
  }

  const database = drizzle(neon(url), { schema });
  console.log("→ Insertion des données de démonstration…");
  await seedDatabase(database);
  console.log("✓ Base de données peuplée avec succès (20 collaborateurs, 9 entretiens, 7 recommandations).\n");
  process.exit(0);
}

main().catch((err) => {
  console.error("✗ Échec du seed :", err);
  process.exit(1);
});
