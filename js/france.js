/* La carte de France complète : régions (avec l'outre-mer), capitales, départements, numéros, préfectures, fleuves, montagnes.
   Modes : Découvrir (gratuit), Quiz (gratuit pour les fleuves et les montagnes), Contrôle noté sur 20 et Mes erreurs (version complète). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', $ = function (s) { return document.querySelector(s); };
  var ART = { 'Île-de-France': "l'Île-de-France", 'Hauts-de-France': 'les Hauts-de-France', 'Grand Est': 'le Grand Est', 'Normandie': 'la Normandie', 'Bretagne': 'la Bretagne', 'Pays de la Loire': 'les Pays de la Loire', 'Centre-Val de Loire': 'le Centre-Val de Loire', 'Bourgogne-Franche-Comté': 'la Bourgogne-Franche-Comté', 'Nouvelle-Aquitaine': 'la Nouvelle-Aquitaine', 'Occitanie': "l'Occitanie", 'Auvergne-Rhône-Alpes': "l'Auvergne-Rhône-Alpes", "Provence-Alpes-Côte d'Azur": "la Provence-Alpes-Côte d'Azur", 'Corse': 'la Corse', 'Guadeloupe': 'la Guadeloupe', 'Martinique': 'la Martinique', 'Guyane': 'la Guyane', 'La Réunion': 'La Réunion', 'Mayotte': 'Mayotte', 'Seine': 'la Seine', 'Loire': 'la Loire', 'Garonne': 'la Garonne', 'Rhône': 'le Rhône', 'Rhin': 'le Rhin' };
  /* Articles des départements (relecture du 07/12/2026) : « Où est l'Ain ? », « préfecture des Landes », « ça, c'est le Nord ». */
  'Ain:l\'|Aisne:l\'|Allier:l\'|Alpes-de-Haute-Provence:les |Hautes-Alpes:les |Alpes-Maritimes:les |Ardèche:l\'|Ardennes:les |Ariège:l\'|Aube:l\'|Aude:l\'|Aveyron:l\'|Bouches-du-Rhône:les |Calvados:le |Cantal:le |Charente:la |Charente-Maritime:la |Cher:le |Corrèze:la |Côte-d\'Or:la |Côtes-d\'Armor:les |Creuse:la |Dordogne:la |Doubs:le |Drôme:la |Eure:l\'|Eure-et-Loir:l\'|Finistère:le |Corse-du-Sud:la |Haute-Corse:la |Gard:le |Haute-Garonne:la |Gers:le |Gironde:la |Hérault:l\'|Ille-et-Vilaine:l\'|Indre:l\'|Indre-et-Loire:l\'|Isère:l\'|Jura:le |Landes:les |Loir-et-Cher:le |Loire:la |Haute-Loire:la |Loire-Atlantique:la |Loiret:le |Lot:le |Lot-et-Garonne:le |Lozère:la |Maine-et-Loire:le |Manche:la |Marne:la |Haute-Marne:la |Mayenne:la |Meurthe-et-Moselle:la |Meuse:la |Morbihan:le |Moselle:la |Nièvre:la |Nord:le |Oise:l\'|Orne:l\'|Pas-de-Calais:le |Puy-de-Dôme:le |Pyrénées-Atlantiques:les |Hautes-Pyrénées:les |Pyrénées-Orientales:les |Bas-Rhin:le |Haut-Rhin:le |Rhône:le |Haute-Saône:la |Saône-et-Loire:la |Sarthe:la |Savoie:la |Haute-Savoie:la |Seine-Maritime:la |Seine-et-Marne:la |Yvelines:les |Deux-Sèvres:les |Somme:la |Tarn:le |Tarn-et-Garonne:le |Var:le |Vaucluse:le |Vendée:la |Vienne:la |Haute-Vienne:la |Vosges:les |Yonne:l\'|Territoire de Belfort:le |Essonne:l\'|Hauts-de-Seine:les |Seine-Saint-Denis:la |Val-de-Marne:le |Val-d\'Oise:le '.split('|').forEach(function (x) { var i = x.indexOf(':'), n = x.slice(0, i); if (!ART[n]) ART[n] = x.slice(i + 1) + n; }); // le Rhône et la Loire : déjà là (fleuves)
  var art = function (n) { return ART[n] || n; };
  var estSont = function (a) { return /^les /.test(a) ? 'sont' : 'est'; };                  // « Où sont les Hauts-de-France ? »
  var de = function (a) { return a.replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^(?!du |des )/, 'de '); }; // « capitale du Grand Est »
  var numVoix = function (n) { return /^\d{3}$/.test(n) ? n.split('').join(' ') : /^0\d$/.test(n) ? 'zéro ' + n.charAt(1) : n.replace(/^2([AB])$/, '2 $1'); }; // 75 → « soixante-quinze », 01 → « zéro un », 971 → « neuf sept un »
  var voix = function (t) { return t.replace(/ · /g, ', '); };
  var regNom = {}; FR.regs.forEach(function (r) { regNom[r.c] = r.n; });
  var deps = FR.deps.slice().sort(function (a, b) { return a.c.localeCompare(b.c); });

  /* Mers, océan et pays voisins (06/12) : points placés avec la même projection que outils/carte.py */
  var VOISINS = (function () {
    var W = FR.W, H = FR.H, LAT0 = 46.6, K = Math.cos(LAT0 * Math.PI / 180), L0 = -5.3, L1 = 9.7, B0 = 41.25, B1 = 51.2, S = Math.min((W - 140) / ((L1 - L0) * K), (H - 20) / (B1 - B0)), ox = W - 10 - (L1 - L0) * K * S, oy = 10;
    var P = function (lon, lat) { return [Math.round((ox + (lon - L0) * K * S) * 10) / 10, Math.round((oy + (B1 - lat) * S) * 10) / 10]; };
    return [['la Manche', 'mer', -2.2, 50.05, 'la mer entre la France et le Royaume-Uni'], ['la mer du Nord', 'mer', 2.35, 51.12, 'la mer au nord, près de Dunkerque'], ['l\'océan Atlantique', 'mer', -3.6, 46.0, 'l\'océan à l\'ouest'], ['la mer Méditerranée', 'mer', 5.0, 42.6, 'la mer au sud, près de Marseille et de la Corse'],
      ['la Belgique', 'pays', 4.5, 50.55, 'pays voisin au nord'], ['le Luxembourg', 'pays', 6.1, 49.8, 'petit pays voisin au nord-est'], ['l\'Allemagne', 'pays', 8.7, 49.3, 'pays voisin à l\'est, de l\'autre côté du Rhin'], ['la Suisse', 'pays', 7.7, 46.85, 'pays voisin à l\'est, dans les Alpes'], ['l\'Italie', 'pays', 8.3, 44.7, 'pays voisin au sud-est'], ['l\'Espagne', 'pays', -1.4, 42.45, 'pays voisin au sud, de l\'autre côté des Pyrénées'], ['l\'Andorre', 'pays', 1.55, 42.52, 'tout petit pays dans les Pyrénées'], ['le Royaume-Uni', 'pays', -1.1, 51.05, 'pays voisin de l\'autre côté de la Manche']]
      .map(function (v) { var p = P(v[2], v[3]); return { n: v[0], t: v[1], x: p[0], y: p[1], d: v[4] }; });
  })();
  /* Chaque couche : ses éléments (clé, nom affiché, question, texte lu en découverte). */
  var COUCHES = {
    regions: { nom: 'Régions', libre: false, tour: 18, items: FR.regs.map(function (r) { return { k: r.c, n: r.n, q: 'Touche <b>' + art(r.n) + '</b>.', v: 'Où ' + estSont(art(r.n)) + ' ' + art(r.n) + ' ?', a: art(r.n), info: r.n + ' · capitale : ' + r.cap, x: r.lx, y: r.ly }; }) },
    capitales: { nom: 'Capitales', libre: false, tour: 18, items: FR.caps.map(function (c) { return { k: c.n, n: c.n, q: 'Où est <b>' + c.n + '</b> ?', v: 'Où est ' + c.n + ' ?', a: c.n, info: c.n + ', capitale ' + de(art(regNom[c.r])), x: c.x, y: c.y - 9 }; }) },
    departements: { nom: 'Départements', libre: false, tour: 15, items: deps.map(function (d) { return { k: d.c, n: d.n, q: 'Touche le département ' + de(art(d.n)).replace(/^(de |du |des )(.*)$/, '$1<b>$2</b>') + '.', v: 'Où est le département ' + de(art(d.n)) + ' ?', a: art(d.n), info: d.n + ' (' + d.c + ') · préfecture : ' + d.pref, x: d.lx, y: d.ly }; }) },
    numeros: { nom: 'Numéros', libre: false, tour: 15, items: deps.map(function (d) { var num = d.c.replace(/^2([AB])$/, '2$1'); return { k: d.c, n: num + ' : ' + d.n, q: 'Touche le département n° <b>' + num + '</b>.', v: 'Où est le département numéro ' + numVoix(num) + ' ?', a: 'le ' + num + ' (' + art(d.n) + ')', info: num + ' : ' + d.n, x: d.lx, y: d.ly, lab: num }; }) },
    prefectures: { nom: 'Préfectures', libre: false, tour: 15, items: deps.map(function (d) { return { k: d.c, n: d.n + ' (' + d.pref + ')', q: 'Quel département a pour préfecture <b>' + d.pref + '</b> ? Touche-le.', v: 'Quel département a pour préfecture ' + d.pref + ' ?', a: art(d.n) + ' (' + d.pref + ')', info: d.pref + ', préfecture ' + de(art(d.n)), x: d.lx, y: d.ly, lab: d.pref }; }) },
    fleuves: { nom: 'Fleuves', libre: true, tour: 5, items: FR.rivers.map(function (r) { return { k: r.n, n: r.n, q: 'Touche <b>' + art(r.n) + '</b>.', v: 'Où est ' + art(r.n) + ' ?', a: art(r.n), info: cap1(art(r.n)), x: r.lx, y: r.ly - 8 }; }) },
    montagnes: { nom: 'Montagnes', libre: true, tour: 6, items: FR.massifs.map(function (m) { return { k: m.n, n: cap1(m.n), q: 'Touche <b>' + m.n + '</b>.', v: 'Où ' + estSont(m.n) + ' ' + m.n + ' ?', a: m.n, info: cap1(m.n), x: m.x, y: m.y - 16 }; }) },
    voisins: { nom: 'Mers et pays voisins', libre: false, tour: 8, items: VOISINS.map(function (v) { return { k: v.n, n: cap1(v.n), q: 'Touche <b>' + v.n + '</b>.', v: 'Où est ' + v.n + ' ?', a: v.n, info: cap1(v.n) + ' : ' + v.d, x: v.x, y: v.y - 16 }; }) }
  };
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  Object.keys(COUCHES).forEach(function (c) { var o = COUCHES[c]; o.by = {}; o.items.forEach(function (i) { o.by[i.k] = i; }); });
  var DEP = { departements: 1, numeros: 1, prefectures: 1 };
  var OK = ['Bravo !', 'Super !', 'Génial !', 'Parfait !', 'Bien joué !', 'Excellent !'];

  var S = { couche: 'fleuves', mode: 'quiz' }, svg = $('#carte'), els = {}, noms = false;
  var premium = WG.droit('geo');

  /* ---------- dessin ---------- */
  function el(tag, a, p) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function construire() {
    svg.setAttribute('viewBox', '0 0 ' + FR.W + ' ' + FR.H);
    el('rect', { x: 0, y: 0, width: FR.W, height: FR.H, fill: 'transparent', 'data-fond': 1 }, svg);
    var gB = el('g', {}, svg);
    FR.insets.forEach(function (b) { el('rect', { class: 'box', x: b.x, y: b.y, width: b.w, height: b.h, rx: 10 }, gB); el('text', { class: 'boxt', x: b.x + 6, y: b.y + 13 }, gB).textContent = b.n; });
    var I = FR.idf; el('rect', { class: 'box', x: I.x, y: I.y, width: I.w, height: I.h, rx: 10 }, gB); el('text', { class: 'boxt', x: I.x + 6, y: I.y + 13 }, gB).textContent = 'Paris et autour (zoom)';
    els.deps = el('g', {}, svg); els.depEl = {};
    FR.deps.forEach(function (d) { var p = el('path', { class: 'dep', d: d.d, 'data-k': d.c }, els.deps); (els.depEl[d.c] = els.depEl[d.c] || []).push(p); });
    I.deps.forEach(function (d) { var p = el('path', { class: 'dep', d: d.d, 'data-k': d.c }, els.deps); els.depEl[d.c].push(p); });
    els.zones = el('g', {}, svg); els.zoneEl = {};
    FR.regs.forEach(function (r) { els.zoneEl[r.c] = [el('path', { class: 'zone', d: r.d, 'data-k': r.c }, els.zones)]; });
    els.regs = el('g', {}, svg);
    FR.regs.forEach(function (r) { if (!r.drom) el('path', { class: 'reg', d: r.d }, els.regs); });
    els.rivers = el('g', {}, svg); els.rivEl = {};
    FR.rivers.forEach(function (r) { var v = el('path', { class: 'river', d: r.d }, els.rivers), h = el('path', { class: 'rhit', d: r.d, 'data-k': r.n }, els.rivers); els.rivEl[r.n] = [v, h]; });
    els.mts = el('g', {}, svg); els.mtEl = {};
    FR.massifs.forEach(function (m) {
      var g = el('g', { class: 'mt', transform: 'translate(' + m.x + ' ' + m.y + ')', 'data-k': m.n }, els.mts);
      el('path', { d: 'M-15 7L-6 -9L1 2L6 -5L15 7Z' }, g); el('circle', { r: 20, 'data-k': m.n }, g); els.mtEl[m.n] = [g];
    });
    els.vois = el('g', {}, svg); els.voisEl = {};
    VOISINS.forEach(function (v) {
      var g = el('g', { class: 'mt vs ' + v.t, transform: 'translate(' + v.x + ' ' + v.y + ')', 'data-k': v.n }, els.vois);
      el('path', { d: v.t === 'mer' ? 'M-14 0q3.5 -6 7 0t7 0t7 0M-14 6q3.5 -6 7 0t7 0t7 0' : 'M-4 -10V9M-4 -10H11L7 -5L11 0H-4', style: v.t === 'mer' ? 'fill:none;stroke:#1f6fd6;stroke-width:2.5' : 'fill:#ef476f;stroke:#23264a;stroke-width:1.5' }, g); el('circle', { r: 20, 'data-k': v.n }, g); els.voisEl[v.n] = [g];
    });
    els.caps = el('g', {}, svg); els.capEl = {};
    FR.caps.forEach(function (c) { var g = el('g', { class: 'cap', 'data-k': c.n }, els.caps); el('circle', { class: 'd', cx: c.x, cy: c.y, r: 5 }, g); el('circle', { class: 'h', cx: c.x, cy: c.y, r: 13, 'data-k': c.n }, g); els.capEl[c.n] = [g]; });
    els.labs = el('g', {}, svg);
    svg.addEventListener('click', toucher);
  }
  function elements(couche, k) { return (DEP[couche] ? els.depEl : couche === 'regions' ? els.zoneEl : couche === 'fleuves' ? els.rivEl : couche === 'montagnes' ? els.mtEl : couche === 'voisins' ? els.voisEl : els.capEl)[k] || []; }
  function afficherCouche(c) {
    var d = !!DEP[c];
    els.zones.style.display = c === 'regions' ? '' : 'none';
    els.rivers.style.display = c === 'fleuves' ? '' : 'none';
    els.mts.style.display = c === 'montagnes' ? '' : 'none';
    els.vois.style.display = c === 'voisins' ? '' : 'none';
    els.caps.style.display = c === 'capitales' ? '' : 'none';
    els.regs.style.display = c === 'regions' ? 'none' : '';
    els.deps.querySelectorAll('.dep').forEach(function (p) { p.classList.toggle('hit', d); p.style.pointerEvents = d ? '' : 'none'; });
    els.zones.querySelectorAll('.zone').forEach(function (p) { p.classList.add('hit'); });
  }
  function nettoyer() { svg.querySelectorAll('.done,.bad,.show').forEach(function (e) { e.classList.remove('done', 'bad', 'show'); }); els.labs.innerHTML = ''; }
  function marquer(couche, k, cls, on) { elements(couche, k).forEach(function (e) { e.classList.toggle(cls, on !== false); }); }
  function etiquette(it, couche, garder) {
    if (!garder) els.labs.innerHTML = '';
    var t = it.lab || (DEP[couche] ? it.n : it.n), fs = DEP[couche] ? (it.lab ? 11 : 10) : 14;
    var demi = String(t).length * fs * .29 + 3, x = Math.min(FR.W - demi, Math.max(demi, it.x));
    var e = el('text', { class: 'lab', x: x, y: it.y + 4, 'font-size': fs }, els.labs); e.textContent = t;
    if (!garder) setTimeout(function () { if (e.parentNode && !noms) e.remove(); }, 2600);
  }
  function tousLesNoms() {
    els.labs.innerHTML = '';
    if (!noms) return;
    COUCHES[S.couche].items.forEach(function (it) { if (S.couche === 'departements') etiquette({ x: it.x, y: it.y, n: it.k, lab: it.k }, 'numeros', true); else etiquette(it, S.couche, true); });
  }

  /* ---------- toucher ---------- */
  function pt(e) { var m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
  function proche(couche, k, p, r) {
    var L = elements(couche, k);
    for (var i = 0; i < L.length; i++) {
      var e = L[i]; if (e.tagName !== 'path' || !e.isPointInFill) continue;
      for (var a = 0; a < 8; a++) { var q = svg.createSVGPoint(); q.x = p.x + r * Math.cos(a * Math.PI / 4); q.y = p.y + r * Math.sin(a * Math.PI / 4); try { if (e.isPointInFill(q)) return true; } catch (x) {} }
    }
    return false;
  }
  function toucher(e) {
    if (S.bloque) return;
    var cible = e.target.closest ? e.target.closest('[data-k]') : null, k = cible ? cible.getAttribute('data-k') : null;
    var c = S.couche, C = COUCHES[c];
    if (S.mode === 'decouvrir') {
      if (!k || !C.by[k]) return;
      var it = C.by[k]; nettoyer(); marquer(c, k, 'show'); setTimeout(function () { marquer(c, k, 'show', false); }, 1200);
      if (noms) tousLesNoms(); else etiquette(it, c);
      say(WG.esc(it.info)); WG.dire(voix(it.info)); return;
    }
    var q = S.q[S.i]; if (!q) return;
    var juste = k === q.k || (DEP[c] && proche(c, q.k, pt(e), 7));
    if (juste) return reussi(q);
    if (!k && !S.controle) return; // à côté de la carte : on ignore
    rate(q, k);
  }
  function reussi(q) {
    var n = S.essais[S.i] || 0, c = q.c;
    marquer(c, q.k, 'show', false); marquer(c, q.k, 'done');
    if (S.controle) { if (!S.vu) S.points++; }
    else { S.etoiles += n === 0 ? 3 : n === 1 ? 2 : 1; }
    if (S.mode === 'erreurs' && n === 0) oublierErreur(c, q.k);
    WG.ok(); var b = OK[Math.floor(Math.random() * OK.length)]; say(b + ' ' + WG.esc(cap1(COUCHES[c].by[q.k].n)) + '.');
    etiquette(COUCHES[c].by[q.k], c);
    S.bloque = true; setTimeout(function () { S.bloque = false; suivante(); }, 900);
  }
  function rate(q, k) {
    var c = q.c, C = COUCHES[c];
    S.essais[S.i] = (S.essais[S.i] || 0) + 1;
    if (S.essais[S.i] === 1) noterErreur(c, q.k);
    WG.non();
    if (k && C.by[k]) { marquer(c, k, 'bad'); setTimeout(function () { marquer(c, k, 'bad', false); }, 700); }
    var vu = k && C.by[k] ? 'Non, ça, c\'est ' + WG.esc(C.by[k].a) + '. ' : 'Non. ';
    if (S.controle) {
      S.fautes.push(C.by[q.k].n + (k && C.by[k] ? ' (tu as touché ' + C.by[k].a + ')' : ''));
      S.vu = true; marquer(c, q.k, 'show'); say(vu + 'La bonne réponse clignote.');
      S.bloque = true; setTimeout(function () { S.bloque = false; marquer(c, q.k, 'show', false); suivante(); }, 1700); return;
    }
    if (S.essais[S.i] >= 2) { marquer(c, q.k, 'show'); say(vu + 'C\'est ici, regarde : touche-le pour continuer.'); }
    else say(vu + 'Essaie encore !');
  }

  /* ---------- départ ---------- */
  /* Le gros bouton « Jouer » (24/12, accord de Matthieu) : d'abord la première carte jamais jouée, puis celles qui n'ont pas toutes
     leurs étoiles, puis une au hasard ; jamais une carte verrouillée. Si plusieurs cartes sont cochées, il joue ces cartes-là. */
  var ORDRE = ['fleuves', 'montagnes', 'regions', 'capitales', 'voisins', 'departements', 'numeros', 'prefectures'];
  function prochaine() {
    var c = (WG.store.get('france-couches', null) || []).filter(function (x) { return COUCHES[x] && libre(x, 'quiz'); });
    if (c.length > 1) return { l: c, nom: 'Mes ' + c.length + ' cartes cochées' };
    var b = WG.data('france').best || {}, dispo = ORDRE.filter(function (x) { return libre(x, 'quiz'); });
    var x = dispo.filter(function (k) { return b[k] == null; })[0] || dispo.filter(function (k) { return b[k] < COUCHES[k].tour * 3; })[0] || WG.shuffle(dispo)[0];
    return { l: [x], nom: COUCHES[x].nom };
  }
  /* page gardée en mémoire par le navigateur, sans le bouton du 24/12 : on l'ajoute, sinon la carte restait vide et sans réponse */
  function depart() {
    var d = $('#depart'); if (d) return d;
    d = document.createElement('div'); d.className = 'depart'; d.id = 'depart'; d.hidden = true;
    d.innerHTML = '<button class="btn main jouer" type="button" id="vite">▶ Jouer<small></small></button>';
    $('.board').insertBefore(d, $('#fin')); return d;
  }
  function accueil() {
    depart(); var n = prochaine();
    nettoyer(); S.q = null; S.bloque = true; S.mode = 'quiz'; S.couche = n.l[0]; afficherCouche(S.couche);
    document.querySelectorAll('#couches .chip, #modes button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    $('#couches').classList.remove('multi'); var r = $('#couches'), pu = r.querySelector('[data-c="' + S.couche + '"]'); r.scrollLeft = pu.offsetLeft - r.offsetLeft - (r.clientWidth - pu.offsetWidth) / 2; $('#couches-aide').hidden = true; $('#noms').hidden = true; $('#fin').hidden = true;
    $('.game').classList.add('accueil'); $('#depart').hidden = false; $('#vite small').textContent = n.nom;
    compteur(''); say('Touche <b>Jouer</b>, ou choisis une carte.');
    $('#vite').onclick = function () { WG.track('jouer-vite'); WG.store.set('france-couches', n.l); S.mode = 'quiz'; partie(); };
  }

  /* ---------- parties ---------- */
  function say(h) { $('#q').innerHTML = h; }
  function libre(couche, mode) { return premium || (mode === 'decouvrir') || (mode === 'quiz' && COUCHES[couche].libre); }
  /* Cartes à cocher (demande de Matthieu 08/12 : « cocher plusieurs choses, enlever juste les capitales ») :
     en Quiz, Contrôle et Mes erreurs, on coche une ou plusieurs cartes (retenu sur l'appareil) ; Découvrir montre une carte à la fois. */
  var NOMS_C = Object.keys(COUCHES);
  function coches() {
    var c = (WG.store.get('france-couches', null) || (S.mode === 'controle' || S.mode === 'erreurs' ? NOMS_C : [S.couche])).filter(function (x) { return COUCHES[x] && (premium || COUCHES[x].libre); });
    return c.length ? NOMS_C.filter(function (x) { return c.indexOf(x) >= 0; }) : [premium ? S.couche : 'fleuves'];
  }
  function basculer(c) {
    var l = coches(), i = l.indexOf(c);
    if (i >= 0) { if (l.length === 1) { say('Garde au moins une carte cochée.'); return; } l.splice(i, 1); } else l.push(c);
    WG.store.set('france-couches', l); WG.track('carte-couche-' + (i >= 0 ? 'sans-' : 'avec-') + c);
    partie();
  }
  /* n questions réparties entre les cartes cochées, au prorata des poids */
  function repartir(l, n, poids) {
    var tot = 0, dispo = 0, pris = 0; l.forEach(function (c) { tot += poids[c] || 3; dispo += COUCHES[c].items.length; });
    n = Math.min(n, dispo);
    var t = l.map(function (c) { var k = Math.min(COUCHES[c].items.length, Math.floor(n * (poids[c] || 3) / tot)); pris += k; return [c, k]; });
    for (var j = 0, garde = 0; pris < n && garde < 500; j = (j + 1) % t.length, garde++) if (t[j][1] < COUCHES[t[j][0]].items.length) { t[j][1]++; pris++; }
    return WG.shuffle([].concat.apply([], t.map(function (x) { return WG.shuffle(COUCHES[x[0]].items).slice(0, x[1]).map(function (it) { return { c: x[0], k: it.k }; }); })));
  }
  function partie() {
    $('.game').classList.remove('accueil'); depart().hidden = true;
    nettoyer(); $('#fin').hidden = true; S.bloque = false;
    var c = S.couche, C = COUCHES[c], multi = S.mode !== 'decouvrir', l = coches();
    document.querySelectorAll('#couches .chip').forEach(function (b) { b.setAttribute('aria-pressed', multi ? l.indexOf(b.dataset.c) >= 0 : b.dataset.c === c); });
    $('#couches').classList.toggle('multi', multi); $('#couches-aide').hidden = !multi;
    /* sur téléphone, les puces tiennent sur une rangée : la puce choisie reste visible (22/12) */
    var rg = $('#couches'), pr = rg.querySelector('[aria-pressed=true]');
    if (pr && (pr.offsetLeft - rg.offsetLeft < rg.scrollLeft || pr.offsetLeft - rg.offsetLeft + pr.offsetWidth > rg.scrollLeft + rg.clientWidth)) rg.scrollLeft = pr.offsetLeft - rg.offsetLeft - (rg.clientWidth - pr.offsetWidth) / 2;
    document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === S.mode); });
    $('#noms').hidden = S.mode !== 'decouvrir';
    if (window.WGA) WGA.depart();
    S.controle = S.mode === 'controle'; S.essais = {}; S.etoiles = 0; S.points = 0; S.fautes = []; S.i = -1;
    if (S.mode === 'decouvrir') { afficherCouche(c); tousLesNoms(); compteur(''); say('Touche la carte pour découvrir les noms. Le bouton <b>Noms</b> les montre tous.'); return; }
    if (S.mode === 'quiz') S.q = l.length === 1 ? WG.shuffle(COUCHES[l[0]].items).slice(0, COUCHES[l[0]].tour).map(function (it) { return { c: l[0], k: it.k }; }) : repartir(l, 20, {});
    else if (S.mode === 'controle') {
      /* 20 questions sur les cartes cochées (toutes cochées : 3 régions, 3 capitales, 3 départements, 2 numéros, 2 préfectures, 3 fleuves, 4 montagnes…) */
      S.q = repartir(l, 20, { regions: 3, capitales: 3, departements: 3, numeros: 2, prefectures: 2, fleuves: 3, montagnes: 4, voisins: 3 });
    } else {
      var E = WG.data('france').erreurs;
      S.q = WG.shuffle(Object.keys(E).map(function (x) { var p = x.split('|'); return { c: p[0], k: p[1] }; }).filter(function (q) { return COUCHES[q.c] && COUCHES[q.c].by[q.k] && l.indexOf(q.c) >= 0; })).slice(0, 15);
      if (!S.q.length) { afficherCouche(c); compteur(''); say('Aucune erreur à réviser 🎉 Fais un <b>contrôle</b> pour vérifier que tout est su.'); return; }
    }
    suivante();
  }
  function compteur(t) { $('#compte').textContent = t; }
  function suivante() {
    S.i++; S.vu = false;
    var q = S.q[S.i];
    if (!q) return fin();
    if (q.c !== S.couche || S.i === 0) { S.couche = q.c; afficherCouche(q.c); nettoyer(); if (S.mode === 'quiz') marquerFaits(); }
    var it = COUCHES[q.c].by[q.k];
    compteur((S.i + 1) + ' / ' + S.q.length);
    say((coches().length > 1 ? '<span class="petit">' + COUCHES[q.c].nom + ' · </span>' : '') + it.q);
    WG.dire(it.v);
  }
  function marquerFaits() { for (var j = 0; j < S.i; j++) marquer(S.q[j].c, S.q[j].k, 'done'); }
  function fin() {
    var d = WG.data('france'), h, corps, f = $('#fin'), album = '';
    if (S.controle) {
      var note = Math.round(S.points * 20 / S.q.length); d.notes = (d.notes || []).concat([{ n: note, t: Date.now() }]).slice(-10); WG.save('france', d);
      WG.track('controle-fin');
      h = WG.mention(note); corps = '<div class="note">' + note + ' / 20</div><p>' + WG.esc(WG.nomProfil()) + ', voici ta note du contrôle.</p>' + (S.fautes.length ? '<p><b>À revoir :</b></p><ul class="fautes">' + S.fautes.map(function (x) { return '<li>' + WG.esc(x) + '</li>'; }).join('') + '</ul>' : '<p>Aucune faute !</p>');
      if (note >= 15) WG.confettis();
    } else if (S.mode === 'erreurs') {
      h = 'Révision finie !'; corps = '<p>Il reste ' + Object.keys(WG.data('france').erreurs).length + ' erreur(s) à revoir. Une erreur disparaît quand tu la trouves du premier coup.</p>';
    } else {
      var lc = coches(), max = S.q.length * 3, cle = lc.length === 1 ? lc[0] : lc.join('+'); d.best = d.best || {}; var nouveau = S.etoiles > (d.best[cle] || 0); if (nouveau) d.best[cle] = S.etoiles; WG.save('france', d);
      WG.track('quiz-fin-' + cle);
      h = S.etoiles === max ? 'Parfait !' : S.etoiles >= max * .7 ? 'Superbe !' : 'Bravo !';
      corps = '<div class="note">★ ' + S.etoiles + ' / ' + max + '</div><p>' + lc.map(function (x) { return COUCHES[x].nom; }).join(' + ') + (nouveau ? ' · nouveau record !' : ' · record : ' + d.best[cle]) + '</p>';
      if (window.WGA && lc.length === 1) album = WGA.fin(lc[0], S.etoiles, max, S.q.length); /* autocollant et badge éclair : une seule carte à la fois */
      if (S.etoiles >= max * .7) WG.confettis();
    }
    WG.gagne();
    f.innerHTML = '<div class="card"><h2>' + h + '</h2>' + corps + album + '<div id="wg-serie"></div><div class="go"><button class="btn main" type="button" id="encore">Rejouer</button>' + (S.mode !== 'controle' ? '<button class="btn" type="button" id="vers-ctrl">Contrôle noté</button>' : '<button class="btn" type="button" id="vers-err">Mes erreurs</button>') + '</div><div class="go" style="margin-top:10px">' + (premium ? '' : '<button class="btn gold" type="button" id="fin-offre">🔓 Toute la carte</button>') + '<button class="btn" type="button" id="defi">📲 Défier un copain</button></div>' + (premium ? '' : '<p class="petit" style="margin:8px 0 0">Régions, 101 départements, préfectures, contrôle noté.</p>') + '</div>';
    f.hidden = false;
    $('#encore').onclick = partie;
    $('#defi').onclick = function () { var u = 'https://geographie.wagramconseil.fr/france.html?utm_source=partage&utm_medium=defi&utm_campaign=carte', t = 'Je m\'entraîne sur la carte de France : fleuves, montagnes, régions. Tu me bats ?'; if (window.track) track('defi-carte'); if (navigator.share) navigator.share({ title: 'La carte de France', text: t, url: u }).catch(function () {}); else window.open('https://wa.me/?text=' + encodeURIComponent(t + ' ' + u), '_blank', 'noopener'); };
    var fo = $('#fin-offre'); if (fo) fo.onclick = function () { WG.track('fin-vers-offre'); WG.offre('geo', 'Bravo ! Passe à la carte de France complète'); };
    if (album) WGA.brancherFin(f, majEtoiles); else if (window.WGSerie) WGSerie.fin($('#wg-serie')); /* série de jours 🔥 : dans l'album (js/fidelite.js) ou js/serie.js */
    var vc = $('#vers-ctrl'); if (vc) vc.onclick = function () { choisirMode('controle'); };
    var ve = $('#vers-err'); if (ve) ve.onclick = function () { choisirMode('erreurs'); };
    majEtoiles();
  }
  function noterErreur(c, k) { var d = WG.data('france'); var x = c + '|' + k; d.erreurs[x] = Math.min(3, (d.erreurs[x] || 0) + 1); WG.save('france', d); }
  function oublierErreur(c, k) { var d = WG.data('france'); var x = c + '|' + k; if (d.erreurs[x]) { d.erreurs[x]--; if (d.erreurs[x] <= 0) delete d.erreurs[x]; WG.save('france', d); } }
  function majEtoiles() {
    var b = WG.data('france').best || {}, n = 0; for (var k in b) n += b[k];
    $('#etoiles').textContent = window.WGA ? WGA.total() : n; $('#profil').textContent = '👤 ' + WG.nomProfil();
    if (window.WGA) WGA.ligne($('header .top'), lancerAlbum); /* 📒 Mon album · 🐾 · ⚡ · 🔥 (js/album.js), comme les jeux de matières */
  }
  /* un jeu choisi dans l'album : le quiz de cette carte */
  function lancerAlbum(id) {
    if (!COUCHES[id]) return false;
    if (!libre(id, 'quiz')) { WG.offre('geo', 'Le quiz « ' + COUCHES[id].nom + ' » fait partie de la version complète'); return true; }
    WG.store.set('france-couches', [id]); S.couche = id; S.mode = 'quiz'; partie(); return true;
  }

  /* ---------- choix ---------- */
  function choisirCouche(c) {
    if (S.mode !== 'decouvrir') {
      if (!premium && !COUCHES[c].libre) return WG.offre('geo', 'Le quiz « ' + COUCHES[c].nom + ' » fait partie de la version complète');
      if (!S.q) { WG.store.set('france-couches', [c]); S.couche = c; return partie(); } // écran de départ : on joue cette carte seule
      return basculer(c);
    }
    S.couche = c;
    if (!libre(c, S.mode)) { S.mode = 'decouvrir'; WG.offre('geo', 'Le quiz « ' + COUCHES[c].nom + ' » fait partie de la version complète'); }
    partie();
  }
  function choisirMode(m) {
    if ((m === 'controle' || m === 'erreurs') && !premium) return WG.offre('geo', m === 'controle' ? 'Le contrôle sur carte muette, noté sur 20' : 'La révision de tes erreurs');
    if (m === 'quiz' && S.mode === 'decouvrir' && coches().indexOf(S.couche) < 0 && libre(S.couche, 'quiz')) WG.store.set('france-couches', [S.couche]);
    if (m === 'quiz' && !coches().some(function (x) { return libre(x, 'quiz'); })) { WG.offre('geo', 'Le quiz « ' + COUCHES[S.couche].nom + ' » fait partie de la version complète'); return; }
    S.mode = m; partie();
  }

  function init() {
    construire();
    var cc = $('#couches');
    Object.keys(COUCHES).forEach(function (c) { var b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.dataset.c = c; b.innerHTML = COUCHES[c].nom + (premium || COUCHES[c].libre ? '' : '<span class="lock" aria-label="version complète">🔒</span>'); b.onclick = function () { choisirCouche(c); }; cc.appendChild(b); });
    document.querySelectorAll('#modes button').forEach(function (b) { if (!premium && (b.dataset.m === 'controle' || b.dataset.m === 'erreurs')) b.insertAdjacentHTML('beforeend', '<span class="lock">🔒</span>'); b.onclick = function () { choisirMode(b.dataset.m); }; });
    $('#redire').onclick = function () { var q = S.q && S.q[S.i]; if (q && S.mode !== 'decouvrir') WG.dire(COUCHES[q.c].by[q.k].v); };
    $('#noms').onclick = function () { noms = !noms; this.setAttribute('aria-pressed', noms); tousLesNoms(); };
    var son = $('#son'); son.setAttribute('aria-pressed', WG.son()); son.onclick = function () { WG.setSon(!WG.son()); son.setAttribute('aria-pressed', WG.son()); };
    $('#profil').onclick = function () { WG.profilsUI('geo', function () { majEtoiles(); accueil(); }); };
    document.querySelectorAll('[data-offre]').forEach(function (b) { b.onclick = function () { WG.offre('geo'); }; });
    document.querySelectorAll('.si-gratuit').forEach(function (e) { e.hidden = premium; });
    if (premium) { S.couche = 'regions'; }
    var direct = false, h = location.hash.slice(1); if (COUCHES[h]) { direct = true; S.couche = h; if (!libre(h, 'quiz')) S.mode = 'decouvrir'; else WG.store.set('france-couches', [h]); }
    if (window.WGA) { var db = WG.data('france').best || {}; Object.keys(COUCHES).forEach(function (c) { if (db[c]) WGA.reprendre(c, db[c], COUCHES[c].tour * 3); }); }
    majEtoiles(); if (direct) partie(); else accueil(); WG.initAchat('geo');
  }
  window.__carte = { etat: function () { return S; }, couches: COUCHES, elements: elements }; // pour les tests automatiques
  init();
})();
