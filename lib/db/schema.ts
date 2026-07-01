import { integer, jsonb, pgTable, real, text } from "drizzle-orm/pg-core";
import type {
  Categorie,
  ChecklistItem,
  EntretienStatut,
  Priorite,
  RecoStatut,
  Statut,
  Workload,
} from "../types";

export const collaborateurs = pgTable("collaborateurs", {
  id: text("id").primaryKey(),
  ordre: integer("ordre").notNull(),
  name: text("name").notNull(),
  fonction: text("fonction").notNull(),
  categorie: text("categorie").$type<Categorie>().notNull(),
  pays: text("pays").notNull(),
  fuseau: text("fuseau").notNull(),
  statut: text("statut").$type<Statut>().notNull(),
  onboarding: integer("onboarding").notNull(),
  score: real("score").notNull(),
  derniereActivite: text("derniere_activite").notNull(),
  workload: text("workload").$type<Workload>().notNull(),
  outils: jsonb("outils").$type<string[]>().notNull(),
  competences: jsonb("competences").$type<string[]>().notNull(),
  checklist: jsonb("checklist").$type<ChecklistItem[]>().notNull(),
  dernierFeedback: text("dernier_feedback").notNull(),
  disponibilite: text("disponibilite").notNull(),
  defis: text("defis").notNull(),
  support: text("support").notNull(),
  initiales: text("initiales").notNull(),
  avatarBg: text("avatar_bg").notNull(),
});

export const recommandations = pgTable("recommandations", {
  id: text("id").primaryKey(),
  titre: text("titre").notNull(),
  priorite: text("priorite").$type<Priorite>().notNull(),
  responsable: text("responsable").notNull(),
  statut: text("statut").$type<RecoStatut>().notNull(),
  ordre: integer("ordre").notNull(),
});

export const entretiens = pgTable("entretiens", {
  id: text("id").primaryKey(),
  code: text("code").notNull(),
  participant: text("participant").notNull(),
  role: text("role").notNull(),
  statut: text("statut").$type<EntretienStatut>().notNull(),
  duree: integer("duree").notNull(),
  themes: jsonb("themes").$type<string[]>().notNull(),
  notes: text("notes").notNull(),
});

export const activites = pgTable("activites", {
  id: text("id").primaryKey(),
  texte: text("texte").notNull(),
  type: text("type").notNull(),
  createdAt: text("created_at").notNull(),
});
