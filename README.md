# BugTrace

SaaS de suivi de bugs pour équipes produit — MVP multi-tenant.

## Stack

- **Next.js** (App Router) + TypeScript + Tailwind
- **Auth.js** (credentials email / mot de passe)
- **Prisma 7** + SQLite (`better-sqlite3`)

## Démarrage

```bash
npm install
npx prisma db push
npm run db:seed   # optionnel : demo@bugtrace.app / demo1234
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Fonctionnalités MVP

- Landing + tarifs
- Inscription (crée un workspace + projet de démarrage)
- Connexion / déconnexion
- Tableau de bord, projets, bugs (CRUD statut / priorité)

## Variables d’environnement

Copiez `.env.example` vers `.env` et ajustez `AUTH_SECRET` en production.
