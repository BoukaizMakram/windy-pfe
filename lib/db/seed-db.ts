import type { Database } from "./index";
import { activites, collaborateurs, entretiens, recommandations } from "./schema";
import {
  ACTIVITES_SEED,
  COLLABORATEURS_SEED,
  ENTRETIENS_SEED,
  RECOMMANDATIONS_SEED,
} from "../seed-data";

/** Wipe and repopulate every table with the demonstration dataset. */
export async function seedDatabase(database: Database): Promise<void> {
  await database.delete(collaborateurs);
  await database.delete(recommandations);
  await database.delete(entretiens);
  await database.delete(activites);

  await database.insert(collaborateurs).values(
    COLLABORATEURS_SEED.map((c, i) => ({ ...c, ordre: i + 1 })),
  );
  await database.insert(recommandations).values(RECOMMANDATIONS_SEED);
  await database.insert(entretiens).values(ENTRETIENS_SEED);
  await database.insert(activites).values(ACTIVITES_SEED);
}
