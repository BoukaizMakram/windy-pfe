import type { Categorie } from "./types";

/** Country metadata used across the dashboard. */
export const COUNTRY_META: Record<
  string,
  { code: string; fuseau: string; tint: string }
> = {
  Maroc: { code: "MA", fuseau: "UTC+1", tint: "#f1e9e2" },
  Cameroun: { code: "CM", fuseau: "UTC+1", tint: "#e6eee8" },
  Inde: { code: "IN", fuseau: "UTC+5:30", tint: "#ece9f2" },
  Pakistan: { code: "PK", fuseau: "UTC+5", tint: "#e3eef0" },
};

export function codeFor(pays: string): string {
  return COUNTRY_META[pays]?.code ?? "—";
}

export function fuseauFor(pays: string): string {
  return COUNTRY_META[pays]?.fuseau ?? "UTC";
}

export function disponibiliteFor(fuseau: string): string {
  if (fuseau === "UTC+5:30") return "Lun–Ven, 12h30–21h (UTC+5:30)";
  if (fuseau === "UTC+5") return "Lun–Ven, 12h–20h (UTC+5)";
  return "Lun–Ven, 9h–18h (UTC+1)";
}

/** Soft neutral avatar backgrounds (no strong colours). */
export const AVATAR_BG = [
  "#ECEAE5",
  "#E8EDE9",
  "#ECEAF1",
  "#F1EBE6",
  "#E7ECEE",
  "#F0ECEA",
];

export const CATEGORIE_LABEL: Record<Categorie, string> = {
  enseignant: "Enseignants",
  ingenieur: "Ingénieurs logiciels",
  marketeur: "Marketeurs",
  monteur: "Monteurs vidéo",
  manager: "Manager",
  assistant: "Assistant",
};

/** Display order for the "Répartition par fonction" chart. */
export const CATEGORIE_ORDER: Categorie[] = [
  "enseignant",
  "ingenieur",
  "marketeur",
  "monteur",
  "manager",
  "assistant",
];

/** Constant not derivable from the collaborateurs dataset. */
export const RESPONSE_DELAY = "3h 12";

/** Team-health radial indicators (illustrative). */
export const TEAM_HEALTH = [
  { label: "Autonomie", value: 82 },
  { label: "Confiance", value: 88 },
  { label: "Clarté des objectifs", value: 79 },
  { label: "Communication", value: 74 },
  { label: "Motivation", value: 76 },
];

export const TEAM_HEALTH_NOTE =
  "Les collaborateurs apprécient l'autonomie, la reconnaissance et la flexibilité. Les principaux besoins concernent le soutien pendant les absences des managers, les fuseaux horaires et les jours fériés locaux.";

/** ─── Recrutement ─── */
export const RECRUITMENT_PIPELINE = [
  { label: "Candidatures reçues", value: 46 },
  { label: "Présélection", value: 18 },
  { label: "Entretien Google Meet", value: 11 },
  { label: "Réponse vidéo Hireflex", value: 8 },
  { label: "Intégrés", value: 5 },
  { label: "En période d'essai", value: 3 },
];

export const ONBOARDING_JOURNEY = [
  "Validation du profil",
  "Entretien vidéo",
  "Parcours Hireflex",
  "Réunion d'intégration Google Meet",
  "Remise des guidelines",
  "Première mission",
  "Feedback après 7 jours",
];

export const VIGILANCE_POINTS = [
  "Disponibilité flexible selon les étudiants",
  "Qualité de connexion Internet",
  "Compréhension des règles de communication",
  "Maîtrise des outils digitaux",
];

/** ─── Formation & qualité ─── */
export const FORMATION_METRICS = [
  { label: "Réunions de formation ce mois", value: "6" },
  { label: "Feedbacks qualité réalisés", value: "24" },
  { label: "Collaborateurs à accompagner", value: "3" },
  { label: "Satisfaction formation", value: "4,7 / 5" },
];

export const QUALITY_REVIEW = [
  { label: "Ponctualité", value: 92 },
  { label: "Préparation des cours", value: 88 },
  { label: "Clarté pédagogique", value: 90 },
  { label: "Respect des guidelines", value: 84 },
  { label: "Qualité du feedback étudiant", value: 87 },
  { label: "Communication avec l'administration", value: 81 },
];

export const GUIDELINES_TAGS = [
  "Ponctualité",
  "Cours préparés",
  "Caméra active",
  "Feedback structuré",
  "Confidentialité",
  "Respect du planning",
  "Signalement des problèmes",
];

/** ─── Communication ─── */
export const COMM_TOOLS = [
  { name: "Google Meet", desc: "Cours, réunions et formations" },
  { name: "Google Drive", desc: "Ressources et guidelines" },
  { name: "Gmail", desc: "Communications formelles" },
  { name: "Plateforme Enprico", desc: "Étudiants, tâches et demandes" },
  { name: "Hireflex", desc: "Intégration des collaborateurs" },
  { name: "Chatbot interne", desc: "Orientation et priorisation des demandes" },
  { name: "Vercel", desc: "Déploiement de la plateforme" },
];

export const DEMANDES = [
  { label: "Demande urgente liée à un étudiant", priorite: "Haute" as const },
  { label: "Modification de planning", priorite: "Moyenne" as const },
  { label: "Question de rémunération", priorite: "Moyenne" as const },
  { label: "Problème technique Google Meet", priorite: "Haute" as const },
];

export const COMM_WARNING =
  "Certaines demandes restent en attente lorsque le manager principal est indisponible. Un relais opérationnel et une base de connaissances sont recommandés.";

/** ─── Entretiens PFE ─── */
export const RESEARCH_THEMES = [
  "Comportement entrepreneurial",
  "Transformation digitale",
  "Autonomie",
  "Confiance",
  "Communication",
  "Clarté des objectifs",
  "Fuseaux horaires",
  "Multiculturalité",
  "Motivation",
  "Travail à distance",
];

export const INTERVIEW_DISCLAIMER =
  "Les entretiens affichés sont des données fictives. Ils doivent être remplacés ou validés par les réponses réelles avant toute utilisation académique.";

export const AVG_INTERVIEW_DURATION = "34 min";

/** ─── Analyse qualitative — propositions ─── */
export const PROPOSITIONS = [
  {
    code: "P1",
    label: "Tendance observée",
    titre:
      "Le comportement entrepreneurial du dirigeant contribue à la réussite de la GIRH à distance.",
    themes: [
      "Réactivité dans la prise de décision",
      "Adaptation des procédures",
      "Soutien aux collaborateurs",
      "Encouragement de l'autonomie",
    ],
  },
  {
    code: "P2",
    label: "À explorer",
    titre:
      "La transformation digitale contribue à la réussite de la GIRH à distance.",
    themes: [
      "Centralisation des données",
      "Réunions à distance",
      "Onboarding digital",
      "Suivi de la qualité",
      "Chatbot et priorisation des demandes",
    ],
  },
  {
    code: "P3",
    label: "À confirmer par entretiens",
    titre:
      "Les éléments contextuels influencent la réussite de la GIRH à distance.",
    themes: [
      "Fuseaux horaires",
      "Diversité culturelle",
      "Communication interculturelle",
      "Motivation",
      "Fêtes nationales et religieuses",
    ],
  },
];

/** Small honesty marker (fictional data — PFE prototype). */
export const DATA_NOTICE = "Données fictives · Prototype PFE";
