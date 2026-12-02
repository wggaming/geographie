/* La frise d'histoire : frise muette (placer l'événement sur sa date), quiz des dates, événements dans l'ordre, contrôle noté sur 20, mes erreurs.
   Gratuit : le Moyen Âge. Version complète (code FR- ou PA-) : toutes les périodes, le contrôle, les erreurs et les profils. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, esc = WG.esc;
  var premium = WG.droit('frise');
  var CH = {}; FRISE.forEach(function (c) { CH[c.id] = c; c.items.forEach(function (it, i) { it.k = c.id + '|' + i; it.ch = c.id; }); });
  var TOUS = [].concat.apply([], FRISE.map(function (c) { return c.items; }));
  var parCle = {}; TOUS.forEach(function (it) { parCle[it.k] = it; });
  var OK = ['Bravo !', 'Super !', 'Génial !', 'Parfait !', 'Bien joué !', 'Excellent !'];
  var S = { ch: 'moyen-age', mode: 'frise' }, zone = $('#zone');
  var bravo = function () { return OK[Math.floor(Math.random() * OK.length)]; };
  var libre = function (ch, mode) { return premium || (CH[ch].libre && mode !== 'controle' && mode !== 'erreurs'); };

  function say(h, v) { $('#q').innerHTML = h; if (v) WG.dire(v); }
  function compteur(t) { $('#compte').textContent = t; }
  function noterErreur(k) { var d = WG.data('frise'); d.erreurs[k] = Math.min(3, (d.erreurs[k] || 0) + 1); WG.save('frise', d); }
  function oublierErreur(k) { var d = WG.data('frise'); if (d.erreurs[k]) { d.erreurs[k]--; if (d.erreurs[k] <= 0) delete d.erreurs[k]; WG.save('frise', d); } }

  /* ---------- frise muette ---------- */
  function dessinerFrise(ch, faits) {
    var items = CH[ch].items.slice().sort(function (a, b) { return a.an - b.an; });
    zone.innerHTML = '<div class="frise"><div class="ligne"></div>' + items.map(function (it) {
      var f = faits && faits[it.k];
      return '<button class="slot' + (f ? ' done' : '') + '" type="button" data-k="' + it.k + '"><span class="an">' + esc(it.date) + '</span><span class="pt"></span><span class="ev">' + (f ? esc(it.txt) : '') + '</span></button>';
    }).join('') + '</div>';
    zone.querySelectorAll('.slot').forEach(function (b) { b.onclick = function () { toucherSlot(b.getAttribute('data-k'), b); }; });
  }
  function slot(k) { return zone.querySelector('.slot[data-k="' + k + '"]'); }
  function questionFrise() {
    var q = S.q[S.i], it = parCle[q.k];
    if (S.controle || S.mode === 'erreurs') dessinerFrise(it.ch, {});
    say((S.controle ? '<span class="petit">' + esc(CH[it.ch].titre) + ' · </span>' : '') + 'Où va : <b>' + esc(it.txt) + '</b> ? Touche sa date.', it.txt + '. Où va cet événement sur la frise ?');
  }
  function toucherSlot(k, b) {
    if (S.bloque || !S.q) return;
    var q = S.q[S.i]; if (!q || q.t !== 'frise') return;
    if (b.classList.contains('done') && k !== q.k) return;
    if (k === q.k) {
      var n = S.essais[S.i] || 0; b.classList.remove('show'); b.classList.add('done'); b.querySelector('.ev').textContent = parCle[k].txt;
      gagner(n, q.k); return;
    }
    perdre(q.k, function () { b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 700); }, function () { slot(q.k).classList.add('show'); },
      parCle[k] && 'Non, à cette date : ' + parCle[k].date + '.');
  }

  /* ---------- quiz des dates ---------- */
  function questionDate() {
    var q = S.q[S.i], it = parCle[q.k];
    var autres = WG.shuffle(TOUS.filter(function (x) { return x.date !== it.date; }));
    var proches = autres.filter(function (x) { return x.ch === it.ch || Math.abs(x.an - it.an) < 120; });
    var choix = []; proches.concat(autres).forEach(function (x) { if (choix.length < 3 && choix.indexOf(x.date) < 0) choix.push(x.date); });
    choix = WG.shuffle(choix.concat([it.date]));
    say((S.controle ? '<span class="petit">' + esc(CH[it.ch].titre) + ' · </span>' : '') + 'Quelle est la date : <b>' + esc(it.txt) + '</b> ?', it.txt + '. Quelle est la date ?');
    zone.innerHTML = '<div class="qcm">' + choix.map(function (d) { return '<button class="btn" type="button">' + esc(d) + '</button>'; }).join('') + '</div>';
    zone.querySelectorAll('.qcm .btn').forEach(function (b) {
      b.onclick = function () {
        if (S.bloque) return;
        if (b.textContent === it.date) { b.classList.add('ok'); gagner(S.essais[S.i] || 0, q.k); }
        else perdre(q.k, function () { b.classList.add('ko'); b.disabled = true; }, function () { zone.querySelectorAll('.qcm .btn').forEach(function (x) { if (x.textContent === it.date) x.classList.add('ok'); }); });
      };
    });
  }

  /* ---------- dans l'ordre ---------- */
  function questionOrdre() {
    var q = S.q[S.i], serie = q.serie, rang = 0;
    say('Touche les événements <b>du plus ancien au plus récent</b>.', 'Touche les événements du plus ancien au plus récent.');
    var tri = serie.slice().sort(function (a, b) { return a.an - b.an; });
    zone.innerHTML = '<div class="ordre">' + WG.shuffle(serie).map(function (it) { return '<button class="btn" type="button" data-k="' + it.k + '"><span class="n"></span><span>' + esc(it.txt) + '</span></button>'; }).join('') + '</div>';
    zone.querySelectorAll('.ordre .btn').forEach(function (b) {
      b.onclick = function () {
        if (S.bloque || b.classList.contains('ok')) return;
        var k = b.getAttribute('data-k');
        if (k === tri[rang].k) {
          b.classList.add('ok'); b.querySelector('.n').textContent = ++rang; b.querySelector('span:last-child').textContent = parCle[k].txt + ' (' + parCle[k].date + ')'; WG.ok();
          if (rang === tri.length) { var f = S.essais[S.i] || 0; gagner(f === 0 ? 0 : f === 1 ? 1 : 2, null); }
        } else {
          S.essais[S.i] = (S.essais[S.i] || 0) + 1; noterErreur(tri[rang].k); WG.non();
          b.classList.add('ko'); setTimeout(function () { b.classList.remove('ko'); }, 600);
          say('Non : il y a plus ancien. Cherche encore !');
        }
      };
    });
  }

  /* ---------- réponses ---------- */
  function gagner(n, k) {
    if (S.controle) { if (!S.vu) S.points++; }
    else S.etoiles += n === 0 ? 3 : n === 1 ? 2 : 1;
    if (S.mode === 'erreurs' && n === 0 && k) oublierErreur(k);
    WG.ok(); say(bravo() + (k ? ' ' + esc(parCle[k].date) + ' : ' + esc(parCle[k].txt) + '.' : ''), k ? parCle[k].date + ' : ' + parCle[k].txt : '');
    S.bloque = true; setTimeout(function () { S.bloque = false; suivante(); }, k ? 1500 : 1300);
  }
  function perdre(k, marque, montre, detail) {
    S.essais[S.i] = (S.essais[S.i] || 0) + 1;
    if (S.essais[S.i] === 1) noterErreur(k);
    WG.non(); marque();
    if (S.controle) {
      S.fautes.push(parCle[k].date + ' : ' + parCle[k].txt); S.vu = true; montre(); say('Non. La bonne réponse est en jaune : ' + esc(parCle[k].date) + '.');
      S.bloque = true; setTimeout(function () { S.bloque = false; suivante(); }, 2000); return;
    }
    if (S.essais[S.i] >= 2) { montre(); say((detail ? esc(detail) + ' ' : '') + 'La bonne réponse est en jaune : touche-la.'); }
    else say((detail ? esc(detail) + ' ' : 'Non. ') + 'Essaie encore !');
  }

  /* ---------- parties ---------- */
  function partie() {
    $('#fin').hidden = true; S.bloque = false; S.controle = S.mode === 'controle';
    S.essais = {}; S.etoiles = 0; S.points = 0; S.fautes = []; S.i = -1;
    document.querySelectorAll('#periodes .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === S.ch && !S.controle && S.mode !== 'erreurs'); });
    document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === S.mode); });
    var items = CH[S.ch].items;
    if (S.mode === 'frise') { S.q = WG.shuffle(items).map(function (it) { return { t: 'frise', k: it.k }; }); dessinerFrise(S.ch, {}); }
    else if (S.mode === 'dates') S.q = WG.shuffle(items).map(function (it) { return { t: 'date', k: it.k }; });
    else if (S.mode === 'ordre') {
      S.q = [0, 1, 2].map(function () { var s = WG.shuffle(items).slice(0, 4); return { t: 'ordre', serie: s }; });
    } else if (S.controle) {
      var m = WG.shuffle(TOUS);
      S.q = m.slice(0, 12).map(function (it) { return { t: 'date', k: it.k }; }).concat(m.slice(12, 20).map(function (it) { return { t: 'frise', k: it.k }; }));
      S.q = WG.shuffle(S.q);
    } else {
      var E = WG.data('frise').erreurs;
      S.q = WG.shuffle(Object.keys(E).filter(function (k) { return parCle[k]; })).slice(0, 15).map(function (k) { return { t: 'date', k: k }; });
      if (!S.q.length) { zone.innerHTML = ''; compteur(''); say('Aucune erreur à réviser 🎉 Fais un <b>contrôle</b> pour vérifier que tout est su.'); return; }
    }
    suivante();
  }
  function suivante() {
    S.i++; S.vu = false; var q = S.q[S.i];
    if (!q) return fin();
    compteur((S.i + 1) + ' / ' + S.q.length);
    if (q.t === 'frise') questionFrise(); else if (q.t === 'date') questionDate(); else questionOrdre();
  }
  function fin() {
    var d = WG.data('frise'), h, corps, f = $('#fin');
    if (S.controle) {
      var note = S.points; d.notes = (d.notes || []).concat([{ n: note, t: Date.now() }]).slice(-10); WG.save('frise', d); WG.track('frise-controle-fin');
      h = WG.mention(note); corps = '<div class="note">' + note + ' / 20</div><p>' + esc(WG.profil().nom) + ', voici ta note du contrôle.</p>' + (S.fautes.length ? '<p><b>À revoir :</b></p><ul class="fautes">' + S.fautes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>Aucune faute !</p>');
      if (note >= 15) WG.confettis();
    } else if (S.mode === 'erreurs') {
      h = 'Révision finie !'; corps = '<p>Il reste ' + Object.keys(WG.data('frise').erreurs).length + ' erreur(s) à revoir. Une erreur disparaît quand tu la trouves du premier coup.</p>';
    } else {
      var max = S.q.length * 3, cle = S.ch + ':' + S.mode; d.best = d.best || {}; var nouveau = S.etoiles > (d.best[cle] || 0); if (nouveau) d.best[cle] = S.etoiles; WG.save('frise', d);
      WG.track('frise-fin-' + S.mode);
      h = S.etoiles === max ? 'Parfait !' : S.etoiles >= max * .7 ? 'Superbe !' : 'Bravo !';
      corps = '<div class="note">★ ' + S.etoiles + ' / ' + max + '</div><p>' + esc(CH[S.ch].titre) + (nouveau ? ' · nouveau record !' : ' · record : ' + d.best[cle]) + '</p>';
      if (S.etoiles >= max * .7) WG.confettis();
    }
    WG.gagne();
    f.innerHTML = '<div class="card"><h2>' + h + '</h2>' + corps + '<div class="go"><button class="btn main" type="button" id="encore">Rejouer</button>' + (S.mode !== 'controle' ? '<button class="btn" type="button" id="vers-ctrl">Contrôle noté</button>' : '<button class="btn" type="button" id="vers-err">Mes erreurs</button>') + '</div>' + (premium ? '' : '<p class="petit">La version complète débloque toutes les périodes du CM1 et du CM2, le contrôle et la révision des erreurs.</p>') + '</div>';
    f.hidden = false; window.scrollTo({ top: 0, behavior: 'smooth' });
    $('#encore').onclick = partie;
    var vc = $('#vers-ctrl'); if (vc) vc.onclick = function () { choisirMode('controle'); };
    var ve = $('#vers-err'); if (ve) ve.onclick = function () { choisirMode('erreurs'); };
    majEtoiles();
  }
  function majEtoiles() { var b = WG.data('frise').best || {}, n = 0; for (var k in b) n += b[k]; $('#etoiles').textContent = n; $('#profil').textContent = '👤 ' + WG.profil().nom; }
  function choisirPeriode(c) {
    if (!libre(c, 'frise')) return WG.offre('frise', '« ' + CH[c].titre + ' » fait partie de la frise complète');
    if (S.mode === 'controle' || S.mode === 'erreurs') S.mode = 'frise';
    S.ch = c; partie();
  }
  function choisirMode(m) {
    if ((m === 'controle' || m === 'erreurs') && !premium) return WG.offre('frise', m === 'controle' ? 'Le contrôle d\'histoire, noté sur 20' : 'La révision de tes erreurs');
    S.mode = m; partie();
  }

  function init() {
    var pc = $('#periodes');
    FRISE.forEach(function (c) { var b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.dataset.c = c.id; b.innerHTML = esc(c.titre) + (libre(c.id, 'frise') ? '' : '<span class="lock" aria-label="version complète">🔒</span>'); b.onclick = function () { choisirPeriode(c.id); }; pc.appendChild(b); });
    document.querySelectorAll('#modes button').forEach(function (b) { if (!premium && (b.dataset.m === 'controle' || b.dataset.m === 'erreurs')) b.insertAdjacentHTML('beforeend', '<span class="lock">🔒</span>'); b.onclick = function () { choisirMode(b.dataset.m); }; });
    $('#redire').onclick = function () { var q = S.q && S.q[S.i]; if (q && q.k) WG.dire(parCle[q.k].txt); };
    var son = $('#son'); son.setAttribute('aria-pressed', WG.son()); son.onclick = function () { WG.setSon(!WG.son()); son.setAttribute('aria-pressed', WG.son()); };
    $('#profil').onclick = function () { WG.profilsUI('frise', function () { majEtoiles(); partie(); }); };
    document.querySelectorAll('[data-offre]').forEach(function (b) { b.onclick = function () { WG.offre('frise'); }; });
    document.querySelectorAll('.si-gratuit').forEach(function (e) { e.hidden = premium; });
    var h = location.hash.slice(1); if (CH[h] && libre(h, 'frise')) S.ch = h;
    majEtoiles(); partie(); WG.initAchat();
  }
  window.__frise = { etat: function () { return S; }, parCle: parCle }; // pour les tests automatiques
  init();
})();
