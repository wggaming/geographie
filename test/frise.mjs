// Parcours de la frise à 390 px : gratuit (Moyen Âge, 3 jeux), verrou, version complète (contrôle noté, erreurs).
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), errs = [];
async function page(code) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errs.push(m.text()); });
  await p.route(/gc\.zgo\.at|goatcounter|fonts\.g/, r => r.abort());
  if (code) await p.addInitScript(c => localStorage.setItem('wg-code', JSON.stringify(c)), code);
  await p.goto('http://localhost:8080/frise.html'); return p;
}
const etat = p => p.evaluate(() => { const S = window.__frise.etat(), q = S.q[S.i]; return q ? { t: q.t, k: q.k, date: q.k && window.__frise.parCle[q.k].date, serie: q.serie && q.serie.slice().sort((a, b) => a.an - b.an).map(x => x.k) } : null; });
async function repondre(p, juste) {
  const q = await etat(p);
  if (q.t === 'frise') await p.click(juste ? `.slot[data-k="${q.k}"]` : `.slot:not([data-k="${q.k}"]):not(.done)`);
  else if (q.t === 'date') { if (juste) await p.click(`.qcm .btn:text-is("${q.date}")`); else await p.locator('.qcm .btn').filter({ hasNotText: q.date }).first().click(); }
  else for (const k of q.serie) await p.click(`.ordre .btn[data-k="${k}"]`);
  await p.waitForTimeout(q.t === 'ordre' ? 1500 : juste ? 1700 : 2200);
}
let p = await page();
await p.screenshot({ path: '/tmp/claude-0/build/frise-gratuit.png' });
for (let i = 0; i < 6; i++) await repondre(p, true);
const n1 = await p.textContent('#fin .note'); if (!/18 \/ 18/.test(n1)) throw new Error('frise ' + n1);
await p.click('#encore'); await p.click('#modes [data-m="dates"]');
await p.screenshot({ path: '/tmp/claude-0/build/frise-dates.png' });
for (let i = 0; i < 6; i++) await repondre(p, true);
if (!/18 \/ 18/.test(await p.textContent('#fin .note'))) throw new Error('dates');
await p.click('#encore'); await p.click('#modes [data-m="ordre"]');
for (let i = 0; i < 3; i++) await repondre(p, true);
if (!/9 \/ 9/.test(await p.textContent('#fin .note'))) throw new Error('ordre ' + await p.textContent('#fin .note'));
await p.click('#encore'); await p.click('#periodes [data-c="guerres"]');
if (!(await p.isVisible('.modal .offre.pass'))) throw new Error('pas d\'offre sur période verrouillée');
// version complète
p = await page('FR-AAHS8-2UTEY');
await p.click('#modes [data-m="controle"]');
for (let i = 0; i < 20; i++) await repondre(p, i !== 5 && i !== 11);
const n2 = await p.textContent('#fin .note'); console.log('contrôle', n2); if (!/18 \/ 20/.test(n2)) throw new Error('contrôle ' + n2);
await p.screenshot({ path: '/tmp/claude-0/build/frise-controle.png' });
await p.click('#vers-err'); await p.waitForTimeout(300);
for (let i = 0; i < 2; i++) await repondre(p, true);
const reste = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('wg-frise-p1')).erreurs).length);
if (reste !== 0) throw new Error('erreurs restantes ' + reste);
await p.click('#encore'); await p.click('#modes [data-m="frise"]'); await p.click('#periodes [data-c="1789"]');
await p.screenshot({ path: '/tmp/claude-0/build/frise-1789.png', fullPage: true });
console.log('ERREURS', errs); if (errs.length) process.exit(1);
await b.close();
