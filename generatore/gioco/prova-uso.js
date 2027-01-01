// Prove d'uso del gioco (chiamate da prova.js) : dialoghi, ascolto, fogli, passi
module.exports = async ({ M, nuova, arriva, t, ko, err, O, w, h }) => {
  const cl = (p, a, x = '') => p.click(`[data-a=${a}]${x}`);
  const primo = (p, a) => p.locator(`[data-a=${a}]`).first().click();
  const st = p => p.evaluate(() => JSON.parse(JSON.stringify(__st)));
  const T = (p, q) => p.evaluate(q => document.querySelector(q).innerText, q);
  const foto = (p, n) => p.screenshot({ path: `${O}/${n}${w < h ? 'v' : ''}.png` });
  const va = async (p, id) => {
    await p.evaluate(id => {
      const g = G.gente.find(z => z.id === id), due = g.P.length > 1;
      const a = due ? Math.atan2(g.P[1].y - g.P[0].y, g.P[1].x - g.P[0].x) + Math.PI / 2 : g.P[0].a - Math.PI / 2;
      G.x = g.x + Math.cos(a) * 1.9; G.y = g.y + Math.sin(a) * 1.9; G.a = G.yaw = Math.atan2(g.x - G.x, G.y - g.y); G.attesa = true;
    }, id);
    await arriva(p); await p.waitForFunction(id => G.vicino && G.vicino.id === id, id);
  };
  const forma = async (p, n) => {
    const r = await p.evaluate(() => {
      const o = []; if (document.documentElement.scrollWidth > innerWidth + 1) o.push('largo');
      const root = document.querySelector('#foglio[open]') || document.querySelector(document.querySelector('#dia').hidden ? '#hud' : '#dia');
      root.querySelectorAll('button,input').forEach(e => {
        const b = e.getBoundingClientRect(), k = e.dataset.a || e.name || e.id; if (!b.width) return;
        if (b.width < 43 || b.height < 36) o.push('piccolo ' + k + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
        if (b.left < -1 || b.right > innerWidth + 1) o.push('fuori ' + k);
        if (b.right > innerWidth - 74 && b.bottom > innerHeight - 56 && b.top < innerHeight && !e.closest('.corpo,.testo')) o.push('angolo suono ' + k);
      });
      return o;
    });
    r.forEach(x => err.push(n + ': ' + x));
  };
  const p = await nuova(w, h, '&leggero'); await p.click('#via'); await arriva(p);
  if (M === 'dialoghi') {
    await t(p, 1200); await forma(p, 'hud'); await foto(p, 'd0');
    await va(p, 'bruno'); await cl(p, 'parla'); await t(p, 500); await foto(p, 'd1'); await forma(p, 'dia');
    for (let i = 0; i < 12; i++) {
      const c = await p.locator('[data-a=scelgo]').count(); if (!c) break;
      await cl(p, 'scelgo', `[data-i="${i === 1 ? c - 1 : 0}"]`); await t(p, 120);
      if (i === 0) { await foto(p, 'd2'); await cl(p, 'tradu'); await forma(p, 'dia2'); }
    }
    await foto(p, 'd3'); await forma(p, 'fine'); const s = await st(p); ko(s['fatti/m0'] && s['fatti/d-bruno'], 'missione bruno');
    await cl(p, 'chiudi'); await t(p, 400); ko(!(await T(p, '#mis')).includes('Il primo caff'), 'missione dopo');
    await va(p, 'rossi'); await cl(p, 'parla'); await cl(p, 'scrivo'); await p.fill('#dia input', 'Ciao, sono appena arrivata'); await p.click('#dia form .pri');
    await p.waitForFunction(() => document.querySelector('#dia').innerText.includes('davvero')); await foto(p, 'd4'); await forma(p, 'libero');
    ko(!(await p.evaluate(() => document.querySelector('#dia .batt p b'))), 'html di Claude');
    await cl(p, 'tieni'); await t(p, 100); ko((await st(p))['parole/sono-appena-arrivato'], 'frase tenuta'); ko((await p.evaluate(() => __ch.length)) === 1, 'una chiamata');
    await cl(p, 'pronte'); await cl(p, 'esci'); await t(p, 300); ko(await p.evaluate(() => document.querySelector('#dia').hidden && !G.fermo), 'uscita');
  }
  if (M === 'ascolto') {
    await p.evaluate(() => { G.gente.find(g => g.id === 'a2').s.b.splice(3); }); await va(p, 'a2');
    await p.waitForFunction(() => !document.querySelector('#fumetto').hidden); await cl(p, 'fr'); await t(p, 900); await foto(p, 'a1'); await forma(p, 'ascolto');
    await p.waitForFunction(() => __st['fatti/a2'], null, { timeout: 45000 }); ko(Object.keys(await st(p)).filter(k => k.startsWith('parole/')).length >= 3, 'espressioni salvate');
    await cl(p, 'parla'); await p.fill('#dia input', 'Scusate'); await p.click('#dia form .pri'); await t(p, 600); await foto(p, 'a2'); await cl(p, 'esci');
    await p.evaluate(() => { const g = G.passanti[0]; G.x = g.e.x + .9; G.y = g.e.y; }); await p.waitForFunction(() => G.vicino && G.vicino.tipo === 'passante');
    await p.evaluate(() => document.querySelector('#parlab').click()); await t(p, 300); await foto(p, 'a3');
    await primo(p, 'scelgo'); await primo(p, 'scelgo'); await cl(p, 'chiudi'); ko(Object.keys(await st(p)).some(k => /fatti\/p\d/.test(k)), 'passante salvato');
  }
  if (M === 'fogli') {
    for (const a of ['parole', 'ripasso', 'progressi', 'missioni']) {
      await cl(p, a); await t(p, 200); await forma(p, a);
      if (a === 'progressi') { await foto(p, 'g1'); await cl(p, 'crediti'); ko((await T(p, '#foglio')).includes('OpenStreetMap'), 'crediti'); }
      await cl(p, 'giu'); await t(p, 150);
    }
    await p.evaluate(() => G.gente.filter(g => g.s).slice(0, 3).forEach(g => UI_.sentito(g))); await t(p, 300);
    await cl(p, 'parole'); await foto(p, 'g2'); await forma(p, 'parole2'); await cl(p, 'giu');
    await cl(p, 'dialoghi'); await t(p, 150); await foto(p, 'g3'); await primo(p, 'dial'); await cl(p, 'giu'); await cl(p, 'ripasso');
    for (let i = 0; i < 10; i++) { if (!await p.locator('[data-a=risp]').count()) break; if (i === 0) await foto(p, 'g4'); await primo(p, 'risp'); await t(p, 60); await cl(p, 'prox'); await t(p, 60); }
    ko((await T(p, '#foglio')).includes('bonnes réponses'), 'ripasso finito'); await cl(p, 'giu');
  }
  if (M === 'mappa') {
    await cl(p, 'mappa'); await t(p, 500); await foto(p, 'g5'); await p.fill('#cerca', 'mazzini 20'); await t(p, 250); ko(/Mazzini, \d/i.test(await T(p, '#ris')), 'cerca numero');
    await primo(p, 'tro'); await t(p, 400); await forma(p, 'mappa'); await foto(p, 'g6'); await cl(p, 'casa'); await cl(p, 'andiamo'); await arriva(p); await t(p, 1500);
    const q = await p.evaluate(() => [G.x, G.y, document.querySelector('#mini span').textContent]); ko(/Mazzini/.test(q[2]), 'arrivo ' + q); await foto(p, 'g7'); ko((await st(p))['io/casa'], 'casa');
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.reload(); await p.waitForSelector('#via:not([hidden])', { timeout: 60000 });
    const z = await p.evaluate(() => [G.x, G.y]); ko(Math.hypot(z[0] - q[0], z[1] - q[1]) < 6, 'posizione salvata ' + z + ' / ' + q);
  }
  if (M === 'voci') { // ogni frase ha un suono che parte davvero
    const r = await p.evaluate(async () => { window.requestAnimationFrame = () => 0; const SU = await import('./suono.js'), V = Object.keys(VOCE), o = []; SU.sblocca(); for (const t of V) { const a = await SU.dici(t, .5); if (!a || a.durata < .4 || a.durata > 14) o.push(t + ' ' + (a && a.durata)); else a.ferma(); } return [V.length, o]; });
    console.log('voci', r[0]); ko(!r[1].length, 'voci mancanti ' + r[1].join(' ; '));
  }
  if (M === 'guida') { // rubare e guidare : Vespa, auto parcheggiata, auto in circolazione
    await t(p, 1500); await foto(p, 'v0'); const vicina = f => p.evaluate(f => { const o = GU_.tutti.filter(eval(f)).sort((a, b) => Math.hypot(a.x - G.x, a.y - G.y) - Math.hypot(b.x - G.x, b.y - G.y))[0]; G.x = o.x + Math.cos(o.a) * 1.5; G.y = o.y + Math.sin(o.a) * 1.5; G.a = G.yaw = Math.atan2(o.x - G.x, -(o.y - G.y)); }, f); await p.evaluate(() => { window.GU_ = G.GU; });
    await vicina("o=>o.modo==='ferma'&&o.k==='337'"); await p.waitForFunction(() => GU_.veicolo); await t(p, 900); await foto(p, 'v1'); await forma(p, 'vicino'); ko((await T(p, '#segno')).includes('Ruba la Vespa'), 'scritta vespa'); await cl(p, 'ruba'); ko(await p.evaluate(() => GU_.io?.k === '337'), 'sulla vespa'); await t(p, 2500); await foto(p, 'v2'); await forma(p, 'guida');
    const g = await p.locator('#gas').boundingBox(); await p.mouse.move(g.x + 20, g.y + 20); await p.mouse.down(); await t(p, 3500); ko(await p.evaluate(() => GU_.io.v > .5 && GU_.gas === 1), 'accelera'); await foto(p, 'v3'); await p.mouse.up(); ko(await p.evaluate(() => GU_.gas === 0), 'pedale lasciato');
    await cl(p, 'scendi'); await p.waitForFunction(() => !GU_.io); ko(await p.evaluate(() => Math.hypot(...GU_.tutti.filter(o => o.mia).map(o => [o.x - G.x, o.y - G.y])[0]) < 3), 'sceso vicino'); await t(p, 600); ko((await T(p, '#segno')).includes('Guida') || await p.evaluate(() => !!G.vicino), 'riprendere');
  }
  if (M === 'guida2') {
    await p.evaluate(() => { window.GU_ = G.GU; }); const vicina = f => p.evaluate(f => { const o = GU_.tutti.filter(eval(f)).sort((a, b) => Math.hypot(a.x - G.x, a.y - G.y) - Math.hypot(b.x - G.x, b.y - G.y))[0]; G.x = o.x + Math.cos(o.a) * 1.5; G.y = o.y + Math.sin(o.a) * 1.5; G.a = G.yaw = Math.atan2(o.x - G.x, -(o.y - G.y)); }, f);
    await p.evaluate(() => { const o = G.W.M.auto.find(a => !a[3] && Math.hypot(a[0] / 10 + 1237, a[1] / 10 - 269) < 60); G.X0 = o; G.x = o[0] / 10; G.y = o[1] / 10; const a = o[2] * Math.PI / 180; G.x -= Math.sin(a) * 2.2; G.y += Math.cos(a) * 2.2; G.a = G.yaw = a; G.attesa = true; GU_.prima = true; }); await arriva(p); await p.waitForFunction(() => GU_.veicolo); await t(p, 1500); await foto(p, 'v4'); await cl(p, 'ruba'); ko(await p.evaluate(() => GU_.io && GU_.io.k !== '337' && G.W.presi.size > 0), 'auto parcheggiata'); await t(p, 2500); await foto(p, 'v5'); const g = await p.locator('#gas').boundingBox();
    await p.mouse.move(g.x + 20, g.y + 20); await p.mouse.down(); await t(p, 6000); await foto(p, 'v6'); await p.mouse.up(); await cl(p, 'clacson'); await cl(p, 'scendi'); await p.waitForFunction(() => !GU_.io, null, { timeout: 40000 }); ko(await p.evaluate(() => (G.metriA || 0) + (UI_.stato()?.metriA || 0) > .5), 'km auto separati');
    await p.waitForFunction(() => GU_.tutti.some(o => o.modo === 'traf' && o.k !== '337')); await vicina("o=>o.modo==='traf'&&o.k!=='337'"); await p.waitForFunction(() => GU_.veicolo?.f.o?.modo === 'traf'); await cl(p, 'ruba'); await p.waitForFunction(() => GU_.grido?.e.p); await t(p, 1500); await p.evaluate(() => { const e = GU_.grido?.e || G.passanti.at(-1).e; G.yaw = Math.atan2(e.x - G.x, -(e.y - G.y)); G.guardato = 9; }); await t(p, 900); await foto(p, 'v7'); await p.waitForFunction(() => Object.keys(__st).some(k => k.startsWith('parole/')), null, { timeout: 30000 });
    await p.evaluate(() => UI_.parla()); ko(await p.evaluate(() => document.querySelector('#dia').hidden), 'non si parla guidando'); await cl(p, 'mappa'); await t(p, 300); await cl(p, 'giu'); await t(p, 300); ko(await p.evaluate(() => GU_.io && !G.fermo), 'dopo la mappa');
  }
  if (M === 'veloce') { // supercar : 300 km/h sur une route droite, sans traverser de mur
    const r = await p.evaluate(async () => {
      const U = await import('./guida.js'), GU = U.GU, W = G.W, o = {}; window.GU_ = GU; G.fermo = false; const raf = window.requestAnimationFrame; window.requestAnimationFrame = () => 0; await new Promise(r => setTimeout(r, 400)); o.fisse = GU.tutti.filter(z => z.fissa).map(z => [z.k, Math.round(z.x), Math.round(z.y)].join());
      for (const k of ['sf1', 's85', 's21', 's37']) {
        G.x = -480; G.y = -309; while (W.aggiorna(G.x, G.y, 30)); W.sparse(G.x, G.y); const v0 = W.via(-500, -317, 60, s => W.M.vie[s[1]] === 'Via Firenze') || W.via(-500, -317, 60, s => s[0] <= 4), z = { k, c: '#e8430f', x: v0.x, y: v0.y, a: Math.atan2(-2428 + 500, 885 - 317), v: 0, st: 0, gi: 0, alt: 0, modo: 'ferma', sx: 0, sy: 0, sr: 0 }; GU.tutti = GU.tutti.filter(q => q.modo !== 'traf'); GU.tutti.push(z); GU.veicolo = { f: { o: z } }; U.ruba();
        let vm = 0, t3 = 0, urti = 0, buio = 0, tp = 0; const x0 = z.x, y0 = z.y; for (let s = 0; s < 1100; s++) { GU.gas = s < 900 ? 1 : 0; GU.freno = s < 900 ? 0 : 1; const h = Math.max(14, z.v * .9), px = z.x + Math.sin(z.a) * h, py = z.y - Math.cos(z.a) * h, w = W.via(px, py, 60, q => q[0] <= 3); if (w) { const ta = Math.atan2(w.x - z.x, -(w.y - z.y)), e = Math.atan2(Math.sin(ta - z.a), Math.cos(ta - z.a)); G.joy = [Math.max(-1, Math.min(1, -e * 9)), 0]; } const vp = z.v; U.guido(.033); if (vp - z.v > 4) { urti++; (o.dove ??= []).push([k, s, Math.round(z.x), Math.round(z.y), Math.round(vp * 3.6)]); } vm = Math.max(vm, z.v); if (!t3 && z.v * 3.6 >= 300) { t3 = +(s * .033).toFixed(1); } if (!W.tiles.has(Math.floor(z.x / 200) + ',' + Math.floor(z.y / 200)) && W.T.has(Math.floor(z.x / 200) + ',' + Math.floor(z.y / 200))) buio++; const a = performance.now(); W.aggiorna(z.x + Math.sin(z.a) * Math.min(150, z.v * 1.9), z.y - Math.cos(z.a) * Math.min(150, z.v * 1.9), Math.min(14, 8 + z.v * .1)); if (s % 12 === 0) W.sparse(z.x, z.y); tp += performance.now() - a; }
        o[k] = { kmh: Math.round(vm * 3.6), da0a300: t3, urti, buio, metri: Math.round(Math.hypot(z.x - x0, z.y - y0)), fermo: +z.v.toFixed(1) }; GU.gas = GU.freno = 0; z.v = 0; U.scendi(true);
      }
      return o;
    }); console.log(JSON.stringify(r)); for (const k of ['sf1', 's85', 's21', 's37']) { ko(r[k].kmh >= 300, k + ' non arriva a 300'); ko(r[k].buio === 0, k + ' fuori dalla citta costruita'); }
  }
  if (M === 'supercar') { // image : départ, puis lancée à pleine vitesse
    await foto(p, 's0'); await p.evaluate(() => { const o = G.GU.tutti.find(z => z.k === 's85'); G.x = o.x + Math.cos(o.a) * 1.7; G.y = o.y + Math.sin(o.a) * 1.7; }); await p.waitForFunction(() => G.GU.veicolo?.k === 's85'); await t(p, 400); ko((await T(p, '#segno')).includes('supercar'), 'scritta supercar'); await foto(p, 's1'); await cl(p, 'ruba'); await t(p, 300);
    await p.evaluate(() => { const o = G.GU.io, v = G.W.via(-700, -375, 90, s => G.W.M.vie[s[1]] === 'Via Firenze') || G.W.via(-700, -375, 90, s => s[0] <= 3); o.x = G.x = v.x; o.y = G.y = v.y; o.a = G.a = G.yaw = Math.atan2(-2428 + 700, 885 - 375); G.attesa = true; }); await arriva(p); await p.evaluate(() => { G.GU.io.v = 82; G.GU.gas = 1; }); await p.waitForFunction(() => G.GU.tre, null, { timeout: 15000 }); await foto(p, 's2'); await forma(p, 'veloce');
  }
  if (M === 'formula') { // Formule 1 : départ, pilote assis, pleine vitesse
    await t(p, 1500); await foto(p, 'f0'); await p.evaluate(() => { const o = G.GU.tutti.find(z => z.k === 'sf1'); G.x = o.x + Math.cos(o.a) * 1.7; G.y = o.y + Math.sin(o.a) * 1.7; G.yaw = G.a = o.a - 1.1; }); await p.waitForFunction(() => G.GU.veicolo?.k === 'sf1'); await t(p, 900); ko((await T(p, '#segno')).includes('Formula 1'), 'scritta formula'); await foto(p, 'f1'); await cl(p, 'ruba'); await t(p, 900);
    await p.evaluate(() => { G.yaw = G.GU.io.a + 2.5; G.guardato = 9; }); await t(p, 500); await foto(p, 'f2'); await p.evaluate(() => { G.guardato = 0; const o = G.GU.io, v = G.W.via(-700, -375, 90, s => G.W.M.vie[s[1]] === 'Via Firenze') || G.W.via(-700, -375, 90, s => s[0] <= 3); o.x = G.x = v.x; o.y = G.y = v.y; o.a = G.a = G.yaw = Math.atan2(-2428 + 700, 885 - 375); G.attesa = true; }); await arriva(p); await p.evaluate(() => { G.GU.io.v = 82; G.GU.gas = 1; }); await p.waitForFunction(() => G.GU.tre, null, { timeout: 15000 }); await foto(p, 'f3'); await forma(p, 'formula'); await p.evaluate(() => { G.GU.io.v = 0; G.GU.gas = 0; }); await cl(p, 'scendi'); await p.waitForFunction(() => !G.GU.io); await t(p, 400); ko(await p.evaluate(() => Math.abs(G.IO.alt - Math.max(0, G.W.quota(G.x, G.y))) < .1), 'debout après');
  }
  if (M === 'armi' || M === 'armi2') { // poings, pistolet, mitraillette, gens percutés
    await p.evaluate(() => import('./armi.js').then(m => { window.A_ = m; })); await t(p, 800); await forma(p, 'armi');
    const davanti = (d, tipo) => p.evaluate(([d, tipo]) => { const x = G.passanti.find(q => q.e?.o && !q.via && !(q.paura > 0)); G.passanti.filter(q => q !== x && q.e).forEach(q => { q.fermo = 999; }); const e = x.e; G.x = -34; G.y = -20; G.a = G.yaw = .62; G.tasti = {}; G.pitch = .07; e.x = G.x + Math.sin(G.yaw) * d; e.y = G.y - Math.cos(G.yaw) * d; e.a = G.yaw + Math.PI; e.hp = 100; x.fermo = 999; x.x = e.x; x.y = e.y; window.X_ = x; window.E_ = e; }, [d, tipo]);
    const b = await p.locator('#colpo').boundingBox(), giu = async () => { await p.mouse.move(b.x + 30, b.y + 30); await p.mouse.down(); }; if (M === 'armi') { await davanti(1.15); await t(p, 300); await giu(); await p.waitForFunction(() => (E_.hp ?? 100) < 100); await foto(p, 'r1'); ko(await p.evaluate(() => X_.paura > 0), 'le touche fuit'); await p.waitForFunction(() => A_.AR.corpi.length === 1); await p.mouse.up(); await t(p, 2600); await foto(p, 'r2');
    await cl(p, 'arma'); await davanti(7); await t(p, 1200); await foto(p, 'r3'); ko(await p.evaluate(() => A_.AR.bers === true), 'bersaglio visto'); await giu(); await p.waitForFunction(() => A_.AR.vampa.visible); await foto(p, 'r4'); await p.waitForFunction(() => A_.AR.corpi.length >= 2); await t(p, 300); await foto(p, 'r5'); await p.mouse.up(); ko(await p.evaluate(() => G.passanti.some(q => q.paura > 0)), 'les autres fuient'); await t(p, 2500); await foto(p, 'r6'); return; }
    await cl(p, 'arma'); await cl(p, 'arma'); await davanti(9); await t(p, 900); await giu(); await p.waitForFunction(() => A_.AR.corpi.length >= 1); await foto(p, 'r7'); await p.mouse.up(); await forma(p, 'mitra');
    const u = await p.evaluate(async () => { const n0 = A_.AR.morti; const o = G.GU.tutti.find(z => z.k === 's85'); G.x = o.x + Math.cos(o.a) * 1.7; G.y = o.y + Math.sin(o.a) * 1.7; return n0; }); await p.waitForFunction(() => G.GU.veicolo); await cl(p, 'ruba'); await t(p, 300);
    const h = await p.evaluate(() => { const o = G.GU.io, v = G.W.via(-700, -375, 90, s => s[0] <= 3); o.x = G.x = v.x; o.y = G.y = v.y; o.a = G.a = G.yaw = v.a + Math.PI / 2; G.attesa = true; }); await arriva(p); await p.evaluate(() => { const o = G.GU.io, e0 = G.passanti.filter(q => q.e?.o).slice(0, 2); e0.forEach((q, i) => { q.fermo = 999; q.paura = 0; q.sv = false; q.e.x = o.x + Math.sin(o.a) * (14 + i * 6); q.e.y = o.y - Math.cos(o.a) * (14 + i * 6); q.e.hp = 100; }); window.Q_ = e0; window.N_ = A_.AR.morti; o.v = 22; G.GU.gas = 1; }); await p.waitForFunction(() => A_.AR.morti > N_); await t(p, 60); await foto(p, 'r8'); await p.waitForFunction(() => A_.AR.morti > N_ + 1); ko(await p.evaluate(() => G.GU.io.v > 18), 'la voiture ne ralentit pas'); await p.evaluate(() => { G.GU.gas = 0; G.GU.io.v = 0; }); await p.evaluate(() => { G.yaw += Math.PI; G.guardato = 99; }); await t(p, 2500); await foto(p, 'r9');
  }
  if (M === 'armi3') { // Vespa, personnage de l'histoire qui revient, groupe qui se disperse
    await p.evaluate(() => import('./armi.js').then(m => { window.A_ = m; })); await cl(p, 'arma'); await forma(p, 'pistola'); await foto(p, 's1');
    const r = await p.evaluate(() => { const o = G.gente.find(z => z.id === 'bruno'), n = G.passanti.length; A_.muore({ e: o.c[0], o }, 1, 0); return [o.c === null, o.torna > 0, A_.AR.corpi.length, G.passanti.length - n, G.passanti.filter(q => q.morto).length]; }); ko(r[0] && r[1] && r[2] === 1 && r[3] <= 1 && r[4] === r[3], 'bruno mort ' + r);
    await p.waitForFunction(() => G.GU.tutti.some(z => z.chi && z.modo === 'traf')); const v = await p.evaluate(() => { const z = G.GU.tutti.find(z => z.chi && z.modo === 'traf'); A_.muore({ e: z.chi, z }, 1, 0); return [z.chi, z.modo, A_.AR.corpi.length]; }); ko(v[0] === null && v[1] === 'ferma' && v[2] === 2, 'vespa ' + v);
    await p.evaluate(() => { const g = G.gente.find(z => z.tipo === 'ascolto' && z.c); window.g_ = g; G.x = g.x + 5; G.y = g.y; G.a = G.yaw = -Math.PI / 2; G.attesa = true; }); await arriva(p); const b = await p.locator('#colpo').boundingBox(); await p.mouse.move(b.x + 30, b.y + 30); await p.mouse.down(); await p.waitForFunction(() => !g_.c); await foto(p, 's2'); await p.mouse.up(); ko(await p.evaluate(() => G.passanti.filter(q => q.id === 'fuga').length >= 1), 'le groupe fuit');
    await p.evaluate(() => { const o = G.gente.find(z => z.id === 'bruno'); o.torna = G.tempo; G.x = o.x + 60; }); await t(p, 1500); ko(await p.evaluate(() => !!G.gente.find(z => z.id === 'bruno').c), 'bruno revient'); await t(p, 1500); await foto(p, 's3');
  }
  if (M === 'pose') { // gros plans : garde, coup, pistolet, mitraillette
    await p.evaluate(() => import('./armi.js').then(m => { window.A_ = m; })); await t(p, 500); await p.evaluate(() => { document.getElementById('hud').style.display = 'none'; G.x = -34; G.y = -20; G.foto = 1.3; G.pitch = .02; for (const k of ['bulle', 'fumetto']) { const e = document.getElementById(k); if (e) e.style.display = 'none'; } const a = .62; Object.defineProperty(G, 'a', { get: () => a, set() {} }); }); let n = 0;
    for (const [arma, fuoco, mira] of [[0, 1, 1], [1, 0, 1], [2, 0, 1], [1, 0, 0], [2, 0, 0]]) for (const g of [1.9, -2.5]) { await p.evaluate(([a, g]) => { A_.AR.arma = a; G.yaw = .62 + g; G.guardato = 1e9; }, [arma, g]); await p.evaluate(([m, f]) => { clearInterval(window.I_); window.I_ = setInterval(() => { if (m) A_.AR.mira = 2; A_.AR.premi = !!f; }, 15); }, [mira, fuoco]); await t(p, 1900); await foto(p, 'q' + n++); }
  }
  if (M === 'nuovo') { // les gens changent de sujet, les personnages ont plusieurs discussions, les passants aussi
    await p.evaluate(() => { for (const g of G.gente) if (g.temi) for (const i of g.temi) UI_.ascolti[i].b.splice(2); }); await va(p, 'a1'); const n = await p.evaluate(() => G.gente.find(g => g.id === 'a1').temi.length); ko(n === 3, 'tre argomenti'); await p.waitForFunction(() => __st['fatti/a1'] && G.gente.some(g => g.temi?.[0] === 1 && g.id !== 'a1'), null, { timeout: 50000 }); await p.evaluate(() => { G.gente.find(g => g.temi?.[0] === 1).pausa = .01; }); await p.waitForFunction(() => G.gente.find(g => g.temi?.[0] === 1).riga >= 0); await t(p, 300); await foto(p, 'n1'); ko((await p.evaluate(() => document.querySelector('#asc b').textContent)) !== 'Il primo appuntamento', 'titolo nuovo');
    for (let k = 0; k < 3; k++) { await p.evaluate(() => { G.attesa = false; }); await va(p, 'bruno'); await cl(p, 'parla'); await t(p, 250); if (k === 1) { await foto(p, 'n2'); await forma(p, 'cap2'); } for (let i = 0; i < 14; i++) { if (!await p.locator('[data-a=scelgo]').count()) break; await primo(p, 'scelgo'); await t(p, 60); } if (k === 1) { await foto(p, 'n3'); await forma(p, 'fine2'); } await cl(p, 'chiudi'); await t(p, 200); }
    const s = await st(p); for (const k of ['d-bruno', 'd-bruno-1', 'd-bruno-2']) ko(s['fatti/' + k], k); await p.evaluate(() => { const g = G.passanti.find(z => z.e && z.p); window.P_ = g; window.I_ = g.i; G.x = g.e.x + .9; G.y = g.e.y; }); await p.waitForFunction(() => G.vicino && G.vicino.tipo === 'passante'); await p.evaluate(() => { window.P_ = G.vicino; window.I_ = G.vicino.i; document.querySelector('#parlab').click(); }); await t(p, 300); await primo(p, 'scelgo'); await primo(p, 'scelgo'); await cl(p, 'chiudi'); ko(await p.evaluate(() => P_.i !== I_ && !!P_.p), 'passante con frase nuova'); ko(await p.evaluate(() => G.passanti.every(z => z.p)), 'tutti i passanti parlano');
    await cl(p, 'dialoghi'); await t(p, 150); await foto(p, 'n4'); await forma(p, 'lista'); await p.locator('[data-a=vaia]').last().click(); await t(p, 300); await cl(p, 'andiamo'); await arriva(p); await p.waitForFunction(() => G.gente.some(g => g.voluto), null, { timeout: 5000 });
  }
  if (M === 'traffico') { // simulazione : circolazione e guida a caso, mai dentro un muro
    const r = await p.evaluate(async () => {
      const U = await import('./guida.js'), GU = U.GU, W = G.W, o = {}; G.fermo = false; window.requestAnimationFrame = () => 0; await new Promise(r => setTimeout(r, 400));
      const dentro = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; };
      const muro = q => { const T = W.T.get(Math.floor(q.x / 200) + ',' + Math.floor(q.y / 200)); return T && T.case.some(b => b[0] !== 't' && !String(b[3]).includes('3') && dentro(b[2], q.x * 10, q.y * 10)); };
      for (const [n, x, y] of [['piazza', -60, -40], ['veneto', -1237, 269], ['stazione', -44, 800], ['parco', -1100, 700]]) {
        G.x = x; G.y = y; while (W.aggiorna(x, y, 30)); W.sparse(x, y); GU.prima = true; let vel = 0, c = 0, fermi = 0, sovr = 0, muri = 0, camp = 0; G.passanti.forEach(p => { p.e?.togli(); p.e = null; }); const S = {};
        for (let s = 0; s < 1800; s++) { U.traffico(.033); if (s % 15 === 0 && s > 60) { const T = GU.tutti.filter(z => z.modo === 'traf'); camp++; c += T.length; for (const z of T) { vel += z.v; if (z.v < .3) fermi++; if (!Number.isFinite(z.x + z.a)) muri += 1000; if (muro(z)) { muri++; (o.dove ??= {})[Math.round(z.x / 12) * 12 + ',' + Math.round(z.y / 12) * 12 + ' ' + (W.M.vie[z.s[1]] || '') + z.s[0]] = 1; } for (const w of T) if (w !== z && Math.hypot(w.x - z.x, w.y - z.y) < 1.9) { sovr++; (o.sopra ??= {})[[n, z.k, w.k, Math.round(z.x), Math.round(z.y), z.v.toFixed(0), w.v.toFixed(0), Math.round(Math.cos(z.a - w.a) * 10), W.M.vie[z.s[1]], W.M.vie[w.s[1]]].join()] = s; } } } }
        o[n] = { auto: +(c / camp).toFixed(1), kmh: +(vel / c * 3.6).toFixed(1), fermi: +(fermi / c).toFixed(2), sovrapposte: +(sovr / c).toFixed(3), muri: +(muri / c).toFixed(4) };
        let d = 0, mu = 0, vm = 0, urti = 0; for (let k = 0; k < 8; k++) { const v = W.via(x + Math.sin(k) * 60, y + Math.cos(k * 1.7) * 60, 60, s => s[0] <= 5); if (!v) continue; const z = { k: ['43', '62', '76', '337'][k % 4], c: '#fff', x: v.x, y: v.y, a: v.a + Math.PI / 2, v: 0, st: 0, gi: 0, alt: 0, modo: 'ferma', sx: 0, sy: 0, sr: 0 }; GU.tutti.push(z); GU.veicolo = { f: { o: z } }; U.ruba(); if (!GU.io) { mu += 1e6; break; } const q0 = { x: z.x, y: z.y }; for (let s = 0; s < 420; s++) { GU.gas = s % 90 < 70 ? 1 : 0; GU.freno = s % 90 > 78 ? 1 : 0; G.joy = [Math.sin(s * .031 + k) * .9, 0]; U.guido(.033); if (s % 30 === 0) { W.aggiorna(G.x, G.y, 20); W.sparse(G.x, G.y); } U.traffico(.033); vm = Math.max(vm, z.v); d++; if (muro(z)) mu++; if (!Number.isFinite(z.x)) mu += 1000; } U.scendi(true); if (muro(G)) urti++; if (GU.io) urti += 100; }
        o[n].guida = { passi: d, nei_muri: mu, vmax: +(vm * 3.6).toFixed(0), sceso_nel_muro: urti };
      }
      { const t = (n, f) => { const a = performance.now(); for (let i = 0; i < n; i++) f(i); return +((performance.now() - a) / n).toFixed(2); }; G.x = -60; G.y = -40; while (W.aggiorna(G.x, G.y, 30)); o.dove = { ...o.dove, ms_sparse: t(20, () => W.sparse(G.x, G.y)), ms_traffico: t(100, () => U.traffico(.016)) }; } return o;
    });
    console.log(JSON.stringify(r, null, 1)); for (const k in r) if (k !== 'dove' && k !== 'sopra') { ko(r[k].muri < .03 && r[k].sovrapposte < .06, 'traffico ' + k); ko(r[k].guida.nei_muri <= r[k].guida.passi * .002 && !r[k].guida.sceso_nel_muro, 'guida ' + k); }
  }
  if (M === 'passi') {
    const a = await p.evaluate(() => [G.x, G.y]); await p.mouse.move(85, 350); await p.mouse.down(); await p.mouse.move(85, 290); await t(p, 5000); await foto(p, 'p1'); await p.mouse.up();
    const b = await p.evaluate(() => [G.x, G.y, G.metri, G.joy]); ko(Math.hypot(b[0] - a[0], b[1] - a[1]) > .5, 'cammina ' + b); ko(b[3][0] === 0, 'joystick torna');
    const y = await p.evaluate(() => G.yaw); await p.mouse.move(600, 200); await p.mouse.down(); await p.mouse.move(700, 200, { steps: 4 }); await p.mouse.up(); ko(Math.abs(await p.evaluate(() => G.yaw) - y) > .2, 'guarda');
    await cl(p, 'corri'); ko(await p.evaluate(() => G.corre), 'corre');
    // passeggiate a caso in quattro quartieri : mai dentro un muro
    const r = await p.evaluate(() => {
      const W = G.W, o = []; let n = 0;
      const dentro = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; };
      const muro = q => { const T = W.T.get(Math.floor(q.x / 200) + ',' + Math.floor(q.y / 200)); return T && T.case.some(b => b[0] !== 't' && !String(b[3]).includes('3') && dentro(b[2], q.x * 10, q.y * 10)); };
      for (const [x, y] of [[-60, -40], [-1237, 269], [-150, 97], [-1206, 870]]) {
        while (W.aggiorna(x, y, 30)); W.sparse(x, y);
        for (let k = 0; k < 40; k++) {
          const q = { x: x + Math.sin(k) * 25, y: y + Math.cos(k * 1.7) * 25 }; if (muro(q)) continue; let a = k;
          for (let s = 0; s < 120; s++) { a += Math.sin(s * k) * .2; W.passo(q, Math.cos(a) * .15, Math.sin(a) * .15, .34); }
          n++; if (muro(q)) o.push([x, y, k, +q.x.toFixed(1), +q.y.toFixed(1)]);
        }
      }
      return [n, o];
    });
    const gm = await p.evaluate(() => { const W = G.W, dentro = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; }; return G.gente.filter(g => g.P.some(q => W.T.get(Math.floor(q.x / 200) + ',' + Math.floor(q.y / 200))?.case.some(b => b[0] !== 't' && dentro(b[2], q.x * 10, q.y * 10)))).map(g => g.id + ' ' + Math.round(g.x) + ',' + Math.round(g.y)); }); console.log('persone', 'nei muri', gm.join(' ; ')); ko(!gm.length, 'persone nei muri');
    console.log('passeggiate', r[0], 'nei muri', JSON.stringify(r[1])); ko(r[1].length <= r[0] * .01, 'attraversa muri');
  }
};
