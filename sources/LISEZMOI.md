# Exportations chinoises vers le Kirghizistan

Graphique du Grand Continent (FR, ES, IT), Svelte 4 + Vite, fichier HTML unique.

- Données : UN Comtrade (déclarations de la Chine et du Kirghizistan), dollars courants, extraction du 2 décembre 2026. Série complète dans `donnees/`.
- Compilation : `npm install`, puis `VITE_LANGUE=fr npx vite build` (idem `es`, `it`) → `dist-<langue>/index.html`.
- `?t=0.5` fige l'animation à mi-parcours (contrôle visuel).
