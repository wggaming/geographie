/* 24/12 (Matthieu, puzzle des 13 régions sur iPad : « il ne se passe rien, l'écran est noir ») : les pages doivent marcher sur un iPad ancien.
   1. pas de syntaxe récente (?. ou ??) ; 2. puzzle jouable au doigt sans PointerEvent ni ResizeObserver ;
   3. pas de script enfermé dans un simple bloc { } : c'était la vraie panne, Safari 15 (iPadOS 15.8) y perd les const (« Can't find variable: svg »).   Lancer : node test/ipad-ancien.mjs */
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import assert from 'assert'; import { fileURLToPath } from 'url'; import { execSync } from 'child_process';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
for (const f of [...fs.readdirSync(R), ...fs.readdirSync(R + '/js').map(x => 'js/' + x)].filter(x => /\.(html|js)$/.test(x))) {
  const s = fs.readFileSync(path.join(R, f), 'utf8'), code = (f.endsWith('.js') ? s : [...s.matchAll(/<script(?![^>]*(?:src=|ld\+json))[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n')).replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/[\w)\]]\?\.[a-zA-Z_$(\[]|[\w)\]\s]\?\?[^?]|\.replaceAll\(|\.at\(/.test(code), f + ' : syntaxe trop récente pour un iPad ancien');
  if (f.endsWith('.html')) assert.ok(!/<script[^>]*>\s*(?:\/\*[\s\S]*?\*\/\s*)?\{\s*(?:const|let|var|function)\b/.test(s), f + ' : script dans un bloc { }, en panne sur Safari 15 (utiliser une fonction)');
}
const s = http.createServer((q, r) => { let f = new URL(q.url, 'http://x').pathname; if (f.endsWith('/')) f += 'index.html'; fs.readFile(path.join(R, f), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
await new Promise(k => s.listen(0, k)); const b = await chromium.launch(), err = [];
for (const ancien of [true, false]) {
  const c = await b.newContext({ viewport: { width: 768, height: 954 }, hasTouch: true, isMobile: true, colorScheme: 'dark', serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); await p.route(u => u.hostname !== 'localhost', x => x.abort());
  if (ancien) await p.addInitScript(() => { delete window.PointerEvent; delete window.ResizeObserver; delete window.DOMPoint; });
  await p.goto('http://localhost:' + s.address().port + '/'); await p.waitForSelector('#piece .pz'); const d = await c.newCDPSession(p);
  for (let i = 1; i <= 3; i++) {
    const m = await p.evaluate(() => { const v = document.querySelector('#piece .pz'), g = v.getBoundingClientRect(), t = [...document.querySelectorAll('.slot')].find(x => x.getAttribute('d') === v.getAttribute('d')).getBoundingClientRect(); let q; for (let i = 0; i < 81 && !q; i++) { const x = g.x + g.width * (.1 + .1 * (i % 9)), y = g.y + g.height * (.1 + .1 * Math.floor(i / 9)), e = document.elementFromPoint(x, y); if (e && e.closest('#piece')) q = [x, y]; } const k = t.width / g.width; return { q, z: [t.x + (q[0] - g.x) * k, t.y + (q[1] - g.y) * k] }; });
    const pose = (type, x, y) => d.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await pose('touchStart', ...m.q); for (let j = 1; j <= 6; j++) { await pose('touchMove', m.q[0] + (m.z[0] - m.q[0]) * j / 6, m.q[1] + (m.z[1] - m.q[1]) * j / 6); await p.waitForTimeout(25); } await pose('touchEnd');
    await p.waitForFunction(n => document.querySelector('#count').textContent.trim() === n + ' / 13', i, { timeout: 4000 }); await p.waitForTimeout(1700);
  }
  await c.close();
}
assert.deepStrictEqual(err, []); await b.close(); s.close(); console.log('ipad ancien OK');
