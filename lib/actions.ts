"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "./db";
import { seedDatabase } from "./db/seed-db";
import { activites, collaborateurs, entretiens, recommandations } from "./db/schema";
import {
  checklistFor,
  composeCollaborateur,
  type CollaborateurInput,
} from "./seed-data";
import { disponibiliteFor, fuseauFor } from "./constants";
import type {
  EntretienStatut,
  Priorite,
  RecoStatut,
} from "./types";

const DB_MISSING =
  "La base de données n'est pas configurée. Ajoutez DATABASE_URL (Neon) dans .env.local pour activer l'édition.";

function refresh() {
  revalidatePath("/", "layout");
}

export async function createCollaborateur(input: CollaborateurInput) {
  if (!db) throw new Error(DB_MISSING);
  const existing = await db.select({ ordre: collaborateurs.ordre }).from(collaborateurs);
  const nextOrdre =
    existing.reduce((max, r) => Math.max(max, r.ordre), 0) + 1;
  const profile = composeCollaborateur(input, nextOrdre - 1);
  await db.insert(collaborateurs).values({
    id: crypto.randomUUID(),
    ordre: nextOrdre,
    ...profile,
  });
  refresh();
}

export async function updateCollaborateur(
  id: string,
  patch: Partial<CollaborateurInput>,
) {
  if (!db) throw new Error(DB_MISSING);
  const [current] = await db
    .select()
    .from(collaborateurs)
    .where(eq(collaborateurs.id, id));
  if (!current) throw new Error("Collaborateur introuvable.");

  const merged = { ...current, ...patch };
  const fuseau = fuseauFor(merged.pays);
  await db
    .update(collaborateurs)
    .set({
      name: merged.name,
      fonction: merged.fonction,
      categorie: merged.categorie,
      pays: merged.pays,
      statut: merged.statut,
      onboarding: merged.onboarding,
      score: merged.score,
      workload: merged.workload,
      fuseau,
      disponibilite: disponibiliteFor(fuseau),
      checklist: checklistFor(merged.onboarding),
      initiales: merged.name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join(""),
    })
    .where(eq(collaborateurs.id, id));
  refresh();
}

export async function deleteCollaborateur(id: string) {
  if (!db) throw new Error(DB_MISSING);
  await db.delete(collaborateurs).where(eq(collaborateurs.id, id));
  refresh();
}

export async function updateRecommandation(
  id: string,
  patch: { statut?: RecoStatut; priorite?: Priorite },
) {
  if (!db) throw new Error(DB_MISSING);
  await db.update(recommandations).set(patch).where(eq(recommandations.id, id));
  refresh();
}

export async function updateEntretien(
  id: string,
  patch: { statut?: EntretienStatut; notes?: string },
) {
  if (!db) throw new Error(DB_MISSING);
  await db.update(entretiens).set(patch).where(eq(entretiens.id, id));
  refresh();
}

export async function addActivite(texte: string) {
  if (!db) throw new Error(DB_MISSING);
  const clean = texte.trim();
  if (!clean) return;
  await db.insert(activites).values({
    id: crypto.randomUUID(),
    texte: clean,
    type: "note",
    createdAt: new Date().toISOString(),
  });
  refresh();
}

export async function resetData() {
  if (!db) throw new Error(DB_MISSING);
  await seedDatabase(db);
  refresh();
}
