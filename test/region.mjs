// Jeu « Qui dirige la région ? » : relecture des textes et partie complète à 390 px.
// python3 -m http.server 8080 (à la racine du dépôt), puis node test/region.mjs (SHOTS=<dossier> pour les captures)
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const errs = [];
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
p.on('pageerror', e => errs.push(String(e)));
p.on('console', m => { if (m.type() === 'error' && !/fonts|goatcounter|gc\.zgo|ERR_FAILED/.test(m.text())) errs.push(m.text()); });
await p.route(/gc\.zgo\.at|goatcounter|fonts\.g/, r => r.abort());
await p.goto('http://localhost:8080/region.html');
const shot = process.env.SHOTS;
if (shot) await p.screenshot({ path: shot + '/region-lecon.png' });

// 1. relecture des textes
const pb = await p.evaluate(() => {
  const T = window.__region.themes, out = [], vus = new Set();
  const txt = s => s.replace(/<[^>]+>/g, '');
  Object.keys(T).forEach(t => T[t].items.forEach(it => {
    const q = txt(it.q);
    if (vus.has(q)) out.push('question en double : ' + q);
    vus.add(q);
    const tous = [q, it.v || '', it.e].concat(T[t].choix ? [it.r] : it.r);
    tous.forEach(s => {
      if (/\b(de|à) (le|les)\b/.test(s)) out.push('contraction oubliée : ' + s);
      if (/ {2}|\s[,.]/.test(s)) out.push('espace en trop : ' + s);
      if (/\b(de|que|le|la|ne|je) [aeéèiouAEÉÈIOUÎ]/.test(s)) out.push('élision oubliée : ' + s);
      if (/[^\s][?!:;](\s|$)/.test(s)) out.push('espace manquante avant ? ! : ; : ' + s);
    });
    if (T[t].choix) { if (!T[t].choix.includes(it.r)) out.push('réponse hors choix : ' + q); }
    else {
      if (it.r.length < 4) out.push('moins de 3 leurres : ' + q);
      if (new Set(it.r).size !== it.r.length) out.push('réponses en double : ' + q);
    }
  }));
  return { out, n: vus.size };
});
if (pb.out.length) { console.error(pb.out.join('\n')); process.exit(1); }
console.log('textes OK :', pb.n, 'questions');

// 2. partie de quiz complète en touchant la bonne réponse (une erreur à la 1re question)
await p.click('.go-quiz');
for (let i = 0; i < 10; i++) {
  const bonne = await p.evaluate(() => window.__region.etat().rep.bonne);
  if (i === 0) {
    const fausse = await p.$$eval('#zone .qcm .btn', (bs, bo) => bs.findIndex(x => x.textContent !== bo), bonne);
    await (await p.$$('#zone .qcm .btn'))[fausse].click();
    if (!/Essaie encore/.test(await p.textContent('#q'))) throw new Error('pas de « Essaie encore »');
    if (shot) await p.screenshot({ path: shot + '/region-erreur.png' });
  }
  await p.locator('#zone .qcm .btn').filter({ hasText: new RegExp('^' + bonne.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click();
  if (await p.isHidden('#expl')) throw new Error('explication absente');
  if (i === 1 && shot) await p.screenshot({ path: shot + '/region-bravo.png' });
  await p.click('#suite');
}
if (await p.isHidden('#fin')) throw new Error('pas d\'écran de fin');
const note = await p.textContent('#fin .note');
if (!/★ 29 \/ 30/.test(note)) throw new Error('étoiles : ' + note);
if (shot) await p.screenshot({ path: shot + '/region-fin.png' });

// 3. après 3 parties gratuites, l'offre s'ouvre
await p.evaluate(() => localStorage.setItem('wg-parties-region', '3'));
await p.click('#modes [data-m="quiz"]');
if (!(await p.isVisible('.modal .offre.pass'))) throw new Error('offre absente après 3 parties');
await p.click('.modal .x');

// 4. contrôle verrouillé sans code
await p.click('#modes [data-m="controle"]');
if (!(await p.isVisible('.modal .offre'))) throw new Error('contrôle non verrouillé');
await p.click('.modal .x');

// 5. avec un code : contrôle de 20 questions
await p.evaluate(() => { localStorage.setItem('wg-code', JSON.stringify('GE-AAHS8-2UTEY')); });
await p.reload();
await p.click('#modes [data-m="controle"]');
const n = await p.evaluate(() => window.__region.etat().q.length);
if (n !== 20) throw new Error('contrôle : ' + n + ' questions');
if (shot) await p.screenshot({ path: shot + '/region-controle.png' });
await b.close();
if (errs.length) { console.error(errs); process.exit(1); }
console.log('partie OK');
