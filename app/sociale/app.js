// Avvio, navigazione, tocchi. Le pagine sono in schermi.js e pratica.js.
const TENUTI = ['f', 'lez', 'sit', 'sim', 'pa', 'te', 'ote', 'es', 'rx', 'chi', 'tema', 'reg', 'asim', 'com', 'par', 'diff', 'cambiato'];
let S = { f: {}, ...lire('si-schermo', {}), occ: {}, err: {} }, rotta = '', prec = [], sporco = false, tb = 0;
const vue = $('vue'), foglio = $('foglio'), nav = $('nav');
const salvaS = () => garder('si-schermo', Object.fromEntries(TENUTI.filter(k => S[k] != null).map(k => [k, S[k]])));
const dire = (t, ms = 3200) => { const b = $('bolla'); b.textContent = t.replace(/'/g, '’'); b.hidden = false; clearTimeout(tb); tb = setTimeout(() => { b.hidden = true; }, ms); };
const foglioA = (t, h) => { foglio.innerHTML = `<header><h2>${t}</h2><button class="tondo" data-a="chiudi" aria-label="Chiudi">${ic('x')}</button></header>${h}`; tipo(foglio); if (!foglio.open) foglio.showModal(); };
const chiudi = () => { if (foglio.open) foglio.close(); };
const chiedi1 = (t, s, a, si) => foglioA(t, `<p>${s}</p>${btn(a, si, 'pieno largo')}${btn('chiudi', 'No, lascia così', 'nudo largo')}`);

const TAB = [['home', 'casa', 'Home'], ['percorsi', 'bussola', 'Percorsi'], ['simulatore', 'parla', 'Simulatore'], ['progressi', 'barre', 'Progressi'], ['profilo', 'io', 'Profilo']];
const VISTE = { home: vCasa, percorsi: vPercorsi, simulatore: vSimulatore, progressi: vProgressi, profilo: vProfilo, situazioni: () => vSituazioni(''), espressioni: vEspressioni, frasi: vFrasi, sfida: vSfida, esercizi: vEsercizi, test: vTest, parole: vParole, salvate: vSalvate, ripasso: vRipasso, cerca: vCerca };
const CON = { p: vPercorso, l: vLezione, g: vSituazioni, s: vSituazione, x: vScena, y: vPassata, e: vEsercizio, f: vFrase };
const TAB_DI = r => ({ simulatore: 'simulatore', progressi: 'progressi', profilo: 'profilo', salvate: 'profilo', ripasso: 'profilo', percorsi: 'percorsi', situazioni: 'percorsi', espressioni: 'percorsi', cerca: 'percorsi' }[r] || { p: 'percorsi', l: 'percorsi', g: 'percorsi', s: 'percorsi', x: 'simulatore', y: 'progressi' }[r[1] === '-' ? r[0] : ''] || 'home');
// Tipografia italiana: apostrofi curvi, virgolette basse senza spazi. Mai in quello che l'utente sta scrivendo.
const tipo = r => { const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (n.parentNode.tagName === 'TEXTAREA') continue; const t = n.data.replace(/'/g, '’').replace(/«\s/g, '«').replace(/\s»/g, '»'); if (t !== n.data) n.data = t; } };
const leggiR = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
const vai = r => { if (leggiR() === r) disegna(1); else location.hash = r; };
const PIENO = () => /^[lxse]-/.test(rotta) || rotta === 'ripasso';

function disegna(su) {
  sporco = false; if (!caricato && !profilo()) { vue.innerHTML = `<div class="avvio">${LOGO}</div>`; return; }
  const inizio = !profilo(); if (!inizio && !prog()) { if (!caricato) { vue.innerHTML = `<div class="avvio">${LOGO}</div>`; return; } scrivi('giorni', oggi(), { prog: creaProgramma() }); S.pa = S.te = S.ote = null; }
  const t = document.activeElement, k = t?.dataset?.f, a = k && [t.selectionStart, t.selectionEnd], corre = vue.querySelector('.corre')?.scrollLeft, [, c, x] = rotta.match(/^([plgsxyef])-(.+)$/) || [], fin = !inizio && PIENO();
  vue.innerHTML = inizio ? vInizio() : c ? CON[c](x) : (VISTE[rotta] || vCasa)(); tipo(vue); nav.hidden = inizio || fin; document.body.className = inizio ? 'nuovo' : fin ? 'pieno' : '';
  if (!nav.hidden) { const q = TAB_DI(rotta); nav.innerHTML = TAB.map(([r, i, n]) => `<a href="#${r}"${q === r ? ' aria-current="page"' : ''}>${ic(i)}<span>${n}</span></a>`).join(''); }
  if (k) { const n = vue.querySelector(`[data-f="${CSS.escape(k)}"]`); if (n && !n.disabled) { n.focus({ preventScroll: true }); try { n.setSelectionRange(...a); } catch {} } }
  const r = vue.querySelector('.corre'); if (r) { if (su || corre == null) { const s = r.querySelector('[aria-current]'); if (s) r.scrollLeft = s.offsetLeft - 60; } else r.scrollLeft = corre; }
  vue.querySelectorAll('textarea').forEach(cresci); if (su) { scrollTo(0, 0); vue.classList.remove('entra'); void vue.offsetWidth; vue.classList.add('entra'); } salvaS(); battito();
}
const cresci = t => { t.style.height = 'auto'; t.style.height = Math.min(260, t.scrollHeight + 2) + 'px'; };
alCambio = () => { if (document.activeElement?.closest?.('#vue') && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) { sporco = true; return; } disegna(); };
setInterval(battito, 250);

// Una chiamata a Claude: occupato, errore detto chiaramente, risposta controllata prima di mostrarla
async function chiama(k, fa, controlla, poi) {
  if (S.occ[k]) return; delete S.err[k]; if (!sample) { S.err[k] = claudeOk === false ? 'Claude non è disponibile qui. Apri l’app da claude.ai con il tuo account.' : 'Claude si sta collegando. Riprova tra un attimo.'; return disegna(); }
  S.occ[k] = 1; disegna(); try { const r = controlla(await fa()); if (!r) throw {}; delete S.occ[k]; poi(r); } catch (e) { delete S.occ[k]; S.err[k] = errore(e); } disegna(); if (k === 'sim') giuChat();
}

const A = {
  ...A_LEZ, ...A_SIT, ...A_SIM, ...A_ES, ...A_TE, ...A_PA, ...A_RI, chiudi,
  indietro: d => { if (prec.length > 1) { prec.pop(); history.back(); } else vai(d.r); },
  campana: () => { const a = avvisi(); foglioA('Promemoria', a.length ? `<div class="lista">${a.map(([r, i, t, s]) => riga(r, i, t, s)).join('')}</div>` : '<p>Niente in sospeso. Qui trovi la sfida in corso e le cose da ripassare.</p>'); },
  giorno: d => { const g = giorno(d.g), T = { sit: 'Situazione reale', sim: 'Simulazione', sf: 'Sfida', esp: 'Espressioni', es: 'Esercizio a voce', te: 'Mini test' }; foglioA(dataTx(d.g, { weekday: 'long', day: 'numeric', month: 'long' }), d.g > oggi() ? '<p>Deve ancora arrivare.</p>' : !g.n ? `<p>${d.g === oggi() ? 'Ancora niente, oggi. Basta una situazione per segnare il giorno.' : 'Nessun allenamento.'}</p>` : `<p>${g.n} ${g.n === 1 ? 'cosa finita' : 'cose finite'}. Programma: ${fatteG(d.g)} di ${VOCI.length}.</p><div class="lista">${VOCI.map(k => `<div class="riga ferma${g.ok?.[k] ? ' ok' : ''}"><span class="cerchio">${g.ok?.[k] ? ic('ok') : ''}</span><span class="tt"><b>${T[k]}</b></span></div>`).join('')}</div>`); },
  diff: d => { const l = S.diff || profilo()?.diff || []; S.diff = l.includes(d.k) ? l.filter(x => x !== d.k) : [...l, d.k]; S.cambiato = 1; disegna(); },
  inizia: () => { scrivi('io', 'profilo', { nome: (S.f.nome || '').trim().slice(0, 24), diff: S.diff, liv: 1, d: oggi() }); S.diff = S.cambiato = null; delete S.f.nome; vai('home'); disegna(1); },
  salvaP: () => { scrivi('io', 'profilo', { nome: (S.f.nome ?? nome()).trim().slice(0, 24), diff: S.diff || profilo().diff }); S.diff = S.cambiato = null; delete S.f.nome; dire('Salvato.'); document.activeElement?.blur?.(); disegna(); },
  azzera: () => chiedi1('Cancellare tutto?', 'Lezioni, situazioni, simulazioni, sfide e frasi salvate spariscono per sempre.', 'azzera2', 'Sì, cancella tutto'),
  azzera2: () => { COLS.forEach(c => Object.keys(D(c)).forEach(id => cancella(c, id))); S = { f: {}, occ: {}, err: {} }; garder('si-schermo', null); chiudi(); prec = []; vai('home'); disegna(1); },
  tieni: d => { const g = righeDi('salvate').find(s => s.t === d.t); if (g) { cancella('salvate', g.id); dire('Tolta dalle tue frasi.'); } else { scrivi('salvate', 'k' + Date.now(), { t: d.t, da: d.da, q: d.q, d: oggi(), n: 0, p: piu(oggi(), 1) }); dire('Salvata. La trovi in Profilo.'); } disegna(); }, viaF: d => { cancella('salvate', d.id); disegna(); },
  accetta: d => { const c = sfidaCorso(); if (c && c.id !== d.id) cancella('sfide', c.id); scrivi('sfide', d.id, { st: 'corso', d0: oggi() }); dire('Accettata. Torna qui quando l’hai fatta.'); if (rotta === 'sfida') disegna(); else vai('sfida'); }, com: d => { S.com = d.k; disegna(); },
  sfidaOk: () => { const t = (S.f.sfida || '').trim(), id = prog().sf; if (!S.com) return dire('Scegli com’è andata.'); if (t.length < 15) return dire('Racconta un po’ di più: bastano due righe.'); scrivi('sfide', id, { st: 'fatta', d1: oggi(), com: S.com, testo: t }); segna('sf'); delete S.f.sfida; S.com = null; disegna(1); dire('Segnata. Questa era la parte difficile.'); },
  cambiaSf: () => { const id = prog().sf, l = SFIDE.filter(s => !D('sfide')[s.id] && s.id !== id), x = sfida(id), v = l.filter(s => s.liv === x.liv); if (D('sfide')[id]?.st === 'corso') cancella('sfide', id); const n = mischia(v.length ? v : l.length ? l : SFIDE.filter(s => s.id !== id))[0]; scrivi('giorni', oggi(), { prog: { ...prog(), sf: n.id } }); disegna(1); },
  tema: d => { S.tema = d.k; disegna(); }, chi: d => { S.chi = S.chi === d.k ? null : d.k; disegna(); }, reg: d => { S.reg = d.k; S.mostra = 0; disegna(); }, altre: () => { S.mostra = (S.mostra || 30) + 40; disegna(); },
  rispondi: () => { const q = (S.f.frase || '').trim(); if (q.length < 2) return dire('Scrivi la frase che hai ricevuto.'); const f = PRONTE.find(x => nudo(x.q) === nudo(q)); if (f && S.rx?.q !== q && !S.chi) { S.rx = { q, r: f.r }; return disegna(); } chiama('frase', () => sample.json(chiediRisposte(q, S.chi), RAPIDO), vRisposte, r => { S.rx = { q, ...r }; }); },
  provaF: d => { S.f.frase = d.q; S.rx = { q: d.q, r: PRONTE.find(x => x.q === d.q)?.r || [] }; vai('frasi'); setTimeout(() => A.rispondi(), 80); },
};

addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset, b); else if (e.target === foglio) chiudi(); else if (e.target.closest('dialog a')) chiudi(); });
addEventListener('input', e => { const t = e.target, k = t.dataset.f; if (!k) return; S.f[k] = t.value; if (t.tagName === 'TEXTAREA') cresci(t); if (k === 'cerca') { const x = document.createElement('div'); x.innerHTML = vCerca(); $('esiti').innerHTML = x.querySelector('#esiti').innerHTML; tipo($('esiti')); } if (k === 'nome' && rotta === 'profilo' && !S.cambiato) { S.cambiato = 1; disegna(); } if (k === 'sim' && S.sim) S.sim.sce = null; salvaS(); });
addEventListener('change', e => { const t = e.target; if (t.dataset.a2) { A[t.dataset.a2](t.dataset, t); salvaS(); } });
addEventListener('keydown', e => { if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; const a = { sim: 'invia', frase: 'rispondi', nome: profilo() ? 'salvaP' : 'inizia' }[e.target.dataset?.f]; if (!a) return; e.preventDefault(); vue.querySelector(`[data-a="${a}"]`)?.click(); });
addEventListener('focusout', () => setTimeout(() => { if (sporco) alCambio(); }, 150));
addEventListener('hashchange', () => { const p = rotta; rotta = leggiR(); if (prec.at(-1) !== rotta) prec.push(rotta); if (S.lez?.p === 5) S.lez = null; if (p.startsWith('s-')) { S.sit = null; delete S.f.mia; } if (p === 'test') { S.te = S.ote = null; } if (p === 'ripasso' || rotta === 'ripasso') S.rip = null; if (p.startsWith('e-')) S.es = null; if (S.sim?.chiusa) S.sim = null; S.mostra = 0; S.err = {}; S.par = {}; if (rotta !== 'profilo' && profilo()) { S.diff = S.cambiato = null; delete S.f.nome; } chiudi(); disegna(1); });

rotta = leggiR(); prec = [rotta]; if (S.es?.fino && S.es.fino < Date.now()) S.es = { id: S.es.id, fatto: 1, si: [] }; if (S.lez && !lezione(S.lez.id)) S.lez = null; if (S.sim && !scena(S.sim.sc)) S.sim = null;
disegna(); collega();
