import { asc, desc } from "drizzle-orm";
import { db } from "./db";
import { activites, collaborateurs, entretiens, recommandations } from "./db/schema";
import {
  ACTIVITES_SEED,
  COLLABORATEURS_SEED,
  ENTRETIENS_SEED,
  RECOMMANDATIONS_SEED,
} from "./seed-data";
import { CATEGORIE_LABEL, CATEGORIE_ORDER, COUNTRY_META } from "./constants";
import type {
  Activite,
  Collaborateur,
  Entretien,
  OverviewMetrics,
  Recommandation,
} from "./types";

export async function getCollaborateurs(): Promise<Collaborateur[]> {
  if (!db) return COLLABORATEURS_SEED;
  try {
    const rows = await db
      .select()
      .from(collaborateurs)
      .orderBy(asc(collaborateurs.ordre));
    return rows.length ? rows : COLLABORATEURS_SEED;
  } catch {
    return COLLABORATEURS_SEED;
  }
}

export async function getRecommandations(): Promise<Recommandation[]> {
  if (!db) return RECOMMANDATIONS_SEED;
  try {
    const rows = await db
      .select()
      .from(recommandations)
      .orderBy(asc(recommandations.ordre));
    return rows.length ? rows : RECOMMANDATIONS_SEED;
  } catch {
    return RECOMMANDATIONS_SEED;
  }
}

export async function getEntretiens(): Promise<Entretien[]> {
  if (!db) return ENTRETIENS_SEED;
  try {
    const rows = await db.select().from(entretiens).orderBy(asc(entretiens.code));
    return rows.length ? rows : ENTRETIENS_SEED;
  } catch {
    return ENTRETIENS_SEED;
  }
}

export async function getActivites(): Promise<Activite[]> {
  if (!db) return ACTIVITES_SEED;
  try {
    const rows = await db
      .select()
      .from(activites)
      .orderBy(desc(activites.createdAt));
    return rows.length ? rows : ACTIVITES_SEED;
  } catch {
    return ACTIVITES_SEED;
  }
}

/** Aggregate the overview numbers directly from the collaborateurs dataset. */
export function computeMetrics(list: Collaborateur[]): OverviewMetrics {
  const total = list.length || 1;
  const paysSet = new Set(list.map((c) => c.pays));
  const integrationDone = list.filter((c) => c.onboarding >= 100).length;
  const enFormation = list.filter((c) => c.statut === "En formation").length;
  const scoreSum = list.reduce((acc, c) => acc + c.score, 0);

  const parFonction = CATEGORIE_ORDER.map((categorie) => ({
    categorie,
    label: CATEGORIE_LABEL[categorie],
    count: list.filter((c) => c.categorie === categorie).length,
  })).filter((f) => f.count > 0);

  const parPays = Array.from(paysSet)
    .map((pays) => ({
      pays,
      code: COUNTRY_META[pays]?.code ?? "—",
      tint: COUNTRY_META[pays]?.tint ?? "#eeeeec",
      fuseau: COUNTRY_META[pays]?.fuseau ?? "UTC",
      count: list.filter((c) => c.pays === pays).length,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    total: list.length,
    paysCount: paysSet.size,
    integrationDone,
    integrationPct: Math.round((integrationDone / total) * 100),
    qualiteMoyenne: scoreSum / total,
    enFormation,
    parFonction,
    parPays,
  };
}

export async function getOverviewMetrics(): Promise<OverviewMetrics> {
  const list = await getCollaborateurs();
  return computeMetrics(list);
}
