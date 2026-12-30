const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const R = '/home/user/Oumar-Amar/app/glow', O = __dirname;
(async () => {
  const s = http.createServer((q, r) => { const f = path.join(R, q.url === '/' ? 'index.html' : q.url.split('?')[0]); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg' }[path.extname(f)] || '' }); r.end(b); }); }).listen(0);
  const b = await chromium.launch(), U = 'http://localhost:' + s.address().port + '/', err = [];
  const nuova = async (w, init) => { const c = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: w < 500, hasTouch: true }); const p = await c.newPage(); p.on('pageerror', e => err.push(e.message)); await p.route(/googleapis|gstatic/, r => r.abort()); if (init) await p.addInitScript(init); return p; };
  // finta sauvegarde in ligne, lenta, con dati gia' presenti
  const falso = `(()=>{const st={'profil/moi':{peau:'grasse',boutons:'peu',sensible:'non',teint:'fonce',barbe:'courte',fil:'non',sommeil:'peu',debut:'2026-12-20'},'jours/2026-12-29':{m1:1,m2:1,m3:1,m4:1,s1:1}};window.__st=st;window.claude={use:async n=>n!=='db'?null:{doc:k=>({set:async v=>{st[k]=JSON.parse(JSON.stringify(v))}}),collection:c=>({onSnapshot:f=>setTimeout(()=>f({metadata:{fromCache:false},docs:Object.keys(st).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.split('/')[1],data:()=>st[k]}))}),700)})}}})()`;
  const ko = (c, m) => { if (!c) err.push('KO ' + m); };
  const largo = async (p, n) => ko(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'larghezza ' + n);
  // 1. nuovo utente
  let p = await nuova(390); await p.goto(U); await p.waitForTimeout(300); await p.screenshot({ path: O + '/a-home.png' });
  await p.click('a[href="#analisi"]'); await p.waitForTimeout(200); await p.screenshot({ path: O + '/a-q.png' });
  for (const [q, v] of Object.entries({ peau: 'seche', boutons: 'fort', sensible: 'oui', teint: 'clair', barbe: 'rase', fil: 'oui' })) await p.click(`[data-q=${q}][data-v=${v}]`);
  await p.click('[data-a=valider]'); ko(await p.isVisible('#bulle'), 'manca risposta'); await p.click('[data-q=sommeil][data-v=bien]'); await p.click('[data-a=valider]'); await p.waitForTimeout(150);
  ko(await p.getByText('Punti di forza').count(), 'analisi'); ko(await p.getByText('Vois un médecin pour les boutons').count(), 'medico'); await p.reload(); await p.click('#nav a[href="#piano"]'); await p.waitForTimeout(200); ko(await p.locator('.tache').count() >= 4, 'salvataggio telefono');
  // 2. utente con dati online : clic prima della risposta non deve cancellare nulla
  p = await nuova(390, falso); await p.goto(U + '#capelli'); await p.click('[data-v=rond]'); await p.waitForTimeout(1300);
  let st = await p.evaluate(() => __st['profil/moi']); ko(st.forme === 'rond' && st.boutons === 'peu' && st.debut === '2026-12-20', 'fusione ' + JSON.stringify(st));
  await p.goto(U + '#home'); await p.waitForTimeout(100); await p.reload(); await p.waitForTimeout(1300);
  for (const h of ['home', 'analisi', 'piano', 'verita', 'prodotti', 'mascella', 'capelli', 'fiducia', 'pelle', 'look', 'salute', 'denti', 'labbra', 'occhi', 'naso', 'sopracciglia']) { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(120); await largo(p, h); if (['home', 'analisi', 'piano', 'capelli', 'fiducia', 'prodotti', 'verita'].includes(h)) await p.screenshot({ path: `${O}/b-${h}.png`, fullPage: true }); }
  await p.evaluate(() => { location.hash = 'piano'; }); await p.waitForTimeout(100); await p.click('[data-v=matin]'); await p.click('[data-n=m1]'); await p.click('[data-n=m2]'); await p.click('[data-n=m1]'); await p.waitForTimeout(200);
  const j = await p.evaluate(() => Object.entries(__st).filter(([k]) => k.startsWith('jours/')).pop()); ko(j[1].m2 === 1 && j[1].m1 === 0, 'spunta ' + JSON.stringify(j));
  await p.click('[data-v=semaine]'); await p.click('[data-n=w1]'); await p.click('[data-v=mieux]'); await p.waitForTimeout(200); ko(await p.evaluate(() => Object.entries(__st).some(([k, v]) => k.startsWith('semaines/') && v.w1 === 1 && v.avis === 'mieux')), 'settimana');
  for (const w of [360, 760]) { const g = await nuova(w, falso); await g.goto(U); await g.waitForTimeout(1200); for (const h of ['home', 'analisi', 'piano']) { await g.evaluate(x => { location.hash = x; }, h); await g.waitForTimeout(150); await largo(g, h + w); await g.screenshot({ path: `${O}/c${w}-${h}.png` }); } }
  console.log(err.length ? err.join('\n') : 'TUTTO OK'); await b.close(); s.close();
})();
