import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const errs = [];
async function page(code) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/fonts|goatcounter|gc\.zgo|ERR_FAILED/.test(m.text())) errs.push(m.text()); });
  await p.route(/gc\.zgo\.at|goatcounter|fonts\.g/, r => r.abort());
  await p.route('https://dictee-ia.wagramconseil15.workers.dev/', async r => {
    const d = JSON.parse(r.request().postData());
    if (d.action === 'verifier') return r.fulfill({ json: /^(GE|PA)/.test(d.code) ? { ok: true, produit: d.code.slice(0, 2) } : { erreur: 'code' } });
    if (d.action === 'acheter_jeu') return r.fulfill({ json: { url: 'http://localhost:8080/france.html?achat=1', paiement: 'tr_TEST' } });
    if (d.action === 'retour') return r.fulfill({ json: { code: 'GE-AAHS8-2UTEY', produit: 'GE', pack: false } });
    r.fulfill({ json: { erreur: 'serveur' } });
  });
  if (code) await p.addInitScript(c => localStorage.setItem('wg-code', JSON.stringify(c)), code);
  await p.goto('http://localhost:8080/france.html');
  return p;
}
// --- gratuit : quiz des fleuves jouable jusqu'au bout
let p = await page();
await p.screenshot({ path: '/tmp/claude-0/build/fr-gratuit.png' });
await p.click('#vite');
for (let i = 0; i < 5; i++) {
  const q = await p.textContent('#q');
  const nom = ['Seine', 'Loire', 'Garonne', 'Rhône', 'Rhin'].find(n => q.includes(n));
  if (!nom) throw new Error('question fleuve ? ' + q);
  // clic sur la bonne rivière : point au milieu du tracé
  const box = await p.evaluate(n => { const e = document.querySelector(`.rhit[data-k="${n}"]`); const L = e.getTotalLength(); const pt = e.getPointAtLength(L / 2); const m = e.getScreenCTM(); return { x: pt.x * m.a + m.e, y: pt.y * m.d + m.f }; }, nom);
  await p.mouse.click(box.x, box.y);
  await p.waitForTimeout(1000);
}
if (await p.isHidden('#fin')) throw new Error('pas de fin');
const note = await p.textContent('#fin .note'); if (!/15 \/ 15/.test(note)) throw new Error('étoiles ' + note);
await p.screenshot({ path: '/tmp/claude-0/build/fr-fin.png' });
// fin de partie gratuite -> bouton vers l'offre
if (!(await p.isVisible('#fin #fin-offre'))) throw new Error('bouton offre de fin absent');
await p.click('#fin #fin-offre');
if (!(await p.isVisible('.modal .offre.pass'))) throw new Error('offre de fin absente');
await p.click('.modal .x');
// couche verrouillée -> offre
await p.click('#fin #encore');
await p.click('#couches [data-c="departements"]');
if (!(await p.isVisible('.modal .offre.pass'))) throw new Error('offre absente');
await p.screenshot({ path: '/tmp/claude-0/build/fr-offre.png' });
// saisie d'un code
await p.click('.modal summary'); await p.fill('#a-code', 'ge-aahs8-2utey'); await p.click('#a-ok');
await p.waitForLoadState('load'); await p.waitForTimeout(500);
if (!(await p.evaluate(() => localStorage.getItem('wg-code')))) throw new Error('code non enregistré');
// --- complet : contrôle de 20 questions en répondant juste
p = await page('GE-AAHS8-2UTEY');
await p.click('#modes [data-m="controle"]');
async function viser(p) {
  return p.evaluate(() => {
    const C = window.__carte, S = C.etat(), q = S.q[S.i], it = C.couches[q.c].by[q.k];
    const e = C.elements(q.c, q.k)[q.c === 'fleuves' ? 1 : 0];
    const m = document.querySelector('#carte').getScreenCTM();
    let x = it.x, y = it.y + (q.c === 'capitales' ? 9 : q.c === 'montagnes' ? 16 : q.c === 'fleuves' ? 8 : 0);
    if (q.c === 'fleuves') { const pt = e.getPointAtLength(e.getTotalLength() / 2); x = pt.x; y = pt.y; }
    return { x: x * m.a + m.e, y: y * m.d + m.f, i: S.i };
  });
}
let justes = 0;
for (let i = 0; i < 20; i++) {
  const v = await viser(p);
  if (i === 3) { const m = await p.evaluate(() => { const m = document.querySelector('#carte').getScreenCTM(); return { x: 720 * m.a + m.e, y: 20 * m.d + m.f }; }); await p.mouse.click(m.x, m.y); } // une faute exprès : clic dans la mer… ignoré hors contrôle, compté en contrôle
  else await p.mouse.click(v.x, v.y);
  await p.waitForTimeout(i === 3 ? 1900 : 1100);
  const st = await p.evaluate(() => { const S = window.__carte.etat(); return S.i + ' pts ' + S.points + ' ' + (S.q[S.i] ? S.q[S.i].c + ':' + S.q[S.i].k : 'fin'); });
}
await p.screenshot({ path: '/tmp/claude-0/build/fr-controle.png' });
const nc = await p.textContent('#fin .note'); console.log('note', nc); if (!/19 \/ 20/.test(nc)) throw new Error('note contrôle ' + nc);
const nerr = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('wg-france-p1')).erreurs).length); if (nerr !== 1) throw new Error('erreurs ' + nerr);
await p.click('#vers-err'); await p.waitForTimeout(300); console.log('révision :', await p.textContent('#q'));
// --- achat (retour simulé)
p = await page();
await p.click('[data-offre]'); await p.click('.modal [data-p="geo"]'); await p.waitForTimeout(1500);
console.log('après achat', await p.textContent('.modal').catch(() => 'pas de modale'));
await p.screenshot({ path: '/tmp/claude-0/build/fr-achat.png' });
console.log('ERREURS', errs);
await b.close();
