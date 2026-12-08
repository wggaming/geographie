# Le jeu des 13 régions de France

**Site en ligne : [geographie.wagramconseil.fr](https://geographie.wagramconseil.fr/)** · tous les jeux et simulateurs : [jeux.wagramconseil.fr/nos-jeux.html](https://jeux.wagramconseil.fr/nos-jeux.html) · [vote.wagramconseil.fr](https://vote.wagramconseil.fr/) · [frais.wagramconseil.fr](https://frais.wagramconseil.fr/) · [freelance.wagramconseil.fr](https://freelance.wagramconseil.fr/)

Site statique (GitHub Pages) servi sur https://geographie.wagramconseil.fr/ : un puzzle, un quiz et un mode découverte pour apprendre les 13 régions de France métropolitaine. Gratuit.

- `index.html` : le jeu complet (carte en SVG intégrée) et la page d'information.
- Contours : IGN Admin Express via [france-geojson](https://github.com/gregoiredavid/france-geojson), licence ouverte Etalab, simplifiés et projetés pour l'écran.
- `stats.js` : GoatCounter sans cookie (compte wggaming, chemins préfixés `/geographie`).
- `robots.txt`, `llms.txt`, `sitemap.xml`, clé IndexNow : comme les autres sites wagramconseil.fr.

## Jeux complets (payants)

- `france.html` + `js/france.js` : la carte de France complète (régions avec l'outre-mer, capitales, départements, numéros, préfectures, fleuves, montagnes, mers et pays voisins (points placés dans `js/france.js`, même projection que `outils/carte.py`) ; Découvrir, Quiz, Contrôle /20, Mes erreurs). Gratuit : Découvrir, quiz fleuves et montagnes.
- `region.html` + `js/region.js` (08/12/2026) : « Qui dirige la région ? », quiz QCM sur la leçon (conseil régional, préfet de région, commune / département / région / État, capitales régionales). Leçon gratuite, 3 parties de quiz gratuites par appareil (`wg-parties-region`), contrôle /20 et Mes erreurs avec le droit `geo` (GE- ou PA-). Test : `python3 -m http.server 8080` puis `node test/region.mjs` (relecture des textes + partie à 390 px).
- La frise d'histoire a déménagé sur histoire.wagramconseil.fr (dépôt wggaming/histoire) ; `frise.html` ne fait plus que rediriger.
- `js/commun.js` (identique dans wggaming/histoire) : code d'accès, offre et achat, profils (4 enfants), voix et sons. Prix affichés en tête de fichier. `jeux.css` : styles communs.
- `js/france-data.js` est généré par `outils/carte.py` (contours IGN via france-geojson, chefs-lieux Etalab `@etalab/decoupage-administratif`, fleuves Natural Earth).
- Paiement et codes : Worker Cloudflare `dictee-ia` (dépôt wggaming/dictee, actions `acheter_jeu`, `retour`, `verifier`). Codes GE- (carte, 4,99 €), FR- (frise, 4,99 €), PA- (Pass famille, 19,99 € : tout, y compris les photos de Ma dictée ; le code Tables Express part par mail via le script Google de tables-express).
- Tests : `node test/textes.test.js` (toutes les questions et textes lus : articles, du / des, est / sont, numéros ; préfectures et chefs-lieux contre une liste de référence), puis `python3 -m http.server 8080` puis `node test/france.mjs` (390 px, service de paiement simulé).


## Barre « Nos jeux » et prix discrets (02/12/2026)

- Une barre commune `<nav class="wg-jeux">` (Tables · Dictée · Géographie · Histoire) est collée en tête des pages des trois sites de jeux (jeux, dictee, geographie), avec son style juste après. Même code partout : si un jeu est ajouté, modifier la barre sur les trois dépôts.
- Consigne de Matthieu : pas de prix dans les accroches, titres ou boutons des pages ; le prix n'apparaît qu'à la fin des parties gratuites (écran d'offre), avec le lien vers le Pass famille (`https://geographie.wagramconseil.fr/france.html?offre=pass` ouvre directement l'offre Pass).
