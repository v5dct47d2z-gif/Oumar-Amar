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
    await p.evaluate(() => 0); const r = await p.evaluate(async () => { const SU = await import('./suono.js'), V = Object.keys(VOCE), o = []; SU.sblocca(); for (const t of V) { const a = await SU.dici(t, .5); if (!a || a.durata < .4 || a.durata > 14) o.push(t + ' ' + (a && a.durata)); else a.ferma(); } return [V.length, o]; });
    console.log('voci', r[0]); ko(!r[1].length, 'voci mancanti ' + r[1].join(' ; '));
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
    console.log('passeggiate', r[0], 'nei muri', JSON.stringify(r[1])); ko(r[1].length <= r[0] * .01, 'attraversa muri');
  }
};
