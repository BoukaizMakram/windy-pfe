# Enprico people

Plateforme RH & recherche pour **Enprico**, startup éducative 100 % à distance
(préparation TEF · TCF Canada · TCF France). Suivi international des collaborateurs :
intégration, disponibilités, qualité pédagogique, communication et entretiens PFE.

> Les personnes et métriques affichées sont **fictives** (prototype de fin d'études).
> La plateforme est néanmoins pleinement fonctionnelle : données persistées et éditables.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (design system dans `app/globals.css`)
- **GSAP** (`@gsap/react`) — compteurs, apparitions, barres animées, panneau latéral
- **Lucide** — icônes
- **Drizzle ORM** + **Neon Serverless Postgres**
- Server Components (lecture) + Server Actions (écriture)

## Démarrage rapide

```bash
npm install
npm run dev      # http://localhost:3000
```

Sans base de données, l'interface s'affiche entièrement en **lecture seule** grâce à un
jeu de données intégré (`lib/seed-data.ts`).

## Activer l'édition (Neon Postgres)

1. Créez un projet sur [neon.tech](https://neon.tech) (ou ajoutez l'intégration
   **Vercel Postgres**) et copiez la chaîne de connexion *pooled*.
2. Copiez `.env.example` vers `.env.local` et renseignez :
   ```
   DATABASE_URL="postgresql://…-pooler.…neon.tech/neondb?sslmode=require"
   ```
3. Créez les tables puis insérez les données :
   ```bash
   npm run db:push
   npm run db:seed
   npm run dev
   ```

Une fois connectée, la base permet : ajout / modification / suppression de collaborateurs,
changement de statut des recommandations et des entretiens, ajout d'activités, et
réinitialisation depuis **Paramètres**.

## Fonctionnalités éditables

| Section | Actions |
|---|---|
| Collaborateurs | Ajouter · modifier · supprimer · rechercher · filtrer · profil détaillé |
| Vue d'ensemble | Ajouter une activité (métriques recalculées en direct) |
| Entretiens PFE | Changer le statut · éditer la synthèse |
| Recommandations | Modifier priorité et statut |
| Paramètres | Réinitialiser le jeu de données |

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` / `npm run start` | Build & serveur de production |
| `npm run db:push` | Crée / met à jour le schéma sur Neon |
| `npm run db:seed` | Insère les 20 collaborateurs, 9 entretiens, 7 recommandations |

## Déploiement (Vercel)

1. Importez le dépôt sur Vercel.
2. Ajoutez la variable d'environnement `DATABASE_URL` (Neon).
3. Après le premier déploiement, exécutez une fois `npm run db:push` puis `npm run db:seed`
   contre la base Neon (localement avec la même `DATABASE_URL`, ou via un job).

## Structure

```
app/(dashboard)/        Pages (Vue d'ensemble, Collaborateurs, Recrutement, …)
components/             UI, layout, GSAP, composants par section
lib/                    types, données, accès DB, server actions, constantes
lib/db/                 schéma Drizzle, client Neon, routine de seed
scripts/seed.ts         Peuplement de la base
```
