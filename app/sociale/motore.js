// Tutto ciò che viene calcolato parte da qui, da quello che è salvato. Nessun numero inventato.
// io: profilo, esp (espressioni), test, esercizi. lezioni: una scheda per lezione finita. situazioni: ultimo esito e data del ripasso.
// giorni: programma e cose fatte. sfide: in corso o fatte. simulazioni: una per conversazione. salvate: le frasi tenute.
const due = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
const oggi = () => ymd(new Date()), ora = () => { const d = new Date(); return due(d.getHours()) + ':' + due(d.getMinutes()); };
const data = s => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g, 12); };
const piu = (s, n) => { const d = data(s); d.setDate(d.getDate() + n); return ymd(d); };
const lunedi = s => piu(s, -((data(s).getDay() + 6) % 7));
const dataTx = (s, o = { day: 'numeric', month: 'long' }) => data(s).toLocaleDateString('it-IT', o);
const entro = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mischia = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const nudo = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const num = (x, n = 1) => String(+(+x).toFixed(n)).replace('.', ',');
const righeDi = c => Object.entries(D(c)).map(([id, x]) => ({ ...x, id }));
const somma = l => l.reduce((a, b) => a + b, 0), media = l => l.length ? somma(l) / l.length : 0;

const profilo = () => D('io').profilo, nome = () => profilo()?.nome || '';
const conNome = t => String(t).replace(/\{nome\}/g, nome() || 'Andrea');
const giorno = g => D('giorni')[g] || {};
const lezione = id => CORSI[id.replace(/-\d+$/, '')]?.find(l => l.id === id);
const percorsoDi = id => id.replace(/-\d+$/, '');
const fatteL = p => CORSI[p].filter(l => D('lezioni')[l.id]?.ok).length;
const prossimaL = p => CORSI[p].find(l => !D('lezioni')[l.id]?.ok);
const situazione = id => SITUAZIONI.find(s => s.id === id), scena = id => SCENE.find(s => s.id === id), sfida = id => SFIDE.find(s => s.id === id);
const esitoS = id => D('situazioni')[id]?.v ?? -1;
const daRifare = () => righeDi('situazioni').filter(s => s.p && s.p <= oggi() && situazione(s.id)).sort((a, b) => a.p < b.p ? -1 : 1);
const frasiDue = () => righeDi('salvate').filter(s => !s.p || s.p <= oggi());

// ---------- Progressi ----------
// Ogni area: lezioni 35 %, situazioni 25 %, simulazioni 25 %, sfide nella vita reale 15 %. Le quantità da raggiungere sono scritte nella pagina Progressi.
const META = { sit: 25, sim: 6, sf: 8 }, PESO_LIV = [.6, .8, 1, 1];
function parti(a) {
  const c = Object.keys(PERCORSI).filter(p => PERCORSI[p].area === a), tot = somma(c.map(p => CORSI[p].length)), fl = somma(c.map(fatteL));
  const si = somma(righeDi('situazioni').filter(s => situazione(s.id)?.area === a).map(s => s.v / 2));
  const sm = righeDi('simulazioni').filter(s => scena(s.sc)?.area === a && s.n >= 3).map(s => s.media / 5 * PESO_LIV[s.liv - 1]).sort((x, y) => y - x).slice(0, META.sim);
  const sf = new Set(righeDi('sfide').filter(s => s.st === 'fatta' && sfida(s.id)?.area === a).map(s => s.id)).size;
  return { lez: [fl, tot], sit: [si, META.sit], sim: [somma(sm), META.sim, sm.length], sf: [sf, META.sf] };
}
const quota = a => { const p = parti(a), q = ([x, y]) => entro(x / y); return .35 * q(p.lez) + .25 * q(p.sit) + .25 * q(p.sim) + .15 * q(p.sf); };
const pct = q => q > 0 && q < .01 ? 1 : Math.floor(q * 100);
const totale = () => media(Object.keys(AREE).map(quota));
const livelloDi = q => q < .34 ? 0 : q < .67 ? 1 : 2;
const debole = () => Object.keys(AREE).sort((a, b) => quota(a) - quota(b));

// ---------- Giorni ----------
const VOCI = ['sit', 'sim', 'sf', 'esp', 'es', 'te'];
const fatteG = g => VOCI.filter(k => giorno(g).ok?.[k]).length;
const attivo = g => !!giorno(g).n;
function serie() { let n = 0, g = oggi(); if (!attivo(g)) g = piu(g, -1); while (attivo(g)) { n++; g = piu(g, -1); } return n; }
// Segna un'attività di oggi: n conta tutto quello che è stato finito, ok le voci del programma
function segna(k, extra = {}) { const g = oggi(), x = giorno(g); scrivi('giorni', g, { ...extra, n: (x.n || 0) + 1, ok: { ...x.ok, ...(k ? { [k]: 1 } : {}) }, tot: Math.round(totale() * 1000) / 1000 }); }

// ---------- Programma del giorno ----------
// Scelto una volta al giorno e salvato: non cambia se si riapre l'app.
const livUtente = () => 1 + livelloDi(totale()) + (fatteSf() >= 6 ? 1 : 0);
const fatteSf = () => righeDi('sfide').filter(s => s.st === 'fatta').length;
const sfidaCorso = () => righeDi('sfide').find(s => s.st === 'corso' && sfida(s.id));
function scegliSf(tranne) { const c = sfidaCorso(); if (c && c.id !== tranne) return c.id; const ar = areaFuoco(), l = SFIDE.filter(s => !D('sfide')[s.id] && s.id !== tranne).sort((a, b) => a.liv - b.liv || (b.area === ar) - (a.area === ar)); return (l[0] || mischia(SFIDE.filter(s => s.id !== tranne))[0]).id; }
const AREA_DI = { iniziare: 'c', ragazze: 'r', gruppo: 'a', rispondere: 'c', ansia: 's', amici: 'a', rifiuto: 'r', voce: 'c' };
const areaFuoco = () => { const d = profilo()?.diff || [], g = data(oggi()).getDate(); return d.length && g % 2 ? AREA_DI[d[g % d.length]] : debole()[0]; };
function creaProgramma() {
  const ar = areaFuoco(), lv = livUtente(), rip = daRifare()[0], nuove = SITUAZIONI.filter(s => esitoS(s.id) < 0), sit = rip?.id || (mischia(nuove.filter(s => s.area === ar && s.liv <= lv))[0] || mischia(nuove.filter(s => s.liv <= lv))[0] || mischia(nuove)[0] || mischia(SITUAZIONI)[0]).id;
  const fs = new Set(righeDi('simulazioni').map(s => s.sc)), cons = (profilo().diff || []).map(d => CONSIGLIO[d][1]).find(x => !fs.has(x)), sim = cons || (mischia(SCENE.filter(s => !fs.has(s.id) && s.area === ar))[0] || mischia(SCENE.filter(s => !fs.has(s.id)))[0] || mischia(SCENE.filter(s => s.area === ar))[0]).id;
  const e = D('io').esp || {}, due_ = ESPRESSIONI.filter(x => e[x.id]?.p && e[x.id].p <= oggi()).slice(0, 2), esp = [...due_, ...mischia(ESPRESSIONI.filter(x => !e[x.id])), ...mischia(ESPRESSIONI)].filter((x, i, l) => l.indexOf(x) === i).slice(0, 5).map(x => x.id);
  const z = D('io').esercizi || {}, t = D('io').test || {};
  return { sit, sim, sf: scegliSf(), esp, es: mischia(ESERCIZI).sort((a, b) => (z[a.id]?.n || 0) - (z[b.id]?.n || 0) || (b.area === ar) - (a.area === ar))[0].id, te: (mischia(TEST.filter(x => t[x.id] == null))[0] || TEST.find(x => t[x.id] === 0) || mischia(TEST)[0]).id };
}
const prog = () => giorno(oggi()).prog;
function voci() {
  const p = prog(), ok = giorno(oggi()).ok || {}, s = situazione(p.sit), m = scena(p.sim), f = sfida(p.sf);
  return [['sit', 's-' + p.sit, LUOGHI[s.luogo][2], 'Situazione reale', `${LUOGHI[s.luogo][0]}: ${s.c}`], ['sim', 'x-' + p.sim, 'parla', 'Conversazione simulata', m.t], ['sf', 'sfida', 'mira', 'Sfida nella vita reale', f.t], ['esp', 'parole', 'libro', 'Cinque espressioni', 'Per parlare in modo naturale'], ['es', 'e-' + p.es, 'micro', 'Esercizio a voce', ESERCIZI.find(e => e.id === p.es).t], ['te', 'test', 'occhio', 'Mini test', 'Capire cosa sta succedendo']].map(([k, r, i, t, d]) => ({ k, r, i, t, d, ok: !!ok[k] }));
}
const avvisi = () => { const a = [], c = sfidaCorso(), r = daRifare().length, f = frasiDue().length; if (c) a.push(['sfida', 'mira', 'Sfida in corso', sfida(c.id).t]); if (r) a.push(['s-' + daRifare()[0].id, 'giro', r === 1 ? 'Una situazione da rifare' : r + ' situazioni da rifare', 'Quelle che non ti erano venute']); if (f) a.push(['ripasso', 'segno', f === 1 ? 'Una frase da ripassare' : f + ' frasi da ripassare', 'Dalle tue frasi salvate']); return a; };

// ---------- Simulazione ----------
const CRIT = { nat: ['Naturalezza', 'Frasi più corte. Dille ad alta voce prima di inviarle: se non le diresti a un amico, cambiale.'], gra: ['Grammatica', 'Rileggi il verbo e le doppie prima di inviare. Salva la versione corretta e ripassala domani.'], per: ['Pertinenza', 'Parti da una parola che ha appena detto l’altro, poi aggiungi del tuo.'], sic: ['Sicurezza', 'Togli « scusa », « forse » e « non so » quando non servono. Una frase, un punto.'], man: ['Mantenere la conversazione', 'Dai qualcosa di tuo e finisci con un gancio: un’ipotesi o una domanda facile.'] };
const medieSim = r => { const v = r.filter(x => x.io && x.v); return Object.fromEntries(Object.keys(CRIT).map(k => [k, Math.round(media(v.map(x => x.v[k])) * 10) / 10])); };
