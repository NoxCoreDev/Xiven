# Xiven Co., Ltd — portail officiel

- [x] Créer une page d’accueil institutionnelle avec proposition de valeur, présentation de Xiven et appels à l’action vers l’équipe et le recrutement.
- [x] Ajouter un système multilingue FR / EN avec sélecteur de langue accessible.
- [x] Présenter Xiven comme une entreprise technologique et communauté internationale fondée en octobre 2026.
- [x] Ajouter les sections mission, valeurs et expertises numériques.
- [x] Présenter les membres officiels : Noxcoredev (CEO), RenTech (Co-fondateur), JAMESMODZ pydev (CTO) et BlessDev Primeee (CPO).
- [x] Créer une page Recrutement dédiée pour développeurs, innovateurs et créateurs numériques.
- [x] Ajouter le pied de page institutionnel avec navigation rapide et liens SVG vers GitHub, YouTube et WhatsApp.
- [x] Implémenter une interface responsive en bleu marine, gris ardoise et bleu ciel avec micro-interactions discrètes.

## Réorganisation (décembre 2026)

- [x] Candidatures et messages de contact enregistrés en base (tables `applications`, `contactMessages`) + notification à l'équipe + anti-spam (honeypot, limite par IP).
- [x] Page `/admin` (réservée aux admins) pour suivre les candidatures et les messages.
- [x] Langue FR/EN partagée entre toutes les pages et mémorisée.
- [x] Nouvelles pages : `/team`, `/projects`, `/legal` ; formulaire sur `/contact`.
- [x] SEO : titre/description par page, canonical, `robots.txt`, `sitemap.xml`.
- [x] Nettoyage du code inutilisé du template.

### À faire par l'équipe
- [x] Plus de `db:push` : les tables se créent seules au premier envoi.
- [ ] Compléter `client/src/content/site.ts` (`legalInfo`) : siège, immatriculation, directeur de publication, hébergeur.
- [ ] Ajouter les projets réels dans `client/src/content/projects.ts`.
- [x] Domaine final xiven.org appliqué (og:image, robots.txt, sitemap.xml).
- [x] Libellés du formulaire de recrutement traduits en français (les valeurs enregistrées restent en anglais).

## Migration Vercel (décembre 2026)
- [x] Retrait de tout ce qui dépendait de Manus (connexion, admin, serveur Express, tRPC).
- [x] Candidatures et contact envoyés par e-mail (Resend) + copie en base MySQL.
- [x] Section 6 de l'accueil : une seule carte avec un bouton vers /recruitment.
- [x] Recrutement : 6 parcours (Développeur, Marketing, Investisseur, Produit & Création, Opérations & Finance, Communauté & Partenariats).
- [ ] Créer la clé Resend et renseigner les variables d'environnement sur Vercel.
- [ ] Vérifier xiven.org sur Resend pour envoyer depuis une adresse @xiven.org.
