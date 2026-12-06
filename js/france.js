/* La carte de France complète : régions (avec l'outre-mer), capitales, départements, numéros, préfectures, fleuves, montagnes.
   Modes : Découvrir (gratuit), Quiz (gratuit pour les fleuves et les montagnes), Contrôle noté sur 20 et Mes erreurs (version complète). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', $ = function (s) { return document.querySelector(s); };
  var ART = { 'Île-de-France': "l'Île-de-France", 'Hauts-de-France': 'les Hauts-de-France', 'Grand Est': 'le Grand Est', 'Normandie': 'la Normandie', 'Bretagne': 'la Bretagne', 'Pays de la Loire': 'les Pays de la Loire', 'Centre-Val de Loire': 'le Centre-Val de Loire', 'Bourgogne-Franche-Comté': 'la Bourgogne-Franche-Comté', 'Nouvelle-Aquitaine': 'la Nouvelle-Aquitaine', 'Occitanie': "l'Occitanie", 'Auvergne-Rhône-Alpes': "l'Auvergne-Rhône-Alpes", "Provence-Alpes-Côte d'Azur": "la Provence-Alpes-Côte d'Azur", 'Corse': 'la Corse', 'Guadeloupe': 'la Guadeloupe', 'Martinique': 'la Martinique', 'Guyane': 'la Guyane', 'La Réunion': 'La Réunion', 'Mayotte': 'Mayotte', 'Seine': 'la Seine', 'Loire': 'la Loire', 'Garonne': 'la Garonne', 'Rhône': 'le Rhône', 'Rhin': 'le Rhin' };
  var art = function (n) { return ART[n] || n; };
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
    regions: { nom: 'Régions', libre: false, tour: 18, items: FR.regs.map(function (r) { return { k: r.c, n: r.n, q: 'Touche <b>' + art(r.n) + '</b>.', v: 'Où est ' + art(r.n) + ' ?', info: r.n + ' · capitale : ' + r.cap, x: r.lx, y: r.ly }; }) },
    capitales: { nom: 'Capitales', libre: false, tour: 18, items: FR.caps.map(function (c) { return { k: c.n, n: c.n, q: 'Où est <b>' + c.n + '</b> ?', v: 'Où est ' + c.n + ' ?', info: c.n + ', capitale de ' + art(regNom[c.r]), x: c.x, y: c.y - 9 }; }) },
    departements: { nom: 'Départements', libre: false, tour: 15, items: deps.map(function (d) { return { k: d.c, n: d.n, q: 'Touche le département <b>' + d.n + '</b>.', v: 'Où est le département ' + d.n + ' ?', info: d.n + ' (' + d.c + ') · préfecture : ' + d.pref, x: d.lx, y: d.ly }; }) },
    numeros: { nom: 'Numéros', libre: false, tour: 15, items: deps.map(function (d) { var num = d.c.replace(/^2([AB])$/, '2$1'); return { k: d.c, n: num + ' : ' + d.n, q: 'Touche le département n° <b>' + num + '</b>.', v: 'Où est le département numéro ' + num.split('').join(' ') + ' ?', info: num + ' : ' + d.n, x: d.lx, y: d.ly, lab: num }; }) },
    prefectures: { nom: 'Préfectures', libre: false, tour: 15, items: deps.map(function (d) { return { k: d.c, n: d.n + ' (' + d.pref + ')', q: 'Quel département a pour préfecture <b>' + d.pref + '</b> ? Touche-le.', v: 'Quel département a pour préfecture ' + d.pref + ' ?', info: d.pref + ', préfecture : ' + d.n, x: d.lx, y: d.ly, lab: d.pref }; }) },
    fleuves: { nom: 'Fleuves', libre: true, tour: 5, items: FR.rivers.map(function (r) { return { k: r.n, n: r.n, q: 'Touche <b>' + art(r.n) + '</b>.', v: 'Où est ' + art(r.n) + ' ?', info: cap1(art(r.n)), x: r.lx, y: r.ly - 8 }; }) },
    montagnes: { nom: 'Montagnes', libre: true, tour: 6, items: FR.massifs.map(function (m) { return { k: m.n, n: cap1(m.n), q: 'Touche <b>' + m.n + '</b>.', v: 'Où sont ' + m.n + ' ?', info: cap1(m.n), x: m.x, y: m.y - 16 }; }) },
    voisins: { nom: 'Mers et pays voisins', libre: false, tour: 8, items: VOISINS.map(function (v) { return { k: v.n, n: cap1(v.n), q: 'Touche <b>' + v.n + '</b>.', v: 'Où est ' + v.n + ' ?', info: cap1(v.n) + ' : ' + v.d, x: v.x, y: v.y - 16 }; }) }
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
      say(WG.esc(it.info)); WG.dire(it.info); return;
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
    var vu = k && C.by[k] ? 'Non, ça c\'est ' + WG.esc(art(C.by[k].n)) + '. ' : 'Non. ';
    if (S.controle) {
      S.fautes.push(C.by[q.k].n + (k && C.by[k] ? ' (tu as touché ' + C.by[k].n + ')' : ''));
      S.vu = true; marquer(c, q.k, 'show'); say(vu + 'La bonne réponse clignote.');
      S.bloque = true; setTimeout(function () { S.bloque = false; marquer(c, q.k, 'show', false); suivante(); }, 1700); return;
    }
    if (S.essais[S.i] >= 2) { marquer(c, q.k, 'show'); say(vu + 'C\'est ici, regarde : touche-le pour continuer.'); }
    else say(vu + 'Essaie encore !');
  }

  /* ---------- parties ---------- */
  function say(h) { $('#q').innerHTML = h; }
  function libre(couche, mode) { return premium || (mode === 'decouvrir') || (mode === 'quiz' && COUCHES[couche].libre); }
  function partie() {
    nettoyer(); $('#fin').hidden = true; S.bloque = false;
    var c = S.couche, C = COUCHES[c];
    document.querySelectorAll('#couches .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === c && S.mode !== 'controle' && S.mode !== 'erreurs'); });
    document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === S.mode); });
    $('#noms').hidden = S.mode !== 'decouvrir';
    S.controle = S.mode === 'controle'; S.essais = {}; S.etoiles = 0; S.points = 0; S.fautes = []; S.i = -1;
    if (S.mode === 'decouvrir') { afficherCouche(c); tousLesNoms(); compteur(''); say('Touche la carte pour découvrir les noms. Le bouton <b>Noms</b> les montre tous.'); return; }
    if (S.mode === 'quiz') S.q = WG.shuffle(C.items).slice(0, C.tour).map(function (it) { return { c: c, k: it.k }; });
    else if (S.mode === 'controle') {
      var tirage = [['regions', 3], ['capitales', 3], ['departements', 3], ['numeros', 2], ['prefectures', 2], ['fleuves', 3], ['montagnes', 4]];
      S.q = WG.shuffle([].concat.apply([], tirage.map(function (t) { return WG.shuffle(COUCHES[t[0]].items).slice(0, t[1]).map(function (it) { return { c: t[0], k: it.k }; }); })));
    } else {
      var E = WG.data('france').erreurs;
      S.q = WG.shuffle(Object.keys(E).map(function (x) { var p = x.split('|'); return { c: p[0], k: p[1] }; }).filter(function (q) { return COUCHES[q.c] && COUCHES[q.c].by[q.k]; })).slice(0, 15);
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
    say((S.controle || S.mode === 'erreurs' ? '<span class="petit">' + COUCHES[q.c].nom + ' · </span>' : '') + it.q);
    WG.dire(it.v);
  }
  function marquerFaits() { for (var j = 0; j < S.i; j++) marquer(S.q[j].c, S.q[j].k, 'done'); }
  function fin() {
    var d = WG.data('france'), h, corps, f = $('#fin');
    if (S.controle) {
      var note = S.points; d.notes = (d.notes || []).concat([{ n: note, t: Date.now() }]).slice(-10); WG.save('france', d);
      WG.track('controle-fin');
      h = WG.mention(note); corps = '<div class="note">' + note + ' / 20</div><p>' + WG.esc(WG.profil().nom) + ', voici ta note du contrôle.</p>' + (S.fautes.length ? '<p><b>À revoir :</b></p><ul class="fautes">' + S.fautes.map(function (x) { return '<li>' + WG.esc(x) + '</li>'; }).join('') + '</ul>' : '<p>Aucune faute !</p>');
      if (note >= 15) WG.confettis();
    } else if (S.mode === 'erreurs') {
      h = 'Révision finie !'; corps = '<p>Il reste ' + Object.keys(WG.data('france').erreurs).length + ' erreur(s) à revoir. Une erreur disparaît quand tu la trouves du premier coup.</p>';
    } else {
      var max = S.q.length * 3, cle = S.couche; d.best = d.best || {}; var nouveau = S.etoiles > (d.best[cle] || 0); if (nouveau) d.best[cle] = S.etoiles; WG.save('france', d);
      WG.track('quiz-fin-' + cle);
      h = S.etoiles === max ? 'Parfait !' : S.etoiles >= max * .7 ? 'Superbe !' : 'Bravo !';
      corps = '<div class="note">★ ' + S.etoiles + ' / ' + max + '</div><p>' + COUCHES[cle].nom + (nouveau ? ' · nouveau record !' : ' · record : ' + d.best[cle]) + '</p>';
      if (S.etoiles >= max * .7) WG.confettis();
    }
    WG.gagne();
    f.innerHTML = '<div class="card"><h2>' + h + '</h2>' + corps + '<div id="wg-serie"></div><div class="go"><button class="btn main" type="button" id="encore">Rejouer</button>' + (S.mode !== 'controle' ? '<button class="btn" type="button" id="vers-ctrl">Contrôle noté</button>' : '<button class="btn" type="button" id="vers-err">Mes erreurs</button>') + '</div><div class="go" style="margin-top:10px">' + (premium ? '' : '<button class="btn gold" type="button" id="fin-offre">🔓 Toute la carte</button>') + '<button class="btn" type="button" id="defi">📲 Défier un copain</button></div>' + (premium ? '' : '<p class="petit" style="margin:8px 0 0">Régions, 101 départements, préfectures, contrôle noté.</p>') + '</div>';
    f.hidden = false;
    $('#encore').onclick = partie;
    $('#defi').onclick = function () { var u = 'https://geographie.wagramconseil.fr/france.html?utm_source=partage&utm_medium=defi&utm_campaign=carte', t = 'Je m\'entraîne sur la carte de France : fleuves, montagnes, régions. Tu me bats ?'; if (window.track) track('defi-carte'); if (navigator.share) navigator.share({ title: 'La carte de France', text: t, url: u }).catch(function () {}); else window.open('https://wa.me/?text=' + encodeURIComponent(t + ' ' + u), '_blank', 'noopener'); };
    var fo = $('#fin-offre'); if (fo) fo.onclick = function () { WG.track('fin-vers-offre'); WG.offre('geo', 'Bravo ! Passe à la carte de France complète'); };
    if (window.WGSerie) WGSerie.fin($('#wg-serie')); /* série de jours 🔥 (js/serie.js) */
    var vc = $('#vers-ctrl'); if (vc) vc.onclick = function () { choisirMode('controle'); };
    var ve = $('#vers-err'); if (ve) ve.onclick = function () { choisirMode('erreurs'); };
    majEtoiles();
  }
  function noterErreur(c, k) { var d = WG.data('france'); var x = c + '|' + k; d.erreurs[x] = Math.min(3, (d.erreurs[x] || 0) + 1); WG.save('france', d); }
  function oublierErreur(c, k) { var d = WG.data('france'); var x = c + '|' + k; if (d.erreurs[x]) { d.erreurs[x]--; if (d.erreurs[x] <= 0) delete d.erreurs[x]; WG.save('france', d); } }
  function majEtoiles() { var b = WG.data('france').best || {}, n = 0; for (var k in b) n += b[k]; $('#etoiles').textContent = n; $('#profil').textContent = '👤 ' + WG.profil().nom; }

  /* ---------- choix ---------- */
  function choisirCouche(c) {
    if (S.mode === 'controle' || S.mode === 'erreurs') S.mode = 'quiz';
    S.couche = c;
    if (!libre(c, S.mode)) { S.mode = 'decouvrir'; WG.offre('geo', 'Le quiz « ' + COUCHES[c].nom + ' » fait partie de la version complète'); }
    partie();
  }
  function choisirMode(m) {
    if ((m === 'controle' || m === 'erreurs') && !premium) return WG.offre('geo', m === 'controle' ? 'Le contrôle sur carte muette, noté sur 20' : 'La révision de tes erreurs');
    if (m === 'quiz' && !libre(S.couche, 'quiz')) { WG.offre('geo', 'Le quiz « ' + COUCHES[S.couche].nom + ' » fait partie de la version complète'); return; }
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
    $('#profil').onclick = function () { WG.profilsUI('geo', function () { majEtoiles(); partie(); }); };
    document.querySelectorAll('[data-offre]').forEach(function (b) { b.onclick = function () { WG.offre('geo'); }; });
    document.querySelectorAll('.si-gratuit').forEach(function (e) { e.hidden = premium; });
    if (premium) { S.couche = 'regions'; }
    var h = location.hash.slice(1); if (COUCHES[h]) { S.couche = h; if (!libre(h, 'quiz')) S.mode = 'decouvrir'; }
    majEtoiles(); partie(); WG.initAchat('geo');
  }
  window.__carte = { etat: function () { return S; }, couches: COUCHES, elements: elements }; // pour les tests automatiques
  init();
})();
