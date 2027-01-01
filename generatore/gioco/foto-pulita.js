// Foto del gioco senza comandi (copertina, logo). Uso: node foto-pulita.js uscita.png largh alt dpr 'x,y,yaw,pitch,distanza,corsa'
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '../../app/faenza'), [O, w, h, d, V] = process.argv.slice(2);
(async () => {
  const s = http.createServer((q, r) => { const u = decodeURI(q.url.split('?')[0]); fs.readFile(path.join(R, u === '/' ? 'index.html' : u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(u === '/' ? '.html' : u)] || (u === '/' ? 'text/html' : 'application/octet-stream') }); r.end(b); }); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +d }); p.setDefaultTimeout(100000); p.on('pageerror', e => console.log('ERR', e.message)); await p.route(/googleapis/, r => r.abort());
  await p.goto('http://localhost:' + s.address().port + '/?fisso'); await p.waitForSelector('#via:not([hidden])'); await p.click('#via'); await p.addStyleTag({ content: '#hud,#segno,#fumetto,#bulle{display:none!important}' });
  await p.evaluate(v => { const [x, y, a, pi, di] = v.split(',').map(Number); G.x = x; G.y = y; G.a = G.yaw = a; G.pitch = pi; if (di) G.foto = di; G.attesa = true; }, V);
  await p.waitForFunction(() => !G.attesa); await p.waitForTimeout(9000); await p.screenshot({ path: O }); await b.close(); s.close();
})();
