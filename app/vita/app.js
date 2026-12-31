{
// ---------- Icônes ----------
const ICO = {
  stop: '<rect x="7" y="7" width="10" height="10" rx="1.500"/>', attesa: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3.500"/>',
  casa: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>', mappa: '<path d="M12 21s7-6.500 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>', gente: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.300 3.300 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.600 3.500 5.500"/>', libro: '<path d="M12 6c-2-1.500-5-2-8-1.500V19c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v14.500"/>', prog: '<path d="M5 20v-7M12 20V5M19 20v-10"/>',
  tazza: '<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M9 3v2.500M13 3v2.500"/>', goccia: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>', forchetta: '<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 12.500V21M17 3c-2 2-2.500 5-2.500 8H17zM17 11v10"/>', occhio: '<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.500"/>', telefono: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>', luna: '<path d="M20 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10.500z"/>', porta: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3.500 21h17M14.500 12h.01"/>', via: '<path d="M8 21 10 3M16 21 14 3M12 5v2M12 11v2M12 17v2"/>',
  busta: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>', borsa: '<path d="M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2"/>', piazza: '<path d="M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M4 10l8-6 8 6z"/>', panchina: '<path d="M4 10h16M4 13.500h16M6 13.500V20M18 13.500V20M6 10V6M18 10V6"/>', corsa: '<circle cx="14" cy="4.500" r="1.800"/><path d="M13 8l-3.500 4 4 2.500V20M13 8l4 3.500M9.500 12 6 11M11.500 15 8 20"/>', orologio: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', orecchio: '<path d="M7 10a5 5 0 0 1 10 0c0 4-4 4.500-4 8a2.500 2.500 0 0 1-5 .5M10 10a2 2 0 0 1 4 0c0 1.500-1.500 2-1.500 3"/>', tram: '<rect x="6" y="5" width="12" height="12" rx="2.500"/><path d="M6 11h12M9 2.500h6M12 2.500V5M8 21l1.500-4M16 21l-1.500-4M9.500 14h.01M14.500 14h.01"/>', albero: '<path d="M12 21v-7M12 3a5 5 0 0 0-4.500 7A4 4 0 0 0 9 17h6a4 4 0 0 0 1.500-7A5 5 0 0 0 12 3z"/>', palla: '<circle cx="12" cy="12" r="8.500"/><path d="m12 8 3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 8V3.500M15.800 10.800l4.300-1.400M14.300 15.200l2.700 3.600M9.700 15.200 7 18.800M8.200 10.800 3.900 9.400"/>',
  sole: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', nuvola: '<path d="M7 18a4 4 0 0 1-.5-8A5.500 5.500 0 0 1 17 9a4.500 4.500 0 0 1 .5 9z"/>', pioggia: '<path d="M7 14a4 4 0 0 1-.5-8A5.500 5.500 0 0 1 17 5a4.500 4.500 0 0 1 .5 9M8 17l-1 3M12.500 17l-1 3M17 17l-1 3"/>', vento: '<path d="M3 9h11a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', invia: '<path d="M12 20V5M6 11l6-6 6 6"/>', idea: '<path d="M9 17.500h6M10 20.500h4M8.500 14.500a6 6 0 1 1 7 0c-.5.500-.5 1-.5 2h-6c0-1 0-1.500-.5-2z"/>', silenzio: '<path d="M4 5h16v11H11l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>', suono: '<path d="M4 10v4h3.500L12 18V6L7.500 10zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', chiudi: '<path d="M6 6l12 12M18 6 6 18"/>', va: '<path d="m9 5 7 7-7 7"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', piu: '<path d="M12 5v14M5 12h14"/>', cuore: '<path d="M12 20S4 15 4 9a4.300 4.300 0 0 1 8-2 4.300 4.300 0 0 1 8 2c0 6-8 11-8 11z"/>', forza: '<path d="M13 3 5 13.500h6L10 21l8-10.500h-6z"/>', mira: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><path d="M12 12h.01"/>', ruota: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>', data: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>', cestino: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ICO.va}</svg>`;
const faccia = (p, c = '') => `<span class="faccia ${c}" style="background-image:url('img/${esc(p.foto)}.jpg')"></span>`;
const onda = '<span class="onda" aria-hidden="true">' + [5, 11, 7, 16, 9, 19, 12, 7, 15, 6].map(h => `<i style="height:${h}px"></i>`).join('') + '</span>';
const euro = n => n.toFixed(2).replace('.', ',') + ' €';
const btn = (a, t, c = '', x = '') => `<button class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
const nota = t => `<p class="nota">${t}</p>`;

// ---------- État de l'écran ----------
let S = { qui: [], per: '', gesto: null, c: null, f: { txt: '', cerca: '' }, filtro: 'tutte', nuovi: 0 }, tm = 0, rotta = '';
const vue = $('vue'), par = $('parla'), foglio = $('foglio');
const dire = (t, ms = 3200) => { const b = $('bulle'); b.textContent = t; b.hidden = false; clearTimeout(tm); tm = setTimeout(() => { b.hidden = true; }, ms); };

// ---------- Voix ----------
const REG = typeof VOCE === 'object' ? VOCE : {}, suoni = {}, pacchi = {};
const pulito = t => String(t).replace(/[«»]/g, '').replace(/…/g, '...').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
window.SUONI = o => Object.assign(suoni, o);
const pacco = q => pacchi[q] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'voce/' + q + '.js'; s.onload = ok; s.onerror = () => { delete pacchi[q]; s.remove(); no(); }; document.head.append(s); });
// Une seule voix à la fois. voce = ce qu'on a demandé : 'carica' (elle arrive) puis 'parla'.
// Pendant 'carica', les appuis en plus ne font rien : avant, chacun relançait tout et la voix ne démarrait jamais.
let suono = null, voce = null, giro = 0, attesaV = 0, ttsPronto = false;
const icV = k => ic(voce?.k !== k ? 'suono' : voce.stato === 'carica' ? 'attesa' : 'stop'), etV = k => voce?.k !== k ? 'Écouter' : voce.stato === 'carica' ? 'La voix arrive' : 'Arrêter';
const bottoneV = (t, attr, cl = '') => { const k = pulito(t); return `<button class="${cl} ascolta1 ${voce?.k === k ? voce.stato : ''}" data-k="${esc(k)}" ${attr} aria-label="${etV(k)}">${icV(k)}</button>`; };
function segna(v) {
  voce = v; if (!v || v.stato === 'parla') clearTimeout(attesaV); document.body.classList.toggle('suona', v?.stato === 'parla');
  document.querySelectorAll('.ascolta1').forEach(b => { const k = b.dataset.k; b.classList.toggle('carica', v?.k === k && v.stato === 'carica'); b.classList.toggle('parla', v?.k === k && v.stato === 'parla'); b.innerHTML = icV(k); b.setAttribute('aria-label', etV(k)); });
}
const zitto = () => { giro++; suono?.pause(); if (voce?.tts) try { tts?.stop(); } catch {} segna(null); };
function inizia(k, claude, auto) {
  const g = ++giro; if (voce?.tts && !claude) try { tts?.stop(); } catch {} if (claude) suono?.pause();
  segna({ k, stato: 'carica', tts: claude, t: Date.now() }); clearTimeout(attesaV); attesaV = setTimeout(() => { if (g !== giro) return; zitto(); if (!auto) dire('La voix met trop de temps. Réessaie.'); }, claude ? 20000 : 10000); return g;
}
const parte = g => { if (g === giro && voce?.stato === 'carica') { document.body.classList.add('parlato'); segna({ ...voce, stato: 'parla', t: Date.now() }); } };
const finita = (g, t) => { if (g !== giro) return; segna(null); if (t) dire(t, 4000); };
// Déjà demandée ? On attend si elle arrive, on coupe si elle parle (sauf juste après le début : c'est un appui en trop)
const giaVoce = k => { if (voce?.k !== k) return false; if (voce.stato === 'parla' && Date.now() - voce.t > 700) zitto(); return true; };
async function ascolta(t, auto) {
  const k = pulito(t), f = REG[k]; if (!f) return false; const g = inizia(k, false, auto), a = suono ??= new Audio(); a.onended = a.onpause = null;
  try {
    if (!suoni[f[1]]) { a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; a.play().catch(() => {}); await pacco(f[0]); if (g !== giro) return true; }
    a.src = 'data:audio/mpeg;base64,' + suoni[f[1]]; await a.play(); parte(g); a.onended = () => finita(g); a.onpause = () => { if (a.paused) finita(g); }; if (a.ended) finita(g);
  } catch (e) { finita(g, auto ? '' : e?.name === 'NotAllowedError' ? 'Touche encore une fois pour écouter.' : 'Le son n’est pas passé. Réessaie.'); }
  return true;
}
const TIMBRI = { m: ['rounded', 'buttery'], f: ['airy', 'glassy'] }, ERRV = { busy: 'La dictée est en cours. Arrête-la, puis réessaie.', rate_limited: 'Trop de voix demandées d’un coup. Attends un peu.', not_granted: 'La voix de Claude est désactivée pour cette page.' };
function leggiClaude(righe, pers, k, auto) {
  if (!tts) return; if (!ttsPronto) { ttsPronto = true; try { tts.onLine?.(() => { if (voce?.tts) parte(giro); }); tts.onState?.(s => { if (s.state === 'speaking' && voce?.tts) parte(giro); }); } catch {} }
  const g = inizia(k, true, auto); let x; try { x = tts.speak(righe.map(r => { const i = Math.max(0, pers.findIndex(p => p.nome === r.n)), p = pers[i]; return { text: r.it, voice: TIMBRI[p.s][i % 2], rate: p.eta > 64 ? .9 : p.eta < 30 ? 1.1 : 1 }; })); } catch (e) { x = Promise.reject(e); }
  Promise.resolve(x).then(() => finita(g), e => finita(g, auto || /stop|cancel|abort|interrupt|replac/.test(e?.code) ? '' : ERRV[e?.code] || 'La voix n’est pas partie. Réessaie.'));
}
const siSente = t => REG[pulito(t)] || tts;
function di(t, n) { const k = pulito(t); if (giaVoce(k)) return; if (REG[k]) return ascolta(t); leggiClaude([{ it: t, n }], S.c?.pers || [{ nome: '', s: 'm', eta: 30 }], k); }

// ---------- Micro ----------
// Dans l'appli Claude sur téléphone, le micro des pages est toujours refusé : on ouvre alors le clavier, qui a son propre micro.
const Ric = window.SpeechRecognition || window.webkitSpeechRecognition; let ric = null, senzaMic = !Ric;
const TASTIERA = 'Ici, le micro de la page est bloqué. Utilise celui de ton clavier (en bas à droite), clavier en italien.';
function alClavier() { const x = $('prova') || (foglio.open ? null : $('txt')); x?.focus(); dire(x ? TASTIERA : 'Le micro est bloqué ici, je ne peux pas vérifier ta prononciation.', 6000); }
// forza : on part ou on envoie, donc on coupe net et on oublie ce qui arrive après
function fermaMic(forza) { const r = ric; if (!r || (!forza && Date.now() - r.t0 < 500)) return; if (forza) r.chiudi(true); try { r.stop(); } catch {} setTimeout(() => r.chiudi(), 1500); }
function detta(su, fine) {
  if (ric) return fermaMic(); if (senzaMic) return alClavier(); zitto();
  const r = ric = new Ric(); r.t0 = Date.now(); r.lang = LINGUA.codice; r.interimResults = true; r.continuous = true; let t = '', fatto = false;
  // Le téléphone oublie parfois de dire que c'est fini : sans ça, le bouton restait bloqué
  r.chiudi = muto => { if (fatto) return; fatto = true; if (ric === r) { ric = null; document.body.classList.remove('micro'); } if (muto !== true) fine?.(t); };
  r.onresult = e => { if (fatto) return; t = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); su(t); };
  r.onerror = e => { if (/not-allowed|service|audio-capture/.test(e.error)) { senzaMic = true; alClavier(); } else if (e.error === 'no-speech') dire('Je n’ai rien entendu. Réessaie.'); else if (e.error !== 'aborted') dire('Le micro s’est coupé. Réessaie.'); setTimeout(() => r.chiudi(), 300); };
  r.onend = () => r.chiudi(); document.body.classList.add('micro'); try { r.start(); } catch { r.chiudi(); dire('Le micro n’a pas démarré. Réessaie.'); }
}

// ---------- Écran principal : la scène ----------
const cielo = () => { const m = meteo(); return `<button class="chip cielo" data-a="tempo" aria-label="Avancer dans le temps"><span>${dataTx(st().g)}</span><b>${oraTx()}</b><span><em>Giorno ${st().g}</em>${ic(m.ico)}${m.t}°</span></button>`; };
const sfondo = (f, l) => { const p = meteo().tipo === 'pioggia'; $('scena').style.backgroundImage = `url('${f || foto()}')`; document.body.classList.toggle('piove', p && !['casa', 'bar', 'scale'].includes(l || st().luogo) && !f); };
function pagVita() {
  const s = st(), l = LUOGHI[s.luogo], mis = missioni(), ap = s.app.find(a => !a.fatto && (a.g > s.g || a.g === s.g)), pa = ap && persona(ap.p), nuovi = s.msg.filter(m => !m.risposta && m.g === s.g).length;
  if (S.per !== s.luogo + s.g) { S.per = s.luogo + s.g; S.qui = popola(); }
  if (S.qui.length) S.qui.forEach(q => pacco(REG[pulito(q.apre[0])]?.[0]).catch?.(() => {}));
  const chiuso = s.luogo === 'bar' && !aperto('bar'), stf = s.luogo === 'bar' && !chiuso ? persona(staff()) : null;
  const az = l.azioni.filter(a => !(chiuso && !['citta'].includes(a)));
  return `<header class="testa"><div><p class="logo">Lingua Life</p><button class="chip" data-a="citta">${ic('mappa')}<span>${l.nome}</span></button></div>${cielo()}</header>
  <div class="vuoto">${S.qui.map((q, i) => { const p = q.pers[0]; return `<button class="fumetto f${i}" data-a="avvicina" data-n="${i}">${faccia(p)}<span><small>${esc(chiama(p))}${q.pers.length > 1 ? ` e altri ${q.pers.length - 1}` : ''}</small><span lang="it">${esc(q.apre[0].length > 74 ? q.apre[0].slice(0, 70).replace(/\s\S*$/, '') + '…' : q.apre[0])}</span></span></button>`; }).join('')}</div>
  <section class="basso">
    ${S.gesto ? `<div class="vetro gesto"><p lang="it">${frase(S.gesto[0])}</p><p class="fr" hidden>${esc(S.gesto[1])}</p><button class="mini" data-a="tradGesto">Français</button></div>` : chiuso ? '<div class="vetro gesto"><p lang="it">Il bar è chiuso. Riapre alle sei.</p></div>' : ''}
    ${s.sulBanco.length || s.conto > 0 ? `<div class="vetro banco">${s.sulBanco.map((x, i) => { const m = MENU.find(y => y[0] === x); return `<button class="mini" data-a="consuma" data-n="${i}">${m[3] === 'Da mangiare' || x === 'olive' ? 'Mangia' : 'Bevi'}: ${m[1]}</button>`; }).join('')}${s.conto > 0 ? `<button class="mini oro" data-a="paga">Paga ${euro(s.conto)}</button>` : ''}</div>` : ''}
    ${stf ? `<button class="vetro riga" data-a="banco">${faccia(stf)}<span><b>${esc(chiama(stf))}</b><small>${stf.id === 'bruno' ? 'Dietro al banco, mattina' : 'Dietro al banco, sera'}</small></span><span class="oro">Ordina</span></button>` : ''}
    ${pa && (ap.g === s.g || !stf) ? `<div class="vetro riga">${faccia(pa)}<span><b>${esc(chiama(pa))}</b><small>${ap.g === s.g ? 'Oggi' : dataTx(ap.g)}, ore ${ap.ora}, ${LUOGHI[ap.luogo].nome}</small></span>${ic('data')}</div>` : ''}
    <details class="vetro missione"><summary>${ic('mira')}<span>Obiettivi di oggi</span><b>${mis.filter(m => m.n >= m.su).length} su ${mis.length}</b></summary>${mis.map(m => `<p class="${m.n >= m.su ? 'fatto' : ''}">${ic(m.n >= m.su ? 'ok' : 'mira')}<span><span lang="it">${m.it}</span><small>${m.fr}</small></span><b>${m.n}/${m.su}</b></p>`).join('')}</details>
    <div class="stato"><span>${ic('forza')}<i><b style="width:${s.energia}%"></b></i><em>Energia</em></span><span>${ic('forchetta')}<i><b style="width:${s.sazio}%"></b></i><em>Sazietà</em></span><span>${ic('borsa')}<em>${euro(s.soldi)}</em></span></div>
    <div class="azioni">${az.map(a => { const g = GESTI[a], [t, i] = g ? [g.n, g.ico] : NOMI_AZIONE[a]; return `<button class="az" data-a="fai" data-n="${a}">${ic(i)}<span lang="it">${t}</span>${a === 'telefono' && nuovi ? `<b class="punto">${nuovi}</b>` : ''}</button>`; }).join('')}</div>
    ${s.luogo === 'casa' ? '' : `<button class="btn mic" data-a="attacca">${ic('mic')}Attacca discorso</button>`}
  </section>`;
}
// Une phrase dont chaque mot se touche
const frase = t => String(t).split(/(\s+)/).map(w => /\p{L}/u.test(w) ? `<span class="p">${esc(w)}</span>` : esc(w)).join('');

// ---------- La ville ----------
function pagCitta() {
  const s = st(), pt = STRADA.map(k => LUOGHI[k]), d = pt.map((l, i) => i ? `Q ${(pt[i - 1].x + l.x) / 2} ${Math.min(pt[i - 1].y, l.y) - 4} ${l.x} ${l.y}` : `M ${l.x} ${l.y}`).join(' ');
  const amici = note().filter(p => p.dove).slice(0, 12);
  return `<div class="carta" id="carta" tabindex="0" aria-label="Carte de la ville, à faire glisser"><div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" vector-effect="non-scaling-stroke"/></svg>
    ${STRADA.map(k => { const l = LUOGHI[k], a = k !== 'casa' && amici.find(p => ce(p, k, ora()) && !p.staff); return `<button class="posto ${s.luogo === k ? 'qui' : ''}" style="left:${l.x}%;top:${l.y}%" data-a="vai" data-n="${k}">${ic(l.ico)}<span>${l.nome}</span>${a ? faccia(a, 'xs') : ''}</button>`; }).join('')}
    ${PRESTO.map(p => `<span class="posto no" style="left:${p[1]}%;top:${p[2]}%">${ic(p[3])}<span>${p[0]}, presto</span></span>`).join('')}</div></div>
    <header class="testa"><div><p class="logo">Lingua Life</p><p class="sotto" lang="it">Vivi l’Italia. Parla l’italiano.</p></div>${cielo()}</header><p class="aiuto">Glisse la photo, puis touche un lieu.</p>`;
}

// ---------- Les gens ----------
const cuori = p => `<span class="cuori" role="img" aria-label="${rel(p)}">${[0, 1, 2, 3, 4].map(i => `<i class="${p.rapporto >= i * 20 + 4 ? 'on' : ''}">${ic('cuore')}</i>`).join('')}</span>`;
function pagGente() {
  const l = note();
  return `<h1>Relazioni</h1>${l.length ? `<div class="ritratti">${l.map(p => `<button data-a="scheda" data-n="${esc(p.id)}" style="background-image:url('img/${esc(p.foto)}.jpg')"><span><b>${esc(chiama(p))}</b><small>${rel(p)}</small>${cuori(p)}</span></button>`).join('')}</div>` : `<section class="vetro blocco"><h2 lang="it">Non conosci ancora nessuno.</h2><p>Sors de chez toi. Les gens à qui tu parles arrivent ici, et ils se souviennent de toi.</p>${btn('citta', 'Esci in città', 'pri')}</section>`}
  <h2>Le tue ultime conversazioni</h2>${conv().length ? conv().slice(0, 30).map(rigaConv).join('') : nota('Tes discussions s’enregistrent ici. Tu peux les relire et voir ce que tu as appris.')}`;
}
const rigaConv = c => { const p = persona(c.pers?.[0]) || { foto: c.foto, nome: c.nomi?.[0], volte: 9 }; return `<button class="vetro riga" data-a="rivedi" data-n="${esc(c.id)}">${faccia(p)}<span><b>${esc(LUOGHI[c.luogo]?.nome || '')} con ${esc(chiama(p))}${c.pers.length > 1 ? ' e altri' : ''}</b><small>${dataTx(c.g)}, ${oraTx(c.ora)}, ${c.righe.length} battute${c.dopo ? '' : S.analisi?.has(c.id) ? ', riepilogo in corso…' : ', da analizzare'}</small></span>${ic('va')}</button>`; };

// ---------- Dictionnaire ----------
const FILTRI = [['tutte', 'Tutte'], ['espressioni', 'Espressioni'], ['verbi', 'Verbi'], ['parole', 'Parole'], ['familiare', 'Familiari'], ['usare', 'Da usare']];
const filtra = () => { const q = nudo(S.f.cerca); return parole().sort((a, b) => b.t - a.t).filter(p => (!q || nudo(p.it + ' ' + p.fr).includes(q)) && ({ tutte: true, espressioni: /expression|argot|formule|interjection/.test(p.tipo), verbi: p.tipo === 'verbe', parole: /^(nom|adjectif|adverbe|connecteur)$/.test(p.tipo), familiare: p.registro === 'familier', usare: fase(p) < 2 }[S.filtro])); };
const listaParole = () => { const l = filtra(); return l.length ? l.map(p => `<button class="voce" data-a="apri" data-n="${esc(p.id)}"><span><b lang="it">${esc(p.it)}</b><small>${esc(p.fr)}</small></span><em>${esc(p.registro)}</em></button>`).join('') : nota(parole().length ? 'Rien ici avec ce filtre.' : 'Après chaque discussion, je te propose des expressions. Touche aussi n’importe quel mot pendant que tu lis.'); };
function pagParole() {
  const l = parole(), n = [0, 1, 2].map(f => l.filter(p => fase(p) === f).length);
  const tab = S.tab === 'frasi', testa = `<h1>${tab ? 'Frasi' : 'Vocabolario'}</h1><div class="schede">${[['parole', 'Parole'], ['frasi', 'Frasi']].map(x => `<button data-a="scheda1" data-n="${x[0]}" aria-pressed="${tab === (x[0] === 'frasi')}">${x[1]}</button>`).join('')}</div>`; if (tab) return testa + pagFrasi();
  return `${testa}${S.nuovi ? `<button class="vetro riga oro" data-a="ultimo">${ic('libro')}<span><b>Riepilogo pronto</b><small>Ce que tu as appris dans ta dernière discussion</small></span>${ic('va')}</button>` : ''}
  <div class="tre">${n.map((x, i) => `<div><b>${x}</b><small>${FASI[i]}</small></div>`).join('')}</div>${nota('Une expression est « padroneggiata » quand tu l’as utilisée toi-même dans trois discussions.')}
  <form class="cerca" data-f="aggiungi"><label for="cerca" class="via">Cherche ou ajoute un mot italien</label><input id="cerca" type="text" value="${esc(S.f.cerca)}" placeholder="Cherche, ou écris un mot" autocomplete="off" autocapitalize="none"><button class="tondo" aria-label="Expliquer et ajouter ce mot">${ic('piu')}</button></form>
  <div class="scorri">${FILTRI.map(f => `<button data-a="filtro" data-n="${f[0]}" aria-pressed="${S.filtro === f[0]}">${f[1]}</button>`).join('')}</div><div id="lista">${listaParole()}</div>`;
}

// ---------- Phrases à apprendre ----------
// Phrases à apprendre : les corrections (« Da correggere ») et les tournures plus naturelles (« Più naturale ») gardées depuis un bilan.
// Tout se passe sur le téléphone : réviser n'appelle jamais Claude, donc 0 token.
const IMPARATA = 3; // bonnes réponses de suite pour qu'une phrase soit apprise
const frasi = () => Object.entries(D('frasi')).map(([id, f]) => ({ ...f, id })).sort((a, b) => b.t - a.t);
const idF = it => 'f-' + nudo(it).replace(/ /g, '-').slice(0, 90);
const stato = f => (f.liv || 0) >= IMPARATA ? 'Imparata' : f.liv ? 'Quasi' : 'Da imparare';
// Les phrases d'un bilan, dans l'ordre où elles sont affichées
const delRiepilogo = c => [...(c?.dopo?.errori || []).map(e => ({ it: e.giusto, detto: e.detto, perche: e.perche, tipo: 'errore' })), ...(c?.dopo?.naturale || []).map(e => ({ it: e.meglio, detto: e.detto, perche: e.perche, tipo: 'naturale' }))];
function salvaFrase(f, conv) { const id = idF(f.it); if (D('frasi')[id]) return false; scrivi('frasi', id, { ...f, conv, t: Date.now(), g: st().g, liv: 0, ult: 0 }); return true; }

// ---------- Dans le bilan ----------
const bottoneF = (cid, c, n) => { const f = delRiepilogo(c)[n]; return D('frasi')[idF(f.it)] ? `<span class="fatto" role="img" aria-label="Enregistrée">${ic('ok')}</span>` : `<button class="tondo" data-a="salvaF" data-c="${esc(cid)}" data-n="${n}" aria-label="Enregistrer cette phrase">${ic('piu')}</button>`; };
const correzioni = (cid, c) => {
  const e = c.dopo.errori, n = c.dopo.naturale, riga = (f, i, sbaglio) => `<div class="err salva"><div><p lang="it" ${sbaglio ? '' : 'class="mou"'}>${sbaglio ? `<s>${esc(f.detto)}</s>` : esc(f.detto)}</p><p lang="it"><b>${esc(f.it)}</b></p><p class="mou">${esc(f.perche)}</p></div>${bottoneF(cid, c, i)}</div>`, l = delRiepilogo(c);
  return (e.length ? `<h3>Da correggere</h3>${l.slice(0, e.length).map((f, i) => riga(f, i, true)).join('')}` : c.righe.some(r => r.io && !r.muto) ? '<h3>Da correggere</h3><p>Aucune faute repérée.</p>' : '')
    + (n.length ? `<h3>Più naturale</h3>${l.slice(e.length).map((f, i) => riga(f, i + e.length)).join('')}` : '')
    + (l.some(f => !D('frasi')[idF(f.it)]) ? btn('salvaTutteF', 'Salva tutte le frasi', 'pri', `data-c="${esc(cid)}"`) : l.length ? nota('Tes phrases sont dans Parole, onglet Frasi.') : '');
};

// ---------- L'onglet Frasi ----------
const FILTRIF = [['tutte', 'Tutte'], ['fare', 'Da imparare'], ['fatte', 'Imparate']];
function pagFrasi() {
  const l = frasi(), fatte = l.filter(f => (f.liv || 0) >= IMPARATA), v = S.filtroF || 'tutte', m = v === 'fatte' ? fatte : v === 'fare' ? l.filter(f => !fatte.includes(f)) : l;
  if (!l.length) return nota('Rien ici pour l’instant. Après une discussion, ouvre le bilan et touche + à côté d’une phrase corrigée : elle arrive ici et tu peux la réviser.');
  return `<div class="tre">${['Da imparare', 'Quasi', 'Imparata'].map(x => `<div><b>${l.filter(f => stato(f) === x).length}</b><small>${x === 'Imparata' ? 'Imparate' : x}</small></div>`).join('')}</div>
  ${btn('ripassa', `${ic('libro')}Ripassa ${Math.min(10, l.length - fatte.length || l.length)} ${(l.length - fatte.length || l.length) > 1 ? 'frasi' : 'frase'}`, 'pri')}${nota(`Une phrase est « imparata » après ${IMPARATA} bonnes réponses de suite. La redire dans une discussion compte aussi.`)}
  <div class="scorri">${FILTRIF.map(f => `<button data-a="filtroF" data-n="${f[0]}" aria-pressed="${v === f[0]}">${f[1]}</button>`).join('')}</div>
  <div>${m.length ? m.map(f => `<button class="voce" data-a="apriF1" data-n="${esc(f.id)}"><span><b lang="it">${esc(f.it)}</b><small lang="it">${f.tipo === 'errore' ? 'Avevi detto' : 'Più naturale di'}: ${esc(f.detto)}</small></span><em>${stato(f)}</em></button>`).join('') : nota('Rien ici avec ce filtre.')}</div>`;
}
function apriFrase(id) {
  const f = D('frasi')[id]; if (!f) return; S.pron = id;
  apriF(`<div class="err"><p class="mou">${f.tipo === 'errore' ? 'Tu avais dit' : 'Correct, mais plus scolaire'}</p><p lang="it">${f.tipo === 'errore' ? `<s>${esc(f.detto)}</s>` : esc(f.detto)}</p></div><p class="grande"><b lang="it">${esc(f.it)}</b></p>${righe('Pourquoi', esc(f.perche))}<p class="tag"><span>${stato(f)}</span></p>
  <div class="def"><small>Ta prononciation</small><p id="esito">${f.pron ? `La dernière fois, le micro a reconnu ${f.pron} % des mots.` : 'Lis la phrase à voix haute.'}</p>${btn('ripeti', ic('mic') + 'Dillo ad alta voce')}</div>${btn('scordaF', 'Togli questa frase')}`, 'Frase');
}

// ---------- Réviser ----------
function ripassa() {
  const l = frasi(), da = l.filter(f => (f.liv || 0) < IMPARATA), coda = (da.length ? da : l).sort((a, b) => (a.liv || 0) - (b.liv || 0) || (a.ult || 0) - (b.ult || 0)).slice(0, 10).map(f => f.id);
  if (coda.length) { S.rip = { coda, tot: coda.length, sbagliate: {} }; domanda(); }
}
function domanda() {
  const r = S.rip, f = D('frasi')[r.coda[0]]; r.risposta = false;
  if (!f) { r.coda.shift(); return r.coda.length ? domanda() : fineRipasso(); }
  apriF(`<p class="mou">Ancora ${r.coda.length}</p><p>${f.tipo === 'errore' ? 'Il y a une faute. Dis-la comme il faut :' : 'C’est juste, mais scolaire. Dis-la plus naturellement :'}</p><p class="grande"><span lang="it">${esc(f.detto)}</span></p>
  <label class="via" for="prova">Ta réponse en italien</label><textarea id="prova" rows="2" lang="it" placeholder="Scrivi, o dillo a voce" autocomplete="off"></textarea><div class="due">${btn('micF', ic('mic') + 'Parla')}${btn('controllaF', 'Controlla', 'pri')}</div>`, 'Ripasso');
}
function controlla() {
  const r = S.rip, f = D('frasi')[r?.coda[0]]; if (!f || r.risposta) return; r.risposta = true; const mia = $('prova').value.trim(), ok = mia && nudo(mia) === nudo(f.it); fermaMic(true);
  apriF(`${mia ? `<div class="err"><p class="mou">Ta réponse</p><p lang="it">${esc(mia)}</p></div>` : ''}<p class="grande"><b lang="it">${esc(f.it)}</b></p><p>${ok ? 'C’est exactement ça.' : esc(f.perche)}</p>${mia && !ok ? nota('Une autre tournure peut être bonne aussi : à toi de juger.') : ''}<div class="due">${btn('esitoF', 'Da rivedere', ok ? '' : 'pri', 'data-v="no"')}${btn('esitoF', 'La sapevo', ok ? 'pri' : '', 'data-v="si"')}</div>`, 'Ripasso');
}
function fineRipasso() { const r = S.rip, n = Object.keys(r.sbagliate).length; S.rip = null; apriF(`<p class="grande"><b>${r.tot - n} su ${r.tot}</b></p><p>${n ? 'Trouvées du premier coup. Les autres reviendront en premier la prochaine fois.' : 'Toutes trouvées du premier coup.'}</p>${btn('via', 'Fatto', 'pri')}`, 'Ripasso finito'); dipingi(); }

// Redite dans une vraie discussion : ça compte comme une bonne réponse, une fois par discussion
function frasiRiusate(c, k) { c.frasiU ??= []; frasi().forEach(f => { if (!c.frasiU.includes(f.id) && k.includes(' ' + nudo(f.it) + ' ')) { c.frasiU.push(f.id); scrivi('frasi', f.id, { liv: (f.liv || 0) + 1, ult: Date.now() }); } }); }

const AZIONI_FRASI = {
  salvaF: d => { salvaFrase(delRiepilogo(D('conv')[d.c])[d.n], d.c); ridiB(d.c); },
  salvaTutteF: d => { delRiepilogo(D('conv')[d.c]).forEach(f => salvaFrase(f, d.c)); ridiB(d.c); },
  scheda1: d => { S.tab = d.n; dipingi(); }, filtroF: d => { S.filtroF = d.n; dipingi(); }, apriF1: d => apriFrase(d.n), ripassa, controllaF: controlla,
  scordaF: () => { cancella('frasi', S.pron); foglio.close(); dipingi(); dire('Frase tolta'); },
  micF: () => { if (ric) return fermaMic(); const p = $('prova').value ? $('prova').value + ' ' : ''; detta(t => { const x = $('prova'); if (x) x.value = p + t; }); },
  esitoF: d => {
    const r = S.rip, id = r?.coda.shift(), f = D('frasi')[id]; if (!r) return;
    if (f && d.v === 'si') scrivi('frasi', id, { liv: r.sbagliate[id] ? 1 : (f.liv || 0) + 1, ult: Date.now() });
    else if (f) { r.sbagliate[id] = 1; scrivi('frasi', id, { liv: 0, ult: Date.now() }); r.coda.push(id); }
    r.coda.length ? domanda() : fineRipasso();
  },
};
// Redessine le bilan sans remonter en haut
function ridiB(cid) { const y = foglio.querySelector('.corpo').scrollTop; rivedi(cid); foglio.querySelector('.corpo').scrollTop = y; dipingi(); }

// ---------- Progrès ----------
function pagProgressi() {
  const p = parole(), c = conv(), m = medie(), i = io(), d = difficolta().slice(0, 5), r = riuscite(), fr = c.reduce((a, x) => a + x.righe.filter(y => y.io && !y.muto).length, 0), pr = p.filter(x => x.pron), pm = pr.length ? Math.round(pr.reduce((a, x) => a + x.pron, 0) / pr.length) : null, su = LV[LV.indexOf(i.livello) + 1], uso = p.reduce((a, x) => a + (x.usi || 0), 0);
  return `<h1>Progressi</h1><section class="vetro blocco livello"><div class="anello" style="--v:${r / 8 * 100}"><b>${i.livello}</b></div><div><h2>${r} su 8 conversazioni riuscite</h2><p>${!su ? 'Tu es au niveau le plus haut.' : r >= 8 ? `Tu es prêt pour le niveau ${su}.` : `Encore ${8 - r} discussion${8 - r > 1 ? 's' : ''} à 4 sur 5 ou plus et je te propose le niveau ${su}.`}</p>${su && r >= 8 ? btn('sali', 'Passer en ' + su, 'pri') : ''}</div></section>
  <section class="vetro blocco"><h2>Come parli</h2>${[['comprensione', 'Comprensione'], ['fluidita', 'Fluidità'], ['grammatica', 'Precisione grammaticale'], ['lessico', 'Ricchezza del lessico']].map(([k, t]) => `<div class="barra"><span>${t}</span><b>${m[k] ? m[k].toFixed(1).replace('.', ',') + ' su 5' : 'non ancora'}</b><i><u style="width:${(m[k] || 0) * 20}%"></u></i></div>`).join('')}<div class="barra"><span>Pronuncia</span><b>${pm == null ? 'non ancora' : pm + ' %'}</b><i><u style="width:${pm || 0}%"></u></i></div>
  ${nota('Les quatre premières lignes sont l’avis de Claude sur tes phrases, en moyenne sur tes 10 dernières discussions. La prononciation, c’est la part des mots que le micro a reconnus quand tu lis une expression du dictionnaire. Ce n’est pas une vraie note d’accent.')}</section>
  <section class="vetro blocco cifre">${[[p.filter(x => fase(x) === 2).length, 'padroneggiate'], [p.length, 'nel dizionario'], [frasi().filter(f => (f.liv || 0) >= IMPARATA).length, 'frasi imparate'], [uso, 'volte riusate'], [c.length, 'conversazioni'], [fr, 'frasi dette'], [note().length, 'persone conosciute']].map(x => `<div><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</section>
  <section class="vetro blocco"><h2>Difficoltà che tornano</h2>${d.length ? d.map(x => `<div class="barra"><span lang="it">${esc(x[0])}</span><b>${x[1]} ${x[1] > 1 ? 'volte' : 'volta'}</b><i><u style="width:${x[1] / d[0][1] * 100}%"></u></i></div>`).join('') + nota('Les personnages créent exprès des occasions de les retravailler, sans te le dire.') : nota('Rien pour l’instant.')}</section>
  <section class="vetro blocco"><h2>Impostazioni</h2><label class="campo">Niveau<select id="liv">${LV.map(l => `<option ${l === i.livello ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="campo">Prénom<input id="nome" type="text" value="${esc(i.nome)}" autocomplete="given-name"></label><label class="campo">On te parle au<select id="sesso"><option value="m" ${i.s === 'm' ? 'selected' : ''}>masculin</option><option value="f" ${i.s === 'f' ? 'selected' : ''}>féminin</option></select></label>${tts ? `<label class="campo">Lire les réponses avec la voix de Claude<input id="voce" type="checkbox" ${i.voce ? 'checked' : ''}></label>` : ''}<p class="mou" id="rete">${esc(statoRete)}</p></section>`;
}

// ---------- Première ouverture ----------
const pagInizio = () => `<div class="inizio"><p class="logo grande">Lingua Life</p><h1 lang="it">La tua seconda vita in Italia</h1><p>Tu habites à Bologne. Tu sors, tu croises des gens, tu parles. Ils se souviennent de toi.</p>
  <form class="vetro blocco" data-f="comincia"><label class="campo">Ton prénom<input id="nome0" type="text" autocomplete="given-name" maxlength="30"></label><label class="campo">On te parle au<select id="sesso0"><option value="m">masculin</option><option value="f">féminin</option></select></label><label class="campo">Ton niveau<select id="liv0">${LV.map(l => `<option ${l === 'B2' ? 'selected' : ''}>${l}</option>`).join('')}</select></label><button class="btn pri">Svegliati</button></form></div>`;

// ---------- Affichage ----------
const PAG = { vita: pagVita, citta: pagCitta, gente: pagGente, parole: pagParole, progressi: pagProgressi }, NAV = [['vita', 'casa', 'Vita'], ['citta', 'mappa', 'Città'], ['gente', 'gente', 'Relazioni'], ['parole', 'libro', 'Parole'], ['progressi', 'prog', 'Progressi']];
function dipingi(su) {
  if (!caricato && !D('vita').io) { vue.innerHTML = '<div class="inizio"><p class="logo grande">Lingua Life</p><p>Je retrouve ta vie à Bologne…</p></div>'; sfondo('img/hero.jpg'); $('nav').hidden = true; return; }
  if (!D('vita').io) { if (!$('nome0')) vue.innerHTML = pagInizio(); sfondo('img/hero.jpg'); $('nav').hidden = true; return; }
  const h = PAG[location.hash.slice(1)] ? location.hash.slice(1) : 'vita', cam = h !== rotta, x = $('carta')?.scrollLeft, y = scrollY, foc = document.activeElement?.id, det = document.querySelector('.missione')?.open; rotta = h; document.body.dataset.p = h;
  if (!cam && foc && ['cerca', 'nome'].includes(foc)) return; // on ne casse pas une saisie en cours
  vue.innerHTML = PAG[h](); if (h === 'vita') { sfondo(); if (det && !cam) document.querySelector('.missione').open = true; } else if (h !== 'citta') { sfondo(foto(st().luogo)); }
  $('nav').hidden = false; $('nav').innerHTML = NAV.map(n => `<a href="#${n[0]}" ${n[0] === h ? 'aria-current="page"' : ''}>${ic(n[1])}<span>${n[2]}</span>${n[0] === 'parole' && S.nuovi ? '<b class="punto"></b>' : ''}</a>`).join('');
  if (h === 'citta') { const c = $('carta'), l = LUOGHI[st().luogo]; c.scrollLeft = cam || x == null ? c.scrollWidth * (l.x ?? 10) / 100 - c.clientWidth / 2 : x; } if (cam || su) scrollTo(0, 0); else scrollTo(0, y);
}
const vaiA = h => { if (location.hash === '#' + h) dipingi(true); else location.hash = h; };

// ---------- Conversation ----------
const salvaC = () => garder('lv-conv', S.c && !S.c.occ ? { ...S.c, bozza: S.f.txt } : S.c ? { ...S.c, occ: false, bozza: S.f.txt } : null);
function apriConv(q, x = {}) {
  const l = st().luogo; S.c = { id: 'c' + Date.now(), tipo: q.tipo, ev: q.ev, pers: q.pers, trama: q.trama, righe: q.apre ? [{ n: q.pers[0].nome, it: q.apre[0], fr: q.apre[1] }] : [], luogo: l, scena: q.scena || scena(l), g: st().g, ora: st().min, livello: io().livello, usate: [], foto: q.pers[0].foto, ...x };
  if (q.ev) pone({ recenti: [...st().recenti, q.ev].slice(-10) }); if (q.app) pone({ app: st().app.map(a => a.id === q.app ? { ...a, fatto: 'si' } : a) });
  S.f.txt = ''; dipingiC(); if (q.apre) ascolta(q.apre[0], true); if (x.ascolto) turno();
}
function dipingiC() {
  const c = S.c; par.hidden = !c; document.body.classList.toggle('conv', !!c); if (!c) { par.innerHTML = ''; return; }
  par.innerHTML = `<div class="volto" id="volto"></div><header class="testa"><div class="chi">${c.pers.length > 1 ? c.pers.map(p => faccia(p)).join('') : ''}<span><b>${c.pers.length > 1 ? c.pers.map(p => esc(chiama(persona(p.id) || p))).slice(0, 2).join(', ') + (c.pers.length > 2 ? '…' : '') : esc(chiama(persona(c.pers[0].id) || c.pers[0]))}</b><small>${c.telefono ? 'Al telefono' : LUOGHI[c.luogo].nome}</small></span></div><button class="chip" data-a="chiudi">${c.righe.some(r => r.io && !r.muto) ? 'Saluta e vai' : 'Tira dritto'}</button></header>
  <div class="chat" id="chat" aria-live="polite"></div>
  <form class="dire" data-f="parla"><div class="riga2"><label for="txt" class="via">Ta réponse en italien</label><textarea id="txt" rows="1" lang="it" placeholder="${c.ascolto && !c.righe.some(r => r.io && !r.muto) ? 'Entra nel discorso…' : 'Rispondi come ti viene…'}">${esc(S.f.txt)}</textarea><button type="button" class="tondo mico" data-a="mic" aria-label="Parler en italien">${ic('mic')}</button><button class="tondo pri" aria-label="Envoyer">${ic('invia')}</button></div>
  <div class="aiuti"><button type="button" data-a="aiuto">${ic('idea')}Suggerisci</button><button type="button" data-a="taci">${ic('silenzio')}${c.ascolto ? 'Ascolta ancora' : 'Lascia parlare'}</button>${c.bar ? `<button type="button" data-a="menu">${ic('libro')}Listino</button>` : ''}</div></form>`;
  chatta(true); cresci();
}
function chatta(giu) {
  const c = S.c, el = $('chat'); if (!c || !el) return; const l = [...c.righe, ...(c.vivo || [])], nomi = c.pers.length > 1, ult = [...l].reverse().find(r => !r.io), pp = c.pers.find(p => p.nome === ult?.n) || c.pers[0];
  if ($('volto').dataset.f !== pp.foto) { $('volto').dataset.f = pp.foto; $('volto').style.backgroundImage = `url('img/${pp.foto}.jpg')`; }
  el.innerHTML = l.map((r, i) => r.muto ? '<p class="muto" lang="it">Resti in silenzio.</p>' : r.io ? `<div class="msg io"><p lang="it">${esc(r.it)}</p></div>` : `<div class="msg">${nomi ? `<small>${esc(chiama(persona(c.pers.find(p => p.nome === r.n)?.id) || c.pers.find(p => p.nome === r.n) || { nome: r.n, noto: 1 }))}</small>` : ''}<p lang="it" data-i="${i}">${frase(r.it)}</p>${r.aperto ? `<p class="fr">${esc(r.fr || 'Je traduis...')}</p>` : ''}${i < c.righe.length ? `<div class="sotto"><button data-a="trad" data-n="${i}" aria-label="Traduire">Fr</button>${siSente(r.it) ? bottoneV(r.it, `data-a="di" data-n="${i}"`) : ''}</div>` : ''}</div>`).join('') +
    (c.occ && !c.vivo?.length ? '<div class="msg attesa"><i></i><i></i><i></i></div>' : '') + (c.err ? `<div class="msg sistema"><p>${esc(c.err)}</p>${btn('riprova', 'Réessayer')}</div>` : '') + (c.finita ? `<div class="msg sistema"><p lang="it">${c.telefono ? 'Ha riattaccato.' : c.pers.length > 1 ? 'Il gruppo se ne va.' : 'Se ne va.'}</p>${btn('chiudi', 'Continua la giornata', 'pri')}</div>` : '');
  if (giu || el.scrollHeight - el.scrollTop - el.clientHeight < 260) el.scrollTop = el.scrollHeight; par.classList.toggle('occ', !!c.occ);
}
const cresci = () => { const t = $('txt'); if (t) { t.style.height = 'auto'; t.style.height = Math.min(120, t.scrollHeight) + 'px'; } };
const contesto = c => {
  const s = st(), pers = c.pers.map(p => { const v = persona(p.id), q = v ? { ...p, ...v, umore: p.umore } : p; return { ...q, rel: `${rel(q)}${q.volte ? `, si sono già visti ${q.volte} ${q.volte > 1 ? 'volte' : 'volta'}` : ''}` }; }), abit = Object.entries(s.ordini).sort((a, b) => b[1] - a[1])[0];
  return { ...c, pers, persone: pers, io: io(), parole: c.parole ??= daUsare(), difficolta: c.diff ??= difficolta().slice(0, 2).map(x => x[0]), bar: c.bar ? `Già servito e non pagato: ${s.conto > 0 ? euro(s.conto) : 'niente'}. In tasca l’utente ha ${euro(s.soldi)}.${abit && abit[1] > 1 ? ` Di solito prende: ${MENU.find(m => m[0] === abit[0])?.[1]}.` : ''}` : '' };
};
// Longue discussion : les dernières répliques en entier, et des plus vieilles seulement ce que l'utilisateur a dit
function messaggi(c) {
  let da = c.righe.length > 20 ? c.righe.length - 14 : 0; while (da && c.righe[da]?.io) da--;
  const prima = c.righe.slice(0, da).filter(r => r.io && !r.muto).slice(-10).map(r => dato(r.it.slice(0, 90))), silenzio = '(L’utente resta in silenzio e ascolta. Andate avanti voi.)';
  const m = [{ role: 'user', content: regole(contesto(c)) + (prima.length ? `\n\nPRIMA, in questa conversazione, l’utente ha detto: ${prima.join(' ; ')}` : '') + (c.righe[0] && !c.righe[0].io ? '\n\nInizia tu.' : c.ascolto ? '\n\nInizia: 4 o 5 battute tra di loro, a discorso già cominciato.' : '') }];
  const agg = (role, content) => { if (m.at(-1).role === role) m.at(-1).content += '\n' + content; else m.push({ role, content }); };
  c.righe.slice(da).forEach(r => agg(r.io ? 'user' : 'assistant', r.io ? (r.muto ? silenzio : (m.length === 1 ? '\nL’utente ti si avvicina e dice: ' : '') + r.it) : `${r.n}> ${r.it}`));
  if (m.at(-1).role === 'assistant') m.push({ role: 'user', content: silenzio });
  return m;
}
async function turno() {
  const c = S.c; if (!c || c.occ) return; if (!sample) { c.err = claudeOk === false ? 'Claude ne répond pas ici. Ouvre l’appli depuis claude.ai, connecté à ton compte.' : 'Claude se connecte encore. Réessaie dans un instant.'; return chatta(true); }
  c.occ = true; c.err = null; c.vivo = []; chatta(true); const nomi = c.pers.map(p => p.nome), ctl = c.ctl = new AbortController();
  try {
    const { text } = await sample(messaggi(c), { signal: ctl.signal, cache: false, modelTier: 'default', onText: ({ text }) => { if (S.c !== c || !text.includes('>')) return; c.vivo = leggi(text, nomi).b; chatta(); } });
    if (S.c !== c) return; const r = leggi(text, nomi); if (!r.b.length) throw { code: 'vuoto' };
    const m = meta(r.j, c.bar), nuove = r.b.map((b, i) => ({ ...b, fr: m.fr[i] || '' })); c.occ = false; c.vivo = null; c.righe.push(...nuove); applica(c, m); if (m.fine) c.finita = true;
    chatta(true); salvaC(); if (io().voce) leggiClaude(nuove, c.pers, pulito(nuove[0].it), true);
  } catch (e) { if (S.c !== c || e?.code === 'cancelled') return; c.occ = false; c.vivo = null; c.err = errore(e); chatta(true); }
}
function applica(c, m) {
  const parlato = new Set(c.righe.slice(-6).filter(r => !r.io).map(r => r.n)); c.umore = (c.umore || 0) + m.umore;
  c.pers.forEach(p => { const v = persona(p.id), detto = c.righe.some(r => r.n === p.nome && new RegExp(`(sono|chiamo|piacere,?)\\s+(il |la |io )?${p.nome}`, 'i').test(r.it)); if (m.presentati.some(n => n.toLowerCase().includes(p.nome.toLowerCase())) || detto) { p.noto = true; if (v) scrivi('persone', p.id, { noto: true }); } if (m.umore && parlato.has(p.nome)) p.delta = (p.delta || 0) + m.umore * 3; });
  const uno = c.pers[0]; if (m.numero && !st().numeri.includes(uno.id)) { uno.num = true; pone({ numeri: [...st().numeri, uno.id] }); dire(`Hai il numero di ${uno.nome}`); }
  if (m.app && !(m.app.giorni === 0 && m.app.ora * 60 <= st().min)) { const g = st().g + m.app.giorni; if (!st().app.some(a => a.p === uno.id && a.g === g && !a.fatto)) { pone({ app: [...st().app.slice(-12), { id: 'a' + Date.now(), p: uno.id, g, ora: m.app.ora, luogo: m.app.luogo, cosa: m.app.cosa }] }); uno.legato = true; dire(`Appuntamento: ${m.app.giorni ? dataTx(g) : 'oggi'} alle ${m.app.ora}`); } }
  if (m.ordine.length) { const s = st(), o = { ...s.ordini }; m.ordine.forEach(x => { o[x] = (o[x] || 0) + 1; }); pone({ sulBanco: [...s.sulBanco, ...m.ordine].slice(-8), conto: Math.round((s.conto + m.ordine.reduce((a, x) => a + MENU.find(y => y[0] === x)[2], 0)) * 100) / 100, ordini: o, avvisato: false }); conta('ordini', m.ordine.length); dire('Servito: ' + m.ordine.map(x => MENU.find(y => y[0] === x)[1]).join(', ')); }
  if (m.conto && st().conto > 0) dire('Il conto: ' + euro(st().conto) + '. Paga quando esci dalla conversazione.');
  salvaPersone(c, true);
}
// Une personne n'entre en mémoire que si on lui a vraiment parlé, ou si elle a donné son numéro ou un rendez-vous
function salvaPersone(c, solo) { c.pers.forEach(p => { if (persona(p.id)?.volte || PRINCIPALI[p.id] || (solo && !p.num && !p.legato)) return; const { delta, num, legato, umore, rel, ...q } = p; scrivi('persone', p.id, q); }); }
function parla(t, muto) {
  const c = S.c; t = t.trim(); if (!c || c.occ || c.finita || (!t && !muto)) return; zitto(); fermaMic(true); c.righe.push(muto ? { io: 1, muto: 1, it: '' } : { io: 1, it: t.slice(0, 800) });
  if (!muto) { conta('frasi'); S.f.txt = ''; const x = $('txt'); if (x) { x.value = ''; cresci(); } const k = ' ' + nudo(t) + ' '; parole().forEach(p => { if (!c.usate.includes(p.id) && k.includes(' ' + nudo(p.it) + ' ')) { c.usate.push(p.id); scrivi('parole', p.id, { usi: (p.usi || 0) + 1 }); conta('riuso'); } }); frasiRiusate(c, k); const b = par.querySelector('[data-a=chiudi]'); if (b) b.textContent = 'Saluta e vai'; }
  salvaC(); turno();
}
function chiudi() {
  const c = S.c; if (!c) return; c.ctl?.abort(); zitto(); fermaMic(true); S.c = null; garder('lv-conv', null); const mie = c.righe.filter(r => r.io && !r.muto).length, giorno = { weekday: 'long', day: 'numeric', month: 'long' };
  if (mie) {
    salvaPersone(c); let nuovi = 0; const ultima = c.righe.filter(r => r.io && !r.muto).slice(-3).map(r => r.it).join(' / ');
    c.pers.forEach(p => { const v = persona(p.id); if (!v.volte) nuovi++; scrivi('persone', p.id, { volte: (v.volte || 0) + 1, noto: v.noto || p.noto || false, ricordi: [...v.ricordi, { g: dataTx(c.g, giorno), t: `si sono parlati (${LUOGHI[c.luogo].nome}); l’utente ha detto: ${ultima.slice(0, 200)}`, prov: c.id }].slice(-20), rapporto: Math.max(-20, Math.min(100, v.rapporto + 4 + (p.delta || 0))) }); });
    conta('conv'); if (nuovi) conta('nuovi', nuovi); if (c.ascolto) conta('ascolti');
  } else if (c.ascolto && c.righe.length > 3) conta('ascolti');
  if (mie || (c.ascolto && c.righe.length > 3)) { scrivi('conv', c.id, { g: c.g, ora: c.ora, luogo: c.luogo, foto: c.foto, pers: c.pers.map(p => p.id), nomi: c.pers.map(p => p.nome), livello: c.livello, righe: c.righe.slice(-80).map(({ n, io, it, fr, muto }) => ({ ...(io ? { io } : { n }), it, ...(fr ? { fr } : {}), ...(muto ? { muto } : {}) })) }); if (mie > 2) dopo(c.id); }
  passa(c.righe.length > 1 ? 3 + Math.round(c.righe.length * .8) : 1); S.qui = S.qui.filter(q => !q.pers.some(p => c.pers.some(x => x.id === p.id))); S.gesto = null; dipingiC(); if (c.tipo === 'tram') { S.per = ''; pone({ luogo: 'piazza' }); conta('luoghi'); } dipingi();
}
// Le bilan se prépare en arrière-plan pendant qu'on continue à vivre
async function dopo(id) {
  const c = D('conv')[id]; if (!c || !sample) return; (S.analisi ??= new Set()).add(id); 
  try {
    const r = vDopo(await sample.json(chiediDopo({ ...c, righe: c.righe.filter(x => !x.muto) }, parole().map(p => p.it)), { cache: false, modelTier: 'default' }), c); if (!r) throw { code: 'vuoto' };
    const { ricordi, ...d } = r; scrivi('conv', id, { dopo: d }); S.nuovi = id;
    c.pers.forEach((pid, i) => { const p = persona(pid), miei = ricordi.filter(x => x.n.toLowerCase().includes(c.nomi[i].toLowerCase())); if (p && miei.length) scrivi('persone', pid, { ricordi: [...p.ricordi.filter(x => x.prov !== id), ...miei.map(x => ({ g: dataTx(c.g, { weekday: 'long', day: 'numeric', month: 'long' }), t: x.t }))].slice(-20) }); });
    parole().forEach(p => { if (d.usate.some(u => nudo(u) === nudo(p.it)) && p.ult !== id && !c.righe.some(x => x.io && (' ' + nudo(x.it) + ' ').includes(' ' + nudo(p.it) + ' '))) scrivi('parole', p.id, { usi: (p.usi || 0) + 1, ult: id }); });
    dire('Riepilogo pronto: guarda in Parole');
  } catch (e) { if (e?.code !== 'cancelled') dire('Le bilan n’a pas pu se faire. Tu peux le relancer depuis Relazioni.', 4500); }
  S.analisi.delete(id); dipingi(); if (foglio.open && foglio.dataset.c === id) rivedi(id);
}

// ---------- Fenêtres ----------
function apriF(h, t) { foglio.innerHTML = `<div class="capo"><h2>${t}</h2><button class="tondo" data-a="via" aria-label="Fermer">${ic('chiudi')}</button></div><div class="corpo">${h}</div>`; foglio.dataset.c = ''; if (!foglio.open) foglio.showModal(); foglio.querySelector('.corpo').scrollTop = 0; }
const idP = it => 'w-' + nudo(it).replace(/ /g, '-').slice(0, 50);
const righe = (t, v) => v ? `<div class="def"><small>${t}</small><p>${v}</p></div>` : '';
function vocePiena(p, nuovo) {
  const it = (l) => l.map(x => `<span lang="it">${esc(x)}</span>`).join(', ');
  return `<div class="grande"><b lang="it">${esc(p.it)}</b>${siSente(p.it) ? bottoneV(p.it, `data-a="diTesto" data-t="${esc(p.it)}"`, 'tondo') : ''}</div><p class="tr">${esc(p.fr)}</p><p class="tag"><span>${esc(p.tipo)}</span><span>${esc(p.registro)}</span>${p.livello ? `<span>${esc(p.livello)}</span>` : ''}${nuovo ? '' : `<span>${FASI[fase(p)]}</span>`}</p>
  ${righe('Définition', esc(p.def))}${p.chi || p.contesto ? '' : btn('completa', 'Scheda completa', '', `data-w="${esc(p.it)}"`)}${righe('Quand le dire', esc(p.contesto))}${righe('Qui le dit', esc(p.chi))}${p.esempi?.length ? `<div class="def"><small>Exemples</small>${p.esempi.map(e => `<p><span lang="it">${frase(e[0])}</span><br><span class="mou">${esc(e[1])}</span></p>`).join('')}</div>` : ''}${righe('Synonymes', it(p.sinonimi || []))}${righe('Contraires', it(p.contrari || []))}${righe('Autres façons de le dire', it(p.altri || []))}${righe('Erreur fréquente', esc(p.errore))}
  ${p.verbo ? `<div class="def"><small>Conjugaison</small><p lang="it">${['io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'].map((x, i) => `${x} <b>${esc(p.verbo.pres[i])}</b>`).join('<br>')}</p><p>Passé : <span lang="it">${esc(p.verbo.aus)} ${esc(p.verbo.part)}</span>${p.verbo.nota ? '. ' + esc(p.verbo.nota) : ''}</p></div>` : ''}${p.frase ? righe('Entendu ici', `<span lang="it">${esc(p.frase)}</span>`) : ''}`;
}
function salvaParola(p, fr) { const id = idP(p.it); if (D('parole')[id]) return false; scrivi('parole', id, { ...p, frase: fr || p.frase || '', t: Date.now(), g: st().g, usi: 0 }); conta('salvate'); return true; }
async function traduci(righe, n) {
  if (!sample) { dire('Claude n’est pas disponible ici.'); return ''; }
  try { return tx((await sample.json(chiediTrad(righe[n].it, righe[n - 1]?.it), UNGIORNO))?.fr, 700); } catch (e) { dire(errore(e), 4000); return ''; }
}
const UNGIORNO = { cache: { gcTime: 864e5 }, modelTier: 'default' };
async function spiega(w, fr) {
  const gia = D('parole')[idP(w)]; if (gia) return apriP(idP(w)); apriF('<div class="attesa"><i></i><i></i><i></i></div>', esc(w)); if (!sample) return apriF('<p>Claude n’est pas disponible ici, je ne peux pas expliquer ce mot.</p>', esc(w)); const k = S.sp = {};
  try { const p = vParola(await sample.json(chiediParola(w, fr), UNGIORNO)); if (S.sp !== k || !foglio.open) return; if (!p) throw {}; S.voce = { ...p, frase: fr }; apriF(vocePiena(p, true) + (D('parole')[idP(p.it)] ? nota('Déjà dans ton dictionnaire.') : btn('salva1', 'Salva nel vocabolario', 'pri')), 'Vocabolario'); }
  catch (e) { if (S.sp === k && foglio.open) apriF(`<p>${esc(errore(e))}</p>`, esc(w)); }
}
function apriP(id) { const p = D('parole')[id]; if (!p) return; S.pron = id; apriF(vocePiena(p) + `<div class="def"><small>Ta prononciation</small><p id="esito">${p.pron ? `La dernière fois, le micro a reconnu ${p.pron} % des mots.` : 'Lis la première phrase d’exemple à voix haute.'}</p>${btn('ripeti', ic('mic') + 'Dillo ad alta voce')}</div>${btn('scorda', 'Togli dal vocabolario')}`, 'Vocabolario'); }
function rivedi(id) {
  const c = D('conv')[id]; if (!c) return; const d = c.dopo, v = d?.parole || []; if (S.nuovi === id) S.nuovi = 0;
  apriF(`${d ? `<p>${esc(d.riassunto)}</p>${v.length ? `<h3>Espressioni sentite</h3>${v.map((p, i) => `<div class="carta1"><button data-a="vediV" data-c="${esc(id)}" data-n="${i}"><b lang="it">${esc(p.it)}</b><small>${esc(p.fr)}</small></button>${D('parole')[idP(p.it)] ? `<span class="fatto">${ic('ok')}</span>` : `<button class="tondo" data-a="salvaV" data-c="${esc(id)}" data-n="${i}" aria-label="Enregistrer">${ic('piu')}</button>`}</div>`).join('')}${v.some(p => !D('parole')[idP(p.it)]) ? btn('salvaTutte', 'Salva tutte', 'pri', `data-c="${esc(id)}"`) : ''}` : ''}
    ${correzioni(id, c)}` : S.analisi?.has(id) ? '<p>Le bilan se prépare. Tu peux fermer et continuer ta journée.</p>' : `<p>Le bilan n’est pas encore fait.</p>${btn('analizza', 'Faire le bilan', 'pri', `data-c="${esc(id)}"`)}`}
    <details><summary>Rileggi la conversazione</summary>${c.righe.map((r, i) => r.muto ? '' : `<div class="copione ${r.io ? 'io' : ''}"><small>${r.io ? 'Tu' : esc(r.n)}</small><p lang="it">${r.io ? esc(r.it) : frase(r.it)}</p>${r.fr ? `<p class="mou">${esc(r.fr)}</p>` : r.io ? '' : `<button class="trad1" data-a="tradC" data-c="${esc(id)}" data-n="${i}" aria-label="Traduire">Fr</button>`}</div>`).join('')}${tts ? btn('riascolta', ic('suono') + 'Riascolta (voix de Claude)', '', `data-c="${esc(id)}"`) : ''}</details>`, 'Dopo la conversazione'); foglio.dataset.c = id;
}
function scheda(id) { const p = persona(id), s = st(), n = s.numeri.includes(id); if (!p) return; apriF(`<div class="ritratto" style="background-image:url('img/${esc(p.foto)}.jpg')"></div><p class="tag"><span>${rel(p)}</span><span>${p.volte} ${p.volte > 1 ? 'incontri' : 'incontro'}</span></p>${cuori(p)}<h3>Si ricorda di te</h3>${p.ricordi.length ? `<ul>${[...p.ricordi].reverse().slice(0, 8).map(r => `<li><span lang="it">${esc(r.t)}</span> <small class="mou">${esc(r.g)}</small></li>`).join('')}</ul>` : '<p>Rien pour l’instant.</p>'}${n ? btn('chiamaP', ic('telefono') + 'Chiama', 'pri', `data-n="${esc(id)}"`) : nota('Tu n’as pas son numéro. Demande-le pendant une discussion.')}${btn('dimentica', 'Togli questa persona', '', `data-n="${esc(id)}"`)}`, esc(chiama(p))); }
function telefono() { const s = st(), m = s.msg.filter(x => persona(x.p)).slice().reverse().slice(0, 8), n = s.numeri.map(persona).filter(Boolean); apriF(`${m.map(x => { const p = persona(x.p), ok = !x.risposta && x.g === s.g && s.min < x.ora * 60; return `<div class="carta2">${faccia(p)}<div><b>${esc(p.nome)}</b><p lang="it">${frase(x.it)}</p><p class="mou">${esc(x.fr)}</p>${ok ? `<div class="due">${btn('rispMsg', 'Ci sto!', 'pri', `data-n="${x.id}" data-v="si"`)}${btn('rispMsg', 'Non ce la faccio', '', `data-n="${x.id}" data-v="no"`)}</div>` : `<small class="mou">${x.risposta === 'si' ? 'Hai detto di sì.' : x.risposta === 'no' ? 'Hai detto di no.' : 'Messaggio vecchio.'}</small>`}</div></div>`; }).join('')}${s.app.filter(a => !a.fatto && a.g >= s.g && persona(a.p)).map(a => `<p>${ic('data')} <b>${esc(persona(a.p).nome)}</b>, ${a.g === s.g ? 'oggi' : dataTx(a.g)}, ore ${a.ora}, ${LUOGHI[a.luogo].nome}</p>`).join('')}<h3>Rubrica</h3>${n.length ? n.map(p => `<button class="riga" data-a="chiamaP" data-n="${esc(p.id)}">${faccia(p)}<span><b>${esc(p.nome)}</b><small>${rel(p)}</small></span>${ic('telefono')}</button>`).join('') : '<p>Ta liste est vide. Quand le courant passe avec quelqu’un, demande-lui son numéro.</p>'}`, 'Telefono'); }
const listino = () => apriF([...new Set(MENU.map(m => m[3]))].map(k => `<h3>${k}</h3>${MENU.filter(m => m[3] === k).map(m => `<p class="prezzo"><span lang="it">${m[1]}</span><b>${euro(m[2])}</b></p>`).join('')}`).join('') + nota('On ne commande pas en touchant : dis-le au barista, comme en vrai.'), 'Listino');

// ---------- Se déplacer et agir ----------
function vai(l) {
  const s = st(); if (l === s.luogo) return vaiA('vita');
  if (s.min >= 26.5 * 60 && l !== 'casa') return dire('È tardissimo. Vai a casa a dormire.');
  if (s.luogo === 'bar' && s.conto > 0 && !s.avvisato) { pone({ avvisato: true }); vaiA('vita'); return apriConv({ tipo: 'conto', pers: [{ ...persona(staff()), umore: 'sorpreso' }], trama: 'L’utente stava uscendo senza pagare. Il barista lo ferma, più ironico che arrabbiato, e vuole i soldi.', apre: FRASI[staff()].conto || ['Scusa… e il conto, chi lo paga?', 'Pardon… et l’addition, qui la paie ?'] }, { bar: true }); }
  if (s.luogo === 'bar' && s.conto > 0) { ricorda(staff(), 'l’utente è uscito senza pagare il conto', -15); pone({ conto: 0, sulBanco: [] }); }
  if (s.luogo === 'bar' && s.sulBanco.length) pone({ sulBanco: [] });
  const a = STRADA.indexOf(s.luogo), b = STRADA.indexOf(l), m = a < 0 || b < 0 ? 2 : 4 + Math.abs(a - b) * 5; passa(m, { luogo: l }); conta('luoghi'); S.gesto = null; S.per = ''; vaiA('vita');
}
function fai(a) {
  const s = st(), g = GESTI[a]; S.gesto = null;
  if (g) { const m = meteo().tipo, t = pesca(g.t.filter(x => !x[2] || (x[2] === m && fascia() !== 'n'))); if (a === 'corri' && s.energia < 20) return dire('Sei troppo stanco per correre.'); passa(g.m, { energia: limiti(s.energia + (g.e || 0)), sazio: limiti(s.sazio + (g.c || 0)) }); S.gesto = t; if (['panchina', 'gradini', 'aspetta', 'giornale', 'vetrine'].includes(a) && caso() < .4) S.qui = popola(); return dipingi(); }
  ({
    citta: () => vaiA('citta'), esci: () => { vai('scale'); if (caso() < .4) S.qui = [persona('rossi').volte || caso() < .4 ? null : primo('rossi'), evento('scale')].filter(Boolean).slice(0, 1); dipingi(); }, strada: () => vai('via'), rientra: () => vai('casa'), telefono, menu: listino,
    dormi: () => { dormi(); S.per = ''; S.qui = []; const m = meteo(); S.gesto = pesca([[`Suona la sveglia. Fuori ${m.tipo === 'pioggia' ? 'piove' : m.tipo === 'sole' ? 'c’è il sole' : 'è grigio'}, ci sono ${m.t} gradi. Che si fa oggi?`, `Le réveil sonne. Dehors ${m.tipo === 'pioggia' ? 'il pleut' : m.tipo === 'sole' ? 'il y a du soleil' : 'il fait gris'}, il fait ${m.t} degrés. On fait quoi aujourd’hui ?`], ['Ti svegli prima della sveglia. Giù in strada passa già il camion della spazzatura.', 'Tu te réveilles avant le réveil. En bas, le camion poubelle passe déjà.']]); dipingi(true); },
    bussa: () => { const p = persona('rossi'), h = ora(); if (h < 8 || h > 21.5 || caso() < .2) { S.gesto = ['Bussi due volte. Nessuna risposta, solo una radio accesa.', 'Tu frappes deux fois. Pas de réponse, juste une radio allumée.']; passa(2); return dipingi(); } apriConv(p.volte ? ritrovo(p, 'L’utente ha bussato alla sua porta. Il signor Rossi apre in pantofole, contento di avere compagnia.') : primo('rossi')); },
    cammina: () => { passa(tra(7, 14)); S.qui = popola(); if (S.qui.length && caso() < .55) { const q = pesca(S.qui); dipingi(); return apriConv(q); } S.gesto = pesca([['Fai il giro largo. Ogni tanto alzi gli occhi e pensi che non ti sei ancora abituato a questo posto.', 'Tu fais un grand tour. De temps en temps tu lèves les yeux et tu te dis que tu n’es toujours pas habitué à cet endroit.'], ['Una Vespa ti passa a un palmo. Il ragazzo alla guida alza la mano per scusarsi.', 'Une Vespa te frôle. Le garçon au guidon lève la main pour s’excuser.'], ['Da una finestra esce odore di soffritto. Ti viene fame.', 'D’une fenêtre sort une odeur d’oignons qui dorent. Ça te donne faim.']]); dipingi(); },
    ascolta: () => { const l = s.luogo, a = nasce(x => l !== 'bar' || x), b = VOLTI.find(v => v[0] === a.foto)[2], pers = [a]; while (pers.length < tra(2, 3)) { const q = nasce(x => x[2] === b && !pers.some(p => p.foto === x[0])); if (!q) break; if (!pers.some(p => p.nome === q.nome)) pers.push(q); } passa(2); const tema = pesca({ g: ['un messaggio lasciato in «visualizzato»', 'le vacanze da organizzare con pochi soldi', 'un coinquilino impossibile', 'la partita di ieri', 'una serata finita male', 'chi piace a chi', 'un esame rimandato tre volte'], a: ['i lavori in casa che non finiscono mai', 'un collega insopportabile', 'dove portare i figli in vacanza', 'il prezzo della spesa', 'una cena dai suoceri', 'una multa ingiusta'], v: ['com’era il quartiere una volta', 'la ricetta giusta della ribollita', 'i nipoti e il telefono', 'un dottore che non ascolta', 'una vecchia storia d’amore', 'una partita a carte contestata'] }[b]); apriConv({ tipo: 'ascolto', pers, trama: `Parlano di ${tema}. C’è un piccolo disaccordo o una rivelazione.` }, { ascolto: true }); },
    banco: () => ACT.banco(), siediti: () => { passa(4); S.qui = popola(); S.gesto = ['Ti siedi vicino alla vetrina. Da qui si vede tutta la via.', 'Tu t’assieds près de la vitrine. D’ici, on voit toute la rue.']; dipingi(); },
    sali: () => { if (s.soldi < 1.7) return dire('Il biglietto costa 1,70 €. Non hai abbastanza soldi.'); passa(14, { soldi: Math.round((s.soldi - 1.7) * 100) / 100 }); const e = evento('fermata'); if (e && caso() < .8) return apriConv({ ...e, tipo: 'tram', scena: `Dentro all’autobus, pieno a metà, in viaggio verso la piazza. ${scena('fermata')}` }); pone({ luogo: 'piazza' }); conta('luoghi'); S.per = ''; S.gesto = ['L’autobus frena, qualcuno cade addosso a qualcun altro. «Scusi». «Si figuri». Scendi in piazza.', 'Le bus freine, quelqu’un tombe sur quelqu’un d’autre. « Pardon ». « Je vous en prie ». Tu descends à la place.']; dipingi(); },
  })[a]?.();
}

// ---------- Boutons ----------
const ACT = {
  ...AZIONI_FRASI,
  citta: () => vaiA('citta'), vai: d => { if (d.n === 'bar' && !aperto('bar')) dire('Il bar è chiuso. Riapre alle sei.'); vai(d.n); }, fai: d => fai(d.n), via: () => foglio.close(),
  // Le temps du jeu n'a aucun lien avec la vraie journée : on peut vivre autant de jours qu'on veut d'affilée
  tempo: () => { const s = st(), h = s.min / 60; apriF(`<p>Ici, le temps est à toi. Il avance quand tu agis, jamais tout seul. Tu peux vivre autant de journées que tu veux à la suite.</p>${h < 25 ? btn('salta', 'Riposati un’ora', '', 'data-n="ora"') : ''}${h < 12.5 ? btn('salta', 'Vai al pomeriggio', '', 'data-n="13"') : ''}${h < 19.5 ? btn('salta', 'Vai alla sera', '', 'data-n="20"') : ''}${btn('salta', 'Vai a domani', 'pri', 'data-n="domani"')}`, `Giorno ${s.g}, ore ${oraTx()}`); },
  salta: d => { const s = st(); foglio.close(); if (d.n === 'domani') { fai('dormi'); return vaiA('vita'); } const m = d.n === 'ora' ? 60 : d.n * 60 + tra(0, 25) - s.min; passa(m, { energia: limiti(s.energia + m / 9) }); S.per = ''; S.gesto = null; vaiA('vita'); },
  avvicina: d => { const q = S.qui[d.n]; if (q) apriConv(q); },
  banco: () => { const p = persona(staff()); if (!aperto('bar')) return; const base = p.volte ? ritrovo(p, 'L’utente è al banco. Il barista lavora, chiacchiera, prende l’ordine.') : { ...primo(p.id), trama: PRIMI[p.id].trama + ' Lavora: prende l’ordine e serve.' }; apriConv(base, { bar: true }); },
  attacca: () => { const p = nasce(); apriConv({ tipo: 'attacca', pers: [p], trama: `L’utente prende l’iniziativa e gli rivolge la parola. ${p.nome} ${pesca(['aspetta qualcuno', 'guarda il telefono', 'sta mangiando qualcosa', 'ascolta la musica', 'ha un momento libero', 'cerca qualcosa nella borsa'])}. Reagisce secondo il suo carattere: può essere sorpreso, contento o infastidito.` }); S.c.attacca = true; chatta(); $('txt')?.focus(); },
  tradGesto: (d, b) => { const f = b.previousElementSibling; f.hidden = !f.hidden; },
  consuma: d => { const s = st(), x = s.sulBanco[d.n], m = MENU.find(y => y[0] === x); if (!m) return; passa(5, { energia: limiti(s.energia + m[4]), sazio: limiti(s.sazio + m[5]), sulBanco: s.sulBanco.filter((_, i) => i !== +d.n) }); dipingi(); },
  paga: () => { const s = st(); if (s.soldi < s.conto) return dire('Non hai abbastanza soldi. Parlane con il barista.'); pone({ soldi: Math.round((s.soldi - s.conto) * 100) / 100, conto: 0, avvisato: false }); dire('Pagato. Grazie e arrivederci!'); dipingi(); },
  chiudi, riprova: () => turno(), taci: () => { const c = S.c; if (!c || c.occ || c.finita) return; if (!c.righe.length) return dire('Commence par dire quelque chose.'); parla('', true); }, menu: listino,
  mic: () => { const p = $('txt').value ? $('txt').value + ' ' : ''; detta(t => { S.f.txt = p + t; const x = $('txt'); if (x) { x.value = S.f.txt; cresci(); } }); },
  trad: async d => { const c = S.c, r = c.righe[d.n]; r.aperto = !r.aperto; chatta(); if (!r.aperto || r.fr) return; const fr = await traduci(c.righe, +d.n); if (fr) r.fr = fr; else r.aperto = false; if (S.c === c) { chatta(); salvaC(); } },
  tradC: async (d, b) => { const c = D('conv')[d.c]; b.disabled = true; const fr = await traduci(c.righe, +d.n); if (!fr) { b.disabled = false; return; } scrivi('conv', d.c, { righe: D('conv')[d.c].righe.map((r, i) => i === +d.n ? { ...r, fr } : r) }); const x = document.createElement('p'); x.className = 'mou'; x.textContent = fr; b.replaceWith(x); }, di: d => { const r = S.c.righe[d.n]; di(r.it, r.n); }, diTesto: d => di(d.t),
  aiuto: async (d, b) => { const c = S.c; if (!c || !sample) return dire('Claude n’est pas disponible ici.'); if (c.attacca && !c.righe.length) return apriF(['Scusa, sai che ore sono?', 'Bella giornata oggi, eh?', 'Scusa la domanda: tu sei di qui?'].map((t, i) => `<button class="sugg" data-a="scegli" data-t="${esc(t)}"><b lang="it">${t}</b><small>${['Pardon, tu sais quelle heure il est ?', 'Belle journée aujourd’hui, hein ?', 'Pardon de demander : t’es d’ici ?'][i]}</small></button>`).join(''), 'Suggerimenti'); apriF('<div class="attesa"><i></i><i></i><i></i></div>', 'Suggerimenti'); try { const r = await sample.json(chiediAiuto({ ...c, righe: c.righe.filter(x => !x.muto), io: io(), bozza: $('txt').value }), { cache: false, modelTier: 'default' }), l = lista(r?.r, 3).filter(Array.isArray); if (!foglio.open || S.c !== c) return; if (!l.length) throw {}; apriF(l.map(x => `<button class="sugg" data-a="scegli" data-t="${esc(tx(x[0], 200))}"><b lang="it">${esc(tx(x[0], 200))}</b><small>${esc(tx(x[1], 240))}</small></button>`).join('') + nota('Astuce : écris d’abord ton idée en français dans la case, je te dirai comment la dire.'), 'Suggerimenti'); } catch (e) { if (foglio.open) apriF(`<p>${esc(errore(e))}</p>`, 'Suggerimenti'); } },
  scegli: d => { S.f.txt = d.t; foglio.close(); const x = $('txt'); if (x) { x.value = d.t; cresci(); x.focus(); } },
  filtro: d => { S.filtro = d.n; dipingi(); }, apri: d => apriP(d.n), ultimo: () => rivedi(S.nuovi), rivedi: d => rivedi(d.n), analizza: d => { dopo(d.c); rivedi(d.c); }, scheda: d => scheda(d.n),
  salva1: () => { if (S.voce && salvaParola(S.voce)) dire('Salvata'); foglio.close(); dipingi(); }, salvaV: d => { const p = D('conv')[d.c].dopo.parole[d.n]; salvaParola(p, trova(d.c, p)); rivedi(d.c); dipingi(); }, salvaTutte: d => { D('conv')[d.c].dopo.parole.forEach(p => salvaParola(p, trova(d.c, p))); dire('Salvate tutte'); rivedi(d.c); dipingi(); }, vediV: d => { const p = D('conv')[d.c].dopo.parole[d.n]; S.voce = { ...p, frase: trova(d.c, p) }; apriF(vocePiena(S.voce, true) + (D('parole')[idP(p.it)] ? '' : btn('salvaV', 'Salva nel vocabolario', 'pri', `data-c="${esc(d.c)}" data-n="${d.n}"`)) + btn('rivedi', 'Torna al riepilogo', '', `data-n="${esc(d.c)}"`), 'Vocabolario'); },
  completa: async (d, b) => {
    const p = D('parole')[idP(d.w)], q = p || S.voce; if (!q || !sample) return dire('Claude n’est pas disponible ici.'); b.disabled = true; b.textContent = 'Un attimo...';
    try {
      const r = vParola(await sample.json(chiediParola(q.it, q.frase || q.visto || q.it), UNGIORNO)); if (!r) throw {}; const n = { ...r, it: q.it, visto: q.visto || r.visto };
      Object.entries(D('conv')).forEach(([id, c]) => { if (c.dopo?.parole?.some(x => x.it === q.it && !x.chi)) scrivi('conv', id, { dopo: { ...c.dopo, parole: c.dopo.parole.map(x => x.it === q.it ? n : x) } }); });
      if (p) { scrivi('parole', idP(d.w), n); if (b.isConnected) apriP(idP(d.w)); } else { S.voce = { ...n, frase: q.frase }; if (b.isConnected) b.closest('.corpo').innerHTML = vocePiena(S.voce, true) + btn('salva1', 'Salva nel vocabolario', 'pri'); }
    } catch (e) { b.disabled = false; b.textContent = 'Scheda completa'; dire(errore(e), 4000); }
  },
  scorda: () => { cancella('parole', S.pron); foglio.close(); dipingi(); dire('Tolta dal vocabolario'); }, dimentica: (d, b) => { if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Toccare ancora per confermare'; return; } cancella('persone', d.n); pone({ numeri: st().numeri.filter(x => x !== d.n), app: st().app.filter(a => a.p !== d.n), msg: st().msg.filter(m => m.p !== d.n) }); foglio.close(); S.per = ''; dipingi(); },
  ripeti: () => { const col = D('frasi')[S.pron] ? 'frasi' : 'parole', p = D(col)[S.pron], t = p.esempi?.[0]?.[0] || p.it, e = $('esito'); if (ric) return fermaMic(); if (!senzaMic) e.innerHTML = `Lis : <b lang="it">${esc(t)}</b>, puis touche encore le bouton.`; detta(() => {}, d => { const v = nudo(t).split(' '), s = nudo(d).split(' '), ok = v.filter(w => { const i = s.indexOf(w); if (i < 0) return false; s.splice(i, 1); return true; }), n = Math.round(ok.length / v.length * 100); if (!d || !$('esito')) return; const mancanti = v.filter(w => !nudo(d).split(' ').includes(w)); scrivi(col, S.pron, { pron: n }); $('esito').innerHTML = `Le micro a compris : <b lang="it">${esc(d)}</b><br>${n} % des mots reconnus.${mancanti.length ? ` À redire : ${esc(mancanti.join(', '))}.` : ' Tout est passé.'}`; }); },
  riascolta: d => { const c = D('conv')[d.c]; if (giaVoce('tutto')) return; leggiClaude(c.righe.filter(r => !r.muto).slice(0, 40).map(r => ({ it: r.it, n: r.n })), c.pers.map((id, i) => ({ nome: c.nomi[i], s: persona(id)?.s || 'm', eta: persona(id)?.eta || 30 })), 'tutto'); },
  chiamaP: d => { const p = persona(d.n), h = ora(); foglio.close(); if (h < 8 || h >= 24) return dire('Non risponde. A quest’ora dorme.'); if (caso() < .15) return dire('Squilla a vuoto. Riprova più tardi.'); apriConv({ ...ritrovo(p, 'L’utente lo chiama. Può proporre di vedersi, raccontare la giornata, avere poco tempo.'), scena: `Telefonata. ${scena(st().luogo)}` }, { telefono: true }); },
  rispMsg: d => { const s = st(), m = s.msg.find(x => x.id === d.n); if (!m) return; pone({ msg: s.msg.map(x => x.id === d.n ? { ...x, risposta: d.v } : x), ...(d.v === 'si' ? { app: [...s.app.slice(-12), { id: 'a' + Date.now(), p: m.p, g: s.g, ora: m.ora, luogo: m.luogo, cosa: 'vedersi' }] } : {}) }); if (d.v === 'no') ricorda(m.p, 'l’utente non è potuto venire quando l’ha invitato', -1); telefono(); dipingi(); },
  sali: () => { const i = io(), n = LV[LV.indexOf(i.livello) + 1]; if (n) { scrivi('vita', 'io', { livello: n }); dipingi(); dire('Adesso sei ' + n); } },
};
const trova = (cid, p) => D('conv')[cid].righe.find(r => !r.io && nudo(r.it).includes(nudo(p.visto || p.it)))?.it || '';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b && !b.disabled) return ACT[b.dataset.a]?.(b.dataset, b);
  if (e.target === foglio) return foglio.close(); const w = e.target.closest('.p'); if (w) { const t = w.textContent.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ''); if (t) spiega(t, w.parentElement.textContent); }
});
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target.dataset.f;
  if (f === 'parla') parla($('txt').value); if (f === 'aggiungi') { const t = $('cerca').value.trim(); $('cerca').blur(); if (t) spiega(t, t); }
  if (f === 'comincia') { scrivi('vita', 'io', { nome: $('nome0').value.trim().slice(0, 30), s: $('sesso0').value, livello: $('liv0').value, voce: false }); pone({ ...ZERO }); S.gesto = ['Primo giorno a Bologna. Gli scatoloni sono ancora chiusi, ma la moka l’hai già trovata.', 'Premier jour à Bologne. Les cartons sont encore fermés, mais la cafetière, tu l’as déjà trouvée.']; document.activeElement?.blur(); dipingi(true); } });
document.addEventListener('input', e => { if (e.target.id === 'txt') { S.f.txt = e.target.value; cresci(); salvaC(); } if (e.target.id === 'cerca') { S.f.cerca = e.target.value; $('lista').innerHTML = listaParole(); } });
document.addEventListener('change', e => { const i = e.target.id, v = e.target.value; if (i === 'liv') { scrivi('vita', 'io', { livello: v }); dipingi(); } if (i === 'nome') scrivi('vita', 'io', { nome: v.trim().slice(0, 30) }); if (i === 'sesso') scrivi('vita', 'io', { s: v }); if (i === 'voce') scrivi('vita', 'io', { voce: e.target.checked }); });
document.addEventListener('keydown', e => { if (e.target.id === 'txt' && e.key === 'Enter' && !e.shiftKey && matchMedia('(pointer: fine)').matches) { e.preventDefault(); parla(e.target.value); } });
addEventListener('hashchange', () => dipingi());
foglio.addEventListener('close', () => { zitto(); fermaMic(true); S.rip = null; });
// Sur iPhone, la conversation reste au-dessus du clavier
const vv = window.visualViewport, alza = () => { par.style.height = vv.height + 'px'; par.style.top = vv.offsetTop + 'px'; const c = $('chat'); if (c) c.scrollTop = c.scrollHeight; }; if (vv) { vv.addEventListener('resize', alza); vv.addEventListener('scroll', alza); }

let ridisegna = 0; alCambio = () => { clearTimeout(ridisegna); ridisegna = setTimeout(() => dipingi(), 30); };
const c0 = lire('lv-conv', null); if (c0?.pers && c0.righe) { const { bozza, ...c } = c0; S.c = c; S.f.txt = bozza || ''; }
dipingi(); collega(); if (S.c) dipingiC();
}
