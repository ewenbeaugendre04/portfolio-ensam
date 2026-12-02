# Portfolio — Pied prothétique pédiatrique (Arts et Métiers)

Site statique (HTML/CSS/JS), aucune installation nécessaire.

## Mettre en ligne avec GitHub Pages
1. Sur GitHub : **New repository** → nom par ex. `portfolio-pied-prothetique` → Public → Create.
2. **Add file → Upload files** : glisser `index.html`, `README.md` et le dossier `assets/`. Commit.
3. **Settings → Pages** → Source : *Deploy from a branch* → Branch `main` / `(root)` → Save.
4. Après 1–2 min, le site est en ligne : `https://<votre-pseudo>.github.io/portfolio-pied-prothetique/`

## Modifier le contenu
Tout le contenu est dans **`assets/data.js`** : équipe, étapes (statut `fait` / `en-cours` / `a-venir`),
état de l'art, matrice matériaux, courbe d'essai, itérations Abaqus.
Les images vont dans `assets/img/` (nommées `cdc.jpg`, `eda.jpg`, … selon l'id de l'étape).
