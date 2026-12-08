/* « La région : qui fait quoi ? » (08/12/2026, demande de Matthieu : jeu CM1 sur la leçon des préfets de région et du conseil régional).
   Repères : programme d'histoire-géographie du cycle 3 (BO n° 22 du 28 mai 2026, annexe 4) : CM2 géographie, thème 1 « L'organisation du territoire français »
   (découpage administratif, 18 régions et leur capitale, mots-clés commune, département, région) ; EMC CM1 : suffrage direct.
   Modes : Leçon (gratuite), Quiz (3 parties gratuites par appareil), Contrôle noté sur 20 et Mes erreurs (version complète géographie : codes GE- ou PA-).
   La bonne réponse est validée dès qu'on la touche ; après deux erreurs, elle s'allume ; l'explication reste affichée. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var R = 'La région', D = 'Le département', C = 'La commune', E = 'L\'État';
  var QUI = [R, D, C, E];
  function qui(id, q, r, e) { return { id: id, q: q, r: r, f: QUI.filter(function (x) { return x !== r; }), e: e }; }
  function qcm(id, q, r, f, e) { return { id: id, q: q, r: r, f: f, e: e }; }

  var BANQUE = [
    /* ---- Qui fait quoi ? ---- */
    qui('lycees', 'Qui construit et entretient les lycées ?', R, 'La région s\'occupe des bâtiments des lycées. Les professeurs, eux, sont payés par l\'État.'),
    qui('colleges', 'Qui construit et entretient les collèges ?', D, 'Le département s\'occupe des collèges.'),
    qui('ecoles', 'Qui s\'occupe des bâtiments des écoles maternelles et élémentaires ?', C, 'La commune s\'occupe des écoles : bâtiments, matériel, souvent la cantine.'),
    qui('ter', 'Qui organise les trains régionaux, les TER ?', R, 'La région organise les trains régionaux (TER) et les cars qui relient les villes.'),
    qui('profs', 'Qui paie les professeurs ?', E, 'Les professeurs sont payés par l\'État, de l\'école jusqu\'au lycée.'),
    qui('routes', 'Qui entretient les routes départementales ?', D, 'Le département entretient les routes départementales.'),
    qui('entreprises', 'Qui aide les entreprises à s\'installer et à créer des emplois dans la région ?', R, 'La région aide les entreprises : c\'est le développement économique.'),
    qui('formation', 'Qui organise la formation des adultes qui apprennent un métier ?', R, 'La région s\'occupe de la formation professionnelle et de l\'apprentissage.'),
    qui('agees', 'Qui aide les personnes âgées et les personnes handicapées ?', D, 'Le département s\'occupe de l\'aide sociale : personnes âgées, personnes handicapées, enfants en danger.'),
    qui('enfance', 'Qui protège les enfants en danger ?', D, 'La protection de l\'enfance est une mission du département.'),
    qui('mariages', 'Qui célèbre les mariages et enregistre les naissances ?', C, 'C\'est à la mairie, dans la commune, que l\'on déclare les naissances et que l\'on célèbre les mariages.'),
    qui('lois', 'Qui fait les lois pour toute la France ?', E, 'Les lois sont votées par le Parlement, pour toute la France : c\'est l\'État.'),
    qui('police', 'Qui s\'occupe de la police nationale, de l\'armée et de la justice ?', E, 'La police nationale, l\'armée et la justice dépendent de l\'État.'),
    qui('cantine', 'Qui organise la cantine de l\'école élémentaire ?', C, 'La cantine de l\'école élémentaire est organisée par la commune.'),
    qui('parcs', 'Qui crée les parcs naturels régionaux, avec les communes ?', R, 'Les parcs naturels régionaux protègent la nature et les paysages. Ils sont créés à l\'initiative de la région.'),
    /* ---- Le conseil régional ---- */
    qcm('assemblee', 'Comment s\'appelle l\'assemblée qui dirige la région ?', 'Le conseil régional', ['Le conseil municipal', 'Le conseil départemental', 'Le Conseil des ministres'], 'La région est dirigée par le conseil régional, formé de conseillers régionaux.'),
    qcm('electeurs', 'Qui élit les conseillers régionaux ?', 'Les électeurs de la région', ['Le préfet de région', 'Le président de la République', 'Les maires de la région'], 'Les conseillers régionaux sont élus par les électeurs de la région, lors des élections régionales.'),
    qcm('duree', 'Pour combien d\'années les conseillers régionaux sont-ils élus ?', '6 ans', ['3 ans', '5 ans', '10 ans'], 'Les conseillers régionaux sont élus pour 6 ans.'),
    qcm('president', 'Qui élit le président du conseil régional ?', 'Les conseillers régionaux', ['Le préfet de région', 'Le président de la République', 'Les maires de la région'], 'Une fois élus, les conseillers régionaux choisissent entre eux le président du conseil régional.'),
    qcm('hotel', 'Où se réunit le conseil régional ?', 'À l\'hôtel de région', ['À la mairie', 'À la préfecture', 'Au palais de l\'Élysée'], 'Le conseil régional se réunit à l\'hôtel de région.'),
    qcm('budget', 'Que vote chaque année le conseil régional ?', 'Le budget de la région', ['Les lois de la France', 'Le nom du préfet', 'Les notes des lycéens'], 'Le budget, c\'est l\'argent que la région reçoit et ce qu\'elle dépense : lycées, trains, aides aux entreprises…'),
    qcm('argent', 'D\'où vient l\'argent de la région ?', 'Des impôts et de l\'argent versé par l\'État', ['Des billets que la région imprime', 'Du salaire du préfet', 'Seulement des dons des habitants'], 'La région reçoit des impôts et de l\'argent versé par l\'État.'),
    qcm('elu-nomme', 'Le président du conseil régional est-il élu ou nommé ?', 'Élu par les conseillers régionaux', ['Nommé par le président de la République', 'Nommé par le préfet', 'Tiré au sort'], 'Le président du conseil régional est un élu. Le préfet, lui, est nommé.'),
    qcm('collectivites', 'La commune, le département et la région sont des…', 'collectivités territoriales', ['ministères', 'pays', 'préfectures'], 'La commune, le département et la région sont des collectivités territoriales : elles ont des élus et un budget.'),
    qcm('direct', 'Les conseillers régionaux sont élus au suffrage universel direct. Que veut dire « direct » ?', 'Les électeurs votent eux-mêmes pour eux', ['Le préfet choisit à leur place', 'Seuls les maires votent', 'On vote sans bulletin'], 'Suffrage direct : ce sont les électeurs eux-mêmes qui votent.'),
    qcm('age', 'À partir de quel âge peut-on voter en France ?', '18 ans', ['16 ans', '21 ans', '25 ans'], 'En France, on peut voter à partir de 18 ans.'),
    /* ---- Le préfet ---- */
    qcm('represente', 'Qui représente l\'État dans la région ?', 'Le préfet de région', ['Le président du conseil régional', 'Le maire du chef-lieu', 'Un conseiller régional'], 'Le préfet de région représente l\'État (le président de la République et le gouvernement) dans la région.'),
    qcm('nomme', 'Qui nomme le préfet de région ?', 'Le président de la République', ['Les habitants, par un vote', 'Le président du conseil régional', 'Les maires de la région'], 'Le préfet est nommé par le président de la République, en Conseil des ministres.'),
    qcm('prefet-elu', 'Le préfet est-il élu ?', 'Non, il est nommé par l\'État', ['Oui, par les habitants', 'Oui, par les conseillers régionaux', 'Oui, par les maires'], 'Le préfet n\'est pas élu : c\'est un haut fonctionnaire nommé par l\'État.'),
    qcm('prefecture-region', 'Où travaille le préfet de région ?', 'À la préfecture de région', ['À l\'hôtel de région', 'À la mairie', 'À l\'Assemblée nationale'], 'Le préfet de région travaille à la préfecture de région, dans le chef-lieu de région.'),
    qcm('role-prefet', 'Que fait le préfet de région ?', 'Il veille au respect des lois dans la région', ['Il vote le budget de la région', 'Il construit les lycées', 'Il élit le maire'], 'Le préfet veille au respect des lois, à la sécurité et à l\'action de l\'État dans la région.'),
    qcm('controle-legalite', 'Le préfet vérifie les décisions du conseil régional. Pourquoi ?', 'Pour vérifier qu\'elles respectent la loi', ['Pour les remplacer par les siennes', 'Pour choisir les conseillers', 'Pour voter à leur place'], 'Le préfet contrôle que les décisions des collectivités respectent la loi. Sinon, il peut saisir le juge.'),
    qcm('double', 'Le préfet de région est aussi préfet d\'un département. Lequel ?', 'Celui où se trouve le chef-lieu de région', ['Le plus grand de la région', 'Tous les départements de France', 'Aucun département'], 'Le préfet de région est aussi le préfet du département où se trouve le chef-lieu de région.'),
    qcm('secours', 'En cas d\'inondation ou de tempête, qui organise les secours au nom de l\'État ?', 'Le préfet', ['Le président du conseil régional', 'Le directeur de l\'école', 'Un conseiller régional'], 'En cas de catastrophe, le préfet organise les secours au nom de l\'État.'),
    qcm('prefet-dep', 'Chaque département a aussi un préfet. Où travaille-t-il ?', 'À la préfecture du département', ['À l\'hôtel de région', 'À la mairie', 'Au collège'], 'Chaque département a un préfet, qui travaille à la préfecture du département.'),
    qcm('lequel-elu', 'Lequel des deux est élu : le préfet ou le président du conseil régional ?', 'Le président du conseil régional', ['Le préfet', 'Les deux', 'Aucun des deux'], 'Le président du conseil régional est élu. Le préfet est nommé.'),
    /* ---- Le territoire ---- */
    qcm('nb-regions', 'Combien y a-t-il de régions en France ?', '18', ['13', '22', '101'], 'La France compte 18 régions : 13 en métropole et 5 en outre-mer.'),
    qcm('nb-metropole', 'Combien y a-t-il de régions en France métropolitaine ?', '13', ['18', '22', '96'], 'La France métropolitaine compte 13 régions depuis 2016.'),
    qcm('nb-outremer', 'Combien y a-t-il de régions en outre-mer ?', '5', ['3', '8', '13'], 'Les 5 régions d\'outre-mer : la Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte.'),
    qcm('annee', 'Depuis quelle année la France métropolitaine compte-t-elle 13 régions ?', 'Depuis 2016', ['Depuis 1789', 'Depuis 1958', 'Depuis 2000'], 'Le 1er janvier 2016, les 22 régions de métropole ont été regroupées en 13 régions.'),
    qcm('decoupe-region', 'Une région est découpée en…', 'départements', ['pays', 'continents', 'lycées'], 'Chaque région regroupe plusieurs départements.'),
    qcm('decoupe-dep', 'Un département est découpé en…', 'communes', ['régions', 'pays', 'collèges'], 'Chaque département regroupe de nombreuses communes.'),
    qcm('ordre', 'Range du plus petit au plus grand.', 'Commune, département, région', ['Région, département, commune', 'Département, commune, région', 'Commune, région, département'], 'La commune est dans un département, et le département est dans une région.'),
    qcm('chef-lieu', 'Comment appelle-t-on la ville où se trouvent la préfecture de région et l\'hôtel de région ?', 'Le chef-lieu de région', ['La capitale de la France', 'La sous-préfecture', 'Le canton'], 'On dit le chef-lieu de région, ou la capitale régionale.'),
    qcm('dirige-dep', 'Quelle assemblée dirige le département ?', 'Le conseil départemental', ['Le conseil régional', 'Le conseil municipal', 'Le conseil de classe'], 'Le département est dirigé par le conseil départemental.'),
    qcm('dirige-commune', 'Qui dirige la commune ?', 'Le maire et le conseil municipal', ['Le préfet de région', 'Le conseil régional', 'Le directeur de l\'école'], 'La commune est dirigée par le maire et le conseil municipal.'),
    qcm('maire', 'Qui élit le maire ?', 'Les conseillers municipaux', ['Le préfet', 'Le président de la République', 'Les conseillers régionaux'], 'Les habitants élisent les conseillers municipaux, qui élisent ensuite le maire.')
  ];
  /* Chefs-lieux de région (= ville de la préfecture de région), même liste que la carte de France */
  var CL = [['la région Île-de-France', 'Paris'], ['la région Hauts-de-France', 'Lille'], ['la région Grand Est', 'Strasbourg'], ['la région Normandie', 'Rouen'], ['la région Bretagne', 'Rennes'], ['la région Pays de la Loire', 'Nantes'], ['la région Centre-Val de Loire', 'Orléans'], ['la région Bourgogne-Franche-Comté', 'Dijon'], ['la région Nouvelle-Aquitaine', 'Bordeaux'], ['la région Occitanie', 'Toulouse'], ['la région Auvergne-Rhône-Alpes', 'Lyon'], ['la région Provence-Alpes-Côte d\'Azur', 'Marseille'], ['la Corse', 'Ajaccio'], ['la Guadeloupe', 'Basse-Terre'], ['la Martinique', 'Fort-de-France'], ['la Guyane', 'Cayenne'], ['La Réunion', 'Saint-Denis'], ['Mayotte', 'Mamoudzou']];
  var VILLES = CL.map(function (x) { return x[1]; });
  CL.forEach(function (x, i) {
    var autres = VILLES.filter(function (v) { return v !== x[1]; }), metro = i < 13;
    autres = autres.filter(function (v) { var j = VILLES.indexOf(v); return metro ? j < 13 : true; });
    BANQUE.push({ id: 'cl-' + i, q: 'Quel est le chef-lieu de ' + x[0] + ' ?', r: x[1], f: autres, e: x[1] + ' est le chef-lieu de ' + x[0] + ' : on y trouve la préfecture de région.', tire: true });
  });
  window.REGION_Q = BANQUE; // pour le test de relecture
  if (!window.WG || !document.querySelector('#choix')) return;

  var LECON = [
    ['🏘️ La commune', 'La commune est dirigée par le maire et le conseil municipal, élus pour 6 ans. Elle s\'occupe des écoles maternelles et élémentaires, de la cantine, des naissances et des mariages, à la mairie.'],
    ['🗺️ Le département', 'Le département est dirigé par le conseil départemental. Il s\'occupe des collèges, des routes départementales et de l\'aide aux personnes âgées, aux personnes handicapées et aux enfants en danger.'],
    ['🏛️ La région et le conseil régional', 'La France compte 18 régions : 13 en métropole et 5 en outre-mer. La région est dirigée par le conseil régional. Les conseillers régionaux sont élus par les électeurs de la région, pour 6 ans. Ils élisent entre eux le président du conseil régional. Le conseil régional se réunit à l\'hôtel de région et vote le budget de la région. La région s\'occupe des lycées, des trains régionaux (TER), de la formation des adultes et de l\'aide aux entreprises.'],
    ['🇫🇷 Le préfet de région', 'Le préfet de région représente l\'État dans la région. Il n\'est pas élu : il est nommé par le président de la République. Il travaille à la préfecture de région, dans le chef-lieu de région. Il veille au respect des lois et à la sécurité, vérifie que les décisions des collectivités respectent la loi et organise les secours en cas de catastrophe. Chaque département a aussi son préfet.'],
    ['💡 À retenir', 'Le conseil régional est élu : il décide pour la région. Le préfet est nommé : il représente l\'État. La commune, le département et la région sont des collectivités territoriales.']
  ];
  var OK = ['Bravo !', 'Super !', 'Génial !', 'Parfait !', 'Bien joué !', 'Excellent !'];
  var GRATUIT = 3, CLE_P = 'region-parties', CLE_VU = 'region-vu';
  var premium = WG.droit('geo');
  var S = { mode: 'lecon' };

  function parties() { return +WG.store.get(CLE_P, 0) || 0; }
  function tirer(n) {
    var vu = WG.store.get(CLE_VU, []), frais = BANQUE.filter(function (q) { return vu.indexOf(q.id) < 0; }), vieux = BANQUE.filter(function (q) { return vu.indexOf(q.id) >= 0; });
    var cl = WG.shuffle(frais.filter(function (q) { return q.tire; })).slice(0, 2); // au plus 2 chefs-lieux par partie
    var reste = WG.shuffle(frais.filter(function (q) { return !q.tire; }));
    var l = cl.concat(reste).slice(0, n); if (l.length < n) l = l.concat(WG.shuffle(vieux).slice(0, n - l.length));
    WG.store.set(CLE_VU, vu.concat(l.map(function (q) { return q.id; })).slice(-36));
    return WG.shuffle(l);
  }
  function say(h) { $('#q').innerHTML = h.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
  function choisirMode(m) {
    if ((m === 'controle' || m === 'erreurs') && !premium) return WG.offre('geo', m === 'controle' ? 'Le contrôle noté sur 20' : 'La révision de tes erreurs');
    if (m === 'quiz' && !premium && parties() >= GRATUIT) { WG.track('region-fin-gratuit'); return WG.offre('geo', 'Tes 3 parties gratuites sont finies. Continue avec la version complète'); }
    S.mode = m;
    document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); });
    partie();
  }
  function partie() {
    $('#fin').hidden = true; $('#expl').hidden = true; $('#suite').hidden = true;
    if (S.mode === 'lecon') return lecon();
    $('#lecon').hidden = true; $('#zone').hidden = false;
    S.points = 0; S.etoiles = 0; S.fautes = []; S.i = -1;
    if (S.mode === 'quiz') { S.q = tirer(10); if (!premium) WG.store.set(CLE_P, parties() + 1); WG.track('region-quiz-debut'); }
    else if (S.mode === 'controle') { S.q = tirer(20); WG.track('region-controle-debut'); }
    else {
      var Er = WG.data('region').erreurs; S.q = WG.shuffle(BANQUE.filter(function (q) { return Er[q.id]; })).slice(0, 15);
      if (!S.q.length) { say('Aucune erreur à revoir pour l\'instant. Bravo !'); $('#choix').innerHTML = ''; $('#compte').textContent = ''; return; }
    }
    suivante();
  }
  function lecon() {
    $('#zone').hidden = true; $('#lecon').hidden = false; say('Touche une carte pour l\'écouter, puis lance le quiz.'); $('#compte').textContent = '';
    $('#lecon').innerHTML = LECON.map(function (l, i) { return '<button type="button" class="lc" data-i="' + i + '"><b>' + WG.esc(l[0]) + '</b><span>' + WG.esc(l[1]) + '</span></button>'; }).join('') + '<div class="go"><button class="btn main" type="button" id="vers-quiz">Je fais le quiz</button></div>';
    $('#lecon').querySelectorAll('.lc').forEach(function (b) { b.onclick = function () { var l = LECON[+b.dataset.i]; WG.dire(l[0].replace(/^\S+ /, '') + '. ' + l[1]); }; });
    $('#vers-quiz').onclick = function () { choisirMode('quiz'); };
  }
  function suivante() {
    S.i++; S.essais = 0; S.bloque = false; $('#expl').hidden = true; $('#suite').hidden = true;
    if (S.i >= S.q.length) return fin();
    var q = S.q[S.i];
    $('#compte').textContent = (S.i + 1) + ' / ' + S.q.length;
    say(WG.esc(q.q)); WG.dire(q.q);
    var opts = WG.shuffle([q.r].concat(WG.shuffle(q.f).slice(0, 3)));
    $('#choix').innerHTML = opts.map(function (o) { return '<button type="button" class="opt">' + WG.esc(o) + '</button>'; }).join('');
    $('#choix').querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { repondre(b, q); }; });
  }
  function expliquer(t, bon) { var x = $('#expl'); x.innerHTML = (bon ? '' : '<b>À retenir : </b>') + WG.esc(t); x.className = 'expl' + (bon ? ' bon' : ''); x.hidden = false; }
  function repondre(b, q) {
    if (S.bloque || b.disabled) return;
    if (b.textContent === q.r) {
      S.bloque = true; b.classList.add('juste'); WG.ok();
      if (S.essais === 0) { S.points++; S.etoiles += 3; if (S.mode === 'erreurs') oublier(q.id); } else S.etoiles += 1;
      var bravo = S.essais === 0 ? OK[Math.floor(Math.random() * OK.length)] + ' ' : '';
      expliquer(bravo + q.e, true);
      if (S.essais === 0 && S.mode !== 'controle') setTimeout(suivante, 2600); else $('#suite').hidden = false;
      return;
    }
    WG.non(); b.classList.add('faux'); b.disabled = true; S.essais++;
    if (S.essais === 1) noter(q.id);
    if (S.mode === 'controle') { S.fautes.push(q.q + ' → ' + q.r); montrer(q); return; }
    if (S.essais >= 2) montrer(q);
  }
  function montrer(q) {
    S.bloque = true;
    $('#choix').querySelectorAll('.opt').forEach(function (o) { if (o.textContent === q.r) o.classList.add('montre'); });
    expliquer(q.e, false); WG.dire('La bonne réponse : ' + q.r + '. ' + q.e); $('#suite').hidden = false;
  }
  function noter(id) { var d = WG.data('region'); d.erreurs[id] = Math.min(3, (d.erreurs[id] || 0) + 1); WG.save('region', d); }
  function oublier(id) { var d = WG.data('region'); if (d.erreurs[id]) { d.erreurs[id]--; if (d.erreurs[id] <= 0) delete d.erreurs[id]; WG.save('region', d); } }
  function fin() {
    var d = WG.data('region'), h, corps;
    if (S.mode === 'controle') {
      var note = S.points; d.notes = (d.notes || []).concat([{ n: note, t: Date.now() }]).slice(-10); WG.save('region', d); WG.track('region-controle-fin');
      h = WG.mention(note); corps = '<div class="note">' + note + ' / 20</div><p>' + WG.esc(WG.profil().nom) + ', voici ta note du contrôle.</p>' + (S.fautes.length ? '<p><b>À revoir :</b></p><ul class="fautes">' + S.fautes.map(function (x) { return '<li>' + WG.esc(x) + '</li>'; }).join('') + '</ul>' : '<p>Aucune faute !</p>');
      if (note >= 15) WG.confettis();
    } else if (S.mode === 'erreurs') {
      h = 'Révision finie !'; corps = '<p>Il reste ' + Object.keys(WG.data('region').erreurs).length + ' erreur(s) à revoir. Une erreur disparaît quand tu la trouves du premier coup.</p>';
    } else {
      var max = S.q.length * 3; d.best = d.best || {}; var nouveau = S.etoiles > (d.best.quiz || 0); if (nouveau) d.best.quiz = S.etoiles; WG.save('region', d); WG.track('region-quiz-fin');
      h = S.etoiles >= max * .7 ? 'Bravo !' : 'Bien joué !'; corps = '<div class="note">★ ' + S.etoiles + '</div><p>sur ' + max + ' étoiles' + (nouveau ? ' · nouveau record !' : '') + '</p>';
      if (!premium) { var r = GRATUIT - parties(); corps += '<p class="petit">' + (r > 0 ? 'Encore ' + r + ' partie' + (r > 1 ? 's' : '') + ' gratuite' + (r > 1 ? 's' : '') + '.' : 'C\'était ta dernière partie gratuite.') + '</p>'; }
      if (S.etoiles >= max * .7) WG.confettis();
    }
    WG.gagne(); majEtoiles(); say(''); $('#compte').textContent = '';
    var f = $('#fin');
    f.innerHTML = '<div class="card"><h2>' + h + '</h2>' + corps + '<div id="wg-serie"></div><div class="go"><button class="btn main" type="button" id="encore">Rejouer</button>' + (S.mode !== 'controle' ? '<button class="btn" type="button" id="vers-ctrl">Contrôle noté</button>' : '<button class="btn" type="button" id="vers-err">Mes erreurs</button>') + '</div>' + (premium ? '' : '<div class="go" style="margin-top:10px"><button class="btn gold" type="button" id="fin-offre">🔓 Version complète</button></div>') + '</div>';
    f.hidden = false; $('#zone').hidden = true;
    $('#encore').onclick = function () { choisirMode(S.mode); };
    var vc = $('#vers-ctrl'); if (vc) vc.onclick = function () { choisirMode('controle'); };
    var ve = $('#vers-err'); if (ve) ve.onclick = function () { choisirMode('erreurs'); };
    var fo = $('#fin-offre'); if (fo) fo.onclick = function () { WG.track('region-fin-vers-offre'); WG.offre('geo', 'Débloque le contrôle noté et tes erreurs'); };
    if (window.WGSerie) WGSerie.fin($('#wg-serie'));
  }
  function majEtoiles() { var b = WG.data('region').best || {}; $('#etoiles').textContent = b.quiz || 0; $('#profil').textContent = '👤 ' + WG.profil().nom; }

  document.querySelectorAll('#modes button').forEach(function (b) { if (!premium && (b.dataset.m === 'controle' || b.dataset.m === 'erreurs')) b.insertAdjacentHTML('beforeend', '<span class="lock">🔒</span>'); b.onclick = function () { choisirMode(b.dataset.m); }; });
  $('#suite').onclick = suivante;
  $('#redire').onclick = function () { var q = S.q && S.q[S.i]; if (q && S.mode !== 'lecon') WG.dire(q.q); };
  var son = $('#son'); son.setAttribute('aria-pressed', WG.son()); son.onclick = function () { WG.setSon(!WG.son()); son.setAttribute('aria-pressed', WG.son()); };
  $('#profil').onclick = function () { WG.profilsUI('geo', function () { majEtoiles(); partie(); }); };
  document.querySelectorAll('[data-offre]').forEach(function (b) { b.onclick = function () { WG.offre('geo'); }; });
  document.querySelectorAll('.si-gratuit').forEach(function (e) { e.hidden = premium; });
  var dep = /[#&]quiz\b/.test(location.hash) ? 'quiz' : 'lecon';
  document.querySelectorAll('#modes button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === dep); });
  S.mode = dep; majEtoiles(); partie(); WG.initAchat('geo');
})();
