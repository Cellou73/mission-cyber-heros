# Mission Secrète — Parcours interactif (GitHub Pages)

## Vue d'ensemble
Ce projet est un jeu / parcours en 10 étapes (stage1.html → stage10.html) suivi d'une page finale `finish.html`.

Caractéristiques :
- Accès séquentiel obligatoire : impossible d'aller à une étape sans avoir validé la précédente.
- Chronomètre de mission : le temps total est mesuré à partir du début (appui sur **Démarrer la mission** ou ouverture de `stage1.html`) jusqu'à la page finale (`finish.html`).
- Page récap finale : liste des étapes, badges (✅/❌) et temps total.
- Thème : **Mission Secrète** (sombre, style néon).
- Compatible GitHub Pages : site static réservable en uploadant les fichiers.

## Fichiers
- `index.html` – page d'accueil et démarrage.
- `stage1.html` → `stage10.html` – pages d'étapes.
- `finish.html` – récapitulatif final.
- `style.css` – styles (thème sombre).
- `script.js` – logique côté client (localStorage): verrouillage, chronomètre, protection d'accès.
- `README.md` – ce fichier.

## Fonctionnement technique
- Le projet est entièrement côté client (JavaScript + localStorage). Aucun back-end requis.
- **Début de la mission** : en cliquant sur *Démarrer la mission*, `mission_start_time` est enregistré (timestamp ms) et `unlocked_stage_1` est mis.
- **Validation d'une étape** : sur chaque `stageX.html`, appuyer sur *Valider cette étape* définit `unlocked_stage_X` dans `localStorage`.
- **Accès aux pages** : chaque page vérifie que la précédente est validée, sinon elle redirige vers `index.html`.
- **Finish** : `finish.html` vérifie que `unlocked_stage_10` existe, affiche les badges et calcule le temps total à partir de `mission_start_time`.

## Personnalisation / déploiement
- Pour GitHub Pages : créez un dépôt, ajoutez ces fichiers à la branche `gh-pages` ou `main` (selon votre configuration), activez Pages dans les paramètres.
- Vous pouvez adapter les messages, ajouter énigmes à chaque étape, ou remplacer le bouton *Valider* par un formulaire/énigme.

## Remarques
- Les QR codes doivent pointer vers `stage1.html`, `stage2.html`, … `finish.html`. Les QR codes existants restent valides.
- Pas d'animation de confettis (choix demandé).
