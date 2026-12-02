# Exportations chinoises vers le Kirghizistan

Graphique du Grand Continent (FR, ES, IT), Svelte 4 + Vite, fichier HTML unique.

- Données : UN Comtrade (déclarations de la Chine et du Kirghizistan), dollars courants, extraction du 2 décembre 2026. Série complète dans `donnees/`.
- Compilation : `npm install`, puis `VITE_LANGUE=fr npx vite build` (idem `es`, `it`) → `dist-<langue>/index.html`.
- `?t=0.5` fige l'animation à mi-parcours (contrôle visuel).

## Second graphique : croissance cumulée 2021-2025 (dossier `croissance/`)

- Données : FMI, Perspectives de l'économie mondiale, croissance du PIB réel (NGDP_RPCH, édition d'octobre 2026, API SDMX IMF.RES:WEO, pleine précision), cumul 2022-2025, pays de plus d'un million d'habitants en 2025 (population FMI, LP) ; extraction du 2 décembre 2026.
- Pages : `croissance/index.html` (FR), `croissance/es.html`, `croissance/it.html` ; sources dans `croissance/sources/`.
