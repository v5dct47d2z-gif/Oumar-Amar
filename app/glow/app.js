{
const $ = i => document.getElementById(i), vue = $('vue');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICO = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>', piano: '<path d="M12 3l8 4v10l-8 4-8-4V7zM8.500 12l2.500 2.500 4.500-5"/>', vero: '<path d="M4 8l3 3 5-6M14 14l6 6M20 14l-6 6"/>', prod: '<path d="M9 3h6v4H9zM8 7h8l2 4v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8zM6 13h12"/>',
  coach: '<path d="M4 5h16v11H11l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>', prog: '<path d="M4 20h16M6 16l4-5 4 3 5-8"/>', cuore: '<path d="M12 20S4 15 4 9a4.300 4.300 0 0 1 8-2 4.300 4.300 0 0 1 8 2c0 6-8 11-8 11z"/>', invia: '<path d="M12 20V5M6 11l6-6 6 6"/>', giu: '<path d="m6 9 6 6 6-6"/>',
  viso: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M12 6.500c2.800 0 4.200 1.800 4.200 5S14.500 18 12 18s-4.200-3.300-4.200-6.500 1.400-5 4.200-5zM10 11.500h.01M14 11.500h.01M10.500 15c1 .5 2 .5 3 0"/>',
  siero: '<path d="M10 9V6h4v3M11 6V3.500h2V6M9 9h6l1 3v8a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-8zM8 14h8"/>', capelli: '<path d="M4 20c1-8 6-14 16-16-4 2-6 5-7 8M8 20c0-6 3-10 9-12M12 20c0-3 1.500-6 5-8"/>', denti: '<path d="M7.500 4C5 4 4 6 4.300 8.500 4.700 12 6 20 8 20c1.800 0 1.500-6 4-6s2.200 6 4 6c2 0 3.300-8 3.700-11.500C20 6 19 4 16.500 4c-2 0-3 1.200-4.500 1.200S9.500 4 7.500 4z"/>',
  look: '<path d="M10 7a2 2 0 1 1 2.500 2c-.4.200-.5.500-.5 1v1l8.500 5.500c1 .7.500 2.500-1 2.500h-15c-1.500 0-2-1.800-1-2.500L12 11"/>', salute: '<path d="M12 20S4 15 4 9a4.300 4.300 0 0 1 8-2 4.300 4.300 0 0 1 8 2c0 6-8 11-8 11zM5 12h4l1.500-3 2.500 6 1.500-3H19"/>',
  simm: '<path d="M12 3v18" stroke-dasharray="2 2"/><path d="M12 4C7 4 5 7.500 5 12s3 8 7 8 7-3.500 7-8-2-8-7-8zM8.500 11h.01M15.500 11h.01M9.500 15.500c1.500 1 3.500 1 5 0"/>', mascella: '<path d="M5 4v8l4 6 3 2 3-2 4-6V4"/><path d="M8.500 12l3.500 3 3.500-3" stroke-dasharray="1.500 2.500"/>', guance: '<path d="M5 4c0 9 2 16 7 16s7-7 7-16M8.500 10c1.200 2 1.500 4 1.200 6M15.500 10c-1.200 2-1.500 4-1.200 6"/>', naso: '<path d="M13 4c0 5-5 9-5 12 0 2 2 2.500 4 2.500s4-.500 4-2.500M11 16h.01"/>',
  postura: '<circle cx="12" cy="6.500" r="3.500"/><path d="M12 10v11M7 14h10"/>', passo: '<circle cx="13" cy="4.500" r="1.500"/><path d="M12 8l-3 4 4 2.500V20M12 8l4 3.500M9 12l-3 1.500M11 15l-4 5"/>', piatto: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/>', mani: '<path d="M7 13V6.500a1.500 1.500 0 0 1 3 0V11 5a1.500 1.500 0 0 1 3 0v6-4.500a1.500 1.500 0 0 1 3 0V14c0 4-2 6-5 6-3 0-4.500-1.500-6-4l-1.500-2.500c1-1.500 2.500-1.500 3.500-.5z"/>',
  goccia: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11zM9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>', crema: '<path d="M4 9h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM3 5h18v4H3zM8 13h4"/>', sole: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',
  forbici: '<circle cx="6" cy="6" r="2.500"/><circle cx="6" cy="18" r="2.500"/><path d="M8 7.500 20 17M8 16.500 20 7"/>', luna: '<path d="M20 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10.500z"/>', occhio: '<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.500"/>', foto: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
  ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', non: '<path d="M6 6l12 12M18 6 6 18"/>', ret: '<path d="m15 5-7 7 7 7"/>', va: '<path d="m9 5 7 7-7 7"/>', su: '<path d="M6 18 18 6M9 6h9v9"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
const STELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c.9 6.500 4.500 10.100 11 11-6.500.9-10.100 4.500-11 11-.9-6.500-4.500-10.100-11-11C7.500 11.100 11.100 7.500 12 1z"/></svg>';

// ---------- Dates : avant 4 h du matin, on compte encore la veille ----------
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const base = () => { const d = new Date(); d.setHours(d.getHours() - 4); d.setHours(12, 0, 0, 0); return d; };
const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const jour = (n = 0) => iso(plus(base(), n));
const deIso = s => { const [a, m, j] = String(s).split('-').map(Number); return new Date(a, m - 1, j, 12); };
const lundi = () => { const d = base(); return iso(plus(d, -((d.getDay() + 6) % 7))); };
const entre = (a, b) => Math.round((deIso(b) - deIso(a)) / 864e5);
const dataFr = s => deIso(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }).replace('.', '');

// ---------- Sauvegarde : téléphone tout de suite, en ligne dès que possible ----------
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const COLS = ['jours', 'semaines', 'profil', 'selfie'];
const serveur = Object.fromEntries(COLS.map(c => [c, {}])), files = {}, pret = {};
let attente = lire('gl-attente', {}), modifs = lire('gl-modifs', {}), db = null, assets = null, sample = null, txtEtat = '', charge = false;
const D = c => { const o = { ...serveur[c] }; for (const k in attente) { const [a, id] = k.split('/'); if (a === c) o[id] = attente[k]; } return o; };
const etat = t => { txtEtat = t; if ($('etat')) $('etat').textContent = t; };
const lib = k => { delete modifs[k]; delete attente[k]; garder('gl-attente', attente); garder('gl-modifs', modifs); };
// On n’envoie que ce qui change, ajouté à ce qui est déjà en ligne.
function ecrire(col, id, ch) { const k = col + '/' + id; attente[k] = { ...D(col)[id], ...ch }; modifs[k] = { ...modifs[k], ...ch }; garder('gl-attente', attente); garder('gl-modifs', modifs); return envoyer(k); }
function envoyer(k) {
  const [col, id] = k.split('/');
  if (!db || !pret[col]) return;
  return files[k] = (files[k] || Promise.resolve()).then(async () => {
    if (!modifs[k]) return;
    const m = modifs[k], v = { ...serveur[col][id], ...m };
    try { await db.doc(k).set(v); serveur[col][id] = v; if (modifs[k] === m) lib(k); etat('Enregistré en ligne'); }
    catch { etat('Gardé sur ce téléphone, pas encore en ligne'); }
  });
}
async function connecter() {
  const fini = () => { charge = true; rafraichir(); };
  const alarme = setTimeout(() => { etat('Pas de connexion : gardé sur ce téléphone'); fini(); }, 10000);
  const usa = async n => { try { return window.claude?.use ? await window.claude.use(n) : null; } catch { return null; } };
  usa('sample').then(async x => { { const im = x && (await x.limits().catch(() => null))?.images; fotoOk = !!im; fotoMax = im?.maxCount || 0; } sample = x; provato = true; rafraichir(); }); usa('assets').then(x => { assets = x; });
  db = await usa('db');
  if (!db) { clearTimeout(alarme); etat('Gardé sur ce téléphone seulement'); return fini(); }
  for (const c of COLS) db.collection(c).onSnapshot(s => {
    const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); serveur[c] = o;
    if (!s.metadata.fromCache && !pret[c]) {
      pret[c] = true; Object.keys(modifs).filter(k => k.startsWith(c + '/')).forEach(k => { attente[k] = { ...o[k.split('/')[1]], ...modifs[k] }; envoyer(k); });
      if (COLS.every(x => pret[x])) { clearTimeout(alarme); etat('Enregistré en ligne'); charge = true; }
    }
    rafraichir();
  }, () => { clearTimeout(alarme); pret[c] = false; etat('Hors ligne : gardé sur ce téléphone'); fini(); });
}


// ---------- Profil, suivi, selfies ----------
const prof = () => D('profil').moi || {};
const complet = p => !!p.barbe;
const pieno = p => ({ peau: 'normale', boutons: 'non', sensible: 'non', teint: 'mat', sommeil: 'moyen', gonfle: 'peu', ...p });
const rout = () => routine(pieno(prof()));
const part = (d, r) => { const l = [...r.matin, ...r.soir], j = D('jours')[d] || {}; return l.filter(x => j[x.id]).length / l.length; };
const tenu = (d, r) => part(d, r) >= .5;
const serie = r => { let n = 0, k = tenu(jour(), r) ? 0 : 1; while (tenu(jour(-k), r)) { n++; k++; } return n; };
const urls = {}; // photos de cette visite
const blob = i => /^[\w-]{8,64}$/.test(i || '') ? '/_blob/' + i : '';
const src = (s, k = '') => urls[s.id + k] || blob(s['img' + k]); // k : '' = de face, '2' = de profil
const prima = s => src(s) || src(s, '2');
const selfie = () => Object.entries(D('selfie')).map(([id, s]) => ({ ...s, id })).filter(s => s.a && s.d).sort((a, b) => a.id.localeCompare(b.id));
const ultimo = () => { const l = selfie(); return l.filter(s => s.solo !== 'simm').pop() || l.pop(); }; // la symétrie ne remplace pas les 3 actions du plan
const ultimoViso = () => selfie().filter(s => !s.solo).pop();

// ---------- Photos : modèle ou selfie, avec le bon cadrage ----------
const FOTO = { mascella: ['mascella', 170, '22% 45%'], capelli: ['capelli'], denti: ['denti', 220, '50% 80%'], look: ['look'], salute: ['salute'], fiducia: ['fiducia'], simmetria: ['viso', 130, '50% 45%'], pelle: ['viso', 420, '39% 53%'], sopracciglia: ['viso', 260, '52% 36%'], occhi: ['viso', 420, '66% 40%'], naso: ['viso', 400, '52% 51%'], guance: ['viso', 330, '38% 57%'], gonfiore: ['viso', 330, '66% 46%'], labbra: ['viso', 400, '52% 65%'] };
const sfondo = z => { const [f, s, p] = FOTO[z]; return `background-image:url(img/${f}.jpg);background-size:${s ? s + '% auto' : 'cover'};background-position:${p || 'center 25%'}`; };
const LARGO = { occhi: .5, sopracciglia: 1, naso: .5, labbra: .55, denti: .55, pelle: .5, mascella: .75, guance: .6, gonfiore: .5, capelli: 1.25 };
function centro(z, P) { return { occhi: P.occhioD, naso: P.naso, labbra: P.bocca, denti: P.bocca, pelle: P.guancia, guance: P.guancia, gonfiore: [P.occhioD[0], P.occhioD[1] + (P.naso[1] - P.occhioD[1]) * .7], mascella: P.mascella, capelli: P.capelli, sopracciglia: [(P.occhioS[0] + P.occhioD[0]) / 2, (P.occhioS[1] + P.occhioD[1]) / 2 - (P.naso[1] - P.occhioS[1]) * .3] }[z]; }
function ritaglio(z, s) { // gros plan d’une zone de SA photo
  if (!FOTO[z]) return '';
  const f0 = src(s), l0 = src(s, '2'), prof = l0 && (z === 'mascella' || !f0), u = prof ? l0 : f0; if (!u) return sfondo(z);
  const P = prof ? null : s.a.punti, R = s.r || .75; if (!P) return `background-image:url('${u}');background-size:cover;background-position:center 40%`;
  const [cx, cy] = centro(z, P).map(v => v / 100), k = Math.max(1.02, R / 1.3 + .02, Math.min(7, 100 / ((P.destra - P.sinistra) * LARGO[z]))), f = R / (1.3 * k), q = v => Math.min(100, Math.max(0, v * 100)).toFixed(1);
  return `background-image:url('${u}');background-size:${(k * 100).toFixed(0)}% auto;background-position:${q((cx - .5 / k) / (1 - 1 / k))}% ${q((cy - f / 2) / (1 - f))}%`;
}

// ---------- Morceaux de page ----------
let S = { rep: {}, domande: false, sch: null, tab: 'analisi', aperto: {}, via: null, cfr: 50, lato: '', vedi: null };
let prep = null, scan = null, chat = null, provato = false, fotoOk = false, fotoMax = 0; // en cours, jamais sauvegardés
const zona = id => ZONES.find(z => z.id === id);
const testa = (t, p = '', d = '') => `<header class="testa"><div class="ligne"><h1 lang="it">${t}</h1>${d}</div>${p ? `<p class="mou">${p}</p>` : ''}</header>`;
// Les trois scans : visage entier, mâchoire seule, symétrie
const TIPI = { '': ['Analisi del viso', 'Deux photos : de face, puis de profil.', 'foto', 'Je regarde ton visage…'], solo: ['Scan mascella', 'Seulement la mâchoire, les joues et le gonflement.', 'mascella', 'Je regarde ta mâchoire…'], simm: ['Scan simmetria', 'Une photo de face, la tête bien droite.', 'simm', 'Je compare les deux côtés…'] };
const tipo = s => TIPI[s] ? s : s ? 'solo' : '';
const btnFoto = (t, c = 'pri', v = 'viso') => `<button class="btn ${c}" data-a="nuovo" data-v="${v}">${ic(TIPI[tipo(v === 'viso' ? '' : v)][2])}${t}</button>`;
const livelli = a => { const l = LIVELLI.filter(([k]) => a.livelli?.[k]?.n); return l.length ? `<section class="vetro carte"><h2 lang="it">Il tuo viso oggi</h2>${l.map(([k, t, w]) => { const x = a.livelli[k]; return `<div class="liv"><div class="ligne"><span lang="it">${t}</span><b>${w[x.n]}</b></div><div class="tac" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= x.n ? 'on' : ''}"></i>`).join('')}</div><p class="mou">${esc(x.d)}</p></div>`; }).join('')}<p class="mou">Ça décrit cette photo. Le matin, la lumière et l’angle changent tout.</p></section>` : ''; };
const tache = (x, col, fait) => `<div class="tache"><button class="apri" data-a="apri" data-n="${x.id}" aria-expanded="${!!S.aperto[x.id]}">${ic(x.o)}<b lang="it">${x.i}</b></button><button class="segna" data-a="coche" data-c="${col}" data-n="${x.id}" aria-pressed="${!!fait}" aria-label="${x.i}"><span class="spu">${ic('ok')}</span></button>${S.aperto[x.id] ? `<p class="mou">${x.d}</p>` : ''}</div>`;
const banda = (h, i, t, d) => `<a class="vetro banda" href="#${h}"><span class="ligne">${ic(i)}<span><span lang="it">${t}</span><br><span class="mou">${d}</span></span></span><span class="fr">${ic('va')}</span></a>`;
const anello = tn => { const C = 2 * Math.PI * 44; return `<div class="anello"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g2" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#f4cda6"/><stop offset=".35" stop-color="#a98cff"/><stop offset="1" stop-color="#d9ccff"/></linearGradient></defs><circle cx="50" cy="50" r="44" fill="none" stroke="#2c2935" stroke-width="7"/>${tn ? `<circle cx="50" cy="50" r="44" fill="none" stroke="url(#g2)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C * tn / 56} ${C}" transform="rotate(-90 50 50)"/>` : ''}</svg><div><span class="num">${Math.round(tn / 56 * 100)}%</span>du programme</div></div>`; };

// ---------- Pages ----------
function pHome() {
  const p = prof(), ok = complet(p), u = ultimo(), r = ok && rout(), s = ok ? serie(r) : 0, j = D('jours')[jour()] || {}, l = ok ? [...r.matin, ...r.soir] : [], f = l.filter(x => j[x.id]).length;
  return `<div class="eroe"><div class="ligne"><div class="logo">${STELLA}Glow</div>${u && prima(u) ? `<a class="avatar" href="#progressi" aria-label="Tes selfies" style="${ritaglio('sopracciglia', u)}"></a>` : ''}</div><h1>Ciao</h1><p class="mou">${u ? esc(u.a.sintesi) : 'Mâchoire, gonflement, joues, nez : je te dis quoi faire.'}</p></div>
  ${u ? '' : btnFoto('Fai le tue foto')}
  <a class="vetro banda" href="#${ok ? 'piano' : 'analisi'}"><svg class="scia" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="g1"><stop stop-color="#7d5fe0" stop-opacity="0"/><stop offset=".6" stop-color="#a98cff"/><stop offset="1" stop-color="#f4cda6"/></linearGradient></defs><path d="M0 90C90 84 150 60 200 0 165 66 95 90 0 90z" fill="url(#g1)" opacity=".55"/></svg><span><span class="num" style="font-size:22px" lang="it">Il tuo piano</span><span class="mou">${ok ? `Aujourd’hui : ${f} sur ${l.length}${s > 1 ? `, ${s} jours de suite` : ''}` : 'Il se crée avec tes photos'}</span></span><span class="fr">${ic('va')}</span></a>
  <div class="tuili">${[['analisi', 'viso', 'Analisi del viso'], ['', 'mascella', 'Scan mascella', 'solo'], ['', 'simm', 'Scan simmetria', 'simm'], ['mascella', 'mascella', 'Mascella'], ['gonfiore', 'goccia', 'Gonfiore'], ['guance', 'guance', 'Guance'], ['naso', 'naso', 'Naso'], ['capelli', 'capelli', 'Capelli'], ['sopracciglia', 'occhio', 'Sguardo'], ['look', 'look', 'Look e stile'], ['fiducia', 'cuore', 'Fiducia'], ['pelle', 'siero', 'Skincare']].map(([h, i, t, v]) => h ? `<a class="vetro" href="#${h}">${ic(i)}<span lang="it">${t}</span></a>` : `<button class="vetro" data-a="nuovo" data-v="${v}">${ic(i)}<span lang="it">${t}</span></button>`).join('')}</div>
  ${banda('verita', 'vero', 'Vero o falso', 'Les conseils TikTok, triés')}${banda('simmetria', 'simm', 'Simmetria', 'Ce qui est normal, ce qui se corrige')}${banda('salute', 'salute', 'Salute', 'Sommeil, sport, repas')}${banda('denti', 'denti', 'Denti', 'Sourire et haleine')}${banda('prodotti', 'prod', 'Prodotti', 'Quoi demander à la farmacia')}`;
}
const LINEE = { capelli: 's', sopracciglia: 's', guance: 's', mascella: 's', occhi: 'd', gonfiore: 'd', naso: 'd', labbra: 'd' };
const MODELLO = { capelli: [38, 12], sopracciglia: [41, 38], guance: [37, 56], mascella: [36, 65], occhi: [63, 42], gonfiore: [63, 47.5], naso: [52, 51], labbra: [54, 62] };
function viso(s) {
  if (s && !src(s)) return `<div class="viso scan" style="background-image:url('${src(s, '2')}');aspect-ratio:${s.r2 || .75}"></div>`;
  const P = s?.a.punti, c = {}; for (const z in LINEE) c[z] = P ? centro(z, P) : MODELLO[z];
  const et = {}; for (const lato of ['s', 'd']) { let min = 9; const l = Object.keys(c).filter(z => LINEE[z] === lato).sort((a, b) => c[a][1] - c[b][1]); l.forEach((z, i) => { et[z] = min = Math.min(88 - 15 * (l.length - 1 - i), Math.max(min, c[z][1])); min += 15; }); }
  const pt = !s || P;
  return `<div class="viso" style="${s ? `background-image:url('${src(s)}');aspect-ratio:${s.r || .75}` : ''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#d9ccff"><path vector-effect="non-scaling-stroke" d="M4 12V5h7M89 5h7v7M4 84v7h7M89 91h7v-7" stroke-width="2"/>${pt ? Object.keys(c).map(z => `<path vector-effect="non-scaling-stroke" d="M${c[z]}L${LINEE[z] === 's' ? 12 : 88} ${et[z]}"/>`).join('') : ''}</svg>${Object.keys(c).map(z => `${pt ? `<i style="left:${c[z][0]}%;top:${c[z][1]}%"></i>` : ''}<a href="#${z}" style="${LINEE[z] === 's' ? 'left' : 'right'}:16px;top:${et[z]}%"><span lang="it">${zona(z).t}</span></a>`).join('')}</div>`;
}
const specchio = u => src(u) ? `<section class="vetro carte"><h2 lang="it">Simmetria</h2><div class="posti">${['Ta photo', 'La même, retournée'].map((t, i) => `<div class="spec"><i style="background-image:url('${src(u)}')${i ? ';transform:scaleX(-1)' : ''}"></i>${t}</div>`).join('')}</div><p class="mou">Dans le miroir, tu te vois à l’envers. Si une des deux te paraît de travers, c’est souvent juste l’habitude. Les autres voient toujours le même côté, pour eux c’est normal.</p></section>` : '';
const domande = () => {
  const p = { ...prof(), ...S.rep }, n = QUESTIONS.filter(q => !p[q.id]).length;
  return QUESTIONS.map(q => `<section class="vetro carte piatta" id="q-${q.id}"><h2>${q.q}</h2>${q.d ? `<p class="mou">${q.d}</p>` : ''}<div class="choix">${q.r.map(([v, t]) => `<button class="btn" data-a="rep" data-q="${q.id}" data-v="${v}" aria-pressed="${p[q.id] === v}">${t}</button>`).join('')}</div></section>`).join('') + `<button class="btn pri" data-a="valider">${n ? `Encore ${n} réponse${n > 1 ? 's' : ''}` : 'Enregistrer'}</button>`;
};
const area = (l, s) => l.map(x => `<a class="area" href="#${x.z}"><i style="${s ? ritaglio(x.z, s) : sfondo(x.z)}"></i><span><b lang="it">${esc(x.t)}</b><span>${esc(x.d)}</span></span></a>`).join('');
const blocco = (t, i, c, h) => h ? `<section class="vetro carte piatta"><div class="tit ${c}"><span class="spu">${ic(i)}</span><h2 lang="it">${t}</h2></div>${h}</section>` : '';
const azioni = u => { const f = D('profil').azioni || {}; return u.a.azioni.map((x, i) => { const k = u.id + '-' + i; return `<div class="azione"><i style="${ritaglio(x.z, u)}"></i><div><small>${esc(x.q)}</small><b>${esc(x.t)}</b><p class="mou">${esc(x.d)}</p></div><button class="segna" data-a="azione" data-n="${k}" aria-pressed="${!!f[k]}" aria-label="Fait"><span class="spu">${ic('ok')}</span></button></div>`; }).join(''); };
const PRIVATO = '<p class="mou">Tes photos sont envoyées à Claude pour l’analyse, puis gardées dans ton appli privée. Tu peux les supprimer quand tu veux.</p>';
function pPrep() {
  const { solo, f } = prep, posto = (k, t) => `<label class="posto" for="foto" data-slot="${k}" ${f[k] ? `style="background-image:url('${f[k].url}')"` : ''}>${f[k] ? '' : ic(k === 'fronte' ? 'viso' : 'mascella')}<span lang="it">${t}</span><small>${f[k] ? 'Changer' : 'Ajouter'}</small></label>`, pronto = solo === 'solo' ? f.fronte || f.profilo : f.fronte;
  return testa(TIPI[solo][0], TIPI[solo][1]) +
    `<div class="tabs">${[['', 'Viso'], ['solo', 'Mascella'], ['simm', 'Simmetria']].map(([v, t]) => `<button data-a="modo" data-v="${v}" aria-pressed="${solo === v}" lang="it">${t}</button>`).join('')}</div>
    <div class="posti ${solo === 'simm' ? 'uno' : ''}">${solo === 'simm' ? posto('fronte', 'Di fronte') : solo ? posto('profilo', 'Di profilo') + posto('fronte', 'Di fronte') : posto('fronte', 'Di fronte') + posto('profilo', 'Di profilo')}</div>
    ${provato && !fotoOk ? '<p>L’analyse de photo ne marche pas ici. Ouvre l’appli depuis Claude, ou réponds aux questions.</p>' : `<button class="btn pri" data-a="analizza" ${pronto ? '' : 'disabled'}>${!pronto ? (solo === 'solo' ? 'Ajoute une photo' : 'Ajoute ta photo de face') : f.profilo || solo ? 'Analyser' : 'Analyser sans le profil'}</button>`}
    <section class="vetro carte piatta"><h2>Pour une bonne photo</h2><ul class="li">${(solo === 'simm' ? ['Face à une fenêtre : la même lumière des deux côtés. Sans filtre.', 'Tête bien droite, téléphone à hauteur des yeux, à bout de bras. De près, l’objectif déforme.', 'Visage détendu, sans sourire, cheveux dégagés.', 'Si tu peux, prends la caméra arrière avec le minuteur.'] : ['En plein jour, près d’une fenêtre. Sans filtre.', '<b>De profil :</b> pose le téléphone à hauteur du visage, mets le minuteur et tourne-toi de côté.', 'Regarde droit devant, cou détendu. Ne serre pas les dents et ne rentre pas le menton.', 'Cheveux derrière l’oreille, col dégagé.']).map(t => `<li>${ic('ok')}<span>${t}</span></li>`).join('')}</ul>${PRIVATO}</section>
    <button class="btn" data-a="domande">${complet(prof()) ? 'Changer mes réponses' : 'Faire sans photo'}</button>${ultimo() ? '<button class="btn" data-a="ferma">Annuler</button>' : ''}`;
}
function pAnalisi() {
  if (scan) return testa(TIPI[scan.solo][0]) + `<div class="viso scan" style="background-image:url('${scan.main.url}');aspect-ratio:${scan.main.r}">${scan.err ? '' : '<b class="raggio"></b>'}</div>` +
    (scan.err ? `<section class="vetro carte"><p>${esc(scan.err)}</p><div class="choix l">${scan.ripeti ? '<button class="btn" data-a="riprova">Réessayer</button>' : ''}<button class="btn" data-a="cambia">Changer les photos</button><button class="btn" data-a="ferma">Fermer</button></div></section>` : `<section class="vetro carte"><h2>${TIPI[scan.solo][3]}</h2><p class="mou">Ça prend souvent moins d’une minute. Si Claude te demande l’autorisation, accepte.</p><button class="btn" data-a="ferma">Arrêter</button></section>`);
  if (S.domande) return testa('Le tue risposte', 'Corrige ce qui n’est pas juste, ton plan s’adapte.') + domande();
  if (prep) return pPrep();
  const p = prof(), tutti = selfie(), u = tutti.find(s => s.id === S.vedi) || tutti[tutti.length - 1];
  if (!u) return testa('Analisi del viso', 'Touche une zone, ou fais tes photos.') + viso() + btnFoto('Fai le tue foto') + btnFoto('Scan mascella', '', 'solo') + btnFoto('Scan simmetria', '', 'simm') + (complet(p) ? (b => { const l = m => m.map(([z, t, d]) => ({ z, t, d })); return blocco('Punti di forza', 'ok', '', area(l(b.f))) + blocco('Aree da migliorare', 'su', 'm', area(l(b.a))); })(bilan(pieno(p))) : '') + `<button class="btn" data-a="domande">${complet(p) ? 'Changer mes réponses' : 'Faire sans photo'}</button>`;
  const a = u.a, l2 = src(u, '2');
  return testa(TIPI[tipo(u.solo)][0], `Photos du ${dataFr(u.d)}.${src(u) ? ' Touche une zone.' : ''}`) + viso(u) +
    `<div class="tabs">${[['analisi', 'Analisi'], ['consigli', 'Consigli']].map(([k, t]) => `<button data-a="tab" data-v="${k}" aria-pressed="${S.tab === k}" lang="it">${t}</button>`).join('')}</div>` +
    (S.tab === 'analisi' ? `${a.sintesi ? `<p class="sint">${esc(a.sintesi)}</p>` : ''}${l2 && src(u) ? `<div class="lato" style="background-image:url('${l2}')"><span lang="it">Di profilo</span></div>` : ''}${livelli(a)}${a.livelli?.simmetria?.n ? specchio(u) : ''}${a.cambi?.length ? blocco('Cosa è cambiato', 'su', '', `<ul class="li">${a.cambi.map(x => `<li>${ic('ok')}<span>${esc(x)}</span></li>`).join('')}</ul>`) : ''}` + blocco('Punti di forza', 'ok', '', area(a.forza, u)) + blocco('Aree da migliorare', 'su', 'm', area(a.aree, u)) + '<button class="btn pri" data-a="tab" data-v="consigli" data-su="1">Voir mes 3 actions</button>'
      : `<section class="vetro carte"><h2 lang="it">Le tue 3 azioni</h2>${azioni(u)}</section>${a.taglio?.d ? `<section class="vetro carte"><h2 lang="it">Barba e taglio</h2><p>${esc(a.taglio.d)}</p>${a.taglio.frase ? `<h3>À dire au barbier</h3><p class="it" lang="it">${esc(a.taglio.frase)}</p><button class="btn" data-a="copier" data-t="${esc(a.taglio.frase)}">Copier la phrase</button>` : ''}</section>` : ''}<a class="btn pri" href="#piano">Vai al piano</a>`) +
    `${btnFoto('Scan mascella', '', 'solo')}${btnFoto('Scan simmetria', '', 'simm')}<div class="choix l">${btnFoto('Nouvelles photos', '')}<button class="btn" data-a="domande">Corriger mon profil</button></div><p class="mou">L’IA peut se tromper, surtout si la lumière est mauvaise. Elle ne remplace pas un médecin.</p>`;
}
function pPiano() {
  const p = prof(), u = ultimo();
  if (!complet(p)) return testa('Il tuo piano', charge ? 'Il se crée avec tes photos.' : 'Ouverture…') + (charge ? `<section class="vetro carte">${btnFoto('Fai le tue foto')}<button class="btn" data-a="domande">Faire sans photo</button></section>` : '');
  const r = rout(), j = D('jours')[jour()] || {}, w = D('semaines')[lundi()] || {}, n = Math.max(1, entre(p.debut || jour(), jour()) + 1), h = new Date().getHours(), sch = S.sch || (h >= 16 || h < 4 ? 'soir' : 'matin'), sem = sch === 'semaine', l = r[sch], o = sem ? w : j;
  return testa('Il tuo piano', `Mâchoire et gonflement d’abord. Touche une ligne pour voir comment faire.`) +
    `<div class="schede">${[['matin', 'Mattina', r.matin, j], ['soir', 'Sera', r.soir, j], ['semaine', 'Settimana', r.semaine, w]].map(([k, t, x, y]) => `<button data-a="scheda" data-v="${k}" aria-pressed="${k === sch}"><span lang="it">${t}</span><small>${x.filter(i => y[i.id]).length} sur ${x.length}</small></button>`).join('')}</div>
  <section class="vetro carte"><div class="ligne"><h2 lang="it">${sem ? 'Questa settimana' : 'Routine di oggi'}</h2><span class="mou">${l.filter(x => o[x.id]).length}/${l.length}</span></div><div>${l.map(x => tache(x, sem ? 'semaines' : 'jours', o[x.id])).join('')}</div></section>` +
    (p.sensible ? '' : '<section class="vetro carte piatta"><h2>Ta peau rougit ou pique facilement ?</h2><p class="mou">La photo ne peut pas le voir, et ça change ta routine.</p><div class="choix l"><button class="btn" data-a="sensibile" data-v="oui">Oui</button><button class="btn" data-a="sensibile" data-v="non">Non</button></div></section>') +
    (u ? `<section class="vetro carte"><h2 lang="it">Le tue 3 azioni</h2>${azioni(u)}</section>` : '') +
    (p.boutons === 'fort' ? '<section class="vetro carte piatta"><h2>Vois un médecin pour les boutons</h2><p class="mou">Nombreux ou douloureux, ils peuvent laisser des cicatrices. Demande au medico di base de t’envoyer chez un dermatologue.</p></section>' : '') + banda('prodotti', 'prod', 'Prodotti', 'Ce qu’il te faut pour cette routine') + `<p class="mou" id="etat">${esc(txtEtat)}</p>`;
}
function pProgressi() {
  const p = prof(), l = selfie(), v = l.filter(prima), ok = complet(p), r = ok && rout(), u = ultimo(), k = S.lato, cf = l.filter(s => src(s, k)), lati = ['', '2'].filter(x => l.some(s => src(s, x)));
  let suivi = '';
  if (ok) {
    const deb = deIso(p.debut || jour()), n = Math.max(1, entre(p.debut || jour(), jour()) + 1), m = Math.min(n, 14); let tn = 0; for (let k = 0; k < Math.min(n, 56); k++) if (tenu(iso(plus(deb, k)), r)) tn++;
    const pts = Array.from({ length: m }, (_, k) => [m === 1 ? 6 : 6 + k * 288 / (m - 1), 84 - 72 * part(jour(k - m + 1), r)]), der = pts[m - 1], d = pts.map(q => q.join(' ')).join('L');
    suivi = `<section class="vetro carte"><div class="prog">${anello(tn)}<div><h2 lang="it">La tua routine</h2><p class="mou">${tn} jour${tn > 1 ? 's' : ''} tenu${tn > 1 ? 's' : ''} sur 56. Un jour compte dès la moitié des cases.</p></div></div><svg class="curva" viewBox="0 0 300 92" role="img" aria-label="Part de la routine faite, ${m} derniers jours"><defs><linearGradient id="g3" x2="0" y2="1"><stop stop-color="#a98cff" stop-opacity=".6"/><stop offset="1" stop-color="#a98cff" stop-opacity="0"/></linearGradient></defs><path d="M6 84H294" stroke="#36333f"/>${m > 1 ? `<path d="M${d}L${der[0]} 84L6 84z" fill="url(#g3)"/><path d="M${d}" fill="none" stroke="#c5b0ff" stroke-width="2" stroke-linejoin="round"/>` : ''}${pts.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#efe9ff"/>`).join('')}</svg><p class="mou">${m > 1 ? `Tes ${m} derniers jours` : 'Ta courbe commence aujourd’hui'}</p></section>`;
  }
  const pr = cf[0], du = cf[cf.length - 1], manca = u ? 7 - entre(u.d, jour()) : 0;
  return testa('Progressi', v.length ? 'Même endroit, même lumière : la comparaison sera juste.' : 'Fais tes premières photos. La semaine prochaine, tu verras la différence.') +
    (v.length > 1 && v[0].d !== v[v.length - 1].d ? `<section class="vetro carte"><h2 lang="it">Prima e dopo</h2>${lati.length > 1 ? `<div class="tabs">${[['', 'Di fronte'], ['2', 'Di profilo']].map(([x, t]) => `<button data-a="lato" data-v="${x}" aria-pressed="${k === x}" lang="it">${t}</button>`).join('')}</div>` : ''}${cf.length > 1 && pr.d !== du.d ? `<div class="cfr" style="--x:${S.cfr}%"><i style="background-image:url('${src(du, k)}')"></i><i class="p" style="background-image:url('${src(pr, k)}')"></i><span>${dataFr(pr.d)}</span><span class="d">${dataFr(du.d)}</span></div><input type="range" id="cfr" min="0" max="100" value="${S.cfr}" aria-label="Avant et après">` : '<p class="mou">Il faut deux photos de ce côté, à deux jours différents.</p>'}</section>` : '') +
    (v.length ? `<section class="vetro carte"><h2 lang="it">Le tue foto</h2><div class="griglia">${[...v].reverse().map(s => `<div><button class="mini" data-a="vedi" data-n="${esc(s.id)}" aria-label="Voir l’analyse du ${dataFr(s.d)}" style="background-image:url('${prima(s)}')"></button>${dataFr(s.d)}<button class="lk" data-a="elimina" data-n="${esc(s.id)}">${S.via === s.id ? 'Confirmer' : 'Supprimer'}</button></div>`).join('')}</div><p class="mou">${manca > 0 ? `Prochaines photos dans ${manca} jour${manca > 1 ? 's' : ''}. Pour le gonflement, refais un scan mâchoire quand tu veux.` : 'C’est le jour des photos.'}</p></section>` : '') + (manca > 0 ? '' : btnFoto(v.length ? 'Photos de la semaine' : 'Fai le tue foto')) + suivi;
}
const CHIPS = ['Mon visage est gonflé ce matin, je fais quoi ?', 'Comment mieux dessiner ma mâchoire ?', 'Comment avoir les joues plus creuses ?', 'J’ai un date ce soir, je fais quoi ?', 'Je me suis fait rejeter, comment je rebondis ?'];
const storia = () => (D('profil').coach?.m || []).filter(x => x && typeof x.t === 'string');
function pCoach() {
  const m = storia();
  return testa('Coach', m.length ? '' : 'Demande-moi ce que tu veux : mâchoire, gonflement, barbe, style, confiance.', m.length && !chat ? '<button class="lk" data-a="svuota">Effacer</button>' : '') +
    `<div class="msgs" id="msgs">${m.map(x => `<p class="msg ${x.r === 'u' ? 'io' : ''}">${esc(x.t)}</p>`).join('')}${chat ? `<p class="msg" id="viva">${esc(chat.t || 'Je réfléchis…')}</p>` : ''}</div>` +
    (m.length || chat ? '' : `<div class="choix">${CHIPS.map(c => `<button class="btn" data-a="chiedi" data-t="${esc(c)}">${c}</button>`).join('')}</div>`) +
    (provato && !sample ? '<p class="mou">Le coach ne marche pas ici. Ouvre l’appli depuis Claude.</p>' : `<form class="scrivi" id="fc"><textarea id="testo" rows="1" maxlength="800" placeholder="Écris ta question" aria-label="Ta question">${esc(S.bozza || '')}</textarea>${chat ? `<button type="button" class="tondo" data-a="zitto" aria-label="Arrêter">${ic('non')}</button>` : `<button class="tondo" aria-label="Envoyer">${ic('invia')}</button>`}</form>`);
}
function pZona(z) {
  const p = prof(), u = z.id === 'simmetria' ? selfie().filter(s => s.a.livelli?.simmetria?.n).pop() : ['mascella', 'gonfiore', 'guance'].includes(z.id) ? ultimo() : ultimoViso() || ultimo(), su = u ? [...u.a.aree, ...u.a.forza].filter(x => x.z === z.id) : [], az = u ? u.a.azioni.filter(x => x.z === z.id) : [], li = (l, c, i) => `<ul class="li ${c}">${l.map(x => `<li>${ic(i)}<span>${x}</span></li>`).join('')}</ul>`, f = FORMES.find(x => x.id === p.forme), lv = u && { mascella: 'contorno', gonfiore: 'gonfiore', guance: 'guance', simmetria: 'simmetria' }[z.id], li1 = lv && LIVELLI.find(x => x[0] === lv), n = lv && u.a.livelli?.[lv]?.n;
  return `<div class="foto" style="${sfondo(z.id)}"><a class="ret" href="#analisi">${ic('ret')}Viso</a><div><h1 lang="it">${z.t}</h1><p>${z.q}</p></div></div>` +
    (su.length || az.length || n ? `<section class="vetro carte"><h2 lang="it">Su di te</h2>${n ? `<div class="liv"><div class="ligne"><span lang="it">${li1[1]}</span><b>${li1[2][n]}</b></div><div class="tac" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div><p class="mou">${esc(u.a.livelli[lv].d)}</p></div>` : ''}${area(su, u)}${az.map(x => `<div><b>${esc(x.t)}</b><p class="mou">${esc(x.d)}</p></div>`).join('')}</section>` : '') +
    (z.id === 'simmetria' ? btnFoto('Scan simmetria', 'pri', 'simm') + (u ? specchio(u) : '') : z.p && z.id !== 'naso' ? btnFoto('Scan mascella', 'pri', 'solo') : '') + (z.p ? `<p>${z.v}</p>` : '') +
    (z.k ? `<section class="vetro carte"><h2 lang="it">${z.k[0]}</h2><ol class="passi">${z.k[1].map(x => `<li><span>${x}</span></li>`).join('')}</ol></section>` : '') +
    (z.id === 'capelli' ? `<section class="vetro carte"><h2>La forme de ton visage</h2><div class="choix l">${FORMES.map(x => `<button class="btn" data-a="forme" data-v="${x.id}" aria-pressed="${f === x}">${x.t}</button>`).join('')}</div>${f ? `<p>${f.c} ${f.b}</p><h3>À dire au coiffeur</h3><p class="it" lang="it">${f.i}</p><button class="btn" data-a="copier" data-t="${esc(f.i)}">Copier la phrase</button>` : ''}</section>` : '') +
    `<section class="vetro carte"><h2 lang="it">Cosa fare</h2>${li(z.p ? z.f : z.f.slice(0, 3), '', 'ok')}</section>${z.n ? `<section class="vetro carte piatta"><p>${z.n}</p></section>` : ''}
    <details class="vetro carte piatta" ${z.p ? 'open' : ''}><summary>${ic('giu')}<span>${z.p ? '<span lang="it">Da evitare</span>' : 'Tout savoir'}</span></summary>${z.p ? '' : `<p>${z.v}</p>${li(z.f.slice(3), '', 'ok')}<h3 lang="it">Da evitare</h3>`}${li(z.e, 'non', 'non')}${z.id === 'pelle' && p.teint === 'fonce' ? '<p>Sur une peau foncée, une irritation laisse plus facilement une tache : va doucement avec le gel anti-boutons, et ne perce rien.</p>' : ''}${z.id === 'mascella' ? '<p>Boutons de rasage ? Rase après la douche, dans le sens du poil, sans tendre la peau. S’ils durent, vois un dermatologue.</p>' : ''}</details>
    <button class="btn" data-a="chiedi" data-t="${esc('Donne-moi ton meilleur conseil pour : ' + { pelle: 'ma peau', mascella: 'ma mâchoire', gonfiore: 'dégonfler mon visage', guance: 'avoir les joues plus creuses', simmetria: 'l’asymétrie de mon visage', sopracciglia: 'mes sourcils', occhi: 'mon regard', naso: 'mon nez', labbra: 'mes lèvres', capelli: 'mes cheveux', denti: 'mes dents', look: 'mon style', salute: 'mon énergie', fiducia: 'ma confiance' }[z.id])}">${ic('coach')}Demander au coach</button>`;
}
const pVerita = () => testa('Vero o falso', 'Touche un conseil pour savoir pourquoi.') + MYTHES.map(([g, t, d]) => `<details class="vetro carte piatta mito"><summary><span><span class="verd ${g}" lang="it">${VERDICT[g]}</span><b>${t}</b></span>${ic('giu')}</summary><p class="mou">${d}</p></details>`).join('') + `<details class="vetro carte piatta"><summary>${ic('giu')}Sources</summary><div class="src">${SOURCES.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div><p class="mou">Conseils généraux, décembre 2026. Ils ne remplacent pas un médecin.</p></details>`;
const phrase = x => x.i + (x.id === 'p3' && prof().teint === 'fonce' ? ', invisibile, senza scia bianca' : '');
function pProdotti() {
  const p = prof(), ok = complet(p), a = D('profil').achats || {}, l = PRODUITS.filter(x => x.g === 'base' || x.g === 'plus' || (x.g === 'boutons' && ok && p.boutons !== 'non') || (x.g === 'barbe' && p.barbe === 'courte') || (x.g === 'rase' && p.barbe === 'rase'));
  const bloc = (t, d, g) => { const m = l.filter(x => g.includes(x.g)); return m.length ? `<section class="vetro carte"><h2 lang="it">${t}</h2><p class="mou">${d}</p><div>${m.map(x => `<div class="tache"><button class="apri" data-a="apri" data-n="${x.id}" aria-expanded="${!!S.aperto[x.id]}">${ic(x.o)}<b>${x.t}</b></button><button class="segna" data-a="achat" data-n="${x.id}" aria-pressed="${!!a[x.id]}" aria-label="J’ai déjà : ${x.t}"><span class="spu">${ic('ok')}</span></button><p class="it" lang="it">${phrase(x)}</p>${S.aperto[x.id] ? `<p class="mou">${x.w}</p>` : ''}</div>`).join('')}</div></section>` : ''; };
  return testa('Prodotti', 'En violet, la phrase à dire à la farmacia. Coche ce que tu as déjà.') + bloc('Prima questi tre', 'Une petite marque du supermarché suffit.', ['base']) + bloc('Contro i brufoli', 'À ajouter après deux semaines de routine de base.', ['boutons']) + bloc('Dopo, con calma', 'Un à la fois.', ['barbe', 'rase', 'plus']) +
    `<button class="btn pri" data-a="copier" data-t="${esc(l.filter(x => !a[x.id]).map(x => '- ' + phrase(x)).join('\n'))}">Copier ma liste en italien</button>`;
}

// ---------- Analyse d’un selfie ----------
const carica = u => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = u; });
async function prepara(file) { // JPEG léger, dans le bon sens, sans les infos cachées de la photo (lieu, appareil)
  const u = URL.createObjectURL(file); let i;
  try { i = await carica(u); } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
  const k = Math.min(1, 1500 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
  c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .86)); if (!blob) throw 0;
  return { blob, r: +(c.width / c.height).toFixed(3), url: URL.createObjectURL(blob) };
}
async function analizza(io) { // io = { solo, f: { fronte, profilo }, main }
  const ctl = new AbortController(), solo = io.solo, f = solo === 'simm' ? { fronte: io.f.fronte } : io.f, max = fotoMax; scan = io = { solo, f, main: (solo === 'solo' && f.profilo) || f.fronte || f.profilo, ctl }; prep = null; S.domande = false; mostra('analisi');
  const fallo = (err, ripeti) => { if (scan === io) { scan = { ...io, err, ripeti }; aller(false); } };
  const inizio = Date.now(); while (!provato && Date.now() - inizio < 15000) await new Promise(r => setTimeout(r, 200));
  if (!fotoOk) return fallo(ERRORI.images_unavailable, true);
  const nuove = [f.fronte, f.profilo].filter(Boolean).map(x => x.blob), v = solo === 'solo' ? ultimo() : solo ? selfie().filter(x => x.solo === solo).pop() : ultimoViso(), k = f.fronte && v && src(v) ? '' : '2', uv = v && (k ? f.profilo && src(v, '2') : src(v)); let vecchia = null;
  if (uv && nuove.length < (max || 3)) try { vecchia = await (await fetch(uv)).blob(); if (!/^image\//.test(vecchia.type)) vecchia = null; } catch {}
  if (ctl.signal.aborted) return;
  let a;
  try { a = controllo(await sample.json(consigne({ solo, fronte: !!f.fronte, profilo: !!f.profilo, vecchia: !!vecchia, prec: vecchia ? JSON.stringify({ livelli: v.a.livelli, aree: v.a.aree, azioni: v.a.azioni.map(x => x.t) }) : '' }), { images: vecchia ? [vecchia, ...nuove] : nuove, signal: ctl.signal, cache: false })); }
  catch (e) { return e?.code === 'cancelled' ? null : fallo(e?.code === 'invalid_json' ? 'La réponse est arrivée coupée. Réessaie.' : errore(e), true); }
  if (scan !== io) return;
  if (!a) return fallo('L’analyse n’était pas complète. Réessaie.', true);
  if (!a.ok) return fallo(a.motivo, false);
  if (!f.fronte) a.punti = null;
  for (const k in a.livelli) if (solo === 'simm' ? k !== 'simmetria' : solo && k === 'simmetria') a.livelli[k] = { n: 0, d: '' };
  const id = 's' + Date.now(), { peau, boutons, barbe, teint, forme } = a, p = prof(), g = a.livelli.gonfiore.n; scan = null; S.tab = 'analisi'; S.vedi = null;
  if (f.fronte) urls[id] = f.fronte.url; if (f.profilo) urls[id + '2'] = f.profilo.url;
  ecrire('profil', 'moi', { barbe, ...(g ? { gonfle: ['', 'fort', 'peu', 'non'][g] } : {}), ...(solo ? {} : { peau, boutons, teint, ...(forme ? { forme } : {}) }), ...(p.debut ? {} : { debut: jour() }) });
  ecrire('selfie', id, { d: jour(), a, ...(solo ? { solo } : {}), ...(f.fronte ? { r: f.fronte.r } : {}), ...(f.profilo ? { r2: f.profilo.r } : {}) }); mostra('analisi');
  if (!assets) return dire('Analyse gardée, mais pas les photos');
  try { for (const [x, c] of [[f.fronte, 'img'], [f.profilo, 'img2']]) if (x) ecrire('selfie', id, { [c]: (await assets.upload(x.blob, { type: 'image/jpeg' })).id }); dire('Analyse enregistrée'); } catch { dire('Analyse gardée, mais pas toutes les photos'); }
}
let posto = 'fronte';
$('foto').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const k = posto; prep ||= { solo: '', f: {} }; try { const x = await prepara(f); if (prep) { prep.f[k] = x; mostra('analisi'); } } catch { dire('Cette photo ne s’ouvre pas. Essaie un selfie normal.'); } });

// ---------- Coach ----------
async function chiedi(t) {
  t = t.trim(); if (!t || chat) return;
  if (!sample) return dire(provato ? 'Ouvre l’appli depuis Claude' : 'Un instant, ça se connecte');
  const p = pieno(prof()), u = ultimo(), ctl = new AbortController(), m = [...storia(), { r: 'u', t }].slice(-20), io = chat = { t: '', ctl }; S.bozza = '';
  ecrire('profil', 'coach', { m }); mostra('coach'); setTimeout(fondo, 60);
  const ctx = complet(p) ? JSON.stringify({ peau: p.peau, boutons: p.boutons, sensible: p.sensible, barbe: p.barbe, forme_visage: p.forme, ...(u ? { dernier_selfie: u.d, a_ameliorer: u.a.aree, points_forts: u.a.forza, machoire: u.a.livelli, actions: u.a.azioni.map(x => x.t) } : {}) }) : 'rien pour le moment.';
  const parla = r => { if (chat === io) chat = null; if (r && storia().slice(-1)[0]?.r === 'u') ecrire('profil', 'coach', { m: [...storia(), { r: 'a', t: r }] }); if (location.hash === '#coach') { aller(false); fondo(); } };
  try { const { text } = await sample([{ role: 'user', content: coachRegole(ctx) }, ...m.map(x => ({ role: x.r === 'u' ? 'user' : 'assistant', content: x.t }))], { cache: false, signal: ctl.signal, onText: ({ text }) => { io.t = text; if ($('viva') && chat === io) { $('viva').textContent = text; fondo(); } } }); parla(text); }
  catch (e) { parla(e?.text || ''); if (e?.code !== 'cancelled') dire(errore(e)); }
}
const fondo = () => scrollTo(0, document.documentElement.scrollHeight);

// ---------- Navigation et actions ----------
const NAV = [['home', 'Home', 'home', pHome], ['piano', 'Piano', 'piano', pPiano], ['analisi', 'Analisi', '', pAnalisi], ['coach', 'Coach', 'coach', pCoach], ['progressi', 'Progressi', 'prog', pProgressi]], ALTRE = { verita: pVerita, prodotti: pProdotti };
const mostra = h => { if (location.hash.slice(1) === h) aller(); else location.hash = h; };
function aller(haut = true) {
  const h = location.hash.slice(1), z = zona(h), pg = NAV.find(n => n[0] === h) || NAV[0], foc = document.activeElement, fd = foc?.dataset, fi = vue.contains(foc) ? foc.id : '', sel = foc?.selectionStart, y = scrollY, aperti = haut ? [] : [...vue.querySelectorAll('details')].map(d => d.open);
  vue.innerHTML = z ? pZona(z) : ALTRE[h] ? ALTRE[h]() : pg[3]();
  $('nav').innerHTML = NAV.map(([r, t, i]) => `<a href="#${r}" ${(z ? 'analisi' : ALTRE[h] ? '' : pg[0]) === r ? 'aria-current="page"' : ''}>${i ? ic(i) : `<span class="sfera">${STELLA}</span>`}${t}</a>`).join('');
  vue.querySelectorAll('details').forEach((d, i) => { if (aperti[i]) d.open = true; });
  scrollTo(0, haut ? 0 : y);
  if (haut) return;
  if (fi && $(fi)) { $(fi).focus({ preventScroll: true }); try { $(fi).setSelectionRange(sel, sel); } catch {} }
  else if (fd?.a) [...vue.querySelectorAll('[data-a]')].find(b => ['a', 'n', 'v', 'q', 'c'].every(k => b.dataset[k] === fd[k]))?.focus({ preventScroll: true });
}
const rafraichir = () => { if (document.activeElement?.id !== 'cfr') aller(false); };
let tb; const dire = t => { const b = $('bulle'); b.textContent = t; b.hidden = false; clearTimeout(tb); tb = setTimeout(() => { b.hidden = true; }, 2600); };
const ACT = {
  rep: d => { S.rep[d.q] = d.v; aller(false); },
  valider: () => {
    const p = { ...prof(), ...S.rep }, q = QUESTIONS.find(x => !p[x.id]);
    if (q) { $('q-' + q.id).scrollIntoView({ block: 'center' }); return dire('Il manque cette réponse'); }
    ecrire('profil', 'moi', { ...S.rep, ...(prof().debut ? {} : { debut: jour() }) }); S.rep = {}; S.domande = false; mostra('piano'); dire('Ton plan est prêt');
  },
  domande: () => { prep = null; S.domande = true; mostra('analisi'); },
  tab: d => { S.tab = d.v; aller(false); if (d.su) vue.querySelector('.tabs').scrollIntoView(); },
  scheda: d => { S.sch = d.v; aller(false); },
  apri: d => { S.aperto[d.n] = !S.aperto[d.n]; aller(false); },
  coche: d => { const id = d.c === 'jours' ? jour() : lundi(); ecrire(d.c, id, { [d.n]: D(d.c)[id]?.[d.n] ? 0 : 1 }); aller(false); },
  azione: d => { ecrire('profil', 'azioni', { [d.n]: D('profil').azioni?.[d.n] ? 0 : 1 }); aller(false); },
  achat: d => { ecrire('profil', 'achats', { [d.n]: D('profil').achats?.[d.n] ? 0 : 1 }); aller(false); },
  forme: d => { ecrire('profil', 'moi', { forme: d.v }); aller(false); },
  sensibile: d => { ecrire('profil', 'moi', { sensible: d.v }); aller(false); },
  nuovo: d => { if (scan?.ctl) scan.ctl.abort(); scan = null; S.domande = false; prep = { solo: d.v === 'viso' ? '' : tipo(d.v), f: {} }; mostra('analisi'); },
  modo: d => { prep.solo = tipo(d.v); aller(false); }, cambia: () => { prep = { solo: scan.solo, f: { ...scan.f } }; scan = null; aller(); },
  analizza: () => { if (prep) analizza({ solo: prep.solo, f: prep.f }); }, riprova: () => analizza({ solo: scan.solo, f: scan.f }),
  ferma: () => { scan?.ctl?.abort(); scan = prep = null; aller(); },
  lato: d => { S.lato = d.v; aller(false); }, vedi: d => { S.vedi = d.n; S.tab = 'analisi'; prep = null; mostra('analisi'); },
  chiedi: d => chiedi(d.t), zitto: () => chat?.ctl.abort(),
  svuota: () => { ecrire('profil', 'coach', { m: [] }); aller(); },
  elimina: async d => {
    if (S.via !== d.n) { S.via = d.n; return aller(false); }
    const s = D('selfie')[d.n], k = 'selfie/' + d.n; S.via = null;
    try { await files[k]; if (assets) for (const i of [s?.img, s?.img2]) if (i) await assets.delete(i); if (db) await db.doc(k).delete(); lib(k); delete serveur.selfie[d.n]; delete urls[d.n]; delete urls[d.n + '2']; dire('Photos supprimées'); } catch { dire('Suppression impossible pour le moment. Réessaie.'); }
    aller(false);
  },
  copier: async d => { if (!d.t) return dire('Tu as déjà tout'); try { await navigator.clipboard.writeText(d.t); dire('Copié'); } catch { dire('Copie impossible ici'); } },
};
document.addEventListener('click', e => { const sl = e.target.closest('[data-slot]'); if (sl) posto = sl.dataset.slot; const b = e.target.closest('[data-a]'); if (b) ACT[b.dataset.a]({ ...b.dataset }); });
vue.addEventListener('input', e => { if (e.target.id === 'cfr') { S.cfr = +e.target.value; vue.querySelector('.cfr').style.setProperty('--x', S.cfr + '%'); } if (e.target.id === 'testo') { S.bozza = e.target.value; e.target.style.height = 'auto'; e.target.style.height = Math.min(140, e.target.scrollHeight + 2) + 'px'; } });
vue.addEventListener('submit', e => { e.preventDefault(); chiedi($('testo').value); });
addEventListener('hashchange', () => { if (location.hash !== '#analisi') { S.domande = false; prep = null; S.vedi = null; } S.via = null; aller(); });
let vu = jour(); document.addEventListener('visibilitychange', () => { if (!document.hidden && jour() !== vu) { vu = jour(); S.sch = null; rafraichir(); } });
window.claude?.hot?.snapshot?.(() => ({ S }));
const lancer = d => { if (d?.S) S = { ...S, ...d.S }; aller(!d?.S); connecter(); };
window.claude?.hot?.ready ? window.claude.hot.ready(lancer) : lancer(window.claude?.hot?.data ?? {});
}
