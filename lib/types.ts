export type Categorie =
  | "enseignant"
  | "ingenieur"
  | "marketeur"
  | "monteur"
  | "manager"
  | "assistant";

export type Statut = "Active" | "En formation";
export type Workload = "Faible" | "Modéré" | "Élevé";

export interface ChecklistItem {
  label: string;
  done: boolean;
}

export interface Collaborateur {
  id: string;
  name: string;
  fonction: string;
  categorie: Categorie;
  pays: string;
  fuseau: string;
  statut: Statut;
  onboarding: number;
  score: number;
  derniereActivite: string;
  workload: Workload;
  outils: string[];
  competences: string[];
  checklist: ChecklistItem[];
  dernierFeedback: string;
  disponibilite: string;
  defis: string;
  support: string;
  initiales: string;
  avatarBg: string;
}

export type Priorite = "Haute" | "Moyenne";
export type RecoStatut =
  | "En cours"
  | "Planifié"
  | "À lancer"
  | "À étudier"
  | "Terminé";

export interface Recommandation {
  id: string;
  titre: string;
  priorite: Priorite;
  responsable: string;
  statut: RecoStatut;
  ordre: number;
}

export type EntretienStatut = "Prévu" | "Réalisé" | "À valider";

export interface Entretien {
  id: string;
  code: string;
  participant: string;
  role: string;
  statut: EntretienStatut;
  duree: number;
  themes: string[];
  notes: string;
}

export interface Activite {
  id: string;
  texte: string;
  type: string;
  createdAt: string;
}

/** Aggregated numbers derived from the collaborateurs dataset. */
export interface OverviewMetrics {
  total: number;
  paysCount: number;
  integrationPct: number;
  integrationDone: number;
  qualiteMoyenne: number;
  enFormation: number;
  parFonction: { categorie: Categorie; label: string; count: number }[];
  parPays: {
    pays: string;
    code: string;
    tint: string;
    fuseau: string;
    count: number;
  }[];
}
