/* Qui dirige la région ? (08/12/2026, demande de Matthieu : « un jeu sur la leçon sur les préfets de région, le conseil régional… selon le programme »).
   Programme : géographie CM1 « Découvrir le(s) lieu(x) où j'habite » (commune, département, région) et projet de programme cycle 3 (CSP, 2025) :
   CM2 « L'organisation du territoire français », « le découpage administratif du territoire français », les 18 Régions et leur capitale régionale.
   Faits vérifiés : Constitution art. 13 et 72 (préfets nommés en Conseil des ministres, représentant de l'État chargé du respect des lois) ;
   décret n° 2004-374 (le préfet de région est préfet du département chef-lieu) ; code électoral (conseillers régionaux élus pour 6 ans) ;
   compétences : lycées, TER, développement économique (région), collèges et action sociale (département), écoles (commune).
   Modes : La leçon (gratuit), Quiz (3 parties gratuites par appareil), Contrôle noté sur 20 et Mes erreurs (version complète « geo » ou Pass). */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  /* Chaque question : q (affichée et lue), r (la bonne réponse d'abord, puis les leurres), e (l'explication après la réponse), v (texte lu, si différent). */
  var THEMES = {
    dirige: { nom: 'Qui dirige ?', items: [
      { q: 'Qui dirige la région ?', r: ['Le conseil régional et son président', 'Le maire', 'Le préfet du département', 'Les directeurs des lycées'], e: 'La région est dirigée par le conseil régional. Les conseillers régionaux choisissent un président parmi eux.' },
      { q: 'Qui élit les conseillers régionaux ?', r: ['Les habitants de la région qui ont le droit de vote', 'Le préfet de région', 'Le président de la République', 'Les maires de la région'], e: 'Aux élections régionales, les électeurs de la région votent pour les conseillers régionaux.' },
      { q: 'Pour combien d\'années les conseillers régionaux sont-ils élus ?', r: ['6 ans', '1 an', '3 ans', '10 ans'], e: 'Les conseillers régionaux sont élus pour 6 ans, comme les conseillers départementaux et les conseillers municipaux.' },
      { q: 'Qui élit le président du conseil régional ?', r: ['Les conseillers régionaux', 'Le préfet de région', 'Le président de la République', 'Les maires de la région'], e: 'Les électeurs élisent les conseillers régionaux, puis les conseillers régionaux élisent leur président.' },
      { q: 'Le préfet de région est-il élu ?', r: ['Non, il est nommé par le président de la République', 'Oui, par les habitants de la région', 'Oui, par les conseillers régionaux', 'Oui, par les maires'], e: 'Le préfet n\'est pas un élu : il est nommé en Conseil des ministres. Il travaille pour l\'État.' },
      { q: 'Qui représente l\'État dans la région ?', r: ['Le préfet de région', 'Le président du conseil régional', 'Le maire de la capitale régionale', 'Le président du conseil départemental'], e: 'Le préfet de région représente l\'État et le gouvernement dans la région.' },
      { q: 'Quel est le rôle du préfet de région ?', r: ['Veiller à ce que les lois soient respectées', 'Voter le budget de la région', 'Choisir le président du conseil régional', 'Diriger les écoles de la commune'], e: 'Le préfet représente l\'État : il veille au respect des lois, à la sécurité des habitants, et il contrôle les décisions des collectivités.' },
      { q: 'Où travaille le préfet de région ?', r: ['À la préfecture de région', 'À l\'hôtel de région', 'À la mairie', 'Au lycée'], e: 'Le préfet travaille à la préfecture. Les élus du conseil régional, eux, se réunissent à l\'hôtel de région.' },
      { q: 'Où se réunit le conseil régional ?', r: ['À l\'hôtel de région', 'À la préfecture', 'À la mairie', 'À l\'école'], e: 'Le conseil régional se réunit à l\'hôtel de région, en général dans la capitale régionale.' },
      { q: 'Le préfet de région est aussi le préfet de quel département ?', r: ['Du département de la capitale régionale', 'D\'aucun département', 'De tous les départements de France', 'Du plus petit département de la région'], e: 'Le préfet de région est aussi le préfet du département où se trouve la capitale régionale. Par exemple, le préfet de la région Bretagne est aussi le préfet d\'Ille-et-Vilaine, à Rennes.' },
      { q: 'Que vote le conseil régional ?', r: ['Le budget de la région', 'Les lois de la France', 'Les notes des élèves', 'Le salaire des professeurs'], e: 'Le conseil régional décide comment dépenser l\'argent de la région : c\'est le budget.' },
      { q: 'Qui fait les lois de la France ?', r: ['Le Parlement : les députés et les sénateurs', 'Le conseil régional', 'Le préfet de région', 'Le maire'], e: 'La région ne fait pas les lois : elles sont votées par le Parlement. Le préfet veille à ce qu\'elles soient respectées.' },
      { q: 'Qui dirige le département ?', r: ['Le conseil départemental et son président', 'Le président du conseil régional', 'Le maire', 'Le directeur du collège'], e: 'Le département est dirigé par le conseil départemental, élu par les habitants, et par son président.' },
      { q: 'Qui dirige la commune ?', r: ['Le maire et le conseil municipal', 'Le préfet de région', 'Le président du conseil régional', 'Le directeur de l\'école'], e: 'La commune est dirigée par le conseil municipal et par le maire, à la mairie.' },
      { q: 'Qui élit le maire ?', r: ['Les conseillers municipaux', 'Le préfet', 'Le président de la République', 'Le conseil régional'], e: 'Les habitants élisent les conseillers municipaux, puis les conseillers municipaux élisent le maire.' },
      { q: 'Le président du conseil régional est-il élu ?', r: ['Oui, par les conseillers régionaux', 'Non, il est nommé par le préfet', 'Non, il est nommé par le président de la République', 'Non, c\'est le maire de la capitale régionale'], e: 'Le président du conseil régional est un élu : les conseillers régionaux le choisissent parmi eux.' },
      { q: 'Lequel de ces responsables n\'est pas un élu ?', r: ['Le préfet de région', 'Le maire', 'Le président du conseil régional', 'Le président du conseil départemental'], e: 'Le maire et les présidents des conseils sont élus. Le préfet, lui, est nommé par l\'État.' }
    ] },
    role: { nom: 'Qui fait quoi ?', choix: ['La commune', 'Le département', 'La région', 'L\'État'], items: [
      { q: 'Qui construit et entretient les <b>lycées</b> ?', r: 'La région', e: 'La région s\'occupe des bâtiments des lycées, de leur cantine et de leurs ordinateurs.' },
      { q: 'Qui construit et entretient les <b>collèges</b> ?', r: 'Le département', e: 'Les collèges, c\'est le département. Les lycées, c\'est la région.' },
      { q: 'Qui s\'occupe des <b>écoles maternelles et élémentaires</b> ?', r: 'La commune', e: 'La commune construit et entretient les écoles, et organise souvent la cantine.' },
      { q: 'Qui organise les <b>trains régionaux</b>, les TER ?', r: 'La région', e: 'La région organise les TER avec les compagnies de train.' },
      { q: 'Qui aide les <b>entreprises</b> à s\'installer et à créer des emplois ?', r: 'La région', e: 'Le développement économique est une mission de la région.' },
      { q: 'Qui aide les <b>personnes âgées</b> et les <b>personnes handicapées</b> ?', r: 'Le département', e: 'L\'aide aux personnes, la solidarité, est la grande mission du département.' },
      { q: 'Qui protège les <b>enfants en danger</b> ?', r: 'Le département', e: 'L\'aide sociale à l\'enfance est une mission du département.' },
      { q: 'Qui entretient les <b>routes départementales</b> ?', r: 'Le département', e: 'Les routes départementales, comme leur nom l\'indique, sont entretenues par le département.' },
      { q: 'Qui enregistre les <b>naissances</b> et les <b>mariages</b> ?', r: 'La commune', e: 'Les naissances et les mariages sont enregistrés à la mairie de la commune : c\'est l\'état civil.' },
      { q: 'Qui paie les <b>professeurs</b> des écoles, des collèges et des lycées ?', r: 'L\'État', e: 'Les professeurs sont payés par l\'État. Les collectivités s\'occupent des bâtiments.' },
      { q: 'Qui dirige l\'<b>armée</b> et la <b>police nationale</b> ?', r: 'L\'État', e: 'La défense et la police nationale sont des missions de l\'État.' },
      { q: 'Qui s\'occupe de la <b>bibliothèque municipale</b> ?', r: 'La commune', e: 'Municipal veut dire « de la commune ».' },
      { q: 'Qui aide les adultes à <b>se former à un nouveau métier</b> ?', r: 'La région', e: 'La formation professionnelle est une mission de la région.' },
      { q: 'Qui est à l\'origine des <b>parcs naturels régionaux</b> ?', r: 'La région', e: 'Un parc naturel régional naît d\'un projet de la région, pour protéger la nature et faire vivre les villages.' },
      { q: 'Qui délivre les <b>passeports</b> et les <b>cartes d\'identité</b> ?', r: 'L\'État', e: 'Les papiers d\'identité sont délivrés par l\'État. On fait souvent la demande à la mairie, mais c\'est l\'État qui les fabrique.' }
    ] },
    mots: { nom: 'Les mots', items: [
      { q: 'Combien la France compte-t-elle de régions ?', r: ['18', '13', '22', '101'], e: '18 régions : 13 en métropole et 5 en outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte).' },
      { q: 'Combien de régions y a-t-il en France métropolitaine ?', r: ['13', '18', '22', '5'], e: 'Depuis 2016, la France métropolitaine compte 13 régions.' },
      { q: 'Depuis quelle année la France métropolitaine compte-t-elle 13 régions ?', r: ['2016', '1790', '1945', '2000'], v: 'Depuis quelle année la France métropolitaine compte-t-elle treize régions ?', e: 'Le 1er janvier 2016, des régions ont été regroupées : on est passé de 22 à 13 régions en métropole.' },
      { q: 'Combien la France compte-t-elle de départements ?', r: ['101', '18', '13', '1 000'], e: '101 départements, dont 5 en outre-mer.' },
      { q: 'Une région est formée de plusieurs…', r: ['départements', 'pays', 'continents', 'écoles'], e: 'Commune, département, région : la région regroupe plusieurs départements.' },
      { q: 'Un département est formé de plusieurs…', r: ['communes', 'régions', 'pays', 'lycées'], e: 'Le département regroupe plusieurs communes.' },
      { q: 'Quand les départements ont-ils été créés ?', r: ['En 1790, pendant la Révolution', 'En 2016', 'Au Moyen Âge', 'En 1945'], e: 'Les départements ont été créés en 1790, pendant la Révolution française.' },
      { q: 'Comment appelle-t-on la ville où se trouvent la préfecture de région et, souvent, l\'hôtel de région ?', r: ['La capitale régionale', 'Le hameau', 'La sous-préfecture', 'Le village'], v: 'Comment appelle-t-on la ville la plus importante de la région, où se trouve la préfecture de région ?', e: 'On dit aussi le chef-lieu de région.' },
      { q: 'La commune, le département et la région sont des…', r: ['collectivités territoriales', 'pays', 'ministères', 'continents'], e: 'Ce sont des collectivités territoriales : elles ont des élus et s\'occupent de la vie de tous les jours de leurs habitants.' },
      { q: 'Que veut dire le mot « régional » ?', r: ['De la région', 'De la commune', 'Du pays tout entier', 'De l\'école'], e: 'Régional : de la région. Départemental : du département. Municipal : de la commune.' },
      { q: 'Que veut dire le mot « municipal » ?', r: ['De la commune', 'De la région', 'Du département', 'De l\'État'], e: 'Le conseil municipal dirige la commune avec le maire.' },
      { q: 'Comment s\'appelle le bâtiment où se réunit le conseil départemental ?', r: ['L\'hôtel du département', 'La mairie', 'L\'hôtel de région', 'L\'Élysée'], e: 'Mairie pour la commune, hôtel du département pour le département, hôtel de région pour la région.' },
      { q: 'Quel est le plus petit territoire ?', r: ['La commune', 'Le département', 'La région', 'Le pays'], e: 'Du plus petit au plus grand : la commune, le département, la région, puis le pays.' }
    ] },
    capitales: { nom: 'Les capitales', items: [] }
  };
  /* Préfectures de région (chefs-lieux, même liste de référence que test/textes.test.js). */
  var CAP = [['Île-de-France', 'Paris'], ['Centre-Val de Loire', 'Orléans'], ['Bourgogne-Franche-Comté', 'Dijon'], ['Normandie', 'Rouen'], ['Hauts-de-France', 'Lille'], ['Grand Est', 'Strasbourg'], ['Pays de la Loire', 'Nantes'], ['Bretagne', 'Rennes'], ['Nouvelle-Aquitaine', 'Bordeaux'], ['Occitanie', 'Toulouse'], ['Auvergne-Rhône-Alpes', 'Lyon'], ['Provence-Alpes-Côte d\'Azur', 'Marseille'], ['Corse', 'Ajaccio'], ['Guadeloupe', 'Basse-Terre'], ['Martinique', 'Fort-de-France'], ['Guyane', 'Cayenne'], ['La Réunion', 'Saint-Denis'], ['Mayotte', 'Mamoudzou']];
  var NOTE_CAP = { 'Normandie': ' Le conseil régional de Normandie, lui, se réunit à Caen.' };
  CAP.forEach(function (c, i) {
    var dom = i >= 13, autres = CAP.filter(function (x, j) { return j !== i && (j >= 13) === dom; }).map(function (x) { return x[1]; });
    var lieu = c[0] === 'La Réunion' ? 'de La Réunion' : c[0] === 'Mayotte' ? 'de Mayotte' : 'de la région ' + c[0];
    THEMES.capitales.items.push({ q: 'Dans quelle ville se trouve la préfecture ' + lieu.replace(/(région )(.*)$/, '$1<b>$2</b>').replace(/^de (La Réunion|Mayotte)$/, 'de <b>$1</b>') + ' ?', v: 'Dans quelle ville se trouve la préfecture ' + lieu + ' ?', r: [c[1]].concat(autres), e: c[1] + ' est la capitale ' + lieu + ' : le préfet de région y travaille.' + (NOTE_CAP[c[0]] || ''), k: 'cap-' + i });
  });
  /* identifiant stable de chaque question (pour Mes erreurs) */
  Object.keys(THEMES).forEach(function (t) { THEMES[t].items.forEach(function (it, i) { it.k = it.k || t + '-' + i; it.t = t; }); });
  var TOUT = [].concat.apply([], Object.keys(THEMES).map(function (t) { return THEMES[t].items; }));
  var PAR_K = {}; TOUT.forEach(function (it) { PAR_K[it.k] = it; });
  var OK = ['Bravo !', 'Super !', 'Génial !', 'Parfait !', 'Bien joué !', 'Exact !'];
  var GRATUIT = 3, JEU = 'region';

  var S = { theme: 'tout', mode: 'lecon' };
  /* Thèmes à cocher (demande Matthieu 08/12 : « cocher plusieurs choses et enlever juste les capitales ») : quiz, contrôle et « Mes erreurs » ne gardent que les thèmes cochés. */
  var NOMS_T = Object.keys(THEMES);
  function coches() { var c = WG.store.get('region-themes', NOMS_T).filter(function (t) { return THEMES[t]; }); return c.length ? c : NOMS_T.slice(); }
  function cleTheme() { var c = coches(); return c.length === NOMS_T.length ? 'tout' : NOMS_T.filter(function (t) { return c.indexOf(t) >= 0; }).join('+'); }
  function basculer(t) {
    var c = coches(), i = c.indexOf(t);
    if (i >= 0) { if (c.length === 1) { say('Garde au moins un thème coché.'); return; } c.splice(i, 1); } else c.push(t);
    WG.store.set('region-themes', c); WG.track('region-theme-' + (i >= 0 ? 'sans-' : 'avec-') + t);
    choisirMode(S.mode === 'lecon' ? 'quiz' : S.mode);
  }
  var premium = WG.droit('geo');
  var sansBalise = function (h) { return h.replace(/<[^>]+>/g, ''); };
  function partiesJouees() { return WG.store.get('parties-region', 0); }

  function reponses(it) {
    if (THEMES[it.t].choix) return { bonne: it.r, liste: THEMES[it.t].choix.slice() };
    var leurres = WG.shuffle(it.r.slice(1)).slice(0, 3);
    return { bonne: it.r[0], liste: WG.shuffle([it.r[0]].concat(leurres)) };
  }

  /* ---------- affichage ---------- */
  function say(h) { $('#q').innerHTML = h; }
  function compteur(t) { $('#compte').textContent = t; }
  function boutons() {
    var c = coches(); document.querySelectorAll('#themes .chip').forEach(function (b) { b.setAttribute('aria-pressed', c.indexOf(b.dataset.t) >= 0); });
    document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === S.mode); });
    $('#themes').hidden = S.mode === 'lecon';
  }
  function lecon() {
    S.mode = 'lecon'; boutons(); compteur(''); $('#fin').hidden = true; $('#zone').hidden = false; $('#redire').hidden = true;
    say('La leçon en 1 minute, puis on joue !');
    $('#zone').innerHTML = $('#tpl-lecon').innerHTML;
    $('#zone .go-quiz').onclick = function () { choisirMode('quiz'); };
  }

  /* ---------- parties ---------- */
  function partie() {
    $('#fin').hidden = true; $('#zone').hidden = false; $('#redire').hidden = false; boutons();
    if (window.WGA) WGA.depart();
    S.essais = {}; S.etoiles = 0; S.points = 0; S.fautes = []; S.i = -1; S.controle = S.mode === 'controle';
    if (S.mode === 'quiz') {
      S.theme = cleTheme(); var c = coches();
      S.q = WG.shuffle(TOUT.filter(function (it) { return c.indexOf(it.t) >= 0; })).slice(0, 10);
    } else if (S.mode === 'controle') {
      /* 20 questions réparties entre les thèmes cochés, au prorata des poids (tous cochés : 7, 6, 4, 3). */
      var poids = { dirige: 7, role: 6, mots: 4, capitales: 3 }, c2 = coches(), tot = 0, pris = 0, dispo = 0;
      c2.forEach(function (t) { tot += poids[t] || 1; dispo += THEMES[t].items.length; });
      var nbQ = Math.min(20, dispo);
      var tirage = c2.map(function (t) { var n = Math.floor(nbQ * (poids[t] || 1) / tot); pris += n; return [t, n]; });
      for (var j = 0; pris < nbQ; j = (j + 1) % tirage.length) { if (tirage[j][1] < THEMES[tirage[j][0]].items.length) { tirage[j][1]++; pris++; } }
      S.q = WG.shuffle([].concat.apply([], tirage.map(function (t) { return WG.shuffle(THEMES[t[0]].items).slice(0, t[1]); })));
    } else {
      var E = WG.data(JEU).erreurs;
      var c3 = coches(); S.q = WG.shuffle(Object.keys(E).map(function (k) { return PAR_K[k]; }).filter(function (it) { return it && c3.indexOf(it.t) >= 0; })).slice(0, 15);
      if (!S.q.length) { compteur(''); $('#zone').innerHTML = ''; say('Aucune erreur à réviser 🎉 Fais un <b>contrôle</b> pour vérifier que tout est su.'); return; }
    }
    suivante();
  }
  function suivante() {
    S.i++; S.fini = false; clearTimeout(S.minuterie);
    var it = S.q[S.i];
    if (!it) return fin();
    compteur((S.i + 1) + ' / ' + S.q.length);
    say((coches().length > 1 ? '<span class="petit">' + THEMES[it.t].nom + ' · </span>' : '') + it.q);
    S.rep = reponses(it);
    var z = $('#zone'); z.innerHTML = '<div class="qcm">' + S.rep.liste.map(function (r) { return '<button class="btn" type="button">' + WG.esc(r) + '</button>'; }).join('') + '</div><p class="expl" id="expl" hidden></p>';
    z.querySelectorAll('.qcm .btn').forEach(function (b) { b.onclick = function () { choisir(b); }; });
    WG.dire(it.v || sansBalise(it.q));
  }
  function choisir(b) {
    if (S.fini || b.disabled) return;
    var it = S.q[S.i], juste = b.textContent === S.rep.bonne, n = S.essais[S.i] || 0;
    if (juste) {
      b.classList.add('ok'); S.fini = true;
      if (S.controle) { if (n === 0) S.points++; } else S.etoiles += n === 0 ? 3 : n === 1 ? 2 : 1;
      if (S.mode === 'erreurs' && n === 0) oublierErreur(it.k);
      WG.ok(); var bravo = OK[Math.floor(Math.random() * OK.length)];
      expliquer(bravo + ' ' + it.e); WG.dire(bravo);
      return;
    }
    S.essais[S.i] = n + 1; if (n === 0) noterErreur(it.k);
    b.classList.add('ko'); b.disabled = true; WG.non();
    if (S.controle) { S.fautes.push(sansBalise(it.q) + ' → ' + S.rep.bonne); montrerBonne(); S.fini = true; expliquer('Non. ' + it.e); return; }
    if (n + 1 >= 2) { montrerBonne(); S.fini = true; expliquer('La bonne réponse est en vert. ' + it.e); }
    else say(it.q + ' <span class="petit">Essaie encore !</span>');
  }
  function montrerBonne() { document.querySelectorAll('#zone .qcm .btn').forEach(function (x) { if (x.textContent === S.rep.bonne) x.classList.add('ok'); x.disabled = true; }); }
  function expliquer(t) {
    var p = $('#expl'); p.innerHTML = WG.esc(t) + ' <button class="btn main" type="button" id="suite">' + (S.i + 1 < S.q.length ? 'Suivante →' : 'Résultat →') + '</button>'; p.hidden = false;
    $('#suite').onclick = suivante; $('#suite').focus({ preventScroll: true });
    p.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function fin() {
    var d = WG.data(JEU), h, corps, f = $('#fin'), album = '';
    if (S.controle) {
      var note = Math.round(S.points * 20 / S.q.length); d.notes = (d.notes || []).concat([{ n: note, t: Date.now() }]).slice(-10); WG.save(JEU, d);
      WG.track('region-controle-fin');
      h = WG.mention(note); corps = '<div class="note">' + note + ' / 20</div><p>' + WG.esc(WG.nomProfil()) + ', voici ta note du contrôle.</p>' + (S.fautes.length ? '<p><b>À revoir :</b></p><ul class="fautes">' + S.fautes.map(function (x) { return '<li>' + WG.esc(x) + '</li>'; }).join('') + '</ul>' : '<p>Aucune faute !</p>');
      if (note >= 15) WG.confettis();
    } else if (S.mode === 'erreurs') {
      h = 'Révision finie !'; corps = '<p>Il reste ' + Object.keys(WG.data(JEU).erreurs).length + ' erreur(s) à revoir. Une erreur disparaît quand tu la trouves du premier coup.</p>';
    } else {
      if (!premium) WG.store.set('parties-region', partiesJouees() + 1);
      var max = S.q.length * 3, cle = S.theme; d.best = d.best || {}; var nouveau = S.etoiles > (d.best[cle] || 0); if (nouveau) d.best[cle] = S.etoiles; WG.save(JEU, d);
      WG.track('region-quiz-fin-' + cle);
      h = S.etoiles === max ? 'Parfait !' : S.etoiles >= max * .7 ? 'Superbe !' : 'Bravo !';
      corps = '<div class="note">★ ' + S.etoiles + ' / ' + max + '</div><p>' + (cle === 'tout' ? 'Toutes les questions' : cle.split('+').map(function (t) { return THEMES[t].nom; }).join(' + ')) + (nouveau ? ' · nouveau record !' : ' · record : ' + d.best[cle]) + '</p>';
      if (S.etoiles >= max * .7) WG.confettis();
      if (window.WGA) album = WGA.fin(cle, S.etoiles, max, S.q.length); /* autocollant et badge éclair : un seul thème à la fois */
    }
    WG.gagne(); $('#zone').innerHTML = ''; $('#zone').hidden = true; say(''); compteur(''); $('#redire').hidden = true;
    var reste = premium ? 99 : GRATUIT - partiesJouees();
    f.innerHTML = '<div class="card"><h2>' + h + '</h2>' + corps + album + '<div id="wg-serie"></div><div class="go">' +
      (reste > 0 || S.mode !== 'quiz' ? '<button class="btn main" type="button" id="encore">Rejouer</button>' : '') +
      (S.mode !== 'controle' ? '<button class="btn" type="button" id="vers-ctrl">Contrôle noté</button>' : '<button class="btn" type="button" id="vers-err">Mes erreurs</button>') + '</div>' +
      (!premium && S.mode === 'quiz' ? '<p class="petit" style="margin-top:10px">' + (reste > 0 ? 'Encore ' + reste + ' partie' + (reste > 1 ? 's' : '') + ' gratuite' + (reste > 1 ? 's' : '') + '.' : 'Les parties gratuites sont finies.') + ' <a href="#" id="fin-offre">Voir la version complète</a></p>' : '') + '</div>';
    f.hidden = false;
    var e = $('#encore'); if (e) e.onclick = function () { choisirMode(S.mode); };
    var fo = $('#fin-offre'); if (fo) fo.onclick = function (ev) { ev.preventDefault(); WG.track('region-fin-vers-offre'); WG.offre('geo', 'Bravo ! Continue avec la version complète'); };
    if (album) WGA.brancherFin(f, majEtoiles); else if (window.WGSerie) WGSerie.fin($('#wg-serie'));
    var vc = $('#vers-ctrl'); if (vc) vc.onclick = function () { choisirMode('controle'); };
    var ve = $('#vers-err'); if (ve) ve.onclick = function () { choisirMode('erreurs'); };
    majEtoiles();
  }
  function noterErreur(k) { var d = WG.data(JEU); d.erreurs[k] = Math.min(3, (d.erreurs[k] || 0) + 1); WG.save(JEU, d); }
  function oublierErreur(k) { var d = WG.data(JEU); if (d.erreurs[k]) { d.erreurs[k]--; if (d.erreurs[k] <= 0) delete d.erreurs[k]; WG.save(JEU, d); } }
  function majEtoiles() {
    var b = WG.data(JEU).best || {}, n = 0; for (var k in b) n += b[k];
    $('#etoiles').textContent = window.WGA ? WGA.total() : n; $('#profil').textContent = '👤 ' + WG.nomProfil();
    if (window.WGA) WGA.ligne($('.top'), lancerAlbum); /* 📒 Mon album · 🐾 · ⚡ · 🔥 (js/album.js) */
  }
  function lancerAlbum(id) { if (!THEMES[id]) return false; WG.store.set('region-themes', [id]); document.querySelectorAll('#themes .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === id); }); choisirMode('quiz'); return true; }

  /* ---------- choix ---------- */
  function choisirMode(m) {
    if (m === 'lecon') return lecon();
    if ((m === 'controle' || m === 'erreurs') && !premium) return WG.offre('geo', m === 'controle' ? 'Le contrôle noté sur 20' : 'La révision de tes erreurs');
    if (m === 'quiz' && !premium && partiesJouees() >= GRATUIT) { WG.track('region-gratuit-fini'); return WG.offre('geo', 'Tes 3 parties gratuites sont jouées : continue avec la version complète'); }
    S.mode = m; partie();
  }

  function init() {
    var tc = $('#themes');
    tc.insertAdjacentHTML('beforeend', '<span class="petit" style="flex:none;align-self:center">Thèmes :</span>');
    NOMS_T.forEach(function (t) {
      var b = document.createElement('button'); b.className = 'chip coche'; b.type = 'button'; b.dataset.t = t; b.textContent = THEMES[t].nom; b.onclick = function () { basculer(t); }; tc.appendChild(b);
    });
    document.querySelectorAll('#modes button').forEach(function (b) { if (!premium && (b.dataset.m === 'controle' || b.dataset.m === 'erreurs')) b.insertAdjacentHTML('beforeend', '<span class="lock">🔒</span>'); b.onclick = function () { choisirMode(b.dataset.m); }; });
    $('#redire').onclick = function () { var it = S.q && S.q[S.i]; if (it && S.mode !== 'lecon') WG.dire(it.v || sansBalise(it.q)); };
    var son = $('#son'); son.setAttribute('aria-pressed', WG.son()); son.onclick = function () { WG.setSon(!WG.son()); son.setAttribute('aria-pressed', WG.son()); };
    $('#profil').onclick = function () { WG.profilsUI('geo', function () { majEtoiles(); }); };
    document.querySelectorAll('[data-offre]').forEach(function (b) { b.onclick = function () { WG.offre('geo'); }; });
    document.querySelectorAll('.si-gratuit').forEach(function (e) { e.hidden = premium; });
    if (window.WGA) { var db = WG.data(JEU).best || {}; NOMS_T.forEach(function (t) { if (db[t]) WGA.reprendre(t, db[t], Math.min(20, THEMES[t].items.length) * 3); }); }
    majEtoiles();
    var h = location.hash.slice(1);
    if (h === 'quiz' || THEMES[h]) { if (THEMES[h]) WG.store.set('region-themes', [h]); choisirMode('quiz'); } else lecon();
    WG.initAchat('geo');
  }
  window.__region = { themes: THEMES, etat: function () { return S; } }; // pour les tests automatiques
  init();
})();
