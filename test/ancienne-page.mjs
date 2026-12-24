/* 24/12 (Matthieu : « geographie ne fonctionne plus ») : une page déjà gardée par le navigateur (sans le bouton « Jouer »)
   ouverte avec le nouveau script doit rester jouable, et le mode hors connexion ne doit jamais mélanger deux versions.
   Lancer : node test/ancienne-page.mjs */
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import assert from 'assert'; import { fileURLToPath } from 'url'; import { execSync } from 'child_process';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
let ancienne = true, coupe = false;
const s = http.createServer((q, r) => { if (coupe) return q.socket.destroy(); let f = new URL(q.url, 'http://x').pathname; if (f.endsWith('/')) f += 'index.html';
  fs.readFile(path.join(R, f), (e, d) => { if (e) { r.writeHead(404); return r.end(); } if (ancienne && f === '/france.html') d = String(d).replace(/\s*<div class="depart"[^\n]*/, ''); r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(d); }); });
await new Promise(k => s.listen(0, k)); const U = 'http://localhost:' + s.address().port, b = await chromium.launch(), err = [];
const c = await b.newContext({ viewport: { width: 390, height: 664 } }), p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); await c.route(u => u.hostname !== 'localhost', x => x.abort());
await p.goto(U + '/france.html'); await p.click('#vite'); assert.strictEqual(await p.evaluate(() => window.__carte.etat().q.length > 0), true, 'ancienne page : la partie démarre');
await p.goto(U + '/ecran-accueil.js'); await p.goto(U + '/france.html'); await p.evaluate(() => navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready)); for (let i = 0; i < 100 && !(await p.evaluate(() => !!navigator.serviceWorker.controller)); i++) await p.waitForTimeout(100);
ancienne = false; await p.goto(U + '/region.html'); await p.goto(U + '/france.html');
assert.ok((await p.evaluate(() => fetch('/france.html').then(r => r.text()))).includes('id="depart"'), 'la nouvelle page remplace l\'ancienne tout de suite');
assert.ok(await p.isVisible('#vite')); coupe = true; await p.goto(U + '/region.html'); await p.goto(U + '/france.html'); await p.click('#vite'); assert.ok(await p.isVisible('#compte'), 'hors connexion');
assert.deepStrictEqual(err, []); await b.close(); s.closeAllConnections(); s.close(); console.log('ancienne page OK');
