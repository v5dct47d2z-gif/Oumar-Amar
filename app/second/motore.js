// Le moteur : tout ce qui est calculé vient d'ici, à partir de ce qui est enregistré. Aucun affichage, aucun chiffre inventé.
// moi : profil, stat (20 derniers résultats par domaine), riflessi, futuro, mentore. lecons : une fiche par leçon réussie. jours : une fiche par jour.
// missions, epreuves, simulations, sport (p-date = poids, s-heure = séance), perso (leçons sur mesure), taches (tâches à lui).
const due = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
const oggi = () => ymd(new Date());
const data = s => { const [a, m, g] = s.split('-').map(Number); return new Date(a, m - 1, g, 12); };
const piu = (s, n) => { const d = data(s); d.setDate(d.getDate() + n); return ymd(d); };
const giorni = (a, b) => Math.round((data(b) - data(a)) / 864e5);
const lunedi = s => piu(s, -((data(s).getDay() + 6) % 7));
const dataTx = (s, o = { day: 'numeric', month: 'long' }) => data(s).toLocaleDateString('fr-FR', o);
const entro = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const mischia = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const nudo = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const num = (x, n = 1) => String(+(+x).toFixed(n)).replace('.', ',');
const durata = s => s < 60 ? (s ? '1 min' : '0 min') : s < 3600 ? Math.round(s / 60) + ' min' : `${Math.floor(s / 3600)} h${Math.round(s % 3600 / 60) ? ' ' + due(Math.min(59, Math.round(s % 3600 / 60))) : ''}`;

const righeDi = c => Object.entries(D(c)).map(([id, x]) => ({ ...x, id }));
const profilo = () => D('moi').profil;
const giorno = g => D('jours')[g] || {};

// ---------- Leçons et révisions ----------
const PASSI = [2, 7, 21, 60], SOGLIA = .7; // jours avant de redemander ; part de bonnes réponses du premier coup pour réussir
const lezione = id => { const p = D('perso')[id]; if (p) return { ...p, id }; return CORSI[id.replace(/-\d+-\d+$/, '')]?.find(l => l.id === id); };
const domDi = id => D('perso')[id]?.dom || id.replace(/-\d+-\d+$/, '');
const lezioni = (d, n) => (CORSI[d] || []).filter(l => l.niv === n);
const fatta = id => !!D('lecons')[id]?.ok;
const daRivedere = () => righeDi('lecons').filter(l => l.ok && l.p <= oggi() && lezione(l.id)).sort((a, b) => a.p < b.p ? -1 : 1);
const auto = l => l.ex.map((e, i) => ({ ...e, i })).filter(e => e.k !== 'l');

// ---------- Missions, épreuves ----------
const missione = id => { const m = D('missions')[id]; if (m?.sfida) return { ...m.sfida, id, dom: m.dom, niv: 0 }; const [, d, n, i] = id.match(/^(.+)-(\d)-(\d)$/) || [], x = MISSIONI[d]?.[n - 1]?.[i]; return x ? { id, dom: d, niv: +n, t: x[0], c: x[1], k: x[2], m: x[3] } : null; };
const missioniDi = (d, n) => MISSIONI[d][n - 1].map((_, i) => `${d}-${n}-${i}`);
const mFatta = id => D('missions')[id]?.st === 'fatta';
const prove = (d, n) => righeDi('epreuves').filter(e => e.dom === d && (!n || e.niv === n));
const PROVE = 5; // épreuves réussies pour un niveau Avancé ou Expert

// ---------- Niveau d'un domaine ----------
// Niveaux 1 et 2 : leçons 50 %, souvenir après au moins deux jours 25 %, une mission 25 %. Niveaux 3 et 4 : cinq épreuves 75 %, une mission 25 %.
function quota(d, n) {
  const m = missioniDi(d, n).some(mFatta) ? 1 : 0;
  if (n > 2) { const e = Math.min(PROVE, prove(d, n).filter(x => x.ok).length); return { e, m, pct: .75 * e / PROVE + .25 * m }; }
  const l = lezioni(d, n), f = l.filter(x => fatta(x.id)).length, r = l.filter(x => D('lecons')[x.id]?.r).length; return { l: l.length, f, r, m, pct: .5 * f / l.length + .25 * r / l.length + .25 * m };
}
const SOGLIE_SPORT = [[0, 10, 0, .1], [10, 30, .1, .3], [30, 70, .3, .65], [70, 120, .65, 1]];
function quotaSport(n) { const [a, b, c, e] = SOGLIE_SPORT[n - 1], s = sedute().length, w = quotaPeso(), q = entro((s - a) / (b - a)); return { pct: profilo()?.peso1 ? .6 * q + .4 * entro((w - c) / (e - c)) : q, s, su: b }; }
const quotaLiv = (d, n) => d === 'sport' ? quotaSport(n) : quota(d, n);
const valido = (d, n) => quotaLiv(d, n).pct > .999;
const livello = d => { let n = 1; while (n < 4 && valido(d, n)) n++; return n; }; // niveau en cours
const validati = d => [1, 2, 3, 4].filter(n => valido(d, n)).length;
const pctDom = (d, fino = 4) => { let t = 0; for (let n = 1; n <= fino; n++) t += quotaLiv(d, n).pct; return t / fino; };
const aperto = (d, n) => n === 1 || (n === 2 ? quota(d, 1).f >= Math.ceil(quota(d, 1).l * .8) : n === 3 ? quota(d, 2).f >= Math.ceil(quota(d, 2).l * .8) : valido(d, 3) || prove(d, 3).filter(e => e.ok).length >= PROVE);
const prossima = d => [1, 2].flatMap(n => lezioni(d, n)).find(l => !fatta(l.id));
// Ce qu'il manque pour valider le niveau en cours, en clair
function manca(d) {
  const n = livello(d), q = quotaLiv(d, n), o = []; if (d === 'sport') { if (q.s < q.su) o.push(`${q.su - q.s} séance${q.su - q.s > 1 ? 's' : ''}`); return o; }
  if (n > 2) { if (q.e < PROVE) o.push(`${PROVE - q.e} épreuve${PROVE - q.e > 1 ? 's' : ''}`); } else { if (q.f < q.l) o.push(`${q.l - q.f} leçon${q.l - q.f > 1 ? 's' : ''}`); if (q.r < q.f || (q.f === q.l && q.r < q.l)) o.push(`t’en souvenir (${q.r} sur ${q.l})`); }
  if (!q.m) o.push('1 mission'); return o;
}

// ---------- Sport ----------
const pesi = () => righeDi('sport').filter(x => x.id[0] === 'p').map(x => ({ d: x.id.slice(2), kg: x.kg })).sort((a, b) => a.d < b.d ? -1 : 1);
const sedute = () => righeDi('sport').filter(x => x.id[0] === 's').sort((a, b) => a.id < b.id ? -1 : 1);
const pesoOra = () => pesi().at(-1)?.kg ?? profilo()?.peso0;
const quotaPeso = () => { const p = profilo(); return p?.peso1 && p.peso1 !== p.peso0 ? entro((pesoOra() - p.peso0) / (p.peso1 - p.peso0)) : 0; };
const prossimaSeduta = () => { const u = sedute().at(-1)?.tipo; return u ? { A: 'B', B: 'C', C: 'A' }[u] : 'A'; };
// Dernière fois sur cet exercice, et ce qu'on propose : plus lourd seulement si toutes les séries ont atteint le haut de la fourchette
function proposta(e) {
  const u = sedute().filter(s => s.es?.some(x => x.n === e[0])).at(-1), x = u?.es.find(y => y.n === e[0]); if (!x) return { kg: 0, rep: e[2], ult: null, su: false };
  const kg = Math.max(...x.set.map(y => y[0])), pieno = x.set.length >= e[1] && x.set.every(y => y[1] >= e[3]); return { kg: pieno && e[4] ? Math.round((kg + e[4]) * 100) / 100 : kg, rep: pieno && e[4] ? e[2] : Math.min(e[3], Math.min(...x.set.map(y => y[1])) + 1), ult: x.set, su: pieno && !!e[4] };
}

// ---------- Objectifs et progrès global ----------
const obiettivi = () => profilo()?.ob || [];
const pctOb = o => o.dom === 'peso' ? quotaPeso() : pctDom(o.dom, o.t);
const nomOb = o => o.dom === 'peso' ? `Prendre du muscle` : DOMINI[o.dom].n;
const versoOb = o => o.dom === 'peso' ? `${num(profilo().peso0)} → ${num(profilo().peso1)} kg` : DOMINI[o.dom].liv ? `${nomLiv(o.dom, 1)} → ${nomLiv(o.dom, o.t)}` : `Objectif : ${nomLiv(o.dom, o.t).toLowerCase()}`;
const globale = () => { const o = obiettivi(); return o.length ? o.reduce((a, x) => a + pctOb(x), 0) / o.length : 0; };

// ---------- Preuves, niveau d'évolution, série ----------
const contaProve = () => righeDi('lecons').reduce((a, l) => a + (l.ok ? 1 : 0) + (l.r ? 1 : 0), 0) + righeDi('missions').filter(m => m.st === 'fatta').length * 3 + righeDi('epreuves').filter(e => e.ok).length * 2 + righeDi('simulations').filter(s => s.bilan).length * 2 + sedute().length * 2 + righeDi('jours').filter(g => g.rif).length;
function evoluzione() { const p = contaProve(); let n = 1, da = 0, su = 10; while (p >= su) { n++; da = su; su += 5 * (n + 1); } return { n, prove: p, da, su }; }
const attivo = g => (giorno(g).prove || 0) > 0;
function serie() { let g = oggi(), n = 0; if (!attivo(g)) g = piu(g, -1); while (attivo(g)) { n++; g = piu(g, -1); } return n; }
// Une chose prouvée aujourd'hui : on compte, et on garde la photo du progrès global pour la courbe
function prova(campo, n = 1) { const g = oggi(), x = giorno(g); scrivi('jours', g, { ...(campo ? { [campo]: (x[campo] || 0) + 1 } : {}), prove: (x.prove || 0) + n }); scrivi('jours', g, { prog: Math.round(globale() * 1e4) / 1e4 }); }
const segnaGiorno = (k, n = 1) => { const g = oggi(); scrivi('jours', g, { [k]: (giorno(g)[k] || 0) + n }); };
// Résultats récents par domaine : « 1101 », vingt au maximum
const stat = () => D('moi').stat || {};
const risultato = (d, l) => scrivi('moi', 'stat', { [d]: ((stat()[d] || '') + l.map(x => x ? 1 : 0).join('')).slice(-20) });
const tasso = d => { const s = stat()[d] || ''; return s.length >= 5 ? [...s].filter(x => x === '1').length / s.length : null; };

// ---------- Tâches du jour ----------
const QUANTE = { 10: 1, 20: 2, 30: 3, 45: 4 };
const sedSett = (g = oggi()) => sedute().filter(s => s.d >= lunedi(g) && s.d <= piu(lunedi(g), 6)).length;
function compiti() {
  const p = profilo(), g = oggi(), x = giorno(g), t = [], rev = daRivedere(), dom = obiettivi().filter(o => o.dom !== 'peso').map(o => o.dom); if (!p) return t;
  if (rev.length || x.rev) t.push({ id: 'rev', t: rev.length ? `Réviser ${rev.length} leçon${rev.length > 1 ? 's' : ''}` : 'Révisions du jour', m: Math.max(1, Math.min(6, rev.length)), ok: !rev.length, a: 'rivedi', ic: 'giro' });
  const oggiL = righeDi('lecons').filter(l => l.ok === g && !l.test && lezione(l.id)).sort((a, b) => (a.h || 0) - (b.h || 0)), q = QUANTE[p.min] || 2;
  oggiL.slice(0, q).forEach(l => t.push({ id: l.id, t: lezione(l.id).t, s: DOMINI[domDi(l.id)].n, m: 5, ok: true, a: 'lezione', n: l.id, ic: DOMINI[domDi(l.id)].ic }));
  const sett = d => righeDi('lecons').filter(l => l.ok > piu(g, -7) && domDi(l.id) === d).length, ord = dom.filter(d => prossima(d)).map((d, i) => [sett(d) * 10 + i, d]).sort((a, b) => a[0] - b[0]).map(y => y[1]);
  for (let i = oggiL.length, k = 0; i < q && k < ord.length; i++, k++) { const l = prossima(ord[k]); t.push({ id: l.id, t: l.t, s: DOMINI[ord[k]].n, m: 5, ok: false, a: 'lezione', n: l.id, ic: DOMINI[ord[k]].ic }); }
  if (dom.includes('repartie') || dom.includes('communication')) t.push({ id: 'rif', t: 'Réflexe : 5 situations', s: 'Repartie', m: 3, ok: !!x.rif, a: 'riflesso', ic: 'eclair' });
  if (p.sed && (x.sed || (sedSett() < p.sed && sedute().at(-1)?.d !== piu(g, -1)))) t.push({ id: 'sed', t: `Séance ${x.sed ? sedute().at(-1).tipo : prossimaSeduta()} : ${SEDUTE[x.sed ? sedute().at(-1).tipo : prossimaSeduta()].n.toLowerCase()}`, s: 'Sport', m: 45, ok: !!x.sed, a: 'seduta', ic: 'haltere' });
  (D('moi').futuro?.azioni || []).forEach(a => { const f = fatteSett(a.id), o = !!x.az?.[a.id]; if (o || f < a.n) t.push({ id: a.id, t: a.t, s: `Futur moi, ${f} sur ${a.n} cette semaine`, ok: o, man: 1, ic: 'etoile' }); });
  righeDi('taches').filter(y => y.rip ? true : !y.fatto || y.fatto === g).sort((a, b) => a.id < b.id ? -1 : 1).forEach(y => t.push({ id: y.id, t: y.t, s: y.rip ? 'Chaque jour' : 'Ta tâche', ok: y.rip ? !!x.az?.[y.id] : !!y.fatto, man: 1, mia: 1, ic: 'coche' }));
  return t;
}
const fatteSett = id => { let n = 0; for (let i = 0; i < 7; i++) if (giorno(piu(lunedi(oggi()), i)).az?.[id]) n++; return n; };
const missioneOggi = () => { const c = righeDi('missions').filter(m => m.st === 'corso' && missione(m.id)).sort((a, b) => a.d0 < b.d0 ? 1 : -1)[0]; if (c) return missione(c.id); const dom = obiettivi().filter(o => o.dom !== 'peso').map(o => o.dom), k = giorni('2026-01-01', oggi()); for (let i = 0; i < dom.length; i++) { const d = dom[(k + i) % dom.length], m = missioniDi(d, livello(d)).filter(x => !mFatta(x)); if (m.length) return missione(m[k % m.length]); } return null; };

// ---------- Mon plan : étapes par période ----------
// Une étape = une leçon réussie, un souvenir vérifié, une mission ou une épreuve réussie.
const tappe = d => [...righeDi('lecons').filter(l => domDi(l.id) === d).flatMap(l => [l.ok, l.rd]), ...righeDi('missions').filter(m => m.dom === d && m.st === 'fatta').map(m => m.d1), ...prove(d).filter(e => e.ok).map(e => e.d)].filter(Boolean);
const totTappe = (d, t) => { let n = 0; for (let i = 1; i <= t; i++) n += i > 2 ? PROVE + 1 : lezioni(d, i).length * 2 + 1; return n; };
const PERIODI = [['7', 'Semaine', 7], ['30', 'Mois', 30], ['90', '3 mois', 90], ['180', '6 mois', 180]];
function periodo(lun) { const g = oggi(); if (lun === 7) return { da: lunedi(g), a: piu(lunedi(g), 6) }; const i = profilo().inizio, k = Math.floor(Math.max(0, giorni(i, g)) / lun), da = piu(i, k * lun); return { da, a: piu(da, lun - 1) }; }
function piano(lun) {
  const p = profilo(), { da, a } = periodo(lun), ob = obiettivi(), nd = ob.filter(o => o.dom !== 'peso').length || 1, sett = lun / 7, ritmo = Math.max(1, Math.round(p.min * 5 / 8 / nd));
  return { da, a, righe: ob.map(o => {
    if (o.dom === 'peso') { if (lun === 7) { const f = sedSett(); return { o, f, su: p.sed || 1, tx: `${f} séance${f > 1 ? 's' : ''} sur ${p.sed || 1}` }; } const pr = pesi().filter(x => x.d < da).at(-1)?.kg ?? p.peso0, gia = pesoOra() - pr, su = Math.min(Math.abs(p.peso1 - pr), .2 * sett) || .1, f = p.peso1 >= p.peso0 ? gia : -gia; return { o, f: Math.max(0, f), su, tx: `${gia >= 0 ? '+' : ''}${num(gia)} kg sur ${p.peso1 >= p.peso0 ? '+' : '-'}${num(su)}` }; }
    const l = tappe(o.dom), f = l.filter(x => x >= da && x <= a).length, resto = Math.max(0, totTappe(o.dom, o.t) - l.filter(x => x < da).length), su = Math.max(1, Math.min(resto, Math.round(ritmo * sett))); return { o, f, su, tx: `${f} étape${f > 1 ? 's' : ''} sur ${su}` };
  }) };
}

// ---------- Évolution ----------
const giorniDa = n => Array.from({ length: n }, (_, i) => piu(oggi(), i - n + 1));
function curva(n) { const p = profilo()?.inizio || oggi(), l = giorniDa(n); let u = righeDi('jours').filter(x => x.id < l[0] && x.prog != null).sort((a, b) => a.id < b.id ? -1 : 1).at(-1)?.prog ?? 0; return l.map(g => { u = giorno(g).prog ?? u; return { g, v: g < p ? null : u }; }).filter(x => x.v != null); }
const DOM_T = d => d === 'sport' ? 'Sport' : d === 'altro' ? 'Projets' : DOMINI[d]?.n || 'Autre';
function sintesi(n) {
  const l = giorniDa(n), x = l.map(giorno), sec = {}; x.forEach(g => Object.entries(g.sec || {}).forEach(([d, s]) => { sec[d] = (sec[d] || 0) + s; }));
  const som = k => x.reduce((a, g) => a + (g[k] || 0), 0), dal = l[0], c = curva(n), vivi = Math.min(n, giorni(profilo()?.inizio || oggi(), oggi()) + 1);
  return { sec, tot: Object.values(sec).reduce((a, b) => a + b, 0), lec: righeDi('lecons').filter(y => y.ok >= dal && !y.test).length, mis: righeDi('missions').filter(m => m.st === 'fatta' && m.d1 >= dal).length, sed: sedute().filter(s => s.d >= dal).length, rev: som('revT') ? som('revOk') / som('revT') : null, revT: som('revT'), attivi: l.filter(attivo).length, vivi, liv: Object.keys(DOMINI).reduce((a, d) => a + validati(d), 0) + validati('sport'), delta: c.length > 1 ? c.at(-1).v - c[0].v : 0, c };
}

// ---------- Analyse sans Claude : le point faible et la suite, avec les chiffres qui le prouvent ----------
function analisi() {
  const s = sintesi(14), dom = obiettivi().filter(o => o.dom !== 'peso').map(o => o.dom), t = dom.map(d => [d, tasso(d)]).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]), rev = daRivedere().length;
  if (!contaProve()) return { t: 'Commence par une leçon de Repartie. Après cinq réponses, je pourrai te dire ce qui est solide et ce qui ne l’est pas.', a: 'lezione', n: prossima(dom[0] || 'repartie')?.id, b: 'Commencer' };
  if (rev >= 4) return { t: `${rev} leçons attendent une révision. Si tu ajoutes du neuf maintenant, tu vas en oublier une partie.`, a: 'rivedi', b: 'Réviser' };
  if (s.revT >= 8 && s.rev < .7) return { t: `Tu retrouves ${Math.round(s.rev * 100)} % des réponses en révision. C’est peu : fais moins de leçons, et refais les anciennes.`, a: 'rivedi', b: 'Réviser' };
  if (t[0] && t[0][1] < .65) return { t: `${DOMINI[t[0][0]].n} est ton point faible : ${Math.round(t[0][1] * 100)} % de bonnes réponses sur tes ${stat()[t[0][0]].length} dernières.`, a: 'dominio', n: t[0][0], b: 'Travailler ça' };
  const fatte = righeDi('lecons').filter(l => l.ok).length, mis = righeDi('missions').filter(m => m.st === 'fatta').length; if (fatte >= 5 && mis * 5 < fatte) return { t: `${fatte} leçons réussies, ${mis} mission${mis > 1 ? 's' : ''} faite${mis > 1 ? 's' : ''}. Tu sais des choses que tu n’as pas encore essayées en vrai.`, a: 'missioni', b: 'Choisir une mission' };
  if (s.vivi >= 7 && s.attivi / s.vivi < .5) return { t: `${s.attivi} jour${s.attivi > 1 ? 's' : ''} actif${s.attivi > 1 ? 's' : ''} sur les ${s.vivi} derniers. Baisse ton objectif quotidien plutôt que de le rater.`, a: 'profil', b: 'Régler mon rythme' };
  const m = dom.map(d => [d, pctDom(d)]).sort((a, b) => a[1] - b[1])[0]; return { t: `${DOMINI[m[0]].n} est l’objectif le moins avancé, à ${Math.round(m[1] * 100)} %. C’est là que cinq minutes comptent le plus.`, a: 'dominio', n: m[0], b: 'Y aller' };
}
// Ce qu'on donne au mentor : des chiffres, rien de plus
function perMentore() {
  const s = sintesi(14), sim = righeDi('simulations').filter(x => x.bilan).slice(-4), rf = D('moi').riflessi, p = profilo();
  return { niveau: evoluzione().n, preuves: contaProve(), objectifs: obiettivi().map(o => `${nomOb(o)} ${versoOb(o)} : ${Math.round(pctOb(o) * 100)} %`), bonnes_reponses: Object.fromEntries(Object.keys(stat()).filter(d => tasso(d) != null).map(d => [DOM_T(d), Math.round(tasso(d) * 100) + ' %'])), quatorze_jours: { jours_actifs: `${s.attivi} sur ${s.vivi}`, temps: durata(s.tot), lecons: s.lec, missions: s.mis, seances_sport: s.sed, souvenir: s.rev == null ? 'pas encore mesuré' : Math.round(s.rev * 100) + ' %' }, reflexe: rf?.n ? `${rf.n} situations, ${num(rf.sec / rf.n)} s en moyenne pour répondre` : 'jamais fait', simulations: sim.map(x => `${SCENE.find(y => y.id === x.sc)?.t} : ${x.bilan.but}, écoute ${x.bilan.voti.ecoute}, clarté ${x.bilan.voti.clarte}, aisance ${x.bilan.voti.aisance}`), missions_en_cours: righeDi('missions').filter(m => m.st === 'corso').map(m => missione(m.id)?.t).filter(Boolean), poids: p.peso1 ? `${num(pesoOra())} kg, parti de ${num(p.peso0)}, vise ${num(p.peso1)}` : undefined, vision: D('moi').futuro?.riassunto };
}
