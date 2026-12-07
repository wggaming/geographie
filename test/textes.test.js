// Relecture « zéro faute » de la carte (07/12/2026) : questions, textes lus par la voix et données (préfectures, chefs-lieux).
// node test/textes.test.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const dir = path.join(__dirname, '..');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// france.js chargé avec un faux navigateur minimal, pour lire toutes les questions
const faux = () => new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => '' : p === 'classList' ? { add() {}, remove() {}, toggle() {}, contains() { return false; } } : faux(), apply: () => faux(), set: () => true });
const ctx = { console, Math, JSON, Object, Array, String, Number, setTimeout() {}, location: { hash: '', search: '' }, history: { replaceState() {} }, localStorage: { getItem() { return null; }, setItem() {} }, navigator: {} };
ctx.window = ctx; ctx.document = faux(); ctx.WG = faux();
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'js/france-data.js'), 'utf8').replace('const FR=', 'var FR='), ctx);
const src = fs.readFileSync(path.join(dir, 'js/france.js'), 'utf8');
ok(/Object\.keys\(COUCHES\)\.forEach/.test(src), 'COUCHES introuvable');
try { vm.runInContext(src.replace(/Object\.keys\(COUCHES\)\.forEach/, 'window.__C = COUCHES; Object.keys(COUCHES).forEach'), ctx); } catch (e) { if (!ctx.__C) throw e; }
const C = ctx.__C, FR = ctx.FR;

Object.keys(C).forEach(c => C[c].items.forEach(it => {
  const textes = [it.q.replace(/<\/?b>/g, ''), it.v, it.info, it.a];
  textes.forEach(t => {
    ok(typeof t === 'string' && t.length, c + ' : texte vide');
    ok(!/\b(de|à) (le|les)\b/.test(t), 'contraction oubliée (du, des, au, aux) : ' + t);
    ok(!/Où est les\b|Où sont (le|la|l')\b/.test(t), 'accord est / sont : ' + t);
    ok(!/  |\s[,.]/.test(t), 'espace en trop : ' + t);
    ok(!/ (La|Le|Les|L') (?!Réunion|Puy|Mans|Roche|Rochelle)/.test(t.replace(/^\S+ /, '')), 'majuscule au milieu de la phrase : ' + t);
  });
  ok(/^(le|la|les|l'|Paris$|Mayotte$|La Réunion$|le \d)|^[A-ZÉ]/.test(it.a), 'article manquant : ' + it.a);
  if (c === 'departements' || c === 'prefectures') ok(/^(le |la |les |l')/.test(it.a) || /^(Paris|Mayotte|La Réunion)\b/.test(it.a), 'département sans article : ' + it.a);
  if (c === 'numeros') ok(/numéro (9 7 \d|zéro [1-9]|[1-9]\d|2 [AB]) \?$/.test(it.v), 'numéro mal lu (75 → « soixante-quinze », 01 → « zéro un », 971 → « neuf sept un ») : ' + it.v);
}));

// données : préfectures et chefs-lieux de région (référence : découpage administratif en vigueur)
const PREF = '01 Bourg-en-Bresse|02 Laon|03 Moulins|04 Digne-les-Bains|05 Gap|06 Nice|07 Privas|08 Charleville-Mézières|09 Foix|10 Troyes|11 Carcassonne|12 Rodez|13 Marseille|14 Caen|15 Aurillac|16 Angoulême|17 La Rochelle|18 Bourges|19 Tulle|21 Dijon|22 Saint-Brieuc|23 Guéret|24 Périgueux|25 Besançon|26 Valence|27 Évreux|28 Chartres|29 Quimper|2A Ajaccio|2B Bastia|30 Nîmes|31 Toulouse|32 Auch|33 Bordeaux|34 Montpellier|35 Rennes|36 Châteauroux|37 Tours|38 Grenoble|39 Lons-le-Saunier|40 Mont-de-Marsan|41 Blois|42 Saint-Étienne|43 Le Puy-en-Velay|44 Nantes|45 Orléans|46 Cahors|47 Agen|48 Mende|49 Angers|50 Saint-Lô|51 Châlons-en-Champagne|52 Chaumont|53 Laval|54 Nancy|55 Bar-le-Duc|56 Vannes|57 Metz|58 Nevers|59 Lille|60 Beauvais|61 Alençon|62 Arras|63 Clermont-Ferrand|64 Pau|65 Tarbes|66 Perpignan|67 Strasbourg|68 Colmar|69 Lyon|70 Vesoul|71 Mâcon|72 Le Mans|73 Chambéry|74 Annecy|75 Paris|76 Rouen|77 Melun|78 Versailles|79 Niort|80 Amiens|81 Albi|82 Montauban|83 Toulon|84 Avignon|85 La Roche-sur-Yon|86 Poitiers|87 Limoges|88 Épinal|89 Auxerre|90 Belfort|91 Évry-Courcouronnes|92 Nanterre|93 Bobigny|94 Créteil|95 Pontoise|971 Basse-Terre|972 Fort-de-France|973 Cayenne|974 Saint-Denis|976 Mamoudzou'
  .split('|').map(x => x.split(/ (.*)/));
ok(FR.deps.length === 101 && PREF.length === 101, '101 départements');
PREF.forEach(([c, p]) => { const d = FR.deps.find(x => x.c === c); ok(d && d.pref === p, 'préfecture du ' + c + ' : ' + (d && d.pref) + ' au lieu de ' + p); });
const CL = { 'Île-de-France': 'Paris', 'Centre-Val de Loire': 'Orléans', 'Bourgogne-Franche-Comté': 'Dijon', 'Normandie': 'Rouen', 'Hauts-de-France': 'Lille', 'Grand Est': 'Strasbourg', 'Pays de la Loire': 'Nantes', 'Bretagne': 'Rennes', 'Nouvelle-Aquitaine': 'Bordeaux', 'Occitanie': 'Toulouse', 'Auvergne-Rhône-Alpes': 'Lyon', "Provence-Alpes-Côte d'Azur": 'Marseille', 'Corse': 'Ajaccio', 'Guadeloupe': 'Basse-Terre', 'Martinique': 'Fort-de-France', 'Guyane': 'Cayenne', 'La Réunion': 'Saint-Denis', 'Mayotte': 'Mamoudzou' };
ok(FR.regs.length === 18, '18 régions');
FR.regs.forEach(r => ok(CL[r.n] === r.cap, 'chef-lieu de ' + r.n + ' : ' + r.cap));
// nombre de départements par région (tableau de la page des 13 régions)
const page = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
FR.regs.filter(r => !r.drom).forEach(r => {
  const nb = FR.deps.filter(d => d.r === r.c).length;
  const m = page.match(new RegExp('<td>(?:<span[^>]*></span>)?' + r.n.replace(/'/g, '(?:\'|&#39;|’)') + '</td><td>[^<]*</td><td>(\\d+)</td>'));
  ok(m, 'ligne du tableau absente : ' + r.n);
  if (m) ok(+m[1] === nb, 'départements de ' + r.n + ' : ' + m[1] + ' au lieu de ' + nb);
});
ok(['Seine', 'Loire', 'Garonne', 'Rhône', 'Rhin'].every(f => FR.rivers.some(r => r.n === f)), 'les 5 fleuves');
console.log('textes OK', n, 'vérifications');
