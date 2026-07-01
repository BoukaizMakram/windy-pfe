import type {
  Activite,
  Categorie,
  Collaborateur,
  Entretien,
  Recommandation,
  Statut,
  Workload,
} from "./types";
import {
  AVATAR_BG,
  ONBOARDING_JOURNEY,
  disponibiliteFor,
  fuseauFor,
} from "./constants";

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function buildChecklist(onboarding: number) {
  const done = Math.round((onboarding / 100) * ONBOARDING_JOURNEY.length);
  return ONBOARDING_JOURNEY.map((label, i) => ({ label, done: i < done }));
}

type RoleProfile = {
  outils: string[];
  competences: string[];
  feedback: string;
  defis: string;
  support: string;
};

const ROLE_PROFILE: Record<Categorie, RoleProfile> = {
  manager: {
    outils: ["Google Meet", "Google Drive", "Gmail", "Plateforme Enprico", "Chatbot interne"],
    competences: ["Coordination", "Leadership", "Prise de décision", "Gestion de crise"],
    feedback: "Excellente réactivité et vision d'ensemble de l'équipe.",
    defis: "Charge élevée pendant les absences et les pics de demandes.",
    support: "Mettre en place un relais opérationnel selon les fuseaux horaires.",
  },
  ingenieur: {
    outils: ["Vercel", "Plateforme Enprico", "Google Drive", "Gmail"],
    competences: ["Next.js", "TypeScript", "API", "Déploiement"],
    feedback: "Livraisons stables et bonne communication technique.",
    defis: "Coordination des priorités entre plusieurs demandes.",
    support: "Clarifier la feuille de route produit par trimestre.",
  },
  enseignant: {
    outils: ["Google Meet", "Google Drive", "Plateforme Enprico"],
    competences: ["TEF / TCF", "Expression orale", "Préparation", "Feedback structuré"],
    feedback: "Feedbacks pédagogiques clairs et bien structurés.",
    defis: "Gestion des absences d'étudiants de dernière minute.",
    support: "Automatiser les rappels de séance côté plateforme.",
  },
  assistant: {
    outils: ["Gmail", "Google Drive", "Plateforme Enprico", "Chatbot interne"],
    competences: ["Support", "Organisation", "Suivi des demandes", "Planning"],
    feedback: "Suivi rigoureux des demandes et bonne organisation.",
    defis: "Priorisation lorsque plusieurs demandes urgentes arrivent.",
    support: "Formaliser les niveaux d'urgence des demandes.",
  },
  marketeur: {
    outils: ["Google Drive", "Plateforme Enprico", "Gmail"],
    competences: ["Marketing digital", "Contenu", "Campagnes", "Réseaux sociaux"],
    feedback: "Campagnes créatives et régulières sur les canaux clés.",
    defis: "Alignement du calendrier de contenu avec les sessions.",
    support: "Partager un calendrier éditorial commun mensuel.",
  },
  monteur: {
    outils: ["Google Drive", "Plateforme Enprico"],
    competences: ["Montage", "Motion design", "Sous-titrage", "Sound design"],
    feedback: "Rendu visuel soigné et respect des délais de livraison.",
    defis: "Volume de rushes à traiter avant les lancements de campagne.",
    support: "Préparer des modèles de montage réutilisables.",
  },
};

type Seed = {
  name: string;
  fonction: string;
  categorie: Categorie;
  pays: string;
  statut: Statut;
  onboarding: number;
  score: number;
  workload: Workload;
  derniereActivite: string;
  over?: Partial<RoleProfile>;
};

const SEED: Seed[] = [
  {
    name: "Wiame Jawahir",
    fonction: "Manager / Coordination opérationnelle",
    categorie: "manager",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.9,
    workload: "Élevé",
    derniereActivite: "Il y a 40 min",
  },
  {
    name: "Youssef El Amrani",
    fonction: "Ingénieur logiciel",
    categorie: "ingenieur",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.8,
    workload: "Modéré",
    derniereActivite: "Il y a 2 h",
  },
  {
    name: "Amina Rahman",
    fonction: "Ingénieure logicielle",
    categorie: "ingenieur",
    pays: "Inde",
    statut: "Active",
    onboarding: 100,
    score: 4.7,
    workload: "Modéré",
    derniereActivite: "Il y a 3 h",
    over: {
      defis: "Décalage horaire avec l'équipe Maroc pour les réunions.",
      support: "Fixer un créneau commun hebdomadaire adapté aux fuseaux.",
    },
  },
  {
    name: "Mariam El Idrissi",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.7,
    workload: "Modéré",
    derniereActivite: "Il y a 1 h",
  },
  {
    name: "Imane Bensaid",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 5 h",
  },
  {
    name: "Sara Tazi",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.8,
    workload: "Faible",
    derniereActivite: "Hier",
  },
  {
    name: "Aya Benali",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 6 h",
  },
  {
    name: "Hajar Othmani",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.8,
    workload: "Modéré",
    derniereActivite: "Il y a 3 h",
  },
  {
    name: "Nadia Moukouri",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Cameroun",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 4 h",
  },
  {
    name: "Chantal Ngono",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Cameroun",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Faible",
    derniereActivite: "Hier",
  },
  {
    name: "Grace Nfor",
    fonction: "Enseignante TEF/TCF",
    categorie: "enseignant",
    pays: "Cameroun",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 7 h",
  },
  {
    name: "Priya Menon",
    fonction: "Enseignante de français",
    categorie: "enseignant",
    pays: "Inde",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 2 h",
  },
  {
    name: "Arjun Patel",
    fonction: "Enseignant de français",
    categorie: "enseignant",
    pays: "Inde",
    statut: "Active",
    onboarding: 100,
    score: 4.5,
    workload: "Modéré",
    derniereActivite: "Il y a 8 h",
  },
  {
    name: "Ananya Das",
    fonction: "Enseignante de français",
    categorie: "enseignant",
    pays: "Inde",
    statut: "En formation",
    onboarding: 80,
    score: 4.3,
    workload: "Faible",
    derniereActivite: "Il y a 1 j",
    over: {
      feedback: "Progression rapide ; à accompagner sur les guidelines.",
      defis: "Prise en main des outils et des règles de communication.",
      support: "Binôme de parrainage pendant les deux premières semaines.",
    },
  },
  {
    name: "Ayesha Khan",
    fonction: "Enseignante de français",
    categorie: "enseignant",
    pays: "Pakistan",
    statut: "En formation",
    onboarding: 55,
    score: 4.2,
    workload: "Faible",
    derniereActivite: "Il y a 2 j",
    over: {
      feedback: "Bon niveau pédagogique ; onboarding Hireflex en cours.",
      defis: "Fuseau horaire et finalisation du parcours d'intégration.",
      support: "Planifier la réunion d'intégration Google Meet cette semaine.",
    },
  },
  {
    name: "Leila Kammoun",
    fonction: "Assistante administrative",
    categorie: "assistant",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Élevé",
    derniereActivite: "Il y a 30 min",
  },
  {
    name: "Adam Berrada",
    fonction: "Marketeur digital",
    categorie: "marketeur",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 3 h",
  },
  {
    name: "Aisha Nfor",
    fonction: "Marketeuse digitale",
    categorie: "marketeur",
    pays: "Cameroun",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 5 h",
  },
  {
    name: "Rayan Alami",
    fonction: "Monteur vidéo",
    categorie: "monteur",
    pays: "Maroc",
    statut: "Active",
    onboarding: 100,
    score: 4.6,
    workload: "Modéré",
    derniereActivite: "Il y a 4 h",
  },
  {
    name: "Karan Shah",
    fonction: "Monteur vidéo",
    categorie: "monteur",
    pays: "Inde",
    statut: "En formation",
    onboarding: 60,
    score: 4.3,
    workload: "Faible",
    derniereActivite: "Il y a 1 j",
    over: {
      feedback: "Bon potentiel créatif ; formation aux guidelines en cours.",
      defis: "Maîtrise des modèles de montage et des délais de campagne.",
      support: "Fournir des modèles de montage et un premier brief cadré.",
    },
  },
];

export interface CollaborateurInput {
  name: string;
  fonction: string;
  categorie: Categorie;
  pays: string;
  statut: Statut;
  onboarding: number;
  score: number;
  workload: Workload;
  derniereActivite?: string;
}

/** Build a full collaborateur profile from the editable form fields. */
export function composeCollaborateur(
  input: CollaborateurInput,
  index = 0,
): Omit<Collaborateur, "id"> {
  const profile = ROLE_PROFILE[input.categorie];
  const fuseau = fuseauFor(input.pays);
  return {
    name: input.name,
    fonction: input.fonction,
    categorie: input.categorie,
    pays: input.pays,
    fuseau,
    statut: input.statut,
    onboarding: input.onboarding,
    score: input.score,
    derniereActivite: input.derniereActivite ?? "À l'instant",
    workload: input.workload,
    outils: profile.outils,
    competences: profile.competences,
    checklist: buildChecklist(input.onboarding),
    dernierFeedback: profile.feedback,
    disponibilite: disponibiliteFor(fuseau),
    defis: profile.defis,
    support: profile.support,
    initiales: initials(input.name),
    avatarBg: AVATAR_BG[index % AVATAR_BG.length],
  };
}

/** Recompute the onboarding checklist for a given percentage. */
export function checklistFor(onboarding: number) {
  return buildChecklist(onboarding);
}

export const COLLABORATEURS_SEED: Collaborateur[] = SEED.map((s, i) => {
  const profile = ROLE_PROFILE[s.categorie];
  const fuseau = fuseauFor(s.pays);
  return {
    id: `c${i + 1}`,
    name: s.name,
    fonction: s.fonction,
    categorie: s.categorie,
    pays: s.pays,
    fuseau,
    statut: s.statut,
    onboarding: s.onboarding,
    score: s.score,
    derniereActivite: s.derniereActivite,
    workload: s.workload,
    outils: profile.outils,
    competences: profile.competences,
    checklist: buildChecklist(s.onboarding),
    dernierFeedback: s.over?.feedback ?? profile.feedback,
    disponibilite: disponibiliteFor(fuseau),
    defis: s.over?.defis ?? profile.defis,
    support: s.over?.support ?? profile.support,
    initiales: initials(s.name),
    avatarBg: AVATAR_BG[i % AVATAR_BG.length],
  };
});

export const ENTRETIENS_SEED: Entretien[] = [
  {
    id: "e1",
    code: "P1",
    participant: "Wiame Jawahir",
    role: "Manager",
    statut: "Réalisé",
    duree: 42,
    themes: ["Comportement entrepreneurial", "Autonomie", "Clarté des objectifs"],
    notes:
      "Insiste sur la réactivité de décision et l'importance d'un relais pendant les absences.",
  },
  {
    id: "e2",
    code: "P2",
    participant: "Participant 2",
    role: "Ingénieur logiciel",
    statut: "Réalisé",
    duree: 33,
    themes: ["Transformation digitale", "Autonomie", "Travail à distance"],
    notes: "Valorise l'autonomie et la centralisation des données sur la plateforme.",
  },
  {
    id: "e3",
    code: "P3",
    participant: "Participant 3",
    role: "Ingénieure logicielle",
    statut: "Réalisé",
    duree: 31,
    themes: ["Fuseaux horaires", "Communication", "Transformation digitale"],
    notes: "Souligne le décalage horaire comme principal frein à la coordination.",
  },
  {
    id: "e4",
    code: "P4",
    participant: "Participant 4",
    role: "Enseignante TEF/TCF",
    statut: "Réalisé",
    duree: 36,
    themes: ["Confiance", "Clarté des objectifs", "Motivation"],
    notes: "Apprécie la reconnaissance et la flexibilité du planning.",
  },
  {
    id: "e5",
    code: "P5",
    participant: "Participant 5",
    role: "Enseignant de français",
    statut: "Réalisé",
    duree: 29,
    themes: ["Multiculturalité", "Communication", "Travail à distance"],
    notes: "Décrit une bonne intégration malgré la distance et les différences culturelles.",
  },
  {
    id: "e6",
    code: "P6",
    participant: "Participant 6",
    role: "Enseignante de français",
    statut: "Réalisé",
    duree: 34,
    themes: ["Motivation", "Autonomie", "Confiance"],
    notes: "Motivée par l'impact pédagogique et l'accompagnement de l'équipe.",
  },
  {
    id: "e7",
    code: "P7",
    participant: "Participant 7",
    role: "Assistante administrative",
    statut: "Réalisé",
    duree: 38,
    themes: ["Communication", "Clarté des objectifs", "Fuseaux horaires"],
    notes: "Recommande une formalisation des niveaux d'urgence des demandes.",
  },
  {
    id: "e8",
    code: "P8",
    participant: "Participant 8",
    role: "Marketeur digital",
    statut: "À valider",
    duree: 30,
    themes: ["Transformation digitale", "Autonomie", "Multiculturalité"],
    notes: "Entretien réalisé — synthèse à valider avant intégration à l'analyse.",
  },
  {
    id: "e9",
    code: "P9",
    participant: "Participant 9",
    role: "Monteur vidéo",
    statut: "À valider",
    duree: 27,
    themes: ["Travail à distance", "Motivation", "Communication"],
    notes: "Entretien réalisé — synthèse à valider avant intégration à l'analyse.",
  },
];

export const RECOMMANDATIONS_SEED: Recommandation[] = [
  {
    id: "r1",
    titre: "Mettre en place un relais manager selon les fuseaux horaires",
    priorite: "Haute",
    responsable: "Management",
    statut: "En cours",
    ordre: 1,
  },
  {
    id: "r2",
    titre: "Créer une base de connaissances interne",
    priorite: "Haute",
    responsable: "Équipe technique",
    statut: "Planifié",
    ordre: 2,
  },
  {
    id: "r3",
    titre: "Formaliser les niveaux d'urgence",
    priorite: "Haute",
    responsable: "Assistant & management",
    statut: "En cours",
    ordre: 3,
  },
  {
    id: "r4",
    titre: "Organiser une activité mensuelle de cohésion",
    priorite: "Moyenne",
    responsable: "Management",
    statut: "À lancer",
    ordre: 4,
  },
  {
    id: "r5",
    titre: "Prévoir un calendrier des fêtes locales et religieuses",
    priorite: "Moyenne",
    responsable: "RH",
    statut: "Planifié",
    ordre: 5,
  },
  {
    id: "r6",
    titre: "Développer des sessions de coaching gratuites",
    priorite: "Moyenne",
    responsable: "Management",
    statut: "À étudier",
    ordre: 6,
  },
  {
    id: "r7",
    titre: "Clarifier les objectifs par fonction",
    priorite: "Haute",
    responsable: "Management",
    statut: "En cours",
    ordre: 7,
  },
];

export const ACTIVITES_SEED: Activite[] = [
  { id: "a1", texte: "Mariam El Idrissi a finalisé son feedback étudiant", type: "feedback", createdAt: "2026-06-30T09:10:00.000Z" },
  { id: "a2", texte: "Ananya Das a complété 80% de son onboarding", type: "onboarding", createdAt: "2026-06-30T08:05:00.000Z" },
  { id: "a3", texte: "Une demande urgente a été transférée au manager", type: "alerte", createdAt: "2026-06-29T16:40:00.000Z" },
  { id: "a4", texte: "Karan Shah a livré une vidéo de campagne TEF", type: "livraison", createdAt: "2026-06-29T14:20:00.000Z" },
  { id: "a5", texte: "Nouvelle réunion de formation planifiée", type: "formation", createdAt: "2026-06-29T10:00:00.000Z" },
];
