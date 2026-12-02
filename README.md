# Xiven Co., Ltd — portail officiel

Site Vite + React, avec deux fonctions serverless Vercel (`api/apply.ts`, `api/contact.ts`).
Candidatures et messages de contact sont **envoyés par e-mail via Resend** et copiés dans une base MySQL (facultative).

## Déployer sur Vercel
1. Importer le dépôt GitHub dans Vercel (le réglage est lu dans `vercel.json`).
2. Ajouter les variables d'environnement (voir `.env.example`) : `RESEND_API_KEY`, `MAIL_TO`, `MAIL_FROM`, `DATABASE_URL`, `DATABASE_SSL`.
3. Déployer. Les tables MySQL se créent toutes seules au premier envoi.

## Resend
- Créer un compte sur resend.com et une clé API.
- Test : laisser `MAIL_FROM=Xiven <onboarding@resend.dev>` (n'envoie qu'à l'adresse du compte Resend).
- Production : vérifier le domaine xiven.org dans Resend (enregistrements DNS) puis utiliser par ex. `MAIL_FROM=Xiven <contact@xiven.org>`.

## Local
`pnpm install && pnpm dev` (le front seul ; les formulaires demandent `vercel dev` pour tester `/api`).
