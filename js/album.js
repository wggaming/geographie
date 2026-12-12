/* Album de géographie (12/12/2026, Matthieu : « je veux qu'il y ait une harmonie dans les jeux et la présentation », « pensée sur téléphone et tablette »).
   Les mêmes autocollants, badges éclair ⚡ et image cadeau que les jeux de maths, français, anglais et sciences (js/fidelite.js, identique partout).
   Un seul album pour tout le site : les 13 régions, la carte de France et « Qui dirige la région ? ».
   Un jeu = un autocollant, gagné avec 3 étoiles (90 % des étoiles de la partie). Badge éclair : partie parfaite en moins du temps à battre
   (s secondes par question, temps actif seulement, aucun chrono affiché pendant le jeu).
   Chargé après js/commun.js et js/fidelite.js. */
(function () {
  'use strict';
  var W = window.WG, F = window.WGF; if (!W || !F) return;
  var NIV = 'geo';
  W.du = function (n) { return n === NIV ? 'de géographie' : 'du ' + n; };
  var A = function (id, titre, emoji, url, s) { return { id: id, niv: NIV, titre: titre, emoji: emoji, url: url, s: s }; };
  var M = {
    id: 'album-geo', site: 'geographie', deNom: '', sansDefi: true, teinte: ['#1a9fd8', '#10b07f'],
    ateliers: [
      A('regions13-puzzle', '13 régions : le puzzle', '🧩', './#puzzle', 9),
      A('regions13-quiz', '13 régions : le quiz', '📍', './#quiz', 5),
      A('fleuves', 'Les fleuves', '🌊', 'france.html#fleuves', 6),
      A('montagnes', 'Les montagnes', '⛰️', 'france.html#montagnes', 6),
      A('regions', 'Les 18 régions', '🗺️', 'france.html#regions', 6),
      A('capitales', 'Les capitales des régions', '🏙️', 'france.html#capitales', 6),
      A('departements', 'Les départements', '🧭', 'france.html#departements', 7),
      A('numeros', 'Les numéros des départements', '🔢', 'france.html#numeros', 7),
      A('prefectures', 'Les préfectures', '🏛️', 'france.html#prefectures', 8),
      A('voisins', 'Mers et pays voisins', '⛵', 'france.html#voisins', 6),
      A('dirige', 'Qui dirige la région ?', '🗳️', 'region.html#dirige', 9),
      A('role', 'Qui fait quoi ?', '🏫', 'region.html#role', 9),
      A('mots', 'Les mots de la région', '📖', 'region.html#mots', 9)
    ]
  };
  function atelier(id) { return M.ateliers.filter(function (a) { return a.id === id; })[0]; }
  function data() { var d = W.data(M.id); d.best = d.best || {}; return d; }
  function total() { var b = data().best, n = 0; for (var k in b) if (atelier(k)) n += Math.min(3, +b[k] || 0); return n; }

  /* ouvrir un jeu de l'album : sur cette page, on le lance ; sinon on va sur sa page */
  var ici = null;
  function lancer(id) {
    var a = atelier(id); if (!a) return;
    if (ici && ici(id) !== false) return;
    location.href = a.url;
  }

  /* la ligne de l'accueil, sous le titre : 📒 Mon album · 🐾 n/N · ⚡ · 🔥 */
  function ligne(avant, lancerIci) {
    if (lancerIci) ici = lancerIci;
    var z = document.getElementById('fid-zone');
    if (!z) { z = document.createElement('div'); z.id = 'fid-zone'; if (avant.classList.contains('top')) avant.appendChild(z); /* dans la ligne ★ 👤 🔊 : la carte reste haute sur téléphone */ else avant.parentNode.insertBefore(z, avant); }
    z.innerHTML = F.ligne(M, NIV, data());
    F.brancher(z, M, NIV, data(), lancer);
  }

  /* temps actif d'une partie (page visible seulement) */
  var t0 = 0, cumul = 0;
  function vis() { if (document.hidden) { if (t0) cumul += Date.now() - t0; t0 = 0; } else if (!t0) t0 = Date.now(); }
  document.addEventListener('visibilitychange', vis);
  function depart() { cumul = 0; t0 = document.hidden ? 0 : Date.now(); }
  function duree() { return cumul + (t0 ? Date.now() - t0 : 0); }

  /* fin d'une partie d'un jeu de l'album : renvoie le HTML (autocollant, éclair, série, prénom) à mettre sous le score */
  function fin(id, etoiles, max, n) {
    var a = atelier(id); if (!a || !max) return '';
    var r = etoiles / max, e = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r > 0 ? 1 : 0, d = data(), avant = +d.best[id] || 0;
    if (e > avant) { d.best[id] = e; W.save(M.id, d); }
    return F.fin({ M: M, niv: NIV, mode: 'atelier', a: a, sc: etoiles === max ? n : Math.max(0, n - 1), n: n, e: e, avant: avant, rec: 0, duree: duree(), seuil: n * a.s * 1000 });
  }
  function brancherFin(racine, ok) { F.brancherFin(racine, ok, lancer); }
  /* étoiles gagnées avant l'album (12/12/2026) : elles comptent tout de suite */
  function reprendre(id, etoiles, max) {
    if (!atelier(id) || !max) return; var r = etoiles / max, e = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r > 0 ? 1 : 0, d = data();
    if (e > (+d.best[id] || 0)) { d.best[id] = e; W.save(M.id, d); }
  }

  window.WGA = { M: M, ligne: ligne, fin: fin, brancherFin: brancherFin, depart: depart, total: total, lancer: lancer, reprendre: reprendre };
})();
