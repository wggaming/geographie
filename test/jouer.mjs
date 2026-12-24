// Gros bouton « Jouer » de la carte de France (24/12/2026).
// Usage : node test/jouer.mjs   (depuis la racine du dépôt ; aucun serveur à lancer ; SHOTS=<dossier> pour les captures)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import assert from 'assert';
const { chromium } = createRequire(import.meta.url)('playwright');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(path.join(process.cwd(), path.normalize(f)), (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
});
await new Promise(k => srv.listen(0, k));
const U = 'http://localhost:' + srv.address().port, b = await chromium.launch(), errs = [];
async function page(url, avant, w = 390) {
  const c = await b.newContext({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), p = await c.newPage();
  p.on('pageerror', e => errs.push(String(e))); await p.route(u => u.hostname !== 'localhost', r => r.abort());
  if (avant) await p.addInitScript(o => { for (const k in o) localStorage.setItem(k, JSON.stringify(o[k])); }, avant);
  await p.goto(U + url); return p;
}
const petit = p => p.textContent('#vite small');
const shot = async (p, n) => { if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + n + '.png' }); };
const F = '/france.html', etat = p => p.evaluate(() => { const s = window.__carte.etat(); return { mode: s.mode, i: s.i, c: s.q && [...new Set(s.q.map(q => q.c))].sort() }; });
const best = o => ({ 'wg-france-p1': { erreurs: {}, best: o, notes: [] } }), PASS = { 'wg-code': 'GE-AAHS8-2UTEY' };

await Promise.all([
  (async () => { // premier passage : les fleuves en un toucher, puis le bouton disparaît
    const p = await page(F); await shot(p, 'carte-depart');
    assert.strictEqual(await petit(p), 'Fleuves'); assert.strictEqual((await etat(p)).c, null, 'rien ne démarre avant le toucher');
    await p.click('#vite'); const e = await etat(p); assert.deepStrictEqual([e.mode, e.i, e.c], ['quiz', 0, ['fleuves']]);
    assert.ok(await p.isHidden('#vite')); assert.ok(await p.isVisible('#compte')); await shot(p, 'carte-jeu');
  })(),
  (async () => { // la suite : jamais jouée, puis étoiles manquantes ; jamais une carte verrouillée
    assert.strictEqual(await petit(await page(F, best({ fleuves: 15 }))), 'Montagnes');
    assert.strictEqual(await petit(await page(F, best({ fleuves: 15, montagnes: 9 }))), 'Montagnes');
    assert.ok(/^(Fleuves|Montagnes)$/.test(await petit(await page(F, best({ fleuves: 15, montagnes: 18 })))));
    assert.strictEqual(await petit(await page(F, { ...PASS, ...best({ fleuves: 15, montagnes: 9 }) })), 'Régions');
    const p = await page(F, { 'wg-france-couches': ['departements', 'regions'] }); assert.strictEqual(await petit(p), 'Fleuves', 'cartes verrouillées ignorées');
  })(),
  (async () => { // plusieurs cartes cochées : il joue celles-là
    const p = await page(F, { ...PASS, 'wg-france-couches': ['regions', 'capitales'] }); assert.strictEqual(await petit(p), 'Mes 2 cartes cochées');
    await p.click('#vite'); assert.deepStrictEqual((await etat(p)).c, ['capitales', 'regions']);
  })(),
  (async () => { // depuis l'écran de départ : une puce joue cette carte seule, une carte verrouillée ouvre l'offre, les modes marchent
    let p = await page(F); await p.click('#couches [data-c="montagnes"]'); assert.deepStrictEqual((await etat(p)).c, ['montagnes']);
    p = await page(F); await p.click('#couches [data-c="fleuves"]'); assert.deepStrictEqual((await etat(p)).c, ['fleuves']); assert.ok(await p.isHidden('#vite'));
    p = await page(F); await p.click('#couches [data-c="regions"]'); assert.ok(await p.isVisible('.modal .offre.pass')); assert.strictEqual((await etat(p)).c, null);
    p = await page(F); await p.click('#modes [data-m="decouvrir"]'); assert.strictEqual((await etat(p)).mode, 'decouvrir'); assert.ok(await p.isHidden('#vite'));
  })(),
  (async () => { // lien direct : la partie démarre comme avant ; 320 px : rien ne déborde
    const p = await page(F + '#montagnes'); assert.deepStrictEqual((await etat(p)).c, ['montagnes']); assert.ok(await p.isHidden('#vite'));
    const q = await page(F, null, 320); assert.ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '320 px');
    const v = await (await q.$('#vite')).boundingBox(), c = await (await q.$('.board')).boundingBox(); assert.ok(v.y >= c.y && v.y + v.height <= c.y + c.height, 'bouton entier dans la carte'); await shot(q, 'carte-320');
    const o = await page(F, null, 1250); await o.setViewportSize({ width: 1250, height: 740 }); const w = await (await o.$('#vite')).boundingBox(); assert.ok(w.y + w.height <= 740, 'ordinateur : bouton visible sans défiler'); await shot(o, 'carte-pc');
  })()
]);
await b.close(); srv.close();
assert.deepStrictEqual(errs, []); console.log('jouer OK');
