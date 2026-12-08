// Relecture « zéro faute » du jeu de la région (08/12/2026) : node test/region.test.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const ctx = { window: {}, document: { querySelector: () => null } }; ctx.window = ctx;
vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/region.js'), 'utf8'), ctx);
const Q = ctx.REGION_Q; let n = 0; const ok = (c, m) => { assert(c, m); n++; };
const ids = new Set();
Q.forEach(q => {
  ok(!ids.has(q.id), 'id en double : ' + q.id); ids.add(q.id);
  ok(q.f.length >= 3 && !q.f.includes(q.r), 'leurres : ' + q.id);
  ok(new Set(q.f).size === q.f.length, 'leurre en double : ' + q.id);
  [q.q, q.r, q.e].concat(q.f).forEach(t => {
    ok(typeof t === 'string' && t.length, 'texte vide : ' + q.id);
    ok(!/\b(de|à) (le|les)\b/.test(t), 'contraction oubliée : ' + t);
    ok(!/  |\s[,.]|[^\s][?!:;]|« |[^ ]»/.test(t.replace(/« /g, '«').replace(/ »/g, '»')) || /« [^»]+ »/.test(t), 'espace ou ponctuation : ' + t);
    ok(!/\b(de|que|le|la|je) [aeiouéèêh]/i.test(t.replace(/\bde [hH]aut/g, '')), 'élision oubliée : ' + t);
  });
  ok(/[?.…]$/.test(q.q), 'ponctuation finale de la question : ' + q.q);
});
ok(Q.length >= 60, 'au moins 60 questions');
console.log('region : ' + Q.length + ' questions, ' + n + ' vérifications OK');
