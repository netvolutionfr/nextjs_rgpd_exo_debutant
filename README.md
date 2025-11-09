# Exercice débutant — Next.js + RGPD (atelier)
Objectif pédagogique (débutant) : écrire/compléter la route **Node.js** (`pages/api/submit.js`)
qui récupère les données d'un formulaire Next.js et envoie un email (avec **nodemailer**).
Le formulaire contient volontairement des **anti‑exemples RGPD** simples à repérer.

## Démarrage
1) Installer les dépendances :
   npm install
2) Démarrer en dev :
   npm run dev
3) Ouvrir http://localhost:3000

## Envoi d'email (optionnel mais recommandé)
- Renseigne `.env.local` à partir de `.env.example` (SMTP d'école/entreprise ou compte de test).
- Sans configuration SMTP, l'API **simule** l'envoi (console).

## Atelier (5 petites étapes)
1) Lire `pages/index.js` et repérer 2‑3 anti‑exemples RGPD (faciles).
2) Ouvrir `pages/api/submit.js` et compléter les **TODO 1 à 4** :
   - TODO 1 : valider les champs *strictement nécessaires*
   - TODO 2 : exiger le consentement explicite (non pré-coché… côté API on vérifie !)
   - TODO 3 : minimiser les données envoyées (exclure phone, birthdate, etc.)
   - TODO 4 : envoyer l'email (ou simuler si pas de SMTP)
3) Tester submit : voir le retour JSON et la console (serveur).
4) Bonus : corriger le front pour rendre la case **non pré-cochée** et retirer les champs inutiles.

## RGPD (rappels simples)
- **Minimisation** : ne collecter que ce qui est nécessaire (ici : email, éventuellement nom).
- **Consentement** : **non pré‑coché**, explicite, traçable (horodaté).
- **Transparence** : indiquer la finalité (newsletter), le retrait possible, lien vers la politique.
