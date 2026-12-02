/* Repères de la frise d'histoire (CM1-CM2), d'après les repères du programme d'histoire du cycle 3 (projet de programme de juin 2025) et les repères classiques de l'école.
   an : position sur la frise (nombre décimal pour les dates précises d'une même année) ; date : texte affiché ; txt : l'événement. */
var FRISE = [
  { id: 'moyen-age', titre: 'Le Moyen Âge', classe: 'CM1', libre: true, items: [
    { an: 481, date: 'vers 481', txt: 'Clovis devient roi des Francs' },
    { an: 800, date: '800', txt: 'Charlemagne est sacré empereur' },
    { an: 987, date: '987', txt: 'Hugues Capet devient roi de France' },
    { an: 1050, date: 'Xe – XIIe siècle', txt: 'La France se couvre d\'églises romanes' },
    { an: 1337, date: '1337 – 1453', txt: 'La guerre de Cent Ans' },
    { an: 1429, date: '1429', txt: 'Jeanne d\'Arc délivre Orléans' }
  ] },
  { id: 'dynasties', titre: 'Les dynasties de rois', classe: 'CM1', items: [
    { an: 481, date: '481 – 751', txt: 'Les Mérovingiens (Clovis)' },
    { an: 751, date: '751 – 987', txt: 'Les Carolingiens (Charlemagne)' },
    { an: 987, date: '987 – 1328', txt: 'Les Capétiens (Hugues Capet, Saint Louis)' },
    { an: 1328, date: '1328 – 1589', txt: 'Les Valois (François Ier)' },
    { an: 1589, date: '1589 – 1792', txt: 'Les Bourbons (Henri IV, Louis XIV)' }
  ] },
  { id: 'temps-modernes', titre: 'Les Temps modernes', classe: 'CM1', items: [
    { an: 1492, date: '1492', txt: 'Christophe Colomb arrive en Amérique' },
    { an: 1515, date: '1515', txt: 'François Ier devient roi : victoire de Marignan' },
    { an: 1519, date: '1519 – 1522', txt: 'L\'expédition de Magellan fait le tour du monde' },
    { an: 1598, date: '1598', txt: 'Henri IV signe l\'édit de Nantes' },
    { an: 1643, date: '1643 – 1715', txt: 'Le règne de Louis XIV' },
    { an: 1682, date: '1682', txt: 'Louis XIV s\'installe au château de Versailles' }
  ] },
  { id: '1789', titre: 'L\'année 1789', classe: 'CM1', items: [
    { an: 1789.34, date: '5 mai 1789', txt: 'Ouverture des États généraux' },
    { an: 1789.47, date: '20 juin 1789', txt: 'Le serment du Jeu de paume' },
    { an: 1789.53, date: '14 juillet 1789', txt: 'La prise de la Bastille' },
    { an: 1789.59, date: '4 août 1789', txt: 'L\'abolition des privilèges' },
    { an: 1789.65, date: '26 août 1789', txt: 'La Déclaration des droits de l\'homme et du citoyen' }
  ] },
  { id: 'revolution-empire', titre: 'La Révolution et l\'Empire', classe: 'CM2', items: [
    { an: 1792, date: '1792', txt: 'Naissance de la République' },
    { an: 1793, date: '1793', txt: 'Exécution du roi Louis XVI' },
    { an: 1802, date: '1802', txt: 'Bonaparte rétablit l\'esclavage' },
    { an: 1804, date: '1804', txt: 'Napoléon Ier est sacré empereur' },
    { an: 1815, date: '1815', txt: 'Défaite de Waterloo : fin de l\'Empire' }
  ] },
  { id: 'xixe', titre: 'Le XIXe siècle', classe: 'CM2', items: [
    { an: 1769, date: '1769', txt: 'James Watt améliore la machine à vapeur' },
    { an: 1825, date: '1825', txt: 'Première ligne de train à vapeur (Stephenson)' },
    { an: 1848, date: '1848', txt: 'Suffrage universel masculin et abolition de l\'esclavage' },
    { an: 1881, date: '1881 – 1882', txt: 'Lois Jules Ferry : école gratuite, laïque et obligatoire' },
    { an: 1885, date: '1885', txt: 'Pasteur réussit le vaccin contre la rage' },
    { an: 1905, date: '1905', txt: 'Loi de séparation des Églises et de l\'État' }
  ] },
  { id: 'guerres', titre: 'Les deux guerres mondiales', classe: 'CM2', items: [
    { an: 1914, date: '1914 – 1918', txt: 'La Première Guerre mondiale' },
    { an: 1918.86, date: '11 novembre 1918', txt: 'L\'armistice' },
    { an: 1939, date: '1939 – 1945', txt: 'La Seconde Guerre mondiale' },
    { an: 1940.46, date: '18 juin 1940', txt: 'L\'appel du général de Gaulle' },
    { an: 1942.54, date: '1942', txt: 'La rafle du Vél d\'Hiv' },
    { an: 1944.43, date: '6 juin 1944', txt: 'Le débarquement en Normandie' },
    { an: 1945.35, date: '8 mai 1945', txt: 'Capitulation de l\'Allemagne nazie' }
  ] },
  { id: 'depuis-1945', titre: 'Depuis 1944', classe: 'CM2', items: [
    { an: 1944.3, date: '1944', txt: 'Les femmes obtiennent le droit de vote' },
    { an: 1945.8, date: '1945', txt: 'Création de la Sécurité sociale' },
    { an: 1957, date: '1957', txt: 'Traité de Rome : naissance de la CEE' },
    { an: 1958, date: '1958', txt: 'Début de la Ve République' },
    { an: 1992, date: '1992', txt: 'Traité de Maastricht : l\'Union européenne' },
    { an: 2002, date: '2002', txt: 'L\'euro arrive dans les porte-monnaie' }
  ] }
];
