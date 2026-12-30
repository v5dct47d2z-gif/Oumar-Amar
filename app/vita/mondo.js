// Le monde : temps, météo, argent, forme, habitants, rencontres. Aucun affichage ici.
const seme = s => { let h = 1779033703; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const caso = Math.random, pesca = (l, r = caso) => l[Math.floor(r() * l.length)], tra = (a, b) => a + Math.floor(caso() * (b - a + 1)), mischia = l => l.map(x => [caso(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const oggiIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ZERO = { g: 1, min: 7 * 60 + 40, luogo: 'casa', soldi: 50, energia: 70, sazio: 45, conto: 0, sulBanco: [], app: [], msg: [], numeri: [], recenti: [], ordini: {} };
const st = () => ({ ...ZERO, inizio: oggiIso(), ...D('vita').stato });
const io = () => ({ nome: '', s: 'm', livello: 'B2', voce: false, ...D('vita').io });
const pone = ch => scrivi('vita', 'stato', { ...(D('vita').stato ? {} : { inizio: oggiIso() }), ...ch });
const dataG = (g = st().g) => { const [a, m, j] = st().inizio.split('-').map(Number); return new Date(a, m - 1, j + g - 1, 12); };
const dataTx = (g, o) => dataG(g).toLocaleDateString('it-IT', o || { weekday: 'short', day: 'numeric', month: 'short' });
const oraTx = (m = st().min) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
const ora = () => st().min / 60;
function meteo(g = st().g, h = ora()) {
  const s = st(), m = dataG(g).getMonth(), r = seme(s.inizio + '/' + g), freddo = m < 3 || m > 9, base = r() * .6, fetta = Math.floor(h / 5); let x = 0; for (let i = 0; i <= fetta; i++) x = r();
  const v = base + x * .5, tipo = v < (freddo ? .4 : .62) ? 'sole' : v < .74 ? 'nuvole' : v < .8 ? 'vento' : 'pioggia', t = Math.round(GRADI[m] + (r() * 6 - 3) + (h > 11 && h < 18 ? 4 : h < 7 || h > 21 ? -4 : 0) - (tipo === 'pioggia' ? 2 : 0));
  return { tipo, t, nome: METEO[tipo][0], ico: tipo === 'sole' && (h < 7 || h >= 18.5) ? 'luna' : METEO[tipo][1], senti: t <= 5 ? 'fa freddo' : t >= 29 ? 'fa molto caldo' : t >= 20 ? 'si sta bene' : 'fa fresco' };
}
const fascia = (h = ora()) => h >= 6 && h < 16.5 ? 'g' : h >= 16.5 && h < 19.5 ? 't' : 'n';
const foto = (l = st().luogo) => 'img/' + LUOGHI[l].img(fascia(), meteo().tipo === 'pioggia') + '.jpg';
const limiti = n => Math.max(0, Math.min(100, Math.round(n)));
const conta = (k, n = 1) => { const g = st().g, d = D('giorni')[g] || {}; scrivi('giorni', String(g), { [k]: (d[k] || 0) + n }); };
// Le temps passe : la forme et la faim baissent, les rendez-vous manqués laissent des traces
function passa(m, extra = {}) {
  const s = st(), min = Math.min(27 * 60, s.min + m), app = s.app.map(a => {
    if (a.fatto || a.g > s.g || (a.g === s.g && min < a.ora * 60 + 75)) return a;
    const p = persona(a.p); if (p) ricorda(a.p, `l’utente non si è presentato all’appuntamento (${LUOGHI[a.luogo].nome}, ore ${a.ora})`, -8); return { ...a, fatto: 'mancato' };
  });
  pone({ min, energia: limiti((extra.energia ?? s.energia) - m / 16), sazio: limiti((extra.sazio ?? s.sazio) - m / 11), app, ...Object.fromEntries(Object.entries(extra).filter(([k]) => !['energia', 'sazio'].includes(k))) });
}
function dormi() {
  const s = st(), tardi = s.min >= 25 * 60, g = s.g + 1; passa(0); const app = st().app.map(a => a.fatto || a.g > s.g ? a : { ...a, fatto: 'mancato' });
  pone({ g, min: (tardi ? 9 : 7) * 60 + tra(5, 50), luogo: 'casa', energia: tardi ? 72 : 95, sazio: limiti(s.sazio - 30), soldi: Math.round((s.soldi + 20) * 100) / 100, app: app.slice(-12), sulBanco: [], avvisato: false });
  Object.keys(D('giorni')).filter(k => +k < s.g - 2).slice(0, 5).forEach(k => cancella('giorni', k));
  if (st().numeri.length && caso() < .6) messaggio();
}
function messaggio() { const s = st(), id = pesca(s.numeri), m = pesca(MESSAGGI), p = persona(id); if (!p || s.msg.some(x => x.p === id && !x.risposta)) return; const o = Math.max(m[3], Math.ceil(s.min / 60) + 1); if (o > 22) return; pone({ msg: [...s.msg.slice(-15), { p: id, it: m[0].replace('{h}', o), fr: m[1].replace('{h}', o + ' h'), luogo: m[2], ora: o, g: s.g, id: 'm' + Date.now() }] }); }

// ---------- Habitants ----------
const persona = id => { const d = D('persone')[id], b = PRINCIPALI[id]; return b || d ? { rapporto: 0, ricordi: [], volte: 0, ...b, ...d, id } : null; };
const note = () => Object.keys(D('persone')).map(persona).filter(p => p?.volte).sort((a, b) => b.rapporto - a.rapporto);
const REL = [[60, 'amico stretto', 'amica stretta'], [30, 'amico', 'amica'], [8, 'conoscente', 'conoscente'], [-5, 'appena conosciuto', 'appena conosciuta'], [-999, 'in freddo con te', 'in freddo con te']];
const rel = p => p.volte ? REL.find(r => p.rapporto >= r[0])[p.s === 'f' ? 2 : 1] : 'sconosciuto';
const chiama = p => p.noto || p.volte > 1 || p.staff && p.volte ? p.nome : p.desc;
function ricorda(id, t, d = 0, prov) { const p = persona(id); if (!p) return; scrivi('persone', id, { ...(PRINCIPALI[id] ? {} : p), rapporto: Math.max(-20, Math.min(100, p.rapporto + d)), ricordi: [...p.ricordi, { g: dataTx(st().g, { weekday: 'long', day: 'numeric', month: 'long' }), t, ...(prov ? { prov } : {}) }].slice(-20) }); }
function nasce(filtro = () => true) {
  const usati = {}; note().forEach(p => { usati[p.foto] = (usati[p.foto] || 0) + 1; }); const l = mischia(VOLTI.filter(filtro)).sort((a, b) => (usati[a[0]] || 0) - (usati[b[0]] || 0)), v = l[0]; if (!v) return null;
  const [foto, s, b, voce, a, z, desc] = v, da = pesca(PARLATE), c = pesca(CARATTERI), presi = new Set(note().map(p => p.nome)), nomi = NOMI[s + b], nome = pesca(nomi.filter(n => !presi.has(n)).length ? nomi.filter(n => !presi.has(n)) : nomi);
  const f = s === 'f' ? x => x.replace(/^è nonno/, 'è nonna').replace('operaio', 'operaia').replace('muratore', 'commessa').replace('infermiere', 'infermiera').replace('avvocato', 'avvocata').replace('barbiere', 'parrucchiera').replace('vive da solo', 'vive da sola').replace('separato', 'separata').replace('lasciato', 'lasciata').replace('un amico', 'un’amica') : x => x;
  return { id: 'p' + Date.now().toString(36) + Math.floor(caso() * 1e4).toString(36), nome, eta: tra(a, z), s, foto, voce, desc, da: da[0], parla: da[b === 'v' ? 2 : 1], carattere: `${c[0]} (${c[1]})`, umore: pesca(UMORI), lavoro: f(pesca(LAVORI[b])), interessi: mischia(INTERESSI[b]).slice(0, 3), storia: f(pesca(STORIE[b])), dove: [[st().luogo === 'casa' || st().luogo === 'scale' ? 'via' : st().luogo, Math.max(6, Math.floor(ora()) - 2), Math.floor(ora()) + 3]], rapporto: 0, ricordi: [], volte: 0 };
}
const ce = (p, l, h) => p.dove?.some(d => d[0] === l && h >= d[1] && h < d[2]);
// ---------- Qui est là ? ----------
const MASCHILE = /giovanott|fratello|\bzio\b|capo|nuovo|da solo|identico|figlio|pensieroso|perfetto|simpatico, le/i;
function evento(l) {
  const h = ora(), m = meteo().tipo, s = st(), donna = io().s === 'f';
  const e = pesca(mischia(EVENTI.filter(e => e.l.includes(l) && h >= e.h[0] && h < e.h[1] && (!e.m || e.m === m) && !s.recenti.includes(e.id))).sort((a, b) => (b.m ? 1 : 0) - (a.m ? 1 : 0)).slice(0, 6)); if (!e) return null;
  const voci = Object.keys(e.apre).filter(v => !donna || !MASCHILE.test(e.apre[v][0])); if (!voci.length) return null;
  const v = pesca(voci), p = nasce(x => x[3] === v && !(e.id === 'cane' && !['a4', 'n2', 'f2', 'f4'].includes(x[0]))); if (!p) return null;
  const pers = [p]; for (let i = 0; i < (e.g || 0); i++) { const q = nasce(x => x[2] === VOLTI.find(y => y[0] === p.foto)[2] && !pers.some(y => y.foto === x[0])); if (q) { while (pers.some(y => y.nome === q.nome)) q.nome = pesca(NOMI[q.s + VOLTI.find(y => y[0] === q.foto)[2]]); pers.push(q); } }
  return { tipo: 'evento', ev: e.id, pers, trama: e.trama, apre: e.apre[v] };
}
const primo = id => ({ tipo: 'primo', pers: [persona(id)], trama: PRIMI[id].trama, apre: [PRIMI[id].it, PRIMI[id].fr] });
const ritrovo = (p, trama) => ({ tipo: 'ritrovo', pers: [{ ...p, umore: pesca(UMORI) }], trama: trama || 'Si incontrano di nuovo per caso. Il personaggio riprende qualcosa dell’ultima volta o ha una novità da raccontare.', apre: pesca(FRASI[p.voce].ri) });
const staff = () => ora() >= 6 && ora() < 16 ? 'bruno' : 'elena';
const aperto = l => l !== 'bar' || (ora() >= 6 && ora() < 25);
function popola(l = st().luogo) {
  if (l === 'casa' || l === 'scale') return []; const s = st(), h = ora(), q = [];
  const a = s.app.find(a => a.g === s.g && a.luogo === l && !a.fatto && Math.abs(a.ora * 60 - s.min) <= 75); if (a && persona(a.p)) q.push({ ...ritrovo(persona(a.p), `Appuntamento fissato: ${a.cosa || 'vedersi'}. Il personaggio aspettava l’utente.`), app: a.id });
  for (const id of mischia(Object.keys(PRINCIPALI))) { const p = PRINCIPALI[id]; if (!p.staff && !persona(id).volte && PRIMI[id].l.includes(l) && ce(p, l, h) && caso() < .55) { q.push(primo(id)); break; } }
  for (const p of mischia(note())) if (!p.staff && ce(p, l, h) && !q.some(x => x.pers[0].id === p.id) && caso() < (p.rapporto >= 30 ? .6 : .35)) { q.push(ritrovo(p)); break; }
  const n = Math.max(0, (h >= 23 || h < 7 ? 1 : 2) + (caso() < .3 ? 1 : 0) - q.length); for (let i = 0; i < n; i++) { const e = evento(l); if (e && !q.some(x => x.ev === e.ev || x.pers.some(y => e.pers.some(z => z.foto === y.foto)))) q.push(e); }
  return q.slice(0, 3);
}
const scena = l => { const m = meteo(), s = st(); return `${LUOGHI[l].nome}, ${LUOGHI[l].chi}, ${LINGUA.citta}. ${dataTx(s.g, { weekday: 'long', day: 'numeric', month: 'long' })}, ore ${oraTx()}. ${m.nome}, ${m.t} gradi, ${m.senti}.${s.energia < 25 ? ' L’utente ha la faccia stanca.' : ''}${s.sazio < 15 ? ' All’utente brontola lo stomaco.' : ''}`; };

// ---------- Objectifs du jour ----------
const MISSIONI = [['conv', 2, 'Parla con due persone', 'Parle avec deux personnes'], ['nuovi', 1, 'Conosci qualcuno di nuovo', 'Rencontre quelqu’un de nouveau'], ['salvate', 3, 'Salva tre espressioni', 'Enregistre trois expressions'], ['riuso', 1, 'Riusa un’espressione salvata', 'Réutilise une expression enregistrée'], ['ordini', 1, 'Ordina qualcosa al bar', 'Commande quelque chose au bar'], ['luoghi', 3, 'Passa in tre posti diversi', 'Passe dans trois lieux différents'], ['frasi', 10, 'Di’ dieci frasi', 'Dis dix phrases'], ['ascolti', 1, 'Ascolta i discorsi degli altri', 'Écoute les conversations des autres']];
const missioni = () => { const s = st(), r = seme('m' + s.inizio + s.g), l = MISSIONI.filter(m => m[0] !== 'riuso' || Object.values(D('parole')).some(p => p.g < s.g)).map(m => [r(), m]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]), d = D('giorni')[s.g] || {}; return l.map(m => ({ it: m[2], fr: m[3], n: Math.min(m[1], d[m[0]] || 0), su: m[1] })); };

// ---------- Mots et progrès ----------
const parole = () => Object.entries(D('parole')).map(([id, p]) => ({ ...p, id }));
const fase = p => (p.usi || 0) >= 3 ? 2 : (p.usi || 0) >= 1 ? 1 : 0, FASI = ['Da usare', 'Già usata', 'Padroneggiata'];
const conv = () => Object.entries(D('conv')).map(([id, c]) => ({ ...c, id })).sort((a, b) => a.id < b.id ? 1 : -1);
const difficolta = () => { const o = {}; conv().slice(0, 15).forEach(c => c.dopo?.errori?.forEach(e => { if (e.tema) o[e.tema] = (o[e.tema] || 0) + 1; })); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
const daUsare = () => mischia(parole().filter(p => fase(p) < 2)).sort((a, b) => (a.usi || 0) - (b.usi || 0)).slice(0, 5).map(p => p.it);
const medie = () => { const l = conv().filter(c => c.dopo?.voti).slice(0, 10), o = {}; for (const k of ['comprensione', 'fluidita', 'grammatica', 'lessico']) { const v = l.map(c => c.dopo.voti[k]).filter(Boolean); o[k] = v.length ? v.reduce((a, b) => a + b) / v.length : null; } return o; };
const riuscite = () => conv().filter(c => c.livello === io().livello && c.dopo?.voti).slice(0, 8).filter(c => { const v = Object.values(c.dopo.voti).filter(Boolean); return v.length && v.reduce((a, b) => a + b) / v.length >= 4; }).length;
