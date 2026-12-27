{
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jour = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dans = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return jour(d); };
const vue = $('vue');
const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = {
  casa: ic('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), libro: ic('<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>'),
  bocca: ic('<path d="M4 5h16v11h-8l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01"/>'), mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>'),
  graf: ic('<path d="M5 20v-6M12 20V9M19 20V4"/>'), suono: ic('<path d="M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>'),
  cuore: ic('<path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0112 7.500 4.200 4.200 0 0119.500 10c0 5.400-7.500 10-7.500 10z"/>'), giu: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'), su: ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  ok: ic('<path d="M4 12l6 6L20 6"/>'), gira: ic('<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>'), play: ic('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),
  luce: ic('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500c1 1 1.500 1.500 1.500 2.500h5c0-1 .5-1.500 1.500-2.500A6 6 0 0012 3z"/>'), piu: ic('<path d="M12 5v14M5 12h14"/>'), stop: ic('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'), via: ic('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>')
};

// ---------- Mémoire locale et sauvegarde en ligne ----------
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const COLS = ['carte', 'giorni', 'fatti', 'mie'];
const serveur = { carte: {}, giorni: {}, fatti: {}, mie: {} };
let attente = lire('it-attente', {});   // écritures pas encore confirmées
let db = null, txtEtat = '';
const files = {}, pret = {};
const D = c => {
  const o = { ...serveur[c] };
  for (const k in attente) { const [a, id] = k.split('/'); if (a === c) { if (attente[k]) o[id] = attente[k]; else delete o[id]; } }
  return o;
};
const etat = t => { txtEtat = t; if ($('etat')) $('etat').textContent = t; };
function ecrire(col, id, val) { attente[col + '/' + id] = val; garder('it-attente', attente); envoyer(col + '/' + id); }
function envoyer(k) {
  const [col, id] = k.split('/');
  if (!db || !pret[col]) return;
  files[k] = (files[k] || Promise.resolve()).then(async () => {
    if (!(k in attente)) return;
    const v = attente[k];
    try {
      const ref = db.doc(k);
      await (v ? ref.set(v) : ref.delete());
      if (v) serveur[col][id] = v; else delete serveur[col][id];
      if (attente[k] === v) { delete attente[k]; garder('it-attente', attente); }
      etat('Enregistré en ligne');
    } catch { etat('Gardé sur ce téléphone, pas encore en ligne'); }
  });
}
async function connecter() {
  etat('Connexion…');
  const alarme = setTimeout(() => etat('Pas de connexion : gardé sur ce téléphone'), 10000);
  try { db = window.claude?.use ? await window.claude.use('db') : null; } catch { db = null; }
  if (!db) { clearTimeout(alarme); etat('Gardé sur ce téléphone seulement'); return; }
  for (const c of COLS) db.collection(c).onSnapshot(s => {
    const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); serveur[c] = o;
    if (!s.metadata.fromCache && !pret[c]) {
      pret[c] = true; Object.keys(attente).filter(k => k.startsWith(c + '/')).forEach(envoyer);
      if (COLS.every(x => pret[x])) { clearTimeout(alarme); etat('Enregistré en ligne'); }
    }
    rinfresca();
  }, () => { clearTimeout(alarme); pret[c] = false; etat('Hors ligne : gardé sur ce téléphone'); });
}
let sample = null, tts = null;
window.claude?.use?.('sample').then(x => { sample = x; if (x) rinfresca(true); }).catch(() => {});
window.claude?.use?.('tts').then(x => { tts = x; if (x && route === 'progressi') rinfresca(); }).catch(() => {});

// ---------- Cartes et révisions ----------
const FISSE = PERCORSI.flatMap(p => p.c.map((c, i) => ({ id: p.id + (i + 1), p, it: c[0], pr: c[1], fr: c[2], es: c[3], ef: c[4], no: c[5], tg: c[6] })));
const MIE = { id: 'u', t: 'Le mie parole', d: 'Les mots que tu ajoutes toi-même', img: 'lavoro' };
const mie = () => Object.entries(D('mie')).map(([id, m]) => ({ id, p: MIE, pr: '', no: '', tg: 'mia', ...m })).sort((a, b) => (a.le || 0) - (b.le || 0));
const tutte = () => [...FISSE, ...mie()];
const carta = id => tutte().find(c => c.id === id);
const del = p => p === 'u' ? mie() : FISSE.filter(c => c.p.id === p);
const PASSI = [1, 2, 4, 8, 16, 35, 70];   // jours avant la prochaine révision
const st = id => D('carte')[id];
const vista = id => st(id)?.d != null, sa = id => (st(id)?.l || 0) >= 2;
const daRivedere = () => { const o = jour(), c = D('carte'); return tutte().filter(x => c[x.id]?.d && c[x.id].d <= o).sort((a, b) => c[a.id].d.localeCompare(c[b.id].d)); };
const nuove = p => { const c = D('carte'), l = (p ? del(p) : tutte()).filter(x => !c[x.id]?.d); if (p) return l;
  const g = {}; l.forEach(x => (g[x.p.id] ??= []).push(x)); const out = [], k = ['u', 'g', 't', 'x', 'd', 'a', 'f', 'e', 'q', 'l', 'm'].filter(x => g[x]);
  while (k.some(x => g[x].length)) k.forEach(x => { if (g[x].length) out.push(g[x].shift()); }); return out; };
const voto = (id, v) => {   // v : 0 pas su, 1 presque, 2 su, 9 déjà connu
  const s = st(id) || {}, l = v === 9 ? 3 : v === 2 ? Math.min((s.l || 0) + 1, 6) : v === 1 ? (s.l || 0) : 0;
  ecrire('carte', id, { ...s, l, d: dans(v === 2 || v === 9 ? PASSI[l] : 1) });
};
const oggi = () => ({ n: 0, r: 0, o: 0, a: 0, ...D('giorni')[jour()] });
const conta = k => { const g = oggi(); g[k]++; ecrire('giorni', jour(), g); };
const segna = (id, k) => { conta(k); ecrire('fatti', id, { d: jour(), v: (D('fatti')[id]?.v || 0) + 1 }); };
const tot = g => g ? (g.n || 0) + (g.r || 0) + (g.o || 0) + (g.a || 0) : 0;
const serie = () => { const g = D('giorni'); let n = 0, k = tot(g[jour()]) ? 0 : 1; while (tot(g[dans(-k)])) { n++; k++; } return n; };
const META = 8;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const giornoN = () => Math.floor((new Date().setHours(12) - new Date(2026, 11, 27, 12)) / 864e5 + .5);
const delGiorno = a => a[((giornoN() % a.length) + a.length) % a.length];
const prossima = (a, k) => a.find(x => !D('fatti')[k + x[0]]) || delGiorno(a);
const n1 = (n, a, b) => n + ' ' + (n === 1 ? a : b);

// ---------- Voix ----------
let voci = [];
const carica = () => { voci = (window.speechSynthesis?.getVoices() || []).filter(v => /^it/i.test(v.lang)); if (route === 'progressi') rinfresca(); };
const vota = v => (/premium|enhanced|migliorat|ottimizzat|natural|google/i.test(v.name + v.voiceURI) ? 5 : 0) + (/luca|diego|cosimo/i.test(v.name) ? 9 : /alice|federica|emma|paola/i.test(v.name) ? 2 : 0) - (/eddy|flo\b|grand|reed|rocko|sandy|shelley/i.test(v.name) ? 9 : 0);
const voceScelta = () => { const u = lire('it-voce', ''); return u === 'claude' && tts ? 'claude' : voci.find(v => v.voiceURI === u) || [...voci].sort((a, b) => vota(b) - vota(a))[0] || (tts ? 'claude' : null); };
let parlando = null;
async function ascolta(t, lento) {
  const v = voceScelta(), r = lento ? .6 : .95;
  zitto();
  if (v === 'claude') { try { await tts.speak(t, { language: 'it', rate: lento ? .7 : 1 }); } catch (e) { if (!['replaced', 'cancelled', 'viewer_stopped', 'superseded'].includes(e?.code)) dire('La voix n’a pas démarré. Réessaie.'); } return; }
  if (!window.speechSynthesis) return dire('Pas de voix italienne sur cet appareil.');
  const u = new SpeechSynthesisUtterance(t); u.lang = 'it-IT'; if (v) u.voice = v; u.rate = r;
  return new Promise(ok => {
    let parti = false; const m = setTimeout(() => { if (!parti && parlando === u) dire('Pas de son ? Monte le volume et enlève le mode silencieux.'); }, 3500);
    u.onstart = () => { parti = true; }; u.onend = () => { clearTimeout(m); ok(); };
    u.onerror = e => { clearTimeout(m); if (!/interrupted|canceled/.test(e.error)) dire('La voix n’a pas démarré. Réessaie.'); ok(); };
    parlando = u; speechSynthesis.speak(u);
  });
}
const zitto = () => { parlando = null; window.speechSynthesis?.cancel(); try { tts?.stop?.(); } catch {} };
const bs = (t, l) => `<button class="tondo v" data-a="di" data-t="${esc(t)}" aria-label="${l || 'Ascolta'}">${I.suono}</button>`;

// ---------- Enregistrement (reste sur le téléphone, jamais envoyé) ----------
let ctx = null, reg = null, mia = null, fonte = null, micNo = !(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
async function registra() {
  zitto(); ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true }), pezzi = [], r = new MediaRecorder(s);
    r.ondataavailable = e => pezzi.push(e.data);
    const fine = new Promise(ok => { r.onstop = async () => { s.getTracks().forEach(t => t.stop()); try { mia = await ctx.decodeAudioData(await new Blob(pezzi).arrayBuffer()); } catch { mia = null; } ok(!!mia); }; });
    r.start(); reg = { r, fine }; return true;
  } catch (e) { micNo = true; dire(e?.name === 'NotFoundError' ? 'Aucun micro trouvé.' : 'Micro pas disponible ici. Utilise l’app Memo vocali de ton iPhone.'); return false; }
}
async function ferma() { if (!reg) return false; const x = reg; reg = null; if (x.r.state !== 'inactive') x.r.stop(); return x.fine; }
function riascolta() { if (!mia) return Promise.resolve(); zitto(); try { fonte?.stop(); } catch {} ctx.resume(); return new Promise(ok => { fonte = ctx.createBufferSource(); fonte.buffer = mia; fonte.connect(ctx.destination); fonte.onended = ok; fonte.start(); }); }
const boxReg = t => micNo ? `<p class="mou">Le micro n’est pas disponible ici. Enregistre-toi avec l’app Memo vocali, puis compare.</p>` : `<div class="duo"><button data-a="reg" data-t="${esc(t)}" id="breg" class="${reg ? 'terra' : ''}">${reg ? I.stop + 'Ferma' : I.mic + 'Registrami'}</button><button data-a="confronta" data-t="${esc(t)}" id="bcon" ${mia && S.miaT === t ? '' : 'disabled'}>${I.suono}Confronta</button></div>`;

// ---------- État ----------
let route = 'home', ric = null;
let S = { f: {}, sess: null, sfida: null, chat: {}, quiz: null, gioco: null, filtro: 'tutte', per: 7, miaT: '' };
const fr = (id, d = '') => esc(S.f[id] ?? d);

// ---------- Morceaux d’écran ----------
const cima = (t, su, extra = '') => `<div class="cima">${su ? `<a class="tondo" href="#${su}" aria-label="Indietro">${I.su}</a>` : ''}<h1>${t}</h1>${extra}</div>`;
const barra = p => `<div class="barra"><i style="width:${p}%"></i></div>`;
const cerchio = (p, t, c = '') => `<div class="cerchio ${c}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="f" cx="50" cy="50" r="44"/><circle class="g" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="${p} 100"/></svg><b>${t}</b></div>`;
const pron = p => esc(p).replace(/[A-ZÀÈÉÌÒÙ]+/g, m => `<b>${m}</b>`);
const sugg = (t, x) => `<div class="sugg"><h3>${t}</h3><p>${x}</p></div>`;
const cuore = id => `<button class="tondo" data-a="pref" data-id="${id}" aria-pressed="${!!st(id)?.p}" aria-label="Preferita">${I.cuore}</button>`;
const etichetta = c => c.tg === 'mia' ? '<span class="pil">Mia</span>' : `<span class="pil ${'wv'.includes(c.tg) ? 't' : ''}">${TAG[c.tg]}</span>`;
function retro(c) {
  return `<div class="trad"><span class="fr" aria-hidden="true"></span><span lang="fr">${esc(c.fr)}</span></div>
${c.es ? `<div class="riga no"><div class="sez f1"><h3>Esempio</h3><p>${esc(c.es)}</p>${c.ef ? `<em lang="fr">${esc(c.ef)}</em>` : ''}</div>${bs(c.es.replace(/[«»]/g, ''), 'Ascolta l’esempio')}</div>` : ''}
${c.no ? `<div class="sugg" lang="fr"><h3 lang="it">Suggerimento</h3><p>${esc(c.no)}</p></div>` : ''}`;
}
const testa = c => `<div class="riga tra">${etichetta(c)}${cuore(c.id)}</div><div class="parola"><h2 class="${c.it.length > 16 ? 'lungo' : ''}">${esc(c.it)}</h2>${c.pr ? `<p class="pron mou">${pron(c.pr)}</p>` : ''}<div class="riga">${bs(c.it.replace('…', ''))}<button data-a="di" data-t="${esc(c.it)}" data-l="1">Lento</button></div></div>`;
const rigaC = c => `<div class="voce"><span class="punto ${sa(c.id) ? 'b' : vista(c.id) ? 'a' : ''}"></span><a href="#c-${c.id}"><b>${esc(c.it)}</b><small lang="fr">${esc(c.fr)}</small></a>${bs(c.it, 'Ascolta ' + esc(c.it))}</div>`;
const rigaP = p => { const l = del(p.id), n = l.filter(c => sa(c.id)).length; return `<a class="foto" href="#p-${p.id}"><img src="img/${p.img}.jpg" alt=""><span><b>${p.t}</b><small lang="fr">${p.d}</small><span class="riga no"><span class="f1">${barra(pct(n, l.length))}</span><small style="margin:0">${n}/${l.length}</small></span></span>${I.giu}</a>`; };

// ---------- Pages ----------
const PAGES = {
  home() {
    const h = new Date().getHours(), g = oggi(), r = daRivedere().length, s = serie(), sf = prossima(SFIDE, ''), ac = prossima(ACCENTO, '');
    const tu = tutte(), im = tu.filter(c => sa(c.id)).length, vi = tu.filter(c => vista(c.id)).length, c = METODO[((giornoN() % METODO.length) + METODO.length) % METODO.length];
    const piano = [[!r && g.r > 0, 'ripasso', r ? 'Ripassa ' + n1(r, 'parola', 'parole') : g.r ? 'Ripasso finito' : 'Niente da ripassare oggi', 'Revoir juste avant d’oublier', !r && !g.r],
      [g.n >= META, 'studia', 'Impara ' + META + ' parole nuove', g.n >= META ? 'C’est fait pour aujourd’hui' : g.n ? g.n + ' sur ' + META : 'Environ 4 minutes'],
      [g.o > 0, 's-' + sf[0], 'Parla 30 secondi', sf[1]], [g.a > 0, 'a-' + ac[0], 'Allena l’accento', ac[1]]];
    const fai = piano.find(x => !x[0] && !x[4]);
    return `<div class="hero"><img src="img/hero.jpg" alt=""><div><p>${h < 5 || h > 17 ? 'Buonasera' : 'Buongiorno'},</p><h1>pronto a parlare come loro?</h1></div></div>
<section class="carta serie">${cerchio(pct(im, tu.length), pct(im, tu.length) + '%', 'pic')}<div><p class="num">${n1(im, 'parola imparata', 'parole imparate')}</p><small>${vi - im} in corso, ${tu.length - vi} da scoprire</small><p><b>${s ? n1(s, 'giorno', 'giorni') + ' di fila' : 'Oggi è il primo giorno'}</b></p></div></section>
<a class="btn terra continua" href="#${fai ? fai[1] : 'chat'}"><i>${I.play}</i><span class="f1"><b>${fai ? (tot(g) ? 'Continua' : 'Inizia') : 'Piano finito!'}</b><small>${fai ? fai[2] : 'Se vuoi, fai due chiacchiere'}</small></span>${I.giu}</a>
<section class="carta"><div><h2>Il tuo piano di oggi</h2><small>Una decina di minuti</small></div><div>${piano.map(x => `<a class="voce ${x[0] ? 'ok' : ''}" href="#${x[1]}"><span class="quadro">${I.ok}</span><span class="f1"><b>${x[2]}</b><small>${x[3]}</small></span>${I.giu}</a>`).join('')}</div></section>
<div class="riga tra"><h2>I tuoi percorsi</h2><a href="#parole">Vedi tutti</a></div>
<div class="griglia">${['g', 't', 'd', 'x'].map(k => PERCORSI.find(p => p.id === k)).map(p => `<a class="tessera" href="#p-${p.id}"><b>${p.t}</b><small lang="fr">${p.d}</small></a>`).join('')}</div>
<div class="sugg" lang="fr"><h3>${c[0]}</h3><p>${c[1]}</p><p><a href="#consigli">Tous les conseils</a></p></div>`;
  },
  parole() {
    const r = daRivedere().length;
    return cima('Parole', '', `<a class="tondo v" href="#mie" aria-label="Aggiungi una parola">${I.piu}</a>`) +
`<input id="cerca" type="search" placeholder="Cerca in italiano o in francese" aria-label="Cerca" value="${fr('cerca')}">
<div class="filtri" role="group" aria-label="Filtro">${[['tutte', 'Percorsi'], ['corso', 'In corso'], ['sa', 'Imparate'], ['pref', 'Preferite']].map(f => `<button data-a="filtro" data-f="${f[0]}" aria-pressed="${S.filtro === f[0]}">${f[1]}</button>`).join('')}</div><div id="lp" style="display:grid;gap:12px"></div>
<div class="borgo"><img src="img/borgo.jpg" alt=""><div><h2>Ripasso di oggi</h2><p>${r ? 'Hai ' + n1(r, 'parola', 'parole') + ' da rivedere.' : 'Niente da rivedere per ora.'}</p>${r ? '<a class="btn terra" href="#ripasso">Inizia il ripasso</a>' : '<a class="btn terra" href="#quiz">Fai un quiz lampo</a>'}</div></div>`;
  },
  p(id) {
    const p = id === 'u' ? MIE : PERCORSI.find(x => x.id === id); if (!p) return PAGES.parole();
    const l = del(id), nu = nuove(id).length;
    return cima(p.t, 'parole') + `<p class="mou" lang="fr">${p.d}.</p>` + (nu ? `<a class="btn terra largo" href="#studia-${id}">${I.play}Studia ${n1(Math.min(nu, META), 'parola nuova', 'parole nuove')}</a>` : l.length ? sugg('Percorso visto tutto', 'Adesso ci pensa il ripasso.') : '')
      + (id === 'u' ? `<a class="btn largo" href="#mie">${I.piu}Aggiungi una parola</a>` : '') + (l.length ? `<section class="carta lista"><div>${l.map(rigaC).join('')}</div></section>` : '');
  },
  c(id) {
    const c = carta(id); if (!c) return PAGES.parole();
    const l = del(c.p.id), i = l.findIndex(x => x.id === id), a = l[i - 1], b = l[i + 1];
    return cima(c.p.t, 'p-' + c.p.id) + `<article class="carta">${c.tg === 'mia' ? '' : `<img class="largaf" src="img/${c.p.img}.jpg" alt="">`}${testa(c)}${retro(c)}${boxReg(c.it)}</article>
<div class="duo">${a ? `<a class="btn" href="#c-${a.id}">Precedente</a>` : '<span></span>'}${b ? `<a class="btn verde" href="#c-${b.id}">Successiva</a>` : '<span></span>'}</div>
${vista(id) ? '' : `<button data-a="impara" data-id="${id}">Metti nel ripasso</button>`}${c.tg === 'mia' ? `<button data-a="togli" data-id="${id}">${I.via}Elimina</button>` : ''}`;
  },
  studia(p) {
    if (!S.sess || S.sess.k !== 'studia' + (p || '')) S.sess = { k: 'studia' + (p || ''), t: 'n', ids: nuove(p).slice(0, META).map(c => c.id), i: 0, su: p ? 'p-' + p : 'home' };
    return sessione();
  },
  ripasso() {
    if (!S.sess || S.sess.k !== 'ripasso') S.sess = { k: 'ripasso', t: 'r', ids: daRivedere().slice(0, 25).map(c => c.id), i: 0, su: 'home' };
    return sessione();
  },
  mie() {
    return cima('Le mie parole', 'parole') + `<p class="mou" lang="fr">Un mot t’a manqué dans une discussion ? Ajoute-le ici, il reviendra dans tes révisions.</p>
<form class="carta" id="fmie" autocomplete="off"><label lang="fr">Ce que tu voulais dire, en français<input id="mfr" value="${fr('mfr')}" maxlength="120"></label>
${sample ? `<button type="button" class="verde" data-a="comesi" ${S.occ ? 'disabled' : ''}>${S.occ ? 'Un attimo…' : 'Trouver comment un Italien le dirait'}</button>` : ''}
<label>In italiano<input id="mit" lang="it" value="${fr('mit')}" maxlength="120"></label><label>Una frase d’esempio<input id="mes" lang="it" value="${fr('mes')}" maxlength="240"></label><label lang="fr">Remarque<input id="mno" value="${fr('mno')}" maxlength="300"></label>
<p id="merr" role="status" lang="fr"></p><button class="terra">Salva la parola</button></form>` + (mie().length ? `<section class="carta lista"><div>${mie().reverse().map(rigaC).join('')}</div></section>` : '');
  },
  quiz() {
    if (!S.quiz) nuovoQuiz();
    const q = S.quiz, x = q.l[q.i];
    if (!x) return cima('Quiz lampo', 'parole') + `<section class="carta parola">${cerchio(q.ok / q.l.length * 100, q.ok + '/' + q.l.length)}<h2 class="lungo">${q.ok === q.l.length ? 'Perfetto!' : q.ok > 5 ? 'Mica male!' : 'Dai, ancora una volta'}</h2><button class="terra largo" data-a="quizNuovo">Un altro quiz</button></section>`;
    const c = carta(x.id);
    return cima('Quiz lampo', 'parole', `<small>${q.i + 1} / ${q.l.length}</small>`) + barra(q.i / q.l.length * 100) + `<section class="carta"><div class="trad"><span class="fr" aria-hidden="true"></span><span lang="fr">${esc(c.fr)}</span></div><div class="scelte">${x.o.map(o => `<button data-a="quizR" data-id="${o}" ${x.r ? 'disabled' : ''} class="${x.r ? o === x.id ? 'giusto' : o === x.r ? 'sbagliato' : '' : ''}">${esc(carta(o).it)}</button>`).join('')}</div>${x.r ? `<div class="riga no"><div class="sez f1"><p>${esc(c.es)}</p><em lang="fr">${esc(c.ef)}</em></div>${bs(c.es.replace(/[«»]/g, ''))}</div><button class="verde" data-a="quizA">Avanti</button>` : ''}</section>`;
  },
  parla() {
    const f = D('fatti'), riga = (h, x, d) => `<a class="voce ${f[h.slice(2)] ? 'ok' : ''}" href="#${h}"><span class="quadro">${I.ok}</span><span class="f1"><b>${x}</b>${d ? `<small lang="fr">${d}</small>` : ''}</span>${I.giu}</a>`;
    return cima('Parla') + `<p class="mou" lang="fr">Ici tu parles à voix haute. Les fautes ne comptent pas, seul compte le fait de continuer.</p>
<section class="carta" id="disc"><div><h2>Fai due chiacchiere</h2><small lang="fr">${sample ? 'Claude joue un Italien et te corrige en douceur.' : 'Disponible quand l’appli est ouverte dans Claude.'}</small></div>${sample ? `<div>${CHIACCHIERE.map(c => riga('k-' + c[0], c[1], c[2])).join('')}</div>` : ''}</section>
<section class="carta"><div><h2>30 secondi</h2><small lang="fr">Une situation, tu réponds sans t’arrêter, puis tu écoutes un exemple.</small></div><div>${SFIDE.map(s => riga('s-' + s[0], s[1])).join('')}</div></section>
<section class="carta"><div><h2>Dialoghi</h2><small lang="fr">Écoute, puis joue un des deux rôles.</small></div><div>${DIALOGHI.map(d => riga('d-' + d[0], d[1])).join('')}</div></section>`;
  },
  s(id) {
    const s = SFIDE.find(x => x[0] === id); if (!s) return PAGES.parla();
    if (S.sfida?.id !== id) S.sfida = { id, fase: 0, r: 30 };
    const x = S.sfida, n = SFIDE[SFIDE.indexOf(s) + 1];
    return cima(s[1], 'parla') + `<section class="carta"><p style="font-size:20px" lang="fr">${s[2]}</p>${x.fase < 2 ? `<div class="sez"><h3>Per iniziare</h3><p>${s[3].join('<br>')}</p></div>` : ''}
${x.fase < 2 ? `<div id="tempo">${cerchio(x.r / 30 * 100, x.r, x.fase ? 'vivo' : '')}</div>` : ''}
${x.fase === 0 ? `<button class="terra largo" data-a="parti">${I.play}Parti</button>${micNo ? '' : `<button class="largo" data-a="parti" data-r="1">${I.mic}Parti e registrami</button>`}` : ''}
${x.fase === 1 ? `<p class="mou" style="text-align:center" lang="fr">${reg ? 'Ça enregistre. ' : ''}Parle, même si tu hésites.</p><button class="largo" data-a="finito">${I.stop}Ho finito</button>` : ''}
${x.fase === 2 ? `${mia && S.miaT === id ? `<button class="largo" data-a="riasc">${I.play}Riascoltati</button>` : ''}<div class="sez"><h3>Un ragazzo italiano direbbe</h3><p>${s[4]}</p><em lang="fr">${s[5]}</em></div><div class="duo"><button data-a="di" data-t="${esc(s[4])}">${I.suono}Ascolta</button><button data-a="di" data-l="1" data-t="${esc(s[4])}">${I.suono}Lento</button></div><button class="largo" data-a="rifai">${I.gira}Rifallo meglio</button>` : ''}</section>
${x.fase === 2 && sample ? `<section class="carta"><label lang="fr">Fais-toi corriger<textarea id="corr" lang="it" placeholder="Touche le micro de ton clavier et redis ta réponse" maxlength="1500">${fr('corr')}</textarea></label><button class="verde" data-a="correggi" ${S.occ ? 'disabled' : ''}>${S.occ ? 'Un attimo…' : 'Corriger'}</button>${S.corr?.id === id ? `<div class="sez"><h3>Più naturale</h3><p>${esc(S.corr.meglio)}</p></div>${S.corr.punti.map(p => `<p lang="fr">${esc(p)}</p>`).join('')}` : ''}</section>` : ''}
${x.fase === 2 && n ? `<a class="btn verde" href="#s-${n[0]}">Prossima: ${n[1]}</a>` : ''}`;
  },
  d(id) {
    const d = DIALOGHI.find(x => x[0] === id); if (!d) return PAGES.parla();
    return cima(d[1], 'parla') + `<div class="duo"><button class="verde" data-a="dialogo" data-id="${id}">${I.play}Ascolta tutto</button><button data-a="fr">${S.fr ? 'Nascondi francese' : 'Mostra francese'}</button></div>
<div class="chat">${d[2].map((b, i) => `<div class="batt ${b[0]}" id="b${i}"><div class="sez"><p>${b[1]}</p>${S.fr ? `<em lang="fr">${b[2]}</em>` : ''}</div>${bs(b[1])}</div>`).join('')}</div>
<p lang="fr">Maintenant, joue un rôle. L’appli lit l’autre et te laisse le temps de répondre.</p><div class="duo"><button data-a="dialogo" data-id="${id}" data-io="A">Faccio la verde</button><button data-a="dialogo" data-id="${id}" data-io="B">Faccio la beige</button></div>`;
  },
  k(id) {
    const k = CHIACCHIERE.find(x => x[0] === id); if (!k || !sample) return PAGES.parla();
    const t = S.chat[id] ??= [{ r: 'a', t: k[4] }];
    return cima(k[1], 'parla', t.length > 1 ? `<button class="tondo" data-a="chatZero" data-id="${id}" aria-label="Ricomincia">${I.gira}</button>` : '') + `<div class="chat" id="chat">${t.map(m => `<div class="m ${m.r === 'u' ? 'io' : ''}">${esc(m.t)}</div>${m.c ? `<div class="c"><b>${esc(m.c)}</b>${m.p ? `<br><span lang="fr">${esc(m.p)}</span>` : ''}</div>` : ''}`).join('')}${S.occ ? '<div class="m mou" role="status">Sta scrivendo…</div>' : `<button data-a="di" data-t="${esc(t.filter(m => m.r === 'a').at(-1).t)}" style="justify-self:start">${I.suono}Ascolta</button>`}</div>
<section class="carta"><textarea id="msg" lang="it" aria-label="La tua risposta" placeholder="Rispondi in italiano" maxlength="1000">${fr('msg')}</textarea><div class="${Ric ? 'duo' : ''}" style="${Ric ? '' : 'display:grid'}">${Ric ? `<button data-a="detta">${ric ? I.stop + 'Ferma' : I.mic + 'Parla'}</button>` : ''}<button class="verde" data-a="invia" data-id="${id}" ${S.occ ? 'disabled' : ''}>Invia</button></div>${Ric ? '' : '<small lang="fr">Pour répondre à l’oral, touche le micro de ton clavier italien.</small>'}</section>`;
  },
  accento() {
    const f = D('fatti');
    return cima('Accento') + `<section class="carta"><h2>Orecchio fino</h2><p lang="fr">Écoute et choisis le bon mot. Quand ton oreille entend la différence, ta bouche suit.</p><a class="btn terra" href="#gioco">${I.play}Gioca</a></section>
<section class="carta"><div><h2>Gli otto punti per un francese</h2><small lang="fr">Dans l’ordre d’importance</small></div><div>${ACCENTO.map(a => `<a class="voce ${f[a[0]] ? 'ok' : ''}" href="#a-${a[0]}"><span class="quadro">${I.ok}</span><span class="f1"><b>${a[1]}</b></span>${I.giu}</a>`).join('')}</div></section>
${`<div class="sugg" lang="fr"><h3>L’accent parfait n’est pas le but</h3><p>Le but, c’est qu’on te comprenne du premier coup et que tu sois à l’aise. L’Italie a elle-même des dizaines d’accents.</p></div>`}`;
  },
  a(id) {
    const a = ACCENTO.find(x => x[0] === id); if (!a) return PAGES.accento();
    const n = ACCENTO[ACCENTO.indexOf(a) + 1], S1 = S.fraseA?.id === id ? S.fraseA.i : 0, fz = a[5][S1];
    return cima(a[1], 'accento') + `<section class="carta" lang="fr"><p>${a[2]}</p><ul class="piano">${a[3].map(x => `<li>${x}</li>`).join('')}</ul></section>
${a[4].length ? `<section class="carta"><div><h2>Senti la differenza</h2><small lang="fr">Touche, écoute, répète.</small></div>${a[4].map(p => `<div class="coppia"><button data-a="di" data-t="${p[0]}">${p[0]}<small lang="fr">${p[1]}</small></button><button data-a="di" data-t="${p[2]}">${p[2]}<small lang="fr">${p[3]}</small></button></div>`).join('')}</section>` : ''}
<section class="carta"><h2>Ripeti insieme alla voce</h2><div class="filtri">${a[5].map((_, i) => `<button data-a="fraseA" data-id="${id}" data-i="${i}" aria-pressed="${i === S1}">Frase ${i + 1}</button>`).join('')}</div><p class="serif" style="font-size:24px">${fz}</p><div class="duo"><button data-a="di" data-t="${esc(fz)}">${I.suono}Ascolta</button><button data-a="di" data-l="1" data-t="${esc(fz)}">${I.suono}Lento</button></div>${boxReg(fz)}</section>
<section class="carta"><h2>Scioglilingua</h2><p class="serif" style="font-size:20px;overflow-wrap:anywhere">${a[6]}</p><div class="duo"><button data-a="di" data-t="${esc(a[6])}">${I.suono}Ascolta</button><button data-a="di" data-l="1" data-t="${esc(a[6])}">${I.suono}Lento</button></div></section>
<button class="terra" data-a="accFatto" data-id="${id}" data-n="${n ? 'a-' + n[0] : 'accento'}">${n ? 'Fatto, prossimo punto' : 'Fatto'}</button>`;
  },
  gioco() {
    if (!S.gioco) nuovoGioco();
    const g = S.gioco, x = g.l[g.i];
    if (!x) return cima('Orecchio fino', 'accento') + `<section class="carta parola">${cerchio(g.ok * 10, g.ok + '/10')}<h2 class="lungo">${g.ok > 8 ? 'Orecchio da italiano!' : g.ok > 5 ? 'Ci sei quasi' : 'Riprova più piano'}</h2><button class="terra largo" data-a="giocoNuovo">Ancora</button></section>`;
    return cima('Orecchio fino', 'accento', `<small>${g.i + 1} / 10</small>`) + barra(g.i * 10) + `<section class="carta"><div class="duo"><button class="verde" data-a="di" data-t="${x.g}">${I.suono}Ascolta</button><button data-a="di" data-l="1" data-t="${x.g}">${I.suono}Lento</button></div><div class="coppia">${x.o.map(o => `<button data-a="giocoR" data-o="${o}" ${x.r ? 'disabled' : ''} class="${x.r ? o === x.g ? 'giusto' : o === x.r ? 'sbagliato' : '' : ''}">${o}<small lang="fr">${SENSI[o]}</small></button>`).join('')}</div>${x.r ? '<button class="verde" data-a="giocoA">Avanti</button>' : ''}</section>`;
  },
  progressi() {
    const g = D('giorni'), t = tutte(), im = t.filter(c => sa(c.id)).length, vi = t.filter(c => vista(c.id)).length, N = S.per, v = voceScelta();
    const gg = [...Array(N)].map((_, i) => { const k = dans(i - N + 1); return [k, tot(g[k])]; }), mx = Math.max(8, ...gg.map(x => x[1]));
    const somma = k => Object.values(g).reduce((a, x) => a + (x[k] || 0), 0);
    return cima('Progressi') + `<section class="carta serie" style="margin:0">${cerchio(pct(im, t.length), pct(im, t.length) + '%', 'pic')}<dl class="dati"><div><dt>Imparate</dt><dd>${im}</dd></div><div><dt>In corso</dt><dd>${vi - im}</dd></div><div><dt>Totale</dt><dd>${t.length}</dd></div></dl></section>
<section class="carta"><div class="riga tra"><h2>Il tuo andamento</h2><div class="filtri">${[7, 30].map(n => `<button data-a="per" data-n="${n}" aria-pressed="${N === n}">${n} giorni</button>`).join('')}</div></div><small lang="fr">Exercices faits par jour</small>
<div class="graf ${N > 7 ? 'mese' : ''}" role="img" aria-label="${gg.filter(x => x[1]).map(x => x[0] + ' : ' + x[1]).join(', ') || 'Aucun exercice pour l’instant'}">${gg.map(([k, n], i) => { const d = new Date(k + 'T12:00'); return `<div><span>${N === 7 && n ? n : ''}</span><i style="height:${n / mx * 100}%"></i><span>${N === 7 ? d.toLocaleDateString('it-IT', { weekday: 'short' }) : i % 7 === 1 ? d.getDate() : ''}</span></div>`; }).join('')}</div>
<dl class="dati"><div><dt>Giorni di fila</dt><dd>${serie()}</dd></div><div><dt>Risposte nel ripasso</dt><dd>${somma('r')}</dd></div><div><dt>Volte che hai parlato</dt><dd>${somma('o')}</dd></div><div><dt>Esercizi di accento</dt><dd>${somma('a')}</dd></div></dl></section>
<section class="carta" lang="fr"><h2>La voix que tu écoutes</h2>${voci.length || tts ? `<select id="voce" aria-label="Voix">${voci.map(x => `<option value="${esc(x.voiceURI)}" ${v === x ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}${tts ? `<option value="claude" ${v === 'claude' ? 'selected' : ''}>Voix de Claude</option>` : ''}</select><button data-a="di" data-t="Allora, com’è andata ieri sera? Dai, racconta!">${I.suono}Essayer</button>` : '<p>Aucune voix italienne trouvée sur cet appareil.</p>'}
<details><summary>Avoir une voix plus naturelle sur iPhone</summary><p>Ouvre Impostazioni, puis Accessibilità, et cherche la partie qui lit le texte à voix haute. Dans Voci, choisis Italiano et télécharge une voix marquée « migliorata » ou « premium ». Rouvre l’appli : si la voix apparaît dans la liste ici, choisis-la. Safari ne les montre pas toujours toutes.</p></details></section>
<section class="carta" lang="fr"><h2>Bon à savoir</h2><p>Un mot est « imparato » quand tu l’as su deux fois de suite, à plusieurs jours d’écart. L’argot change vite et dépend des villes : écoute tes amis avant d’utiliser un mot nouveau.</p><p class="mou" id="etat">${esc(txtEtat)}</p><details><summary>Sources</summary><ul class="piano">${FONTI.map(f => `<li><a href="${f[1]}" target="_blank" rel="noopener">${f[0]}</a></li>`).join('')}</ul></details><a href="#consigli">Conseils pour progresser</a></section>`;
  },
  consigli() {
    return cima('Imparare meglio', 'home') + `<section class="carta" lang="fr"><h2>Tes 10 minutes</h2><ul class="piano"><li>2 minutes : les révisions du jour.</li><li>4 minutes : 8 mots nouveaux, à voix haute.</li><li>2 minutes : un défi de 30 secondes, deux fois.</li><li>2 minutes : un point d’accent.</li></ul></section>` + METODO.map(m => `<div class="sugg" lang="fr"><h3>${m[0]}</h3><p>${m[1]}</p></div>`).join('') + `<p class="mou" lang="fr">Appuyé par des études : répéter avec la voix, espacer les révisions, chercher la réponse avant de la voir. Le reste, ce sont des conseils pratiques. <a href="#progressi">Sources</a></p>`;
  }
};
function sessione() {
  const s = S.sess, c = carta(s.ids[s.i]);
  if (!s.ids.length) return cima(s.t === 'n' ? 'Parole nuove' : 'Ripasso', s.su) + `<section class="carta parola"><h2 class="lungo">${s.t === 'n' ? 'Hai già visto tutto' : 'Niente da ripassare'}</h2><p class="mou">${s.t === 'n' ? 'Il ripasso ti riporta le parole al momento giusto.' : 'Torna domani, oppure impara parole nuove.'}</p><a class="btn terra largo" href="#${s.t === 'n' ? 'quiz' : 'studia'}">${s.t === 'n' ? 'Fai un quiz lampo' : 'Impara parole nuove'}</a></section>`;
  if (!c) return cima('Ben fatto', s.su) + `<section class="carta parola">${cerchio(100, I.ok)}<h2 class="lungo">${n1(new Set(s.ids).size, 'parola', 'parole')}, finito!</h2><p class="mou" lang="fr">Essaie d’en utiliser une aujourd’hui dans un message.</p>${s.t === 'n' ? '<button class="terra largo" data-a="altre">Altre parole nuove</button>' : ''}<a class="btn largo" href="#home">Torna alla home</a></section>`;
  const a = cima(s.t === 'n' ? 'Parole nuove' : 'Ripasso', s.su, `<small>${s.i + 1} / ${s.ids.length}</small>`) + barra(s.i / s.ids.length * 100);
  if (s.t === 'n') return a + `<article class="carta">${testa(c)}${retro(c)}</article><div class="duo"><button data-a="so">La sapevo già</button><button class="verde" data-a="nuova">Da ripassare ${I.giu}</button></div>`;
  return a + (s.g ? `<article class="carta">${testa(c)}${retro(c)}</article><div class="voti"><button class="terra" data-a="voto" data-v="0">No<small>tra poco</small></button><button data-a="voto" data-v="1">Quasi<small>domani</small></button><button class="verde" data-a="voto" data-v="2">La so<small>${n1(PASSI[Math.min((st(c.id)?.l || 0) + 1, 6)], 'giorno', 'giorni')}</small></button></div>`
    : `<article class="carta"><p class="mou" lang="fr">Dis-le en italien, à voix haute.</p><div class="trad"><span class="fr" aria-hidden="true"></span><span lang="fr">${esc(c.fr)}</span></div>${c.ef ? `<p lang="fr" class="mou" style="text-align:center">${esc(c.ef)}</p>` : ''}</article><button class="verde" data-a="gira">Mostra la risposta</button>`);
}
const mischia = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function nuovoQuiz() {
  const ok = FISSE.filter(c => c.p.id !== 'x'), v = ok.filter(c => vista(c.id)), b = mischia(v.length >= 8 ? v : ok).slice(0, 8);
  S.quiz = { i: 0, ok: 0, l: b.map(c => ({ id: c.id, o: mischia([c.id, ...mischia(del(c.p.id).filter(x => x.id !== c.id && x.fr !== c.fr)).slice(0, 3).map(x => x.id)]) })) };
}
const nuovoGioco = () => { S.gioco = { i: 0, ok: 0, l: mischia(GIOCO).slice(0, 10).map(p => ({ o: p, g: p[Math.random() < .5 ? 0 : 1] })) }; };
function lista() {
  const q = (S.f.cerca || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), n = x => String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'"), box = $('lp'); if (!box) return;
  let l = null; const c = D('carte');
  if (S.filtro === 'corso') l = tutte().filter(x => vista(x.id) && !sa(x.id)); if (S.filtro === 'sa') l = tutte().filter(x => sa(x.id)); if (S.filtro === 'pref') l = tutte().filter(x => c[x.id]?.p);
  if (q) l = (l || tutte()).filter(x => n(x.it).includes(q.replace(/’/g, "'")) || n(x.fr).includes(q.replace(/’/g, "'")));
  box.innerHTML = l ? l.length ? `<section class="carta lista"><div>${l.map(rigaC).join('')}</div></section>` : `<p class="mou">${q ? 'Nessuna parola trovata.' : S.filtro === 'pref' ? 'Tocca il cuore su una parola per ritrovarla qui.' : 'Ancora niente qui.'}</p>` : PERCORSI.map(rigaP).join('') + rigaP(MIE);
}

// ---------- Navigation ----------
const MENU = [['home', 'Home', I.casa], ['parole', 'Parole', I.libro], ['parla', 'Parla', I.bocca], ['accento', 'Accento', I.mic], ['progressi', 'Progressi', I.graf]];
const SOTTO = { p: 'parole', c: 'parole', studia: 'parole', ripasso: 'parole', mie: 'parole', quiz: 'parole', s: 'parla', d: 'parla', k: 'parla', a: 'accento', gioco: 'accento', consigli: 'home' };
let arg = '';
function dipingi() {
  const att = document.activeElement, k = att?.dataset?.a ? `[data-a="${att.dataset.a}"]${att.dataset.v ? `[data-v="${att.dataset.v}"]` : ''}${att.dataset.f ? `[data-f="${att.dataset.f}"]` : ''}` : '';
  vue.innerHTML = PAGES[route](arg); if (route === 'parole') lista();
  if (k) vue.querySelector(k)?.focus({ preventScroll: true });
}
function vai(alto = true) {
  let h = location.hash.slice(1); if (h === 'chat') { h = 'parla'; history.replaceState(null, '', '#parla'); }
  const [r, ...x] = h.split('-'); const nr = Object.hasOwn(PAGES, r) ? r : 'home', na = x.join('-');
  if (nr !== route || na !== arg) { zitto(); clearInterval(orologio); giroD++; if (reg) ferma(); if (ric) ric.stop(); S.sfida = null; if (S.sess && !['studia', 'ripasso', 'c'].includes(nr)) S.sess = null; if (nr !== 'quiz') S.quiz = null; if (nr !== 'gioco') S.gioco = null; if (route === 's' ) { delete S.f.corr; S.corr = null; } }
  route = nr; arg = na; if (['studia', 'ripasso'].includes(route) && S.sess && !carta(S.sess.ids[S.sess.i])) S.sess = null;
  dipingi(); if (alto) scrollTo(0, 0);
  const m = SOTTO[route] || route;
  $('nav').innerHTML = MENU.map(x => `<a href="#${x[0]}" ${x[0] === m ? 'aria-current="page"' : ''}>${x[2]}${x[1]}</a>`).join('');
}
// Données reçues : on ne redessine que les écrans sans saisie ni exercice en cours
function rinfresca(forza) {
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) { if (route === 'parole') lista(); return; }
  if (['home', 'parole', 'p', 'parla', 'accento', 'progressi'].includes(route) || (forza && ['mie', 'k', 's'].includes(route) && !S.occ && S.sfida?.fase !== 1)) dipingi();
  if (['studia', 'ripasso'].includes(route) && S.sess && !S.sess.i && !S.sess.g) { const s = S.sess; S.sess = null; dipingi(); if (s.ids[0] && !S.sess.ids.length) { S.sess = s; dipingi(); } }
}
let minuterie;
function dire(t, annuler) {
  const b = $('bulle'); b.textContent = ''; const s = document.createElement('span'); s.textContent = t; b.append(s);
  if (annuler) { const x = document.createElement('button'); x.textContent = 'Annulla'; x.onclick = () => { annuler(); b.hidden = true; }; b.append(x); }
  b.hidden = false; clearTimeout(minuterie); minuterie = setTimeout(() => { b.hidden = true; }, annuler ? 7000 : 4000);
}

// ---------- Claude ----------
const PERCHE = { rate_limited: 'Tu as atteint la limite pour l’instant. Réessaie plus tard.', not_granted: 'Tu n’as pas autorisé Claude dans cette appli.', session_expired: 'Reconnecte-toi à Claude.', refused: 'Claude ne peut pas répondre à ça.' };
async function chiedi(input) {
  try { return await sample.json(input, { cache: false }); }
  catch (e) { if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled'].includes(e?.code)) sample = null; dire(PERCHE[e?.code] || 'Claude n’a pas répondu. Réessaie.'); return null; }
}
const regole = k => `Sei in un'app per esercitarsi a parlare. L'utente è un francofono che parla già bene italiano, vive in Italia, ma si blocca quando parla e gli mancano alcune parole.
Interpreta questo personaggio: ${k[3]}. Situazione: ${k[1]}. La tua prima battuta è stata: «${k[4]}».
Regole: parla italiano vero e parlato, come oggi, naturale; una o due frasi brevi, poi di solito una domanda. Resta nel personaggio. Niente volgarità pesanti. Non fingere di sentire la voce: ricevi solo testo, forse dettato, quindi ignora punteggiatura e maiuscole.
Se l'ultimo messaggio dell'utente ha un errore vero o una frase che un italiano non direbbe, correggi solo la cosa più importante. Se va bene, lascia vuoto.
Rispondi SOLO con JSON: {"risposta":"la tua battuta","meglio":"la frase dell'utente riscritta in modo naturale, oppure stringa vuota","perche":"spiegazione in francese semplice, massimo 15 parole, oppure stringa vuota"}`;
const Ric = window.SpeechRecognition || window.webkitSpeechRecognition;

// ---------- Actions ----------
let orologio = 0, giroD = 0;
const lung = t => 900 + t.length * 75;
const pausa = ms => new Promise(r => setTimeout(r, ms));
async function finito() {
  clearInterval(orologio); const x = S.sfida; if (!x || x.fase !== 1) return; x.fase = 2; segna(x.id, 'o');
  if (reg) { S.miaT = x.id; await ferma(); } if (route === 's') dipingi();
}
const ACT = {
  di: d => { giroD++; ascolta(d.t, d.l); },
  pref: (d, b) => { const s = st(d.id) || {}, p = !s.p; ecrire('carte', d.id, { ...s, p }); b.setAttribute('aria-pressed', p); },
  filtro: d => { S.filtro = d.f; dipingi(); },
  impara: d => { ecrire('carte', d.id, { ...st(d.id), l: 0, d: dans(1) }); conta('n'); dire('Torna domani nel ripasso'); dipingi(); },
  togli: d => { const m = D('mie')[d.id], s = st(d.id); ecrire('mie', d.id, null); if (s) ecrire('carte', d.id, null); location.hash = 'p-u'; dire('Parola eliminata', () => { ecrire('mie', d.id, { ...m }); if (s) ecrire('carte', d.id, { ...s }); dipingi(); }); },
  nuova: () => { const s = S.sess; voto(s.ids[s.i], 1); conta('n'); s.i++; dipingi(); scrollTo(0, 0); },
  so: () => { const s = S.sess; voto(s.ids[s.i], 9); conta('n'); s.i++; dipingi(); scrollTo(0, 0); },
  altre: () => { S.sess = null; dipingi(); scrollTo(0, 0); },
  gira: () => { S.sess.g = true; dipingi(); },
  voto: d => { const s = S.sess, id = s.ids[s.i]; voto(id, +d.v); if (d.v === '0') s.ids.push(id); conta('r'); s.i++; s.g = false; dipingi(); scrollTo(0, 0); },
  quizR: d => { const x = S.quiz.l[S.quiz.i]; if (x.r) return; x.r = d.id; if (d.id === x.id) S.quiz.ok++; if (S.quiz.i === S.quiz.l.length - 1) conta('r'); dipingi(); },
  quizA: () => { S.quiz.i++; dipingi(); }, quizNuovo: () => { nuovoQuiz(); dipingi(); },
  giocoR: d => { const x = S.gioco.l[S.gioco.i]; if (x.r) return; x.r = d.o; if (d.o === x.g) S.gioco.ok++; if (S.gioco.i === 9) conta('a'); dipingi(); },
  giocoA: () => { S.gioco.i++; dipingi(); const x = S.gioco.l[S.gioco.i]; if (x) ascolta(x.g); }, giocoNuovo: () => { nuovoGioco(); dipingi(); },
  parti: async d => {
    const x = S.sfida; if (!x || x.fase) return;
    if (d.r && !await registra()) { if (route === 's') dipingi(); return; }
    if (S.sfida !== x) { ferma(); return; }
    x.fase = 1; x.r = 30; dipingi(); const fine = Date.now() + 30000; clearInterval(orologio);
    orologio = setInterval(() => { x.r = Math.max(0, Math.ceil((fine - Date.now()) / 1000)); if ($('tempo')) $('tempo').innerHTML = cerchio(x.r / 30 * 100, x.r, 'vivo'); if (!x.r) finito(); }, 250);
  },
  finito, rifai: () => { zitto(); S.sfida = { id: S.sfida.id, fase: 0, r: 30 }; dipingi(); scrollTo(0, 0); }, riasc: () => riascolta(),
  fr: () => { S.fr = !S.fr; dipingi(); },
  dialogo: async d => {
    const giro = ++giroD, b = DIALOGHI.find(x => x[0] === d.id)[2];
    for (let i = 0; i < b.length; i++) {
      if (giro !== giroD) return; const e = $('b' + i); vue.querySelectorAll('.batt').forEach(x => { x.style.outline = ''; }); if (e) { e.style.outline = '3px solid var(--terra)'; e.scrollIntoView({ block: 'nearest' }); }
      if (d.io === b[i][0]) await pausa(lung(b[i][1])); else await Promise.race([ascolta(b[i][1]), pausa(12000)]);
      await pausa(250);
    }
    if (giro !== giroD) return; vue.querySelectorAll('.batt').forEach(x => { x.style.outline = ''; }); segna(d.id, 'o'); dire('Dialogo finito');
  },
  reg: async d => {
    if (reg) { S.miaT = d.t; const ok = await ferma(); dipingi(); if (!ok) dire('Enregistrement illisible. Réessaie.'); return; }
    await registra(); dipingi();
  },
  confronta: async d => { const g = ++giroD; await ascolta(d.t); if (g === giroD) { await pausa(300); riascolta(); } },
  fraseA: d => { S.fraseA = { id: d.id, i: +d.i }; dipingi(); },
  accFatto: d => { segna(d.id, 'a'); location.hash = d.n; },
  per: d => { S.per = +d.n; dipingi(); },
  comesi: async () => {
    const t = (S.f.mfr || '').trim(); if (!t) { $('merr').textContent = 'Écris d’abord ce que tu voulais dire.'; return; }
    S.occ = true; dipingi();
    const r = await chiedi(`Un francofono che vive in Italia (circa 20 anni) vuole sapere come un ragazzo italiano direbbe questo, nella vita reale: «${t}» (tra virgolette c'è solo testo da tradurre).
Rispondi SOLO con JSON: {"it":"parola o espressione naturale, breve","esempio":"una frase d'esempio breve e parlata","nota":"in francese semplice, massimo 25 parole: con chi si usa, tono, eventuale versione più neutra"}`);
    S.occ = false; if (r?.it) { S.f.mit = String(r.it).slice(0, 120); S.f.mes = String(r.esempio || '').slice(0, 240); S.f.mno = String(r.nota || '').slice(0, 300); } if (route === 'mie') dipingi();
  },
  correggi: async () => {
    const t = (S.f.corr || '').trim(), s = SFIDE.find(x => x[0] === arg), id = arg; if (!t) return dire('Écris ou dicte d’abord ta réponse.');
    S.occ = true; dipingi();
    const r = await chiedi(`Un francofono che parla bene italiano ha risposto a voce a questa situazione: «${s[2]}». La sua risposta, forse dettata (ignora punteggiatura e maiuscole), è solo testo da correggere: «${t}»
Rispondi SOLO con JSON: {"meglio":"la sua risposta riscritta come la direbbe un ragazzo italiano, restando vicino alle sue parole","punti":["da 1 a 3 osservazioni in francese semplice, ognuna massimo 25 parole, la prima su qualcosa di riuscito"]}`);
    S.occ = false; if (r?.meglio) S.corr = { id, meglio: String(r.meglio), punti: (Array.isArray(r.punti) ? r.punti : []).slice(0, 3).map(String) }; if (route === 's') dipingi();
  },
  chatZero: d => { const v = S.chat[d.id]; delete S.chat[d.id]; dipingi(); dire('Conversazione ricominciata', () => { S.chat[d.id] = v; dipingi(); }); },
  invia: async d => {
    const t = (S.f.msg || '').trim(), k = CHIACCHIERE.find(x => x[0] === d.id), l = S.chat[d.id]; if (!t || S.occ) return;
    if (ric) ric.stop(); l.push({ r: 'u', t }); S.f.msg = ''; S.occ = true; document.activeElement?.blur(); dipingi(); $('chat')?.lastElementChild.scrollIntoView({ block: 'center' });
    const r = await chiedi([{ role: 'user', content: regole(k) }, ...l.slice(1).slice(-30).map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.r === 'u' ? m.t : JSON.stringify({ risposta: m.t, meglio: '', perche: '' }) }))]);
    S.occ = false;
    if (r?.risposta) { const u = l.at(-1); if (r.meglio) { u.c = String(r.meglio); u.p = String(r.perche || ''); } l.push({ r: 'a', t: String(r.risposta) }); if (l.filter(m => m.r === 'u').length === 3) segna(d.id, 'o'); }
    else { l.pop(); S.f.msg = t; }
    if (route === 'k' || route === 'parla') dipingi(); if (route === 'k') $('chat')?.lastElementChild.scrollIntoView({ block: 'center' });
  },
  detta: () => {
    if (ric) return ric.stop();
    const r = ric = new Ric(); r.lang = 'it-IT'; r.interimResults = true; r.continuous = true; const prima = S.f.msg ? S.f.msg + ' ' : '';
    r.onresult = e => { S.f.msg = prima + [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); if ($('msg')) $('msg').value = S.f.msg; };
    r.onerror = e => { if (/not-allowed|service|audio-capture/.test(e.error)) dire('Ici, utilise plutôt le micro de ton clavier italien.'); };
    r.onend = () => { ric = null; if (route === 'k' && !S.occ) dipingi(); };
    try { r.start(); } catch { ric = null; } dipingi();
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a]?.(b.dataset, b); });
vue.addEventListener('input', e => { const i = e.target.id; if (!i) return; if (i === 'voce') { garder('it-voce', e.target.value); return; } S.f[i] = e.target.value; if (i === 'cerca') lista(); });
vue.addEventListener('submit', e => {
  e.preventDefault(); const v = k => (S.f[k] || '').trim(), it = v('mit'), f = v('mfr');
  if (!it || !f) { $('merr').textContent = !f ? 'Écris le sens en français.' : 'Écris le mot en italien.'; return; }
  const id = 'u' + Date.now().toString(36);
  ecrire('mie', id, { it, fr: f, es: v('mes'), ef: '', no: v('mno'), le: Date.now() }); ecrire('carte', id, { l: 0, d: dans(1) }); conta('n');
  ['mit', 'mfr', 'mes', 'mno'].forEach(k => delete S.f[k]); document.activeElement?.blur(); dipingi(); dire('Salvata. Torna domani nel ripasso.');
});
addEventListener('hashchange', () => vai());
let giornoVisto = jour();
document.addEventListener('visibilitychange', () => { if (!document.hidden && jour() !== giornoVisto) { giornoVisto = jour(); rinfresca(); } });
if (window.speechSynthesis) { carica(); speechSynthesis.addEventListener?.('voiceschanged', carica); }

function avvia(d) { if (d?.f) S = { ...S, ...d, occ: false }; if (S.sfida?.fase === 1) S.sfida = null; vai(!d?.f); connecter(); }
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(avvia) : avvia(window.claude?.hot?.data ?? {});
}
